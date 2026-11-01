// Unit tests for email legitimacy validation (syntax, typos, disposable domains, and DNS MX checks).
// Run with: node tools/test-email-validation.mjs

import { validateEmailLegitimacy, isValidEmailFormat, isDisposableDomain, checkDomainTypo } from '../src/emailValidation.js';

let passed = 0;
let failed = 0;

function assert(description, condition) {
  if (condition) {
    passed++;
    console.log(`  PASS  ${description}`);
  } else {
    failed++;
    console.error(`  FAIL  ${description}`);
  }
}

console.log('Testing email legitimacy validation:');

// 1. Syntax tests
assert('accepts standard email format', isValidEmailFormat('learner@domain.org'));
assert('accepts subdomains', isValidEmailFormat('student@mail.university.edu'));
assert('accepts plus addressing', isValidEmailFormat('user+tag@gmail.com'));
assert('rejects missing domain', !isValidEmailFormat('user@'));
assert('rejects missing local part', !isValidEmailFormat('@domain.com'));
assert('rejects consecutive dots', !isValidEmailFormat('user@domain..com'));
assert('rejects spaces', !isValidEmailFormat('user name@domain.com'));
assert('rejects non-string input', !isValidEmailFormat(null));

// 2. Typo suggestions
assert('detects gmaill.com typo', checkDomainTypo('gmaill.com') === 'gmail.com');
assert('detects hotmial.com typo', checkDomainTypo('hotmial.com') === 'hotmail.com');
assert('detects outlok.com typo', checkDomainTypo('outlok.com') === 'outlook.com');
assert('detects yaho.com typo', checkDomainTypo('yaho.com') === 'yahoo.com');
assert('does not flag valid gmail.com', checkDomainTypo('gmail.com') === null);

// 3. Disposable email detection
assert('detects mailinator.com', isDisposableDomain('mailinator.com'));
assert('detects 10minutemail.com', isDisposableDomain('10minutemail.com'));
assert('detects tempmail.com', isDisposableDomain('tempmail.com'));
assert('detects guerrillamail.com', isDisposableDomain('guerrillamail.com'));
assert('detects sharklasers.com', isDisposableDomain('sharklasers.com'));
assert('detects yopmail.com', isDisposableDomain('yopmail.com'));
assert('does not flag outlook.com as disposable', !isDisposableDomain('outlook.com'));

// 4. Asynchronous full legitimacy pipeline
const rValid = await validateEmailLegitimacy('student@gmail.com');
assert('approves legitimate Gmail address', rValid.ok === true);

const rOutlook = await validateEmailLegitimacy('student@outlook.com');
assert('approves legitimate Outlook address', rOutlook.ok === true);

const rTest = await validateEmailLegitimacy('tester@example.com');
assert('approves RFC 2606 test domain (example.com)', rTest.ok === true);

const rTypo = await validateEmailLegitimacy('student@gmaill.com');
assert('catches domain typo and gives friendly suggestion', rTypo.ok === false && rTypo.suggestion === 'student@gmail.com');

const rBurner = await validateEmailLegitimacy('temporary@mailinator.com');
assert('rejects disposable mailinator address', rBurner.ok === false && rBurner.error.includes('Disposable'));

const rFake = await validateEmailLegitimacy('ghost@this-domain-definitely-does-not-exist-8239812.xyz');
assert('rejects non-existent DNS domain', rFake.ok === false && rFake.error.includes('does not exist'));

console.log(`\nResult: ${passed} passed, ${failed} failed.\n`);
if (failed > 0) process.exit(1);
