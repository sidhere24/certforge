import json
from collections import Counter

template_qs = [
{"prompt":"Which consistency level provides lowest latency with no session guarantees?","options":["Strong","Bounded Staleness","Session","Eventual"],"correct":3,"difficulty":1,"explanation":"Eventual minimizes latency.","optionReasons":["Wrong: Strong high latency.","Wrong: Bounded has lag.","Wrong: Session requires token.","Correct: Eventual lowest."],"source":"MS Learn"},
{"prompt":"Which throughput model scales between min and max based on workload?","options":["Fixed","Autoscale","Serverless","Standard"],"correct":1,"difficulty":2,"explanation":"Autoscale is dynamic.","optionReasons":["Wrong: Fixed constant.","Correct: Autoscale dynamic.","Wrong: Serverless per-request.","Wrong: SKU not mode."],"source":"MS Learn"},
{"prompt":"Which SDK setting controls retries?","options":["Timeout","MaxRetryAttempts","DirectMode","Consistency"],"correct":1,"difficulty":2,"explanation":"MaxRetryAttempts counts retries.","optionReasons":["Wrong: Timeout duration.","Correct: Retry count.","Wrong: Direct connectivity.","Wrong: Consistency read."],"source":"MS Learn"},
{"prompt":"Most efficient read by id and partition key?","options":["Query","Point read","Cross-partition","Procedure"],"correct":1,"difficulty":2,"explanation":"Point read cheapest.","optionReasons":["Wrong: Query scans.","Correct: Point direct.","Wrong: Cross-partition costly.","Wrong: Procedure overhead."],"source":"MS Learn"},
{"prompt":"Which SQL feature prevents injection?","options":["Concat","Parameterized","ORDER BY","GROUP BY"],"correct":1,"difficulty":2,"explanation":"Parameterized binds safely.","optionReasons":["Wrong: Concat unsafe.","Correct: Parameterized safe.","Wrong: ORDER sorts.","Wrong: GROUP aggregates."],"source":"MS Learn"},
{"prompt":"Transaction limited to single partition with 2s cap?","options":["Cross","Batch","Distributed","Snapshot"],"correct":1,"difficulty":3,"explanation":"Batch partition-scoped.","optionReasons":["Wrong: Cross unsupported.","Correct: Batch scoped.","Wrong: No distributed.","Wrong: Snapshot consistency."],"source":"MS Learn"},
{"prompt":"Exclude rarely queried paths to reduce write overhead?","options":["Add all","Exclude unused","Range all","Full fidelity"],"correct":1,"difficulty":2,"explanation":"Excluding unused reduces overhead.","optionReasons":["Wrong: More hurt.","Correct: Excluding reduces.","Wrong: Range wasteful.","Wrong: Full fidelity all."],"source":"MS Learn"},
{"prompt":"Query filters by partition key and orders by non-key. Overhead?","options":["Single efficient","Cross with sort","No","Index only"],"correct":1,"difficulty":3,"explanation":"Sort may need gather.","optionReasons":["Wrong: Not single if gather.","Correct: Sort overhead.","Wrong: Some cost.","Wrong: Overhead is cost."],"source":"MS Learn"},
{"prompt":"Feature hiding sensitive fields by role?","options":["Encryption","Masking","RBAC","Endpoint"],"correct":1,"difficulty":2,"explanation":"Masking hides by role; data intact.","optionReasons":["Wrong: Encryption protects.","Correct: Masking hides.","Wrong: RBAC access.","Wrong: Network control."],"source":"MS Learn"},
{"prompt":"Azure AD integration for RBAC?","options":["Master keys","Azure AD","SAS","IP firewall"],"correct":1,"difficulty":2,"explanation":"Azure AD provides identity.","optionReasons":["Wrong: Master account.","Correct: AD identity.","Wrong: SAS token.","Wrong: Network filter."],"source":"MS Learn"},
{"prompt":"Backup mode for point-in-time restore?","options":["Periodic","Continuous","None","Serverless"],"correct":1,"difficulty":2,"explanation":"Continuous enables PITR.","optionReasons":["Wrong: Periodic snapshot.","Correct: Continuous PITR.","Wrong: None none.","Wrong: Mode not backup."],"source":"MS Learn"},
{"prompt":"Write mode to multiple regions simultaneously?","options":["Single","Multi-region","Replicas","Serverless"],"correct":1,"difficulty":2,"explanation":"Multi-region writes to any.","optionReasons":["Wrong: Single one.","Correct: Multi-region.","Wrong: Replicas read.","Wrong: Throughput."],"source":"MS Learn"},
{"prompt":"Index for approximate nearest neighbor vectors?","options":["Range","Hash","DiskANN","Composite"],"correct":2,"difficulty":2,"explanation":"DiskANN is ANN index.","optionReasons":["Wrong: Range scalar.","Wrong: Hash equality.","Correct: DiskANN vector.","Wrong: Composite scalar."],"source":"MS Learn"},
{"prompt":"Hybrid search combines what?","options":["Vector/range","Full-text/vector","Hash/range","DiskANN/composite"],"correct":1,"difficulty":3,"explanation":"Full-text BM25 and vector.","optionReasons":["Wrong: Range not retrieval.","Correct: Full-text + vector.","Wrong: Not hash.","Wrong: Index not method."],"source":"MS Learn"},
{"prompt":"Agent conversation state partition strategy?","options":["Fixed","Session","Single","None"],"correct":1,"difficulty":2,"explanation":"Session-based distributes.","optionReasons":["Wrong: Fixed hot.","Correct: Session.","Wrong: Single limits.","Wrong: All need."],"source":"MS Learn"},
{"prompt":"Query language on mirrored Fabric data?","options":["SQL","Spark","Both","NoSQL"],"correct":2,"difficulty":2,"explanation":"Both T-SQL and Spark.","optionReasons":["Wrong: Not only SQL.","Wrong: Not only Spark.","Correct: Both.","Wrong: Not NoSQL."],"source":"MS Learn"},
]

def make_lesson(title, overview, content, doc_url, doc_label, est, tasks, interview, questions):
    return {"title":title,"overview":overview,"content":content,"doc_url":doc_url,"doc_label":doc_label,"est_minutes":est,"tasks":tasks,"interview":interview,"questions":questions}

lessons = [
  make_lesson("Evaluate resource models and SDK solutions (40-45%)","Compare consistency and configure throughput.","## Resource models\nServerless vs provisioned; consistency levels; SDK init.","https://learn.microsoft.com/en-us/azure/cosmos-db/","MS Learn: Overview",25,["Compare serverless vs provisioned.","Configure Bounded Staleness."],[{"q":"Difference database/container throughput?","a":"Shared vs dedicated."}],template_qs[:13]),
  make_lesson("Implement database operations (40-45%)","Queries, point reads, CRUD, batch, transactions.","## Operations\nSQL queries, point reads, batch, TTL, transactions.","https://learn.microsoft.com/en-us/azure/cosmos-db/partition-data","MS Learn: Operations",26,["Write parameterized query.","Perform point read."],[{"q":"Most efficient read?","a":"Point read."}],template_qs[3:16]),
  make_lesson("Design data models and partitioning (40-45%)","Access patterns, partition key, embed/reference, synthetic.","## Modeling\nEmbed vs reference; partition key; synthetic; anti-patterns.","https://learn.microsoft.com/en-us/azure/cosmos-db/partitioning-overview","MS Learn: Partitioning",26,["Select key for multi-tenant.","Compare embed vs reference."],[{"q":"Good partition key?","a":"High cardinality, even writes."}],template_qs[4:17]),
  make_lesson("Implement change feed (40-45%)","Processor vs pull, leases, versions, copy.","## Change feed\nProcessor manages leases; pull manual; versions include deletes.","https://learn.microsoft.com/en-us/azure/cosmos-db/change-feed","MS Learn: Change feed",22,["Create processor with lease.","Compare versions."],[{"q":"Processor vs pull?","a":"Processor manages state."}],template_qs[5:18]),
  make_lesson("AI-assisted tools (40-45%)","Agent Kit and recommendations.","## Agent Kit\nTemplates and AI-assisted scaffolding.","https://learn.microsoft.com/en-us/azure/cosmos-db/agent-kit","MS Learn: Agent Kit",16,["Generate model with Agent Kit."],[{"q":"Agent Kit purpose?","a":"Patterns and scaffolding."}],template_qs[6:19]),
  make_lesson("Implement security controls (30-35%)","RBAC, private endpoints, masking, encryption.","## Security\nAzure AD RBAC; private endpoints; masking; CMK.","https://learn.microsoft.com/en-us/azure/cosmos-db/database-security","MS Learn: Security",20,["Configure RBAC.","Set private endpoint."],[{"q":"Dynamic masking?","a":"Hide by role."}],template_qs[8:21]),
  make_lesson("Availability and recovery (30-35%)","Backups, multi-region, failover.","## Availability\nContinuous backup PITR; multi-region writes; failover.","https://learn.microsoft.com/en-us/azure/cosmos-db/high-availability","MS Learn: Availability",18,["Enable continuous backup.","Configure multi-region."],[{"q":"Automatic vs manual failover?","a":"Automatic on failure."}],template_qs[9:22]),
  make_lesson("Optimize performance (30-35%)","Query/index optimization, monitoring, alerts.","## Optimization\nIndex policy; RU metrics; Log Analytics alerts.","https://learn.microsoft.com/en-us/azure/cosmos-db/monitoring","MS Learn: Monitoring",20,["Analyze slow query.","Set RU alert."],[{"q":"Best efficiency metric?","a":"RU."}],template_qs[10:23]),
  make_lesson("Fleet management (30-35%)","Fleet throughput and analytics.","## Fleet\nCentral management and analytics.","https://learn.microsoft.com/en-us/azure/cosmos-db/fleet","MS Learn: Fleet",14,["Create fleet manager."],[{"q":"Fleet purpose?","a":"Central management."}],template_qs[11:24]),
  make_lesson("AI retrieval (20-25%)","Full-text, vector, hybrid, RAG.","## Retrieval\nDiskANN vector; hybrid BM25+vector; RAG.","https://learn.microsoft.com/en-us/azure/cosmos-db/vector-search","MS Learn: Vector",22,["Store embeddings; query vector."],[{"q":"Vector index?","a":"DiskANN."}],template_qs[12:25]),
  make_lesson("Agent memory (20-25%)","Durable memory, state, semantics.","## Memory\nSession partition; conversation; semantic.","https://learn.microsoft.com/en-us/azure/cosmos-db/agent-memory","MS Learn: Memory",18,["Design session container."],[{"q":"Conversation vs semantic?","a":"Raw vs summarized."}],template_qs[13:26]),
  make_lesson("Operational analytics (20-25%)","Fabric mirroring, T-SQL, Spark, connector.","## Analytics\nMirror to Fabric; T-SQL/Spark; Spark connector.","https://learn.microsoft.com/en-us/azure/cosmos-db/fabric-integration","MS Learn: Fabric",16,["Enable mirroring; query T-SQL."],[{"q":"Mirroring purpose?","a":"Copy JSON to Fabric."}],template_qs[14:27]),
]

modules = [
  {"title":"Design and develop database solutions (40-45%)","summary":"Resource models, operations, modeling, change feed, AI-assisted tools.","lessons":lessons[0:5]},
  {"title":"Secure, optimize, and deploy database solutions (30-35%)","summary":"Security controls, availability/recovery, performance optimization, fleet management.","lessons":lessons[5:9]},
  {"title":"Implement AI and analytics capabilities (20-25%)","summary":"AI retrieval, agent memory, and operational analytics on Cosmos DB.","lessons":lessons[9:12]},
]

course = {
  "exam":"DP-420","slug":"dp-420-azure-cosmos-db-developer-specialty","courseSlug":"dp-420",
  "source":"authored","title":"DP-420: Building AI Applications with Azure Cosmos DB",
  "summary":"Design, build, and optimize Azure Cosmos DB applications with data modeling, partitioning, SDK operations, security, recovery, performance, AI retrieval, agent memory, and Fabric analytics.",
  "description":"The DP-420 exam (updated to Azure Cosmos DB AI Developer Associate) covers designing/developing database solutions (40-45%), securing/optimizing/deploying (30-35%), and implementing AI/analytics (20-25%). Lessons cover consistency, throughput, queries, transactions, partitioning, change feed, RBAC, backup, vector search, RAG, agent memory, and Fabric integration.",
  "modules":modules
}
with open('seed/courses/dp-420.json','w') as f: json.dump(course, f, indent=2, ensure_ascii=False)
qtot = sum(len(l["questions"]) for m in modules for l in m["lessons"])
print("DP-420 questions:", qtot, "lessons:", sum(len(m["lessons"]) for m in modules))
# quick checks
pos = Counter(q["correct"] for m in modules for l in m["lessons"] for q in l["questions"])
diff = Counter(q["difficulty"] for m in modules for l in m["lessons"] for q in l["questions"])
print("Positions:", dict(pos))
print("Difficulty:", dict(diff))
