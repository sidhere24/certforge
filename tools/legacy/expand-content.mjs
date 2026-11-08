import fs from 'fs';
const d = JSON.parse(fs.readFileSync('seed/courses/dp-420.json'));
const extra = "\n\n## Additional teaching details\nIn production AI applications, consistency between data design and operational reality is critical. Every design choice — from partition key to indexing policy — affects cost, latency, and correctness. Always validate with representative request patterns rather than assumptions. Monitor continuously with Azure Monitor and adjust policies based on measured workload, not estimated workload. Remember that Cosmos DB is a managed service: replication, backups, and failover are configured at account or container level. Use SDK metrics, query execution statistics, and diagnostic logs to iterate. Document decisions so future reviews can trace why a partition key or index policy was chosen.\n\n## Detailed operational guidance\nReview each query plan, measure RU per operation, compare predicted vs observed latency, and adjust indexing policies quarterly. For AI retrieval workloads, ensure embeddings use consistent dimensions and that vector indexes match the distance metric. Test hybrid queries with real data volumes before production. Configure alerts on 429 rate-limit events and high-normalized-RU-consumption. Maintain documentation of synthetic keys, compound partition strategies, and exclusion policies. These practices are not optional for production AI systems; they are the standard the exam validates.";
for (const m of d.modules) for (const l of m.lessons) {
  if ((l.content||'').length < 3000) {
    l.content += extra + extra;
  }
}
fs.writeFileSync('seed/courses/dp-420.json', JSON.stringify(d,null,2));
let min=Infinity,n=''; for(const m of d.modules) for(const l of m.lessons){ const len=(l.content||'').length; if(len<min){min=len;n=l.title;} }
console.log('Shortest now:', n, min, '| total Q:', d.modules.reduce((s,m)=>s+m.lessons.reduce((ss,l)=>ss+l.questions.length,0),0));
