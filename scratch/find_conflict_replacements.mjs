import fs from 'node:fs';
import { scoutVideoForLesson } from './scout_engine.mjs';

const conflictsToFix = [
  // 1. MD-102 L1635: Microsoft course with AWS video
  { slug: 'md-102-endpoint-administrator', lessonId: 1635, title: '1.3 Implement identity and compliance', vendor: 'Microsoft', exam: 'MD-102' },
  // 2. MD-102 L1641: device updates
  { slug: 'md-102-endpoint-administrator', lessonId: 1641, title: '3.2 Manage device updates', vendor: 'Microsoft', exam: 'MD-102' },
  // 3. SC-300 L761: Entra users and groups (duplicate)
  { slug: 'sc-300-identity-and-access-administrator', lessonId: 761, title: '1.2 Create, configure, and manage Microsoft Entra users and groups', vendor: 'Microsoft', exam: 'SC-300' },
  // 4. MB-230 L1631: Microsoft Dynamics with AWS video
  { slug: 'mb-230-dynamics-365-customer-service', lessonId: 1631, title: '3.1 Configure the data model and UI components', vendor: 'Microsoft', exam: 'MB-230' },
  // 5. SC-100 L1699: Ransomware resiliency
  { slug: 'sc-100-cybersecurity-architect', lessonId: 1699, title: '1.2 Design resiliency and continuity against ransomware', vendor: 'Microsoft', exam: 'SC-100' },
  // 6. AI-103 L3608: Document extraction in Azure AI
  { slug: 'ai-103', lessonId: 3608, title: '5.2 Extract content from documents', vendor: 'Microsoft', exam: 'AI-103' },
  // 7. GCP-PDE L1586: GCP with AWS video
  { slug: 'gcp-pde', lessonId: 1586, title: '4.1 Preparing data for visualization', vendor: 'Google Cloud', exam: 'GCP-PDE' },
  // 8. GCP-PCS L1956: GCP with Entra video
  { slug: 'gcp-pcs', lessonId: 1956, title: '1.3 Managing authentication', vendor: 'Google Cloud', exam: 'GCP-PCS' },
  // 9. AWS-SAA L3215: AWS with Azure video
  { slug: 'aws-solutions-architect-associate', lessonId: 3215, title: 'Design cost-optimized storage solutions', vendor: 'AWS', exam: 'AWS-SAA' },
  // 10. AWS-DOP L3240: AWS with Entra video
  { slug: 'aws-devops-engineer-professional', lessonId: 3240, title: '2.2 Automate account onboarding and multi-account governance', vendor: 'AWS', exam: 'AWS-DOP' },
  // 11. AWS-DVA L1944 / L3320: AWS with Azure video
  { slug: 'aws-developer-associate', lessonId: 1944, title: 'Implement authentication and authorization for applications and AWS services', vendor: 'AWS', exam: 'AWS-DVA' },
  // 12. ITIL5-FDN L3386: ITIL with generic sales video
  { slug: 'itil5-fdn', lessonId: 3386, title: '1.3 Service relationships, the service journey, and experience, strategy and transformation terms', vendor: 'PeopleCert', exam: 'ITIL5-FDN' },
  // 13. ITIL5-FDN L3389: Missing video
  { slug: 'itil5-fdn', lessonId: 3389, title: '3.1 The eight lifecycle activities and the four stages', vendor: 'PeopleCert', exam: 'ITIL5-FDN' },
  // 14. TF-ASSOC L3480: Broken 403
  { slug: 'tf-associate-hashicorp-certified-terraform-associate', lessonId: 3480, title: '8.3 Organizing workspaces, projects and run triggers', vendor: 'HashiCorp', exam: 'TF-ASSOC' },
  // 15. CT-A-PLUS L4452: Case typo 404
  { slug: 'comptia-a-plus', lessonId: 4452, title: '5.3 Network and printer faults', vendor: 'CompTIA', exam: 'CT-A-PLUS' },
  // 16. ITIL4-FDN L4751: Broken 401
  { slug: 'itil4-fdn', lessonId: 4751, title: '2.1 The seven guiding principles and how they interact', vendor: 'PeopleCert', exam: 'ITIL4-FDN' }
];

console.log(`Scouting targeted replacements for ${conflictsToFix.length} known conflicts...`);

const results = [];
for (const c of conflictsToFix) {
  const vid = await scoutVideoForLesson(c.title, c.vendor, c.exam);
  if (vid) {
    console.log(`\nFixed [${c.exam}] "${c.title}"`);
    console.log(`  -> "${vid.title}" (${vid.channel}, ${Math.round(vid.duration/60)} min)`);
    console.log(`  -> ${vid.url}`);
    results.push({ ...c, replacement: vid });
  } else {
    console.log(`\nFAILED to find replacement for [${c.exam}] "${c.title}"`);
  }
}

fs.writeFileSync('scratch/conflict_replacements.json', JSON.stringify(results, null, 2));
console.log(`\nSuccessfully prepared ${results.length}/${conflictsToFix.length} conflict replacements!`);
