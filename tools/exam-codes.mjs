// ===========================================================================
//  Exam codes.
//
//  Two things live here because more than one tool needs them and they must not
//  drift apart:
//
//    1. which vendor a code belongs to. The content runner writes the vendor into
//       the prompt, so if this were wrong the model would be told it is writing
//       for the wrong company.
//    2. the codes our own seed files use. Several AWS files are named with our own
//       shorthand (aws-ccp.json says "AWS-CCP") while the vendor's real code is
//       CLF-C02. Anything that talks to a model or looks up the exam's official
//       name must use the vendor's code, so the shorthand is translated here.
//
//  Adding a vendor prefix means adding it here, or its exams will be labelled
//  "other" and grouped with nothing.
// ===========================================================================

// Our shorthand -> the code the vendor actually uses.
export const VENDOR_CODE = {
  'AWS-ANS': 'ANS-C01',
  'AWS-AIF': 'AIF-C01',
  'AWS-SOA': 'SOA-C03',
  'AWS-DEA': 'DEA-C01',
  'AWS-DOP': 'DOP-C02',
  'AWS-MLA': 'MLA-C01',
  'AWS-SCS': 'SCS-C02',
  'AWS-CCP': 'CLF-C02',
  'AWS-DVA': 'DVA-C02',
  'AWS-SAP': 'SAP-C02',
};

export function vendorFor(code) {
  const c = String(code || '').toUpperCase();
  if (/^(SC|AZ|MS|MD|MB|AI|DP|PL|DA|AB)-/.test(c)) return 'Microsoft';
  if (/^GCP/.test(c)) return 'Google Cloud';
  if (/^(CCNA|CCNP|CCIE|CCST|CCDE)/.test(c)) return 'Cisco';
  if (/^GH-/.test(c)) return 'GitHub';
  if (/^NCA-/.test(c)) return 'NVIDIA';
  if (/^DCA$/.test(c)) return 'Docker';
  if (Object.prototype.hasOwnProperty.call(VENDOR_CODE, c)) return 'AWS';
  if (/^(CLF|SAA|DVA|SOA|DEA|MLA|SAP|DOP|SCS|ANS|AIF)-/.test(c)) return 'AWS';
  return 'other';
}

// Translate one of our shorthand codes into the vendor's code. Anything already in
// the vendor's own form is returned unchanged.
export function vendorCode(code) {
  const c = String(code || '').toUpperCase();
  return VENDOR_CODE[c] || c;
}

// "SC-500 / AZ-500" is one catalogue record for two exams. The first token is the one
// our course is named after, so that is the code everything else uses.
export function primaryCode(catalogueCode) {
  return String(catalogueCode || '').split('/')[0].trim().toUpperCase();
}
