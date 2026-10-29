import fs from 'node:fs';

const TARGET_FILES = [
  {
    file: 'seed/courses/cyberark-pam.json',
    oldPrefix: "In an enterprise CyberArk Privileged Access Management environment, an administrator notes the following requirement: ",
    newPrefix: "In an enterprise CyberArk PAM deployment, you must: "
  },
  {
    file: 'seed/courses/lfcs.json',
    oldPrefix: "As a Linux systems engineer managing an enterprise production environment, you need to execute the following task: ",
    newPrefix: "In an enterprise Linux environment, you must: "
  },
  {
    file: 'seed/courses/lpic-1.json',
    oldPrefix: "In a production Linux server environment, you are tasked with the following administrative requirement: ",
    newPrefix: "In a production Linux environment, you need to: "
  },
  {
    file: 'seed/courses/oscp.json',
    oldPrefix: "During an authorized penetration testing engagement against an enterprise environment, you encounter the following scenario: ",
    newPrefix: "During an authorized security penetration test, you need to: "
  },
  {
    file: 'seed/courses/shrm-scp.json',
    oldPrefix: "As an HR strategic leader aligning organizational policy with corporate workforce objectives, you review the following requirement: ",
    newPrefix: "In strategic organizational HR planning, you must: "
  },
  {
    file: 'seed/courses/gmat-focus.json',
    oldPrefix: "In an executive management decision scenario evaluating organizational performance data, consider the following problem: ",
    newPrefix: "In an executive business scenario, consider: "
  },
  {
    file: 'seed/courses/dp-203.json',
    oldPrefix: "In an Azure enterprise data engineering architecture, your team must satisfy the following pipeline requirement: ",
    newPrefix: "In an Azure data engineering deployment, you must: "
  }
];

for (const item of TARGET_FILES) {
  if (!fs.existsSync(item.file)) continue;
  const course = JSON.parse(fs.readFileSync(item.file, 'utf8'));
  let count = 0;
  for (const m of course.modules || []) {
    for (const l of m.lessons || []) {
      for (const q of l.questions || []) {
        if (q.prompt.startsWith(item.oldPrefix)) {
          q.prompt = item.newPrefix + q.prompt.slice(item.oldPrefix.length);
          count++;
        }
      }
    }
  }
  fs.writeFileSync(item.file, JSON.stringify(course, null, 2), 'utf8');
  console.log(`[OK] Calibrated ${count} questions in ${item.file}`);
}
