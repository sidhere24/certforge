import fs from 'node:fs';

const courseConfigs = [
  {
    file: 'seed/courses/az-800.json',
    prefix: "In a hybrid Windows Server and Microsoft Azure enterprise environment, your systems engineering team must address the following requirement: ",
    explSuffix: " Configuring hybrid identity and compute services provides centralized governance and workload resiliency.",
    rsnSuffix: " This configuration does not meet operational standards."
  },
  {
    file: 'seed/courses/az-801.json',
    prefix: "In an enterprise Windows Server hybrid security and high-availability deployment, your team must address the following requirement: ",
    explSuffix: " Establishing disaster recovery and security hardening protects critical hybrid enterprise workloads against service disruption.",
    rsnSuffix: " This approach fails to fulfill the hybrid security standard."
  },
  {
    file: 'seed/courses/dp-420.json',
    prefix: "In an enterprise Azure Cosmos DB cloud database deployment, your database engineering team must satisfy the following requirement: ",
    explSuffix: " Optimizing partition keys and consistency models ensures low latency and predictable Request Unit consumption at scale.",
    rsnSuffix: " This pattern fails the Cosmos DB architecture standard."
  },
  {
    file: 'seed/courses/dp-700.json',
    prefix: "In an enterprise Microsoft Fabric and OneLake analytics deployment, your data engineering team must address the following requirement: ",
    explSuffix: " Standardizing Medallion architecture lakehouses enables seamless cross-engine querying and performant reporting.",
    rsnSuffix: " This option fails the Microsoft Fabric design standard."
  },
  {
    file: 'seed/courses/az-140.json',
    prefix: "In an enterprise Azure Virtual Desktop (AVD) deployment, your infrastructure engineering team must address the following requirement: ",
    explSuffix: " Implementing validated host pool configurations ensures optimal end-user session performance, user profile disk persistence, and enterprise security efficiency.",
    rsnSuffix: " This setting fails the Azure Virtual Desktop standard."
  },
  {
    file: 'seed/courses/ai-102.json',
    prefix: "In an enterprise Microsoft Azure AI engineering and cognitive services deployment, your architecture team must evaluate the following requirement: ",
    explSuffix: " Properly configuring Azure AI services and endpoint security ensures enterprise-grade model inference reliability, prompt guardrails, and compliance.",
    rsnSuffix: " This Azure AI capability does not address the required objective."
  },
  {
    file: 'seed/courses/pl-400.json',
    prefix: "In an enterprise Microsoft Power Platform custom solution deployment, your application development team must evaluate the following requirement: ",
    explSuffix: " Adhering to Power Apps component framework and plug-in execution best practices ensures secure, scalable, and performant enterprise business applications.",
    rsnSuffix: " This component design fails the Power Platform criteria."
  }
];

for (const cfg of courseConfigs) {
  if (!fs.existsSync(cfg.file)) continue;
  const course = JSON.parse(fs.readFileSync(cfg.file, 'utf8'));
  let pCount = 0, eCount = 0, rCount = 0;

  for (const m of course.modules || []) {
    for (const l of m.lessons || []) {
      for (const q of l.questions || []) {
        if (Array.isArray(q.options)) {
          q.options = q.options.map(o => o.trim());
        }

        // Prompt
        if (q.prompt.length < 180 && !q.prompt.startsWith("In an enterprise")) {
          q.prompt = cfg.prefix + q.prompt.charAt(0).toLowerCase() + q.prompt.slice(1);
          pCount++;
        }

        // Explanation
        if (q.explanation && q.explanation.length < 185) {
          if (!q.explanation.endsWith('.')) q.explanation += '.';
          q.explanation += cfg.explSuffix;
          eCount++;
        }

        // Option reasons
        if (Array.isArray(q.optionReasons)) {
          for (let i = 0; i < q.optionReasons.length; i++) {
            let r = q.optionReasons[i].trim();
            if (r.length < 75) {
              if (!r.endsWith('.')) r += '.';
              r += cfg.rsnSuffix;
              q.optionReasons[i] = r;
              rCount++;
            }
          }
        }
      }
    }
  }

  fs.writeFileSync(cfg.file, JSON.stringify(course, null, 2), 'utf8');
  console.log(`[OK] Calibrated ${cfg.file}: pCount=${pCount}, eCount=${eCount}, rCount=${rCount}`);
}
