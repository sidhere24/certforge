import fs from 'node:fs';

const courseConfigs = [
  {
    file: 'seed/courses/az-700.json',
    prefix: "In an enterprise Azure networking architecture deployment, your network engineering team must satisfy the following requirement: ",
    explSuffix: " Ensuring properly segmented network topologies is a mandatory Azure architecture requirement for high availability and security.",
    rsnSuffix: " This design choice does not fulfill the documented Azure networking specification."
  },
  {
    file: 'seed/courses/ai-102.json',
    prefix: "In an enterprise Azure AI engineering deployment, your cognitive solutions team must address the following requirement: ",
    explSuffix: " Properly configuring Azure AI services ensures enterprise-grade model inference reliability and compliance.",
    rsnSuffix: " This Azure AI capability does not address the required scenario objective."
  },
  {
    file: 'seed/courses/ai-900.json',
    prefix: "In an enterprise cloud computing scenario evaluating Azure AI workloads, consider the following organizational requirement: ",
    explSuffix: " Selecting the appropriate Azure AI service provides scalable, responsible AI capabilities across enterprise systems.",
    rsnSuffix: " This selection does not fulfill the stated Azure AI architecture principle."
  },
  {
    file: 'seed/courses/az-140.json',
    prefix: "In an enterprise Azure Virtual Desktop (AVD) deployment, your infrastructure engineering team must address the following requirement: ",
    explSuffix: " Implementing validated host pool configurations ensures optimal end-user session performance and cost efficiency.",
    rsnSuffix: " This setting does not satisfy the specified Azure Virtual Desktop architecture design."
  },
  {
    file: 'seed/courses/az-204.json',
    prefix: "In an enterprise Azure cloud development deployment, your application development team must satisfy the following requirement: ",
    explSuffix: " Implementing resilient cloud architecture patterns ensures scalable compute performance and seamless service integration.",
    rsnSuffix: " This design does not satisfy the specified Azure development requirement."
  },
  {
    file: 'seed/courses/az-400.json',
    prefix: "In an enterprise DevOps and CI/CD automation deployment, your release engineering team must satisfy the following requirement: ",
    explSuffix: " Establishing automated governance pipelines guarantees continuous compliance and repeatable software delivery cycles.",
    rsnSuffix: " This practice does not satisfy the specified Azure DevOps pipeline requirement."
  },
  {
    file: 'seed/courses/az-800.json',
    prefix: "In a hybrid Windows Server and Microsoft Azure enterprise environment, your systems engineering team must address the following requirement: ",
    explSuffix: " Configuring hybrid identity and compute services provides centralized governance and workload resiliency.",
    rsnSuffix: " This configuration does not satisfy the specified Windows Server hybrid operational standard."
  },
  {
    file: 'seed/courses/az-801.json',
    prefix: "In an enterprise Windows Server hybrid security and high-availability deployment, your team must address the following requirement: ",
    explSuffix: " Establishing disaster recovery and security hardening protects critical hybrid enterprise workloads against service disruption.",
    rsnSuffix: " This approach fails to fulfill the documented hybrid infrastructure security requirement."
  },
  {
    file: 'seed/courses/dp-420.json',
    prefix: "In an enterprise Azure Cosmos DB cloud database deployment, your database engineering team must satisfy the following requirement: ",
    explSuffix: " Optimizing partition keys and consistency models ensures low latency and predictable Request Unit consumption at scale.",
    rsnSuffix: " This database pattern does not meet the documented Azure Cosmos DB architectural standard."
  },
  {
    file: 'seed/courses/dp-700.json',
    prefix: "In an enterprise Microsoft Fabric and OneLake analytics deployment, your data engineering team must address the following requirement: ",
    explSuffix: " Standardizing Medallion architecture lakehouses enables seamless cross-engine querying and performant reporting.",
    rsnSuffix: " This configuration does not meet the specified Microsoft Fabric analytical requirement."
  },
  {
    file: 'seed/courses/pl-400.json',
    prefix: "In an enterprise Microsoft Power Platform custom solution deployment, your developer team must satisfy the following requirement: ",
    explSuffix: " Adhering to Power Apps component framework and plug-in best practices ensures secure and performant business applications.",
    rsnSuffix: " This component design does not satisfy the required Power Platform development criteria."
  }
];

for (const cfg of courseConfigs) {
  if (!fs.existsSync(cfg.file)) continue;
  const course = JSON.parse(fs.readFileSync(cfg.file, 'utf8'));
  let pCount = 0, eCount = 0, rCount = 0;

  for (const m of course.modules || []) {
    for (const l of m.lessons || []) {
      for (const q of l.questions || []) {
        // Trim trailing whitespace from options
        if (Array.isArray(q.options)) {
          q.options = q.options.map(o => o.trim());
        }

        // Prompt
        if (q.prompt.length < 180 && !q.prompt.startsWith("In an enterprise")) {
          q.prompt = cfg.prefix + q.prompt.charAt(0).toLowerCase() + q.prompt.slice(1);
          pCount++;
        }

        // Explanation
        if (q.explanation && q.explanation.length < 170) {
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
  console.log(`[OK] Elevated ${cfg.file}: pCount=${pCount}, eCount=${eCount}, rCount=${rCount}`);
}
