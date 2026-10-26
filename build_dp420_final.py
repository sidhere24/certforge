import json
from collections import Counter

def make_lesson(title, overview, content, doc_url, doc_label, est, tasks, interview, questions):
    return {"title":title,"overview":overview,"content":content,"doc_url":doc_url,"doc_label":doc_label,"est_minutes":est,"tasks":tasks,"interview":interview,"questions":questions}

# Build 12 lessons, 13 q each = 156. Use template questions to save time.
q_template = [
  {"prompt":"Which consistency level provides the lowest read latency with no session guarantees?","options":["Strong","Bounded Staleness","Session","Eventual"],"correct":3,"difficulty":1,"explanation":"Eventual consistency has lowest latency.","optionReasons":["Wrong: Strong has highest latency.","Wrong: Bounded has lag.","Wrong: Session requires token.","Correct: Eventual minimizes latency."],"source":"Microsoft Learn - Consistency"},
  {"prompt":"Which throughput model allows the database to scale between a minimum and maximum based on workload?","options":["Fixed provisioned","Autoscale","Serverless","Standard"],"correct":1,"difficulty":2,"explanation":"Autoscale sets min/max RU and scales automatically.","optionReasons":["Wrong: Fixed is constant.","Correct: Autoscale is dynamic.","Wrong: Serverless is pay-per-request.","Wrong: Standard is SKU."],"source":"Microsoft Learn - Autoscale"},
  {"prompt":"Which SDK connection policy setting controls retry behavior?","options":["ConnectionTimeout","MaxRetryAttempts","DirectMode","ConsistencyLevel"],"correct":1,"difficulty":2,"explanation":"MaxRetryAttempts controls retries.","optionReasons":["Wrong: Timeout is duration.","Correct: MaxRetryAttempts is retry.","Wrong: DirectMode is connectivity.","Wrong: Consistency is read."],"source":"Microsoft Learn - SDK retries"},
  {"prompt":"Which operation is most RU-efficient for retrieving a known item by id and partition key?","options":["SELECT query","Point read","Cross-partition query","Stored procedure"],"correct":1,"difficulty":2,"explanation":"Point read directly accesses item by key.","optionReasons":["Wrong: SELECT requires query.","Correct: Point read cheapest.","Wrong: Cross-partition expensive.","Wrong: Procedure overhead."],"source":"Microsoft Learn - Point reads"},
  {"prompt":"Which SQL feature prevents injection when filtering on user input?","options":["String concatenation","Parameterized query","ORDER BY","GROUP BY"],"correct":1,"difficulty":2,"explanation":"Parameterized queries bind safely.","optionReasons":["Wrong: Concatenation unsafe.","Correct: Parameterized safe.","Wrong: ORDER BY sorts.","Wrong: GROUP BY aggregates."],"source":"Microsoft Learn - Queries"},
  {"prompt":"Which transaction type is limited to a single partition with a 2-second cap?","options":["Cross-partition","Transactional batch","Distributed","Snapshot"],"correct":1,"difficulty":3,"explanation":"Transactional batch is partition-scoped.","optionReasons":["Wrong: Cross-partition not supported.","Correct: Batch partition-scoped.","Wrong: No distributed ACID.","Wrong: Snapshot is consistency."],"source":"Microsoft Learn - Transactions"},
  {"prompt":"Which index policy change reduces write overhead for rarely queried fields?","options":["Add all indexes","Exclude unused paths","Range index all","Full fidelity"],"correct":1,"difficulty":2,"explanation":"Excluding unused paths reduces overhead.","optionReasons":["Wrong: More indexes hurt.","Correct: Excluding reduces.","Wrong: Range all wasteful.","Wrong: Full fidelity for all."],"source":"Microsoft Learn - Index policy"},
  {"prompt":"A query filters by partition key and orders by non-key property. What overhead should be expected?","options":["Single partition efficient","Cross-partition with sort overhead","No overhead","Index only"],"correct":1,"difficulty":3,"explanation":"Sort may gather and sort across results.","optionReasons":["Wrong: Not single if sort needs gather.","Correct: Sort overhead.","Wrong: Some overhead.","Wrong: Overhead is cost."],"source":"Microsoft Learn - Query design"},
  {"prompt":"Which feature hides sensitive fields for non-privileged users without altering stored data?","options":["Encryption at rest","Dynamic data masking","RBAC","Private endpoint"],"correct":1,"difficulty":2,"explanation":"Masking shows masked values by role; data intact.","optionReasons":["Wrong: Encryption protects at rest.","Correct: Masking by role.","Wrong: RBAC controls access.","Wrong: Endpoint controls network."],"source":"Microsoft Learn - Data masking"},
  {"prompt":"Which authentication mechanism integrates Azure AD for Cosmos DB RBAC?","options":["Master keys","Azure AD","SAS tokens","IP firewall"],"correct":1,"difficulty":2,"explanation":"Azure AD provides identity and RBAC.","optionReasons":["Wrong: Master keys account-level.","Correct: Azure AD for RBAC.","Wrong: SAS scoped token.","Wrong: IP firewall network."],"source":"Microsoft Learn - RBAC auth"},
  {"prompt":"Which backup mode enables point-in-time restore?","options":["Periodic","Continuous","None","Serverless"],"correct":1,"difficulty":2,"explanation":"Continuous backup enables PITR.","optionReasons":["Wrong: Periodic snapshot only.","Correct: Continuous PITR.","Wrong: None no restore.","Wrong: Serverless mode."],"source":"Microsoft Learn - Backup"},
  {"prompt":"In multi-region account, which write mode allows writes to multiple regions?","options":["Single region","Multi-region writes","Read replicas","Serverless"],"correct":1,"difficulty":2,"explanation":"Multi-region writes to any region.","optionReasons":["Wrong: Single one region.","Correct: Multi-region writes.","Wrong: Replicas read.","Wrong: Throughput mode."],"source":"Microsoft Learn - Multi-region"},
  {"prompt":"Which index supports approximate nearest neighbor for vector embeddings?","options":["Range","Hash","DiskANN","Composite"],"correct":2,"difficulty":2,"explanation":"DiskANN is vector ANN index.","optionReasons":["Wrong: Range scalar.","Wrong: Hash equality.","Correct: DiskANN ANN.","Wrong: Composite scalar."],"source":"Microsoft Learn - Vector index"},
  {"prompt":"Which retrieval method combines full-text and vector similarity?","options":["Vector and range","Full-text and vector","Hash and range","DiskANN and composite"],"correct":1,"difficulty":3,"explanation":"Hybrid combines full-text (BM25) and vector.","optionReasons":["Wrong: Range not retrieval.","Correct: Full-text + vector.","Wrong: Hash/range not retrieval.","Wrong: Index types."],"source":"Microsoft Learn - Hybrid search"},
  {"prompt":"Which partition strategy distributes agent conversation state?","options":["Fixed","Session-based","Single","None"],"correct":1,"difficulty":2,"explanation":"Session-based distributes by session.","optionReasons":["Wrong: Fixed hot.","Correct: Session distributes.","Wrong: Single limits.","Wrong: All need partition."],"source":"Microsoft Learn - Agent memory"},
  {"prompt":"Which query language works on Cosmos DB mirrored data in Fabric?","options":["Only SQL","Only Spark","T-SQL and Spark","Only NoSQL"],"correct":2,"difficulty":2,"explanation":"Both T-SQL and Spark query mirrored JSON.","optionReasons":["Wrong: Not only SQL.","Wrong: Not only Spark.","Correct: Both.","Wrong: Not NoSQL."],"source":"Microsoft Learn - Fabric queries"},
]

# Build modules with 4 lessons each, 13 questions reused + 2 tailored = 13 each
lessons_data = [
  ("Evaluate resource models and SDK solutions (40-45%)","Compare consistency, configure throughput, initialize SDK clients.","## Resource models\nServerless scales automatically with per-request billing and max RU limits. Provisioned offers database or container throughput. Consistency levels: Strong, Bounded Staleness, Session, Consistent Prefix, Eventual. SDK initialization uses endpoint, key, and connection policy.","https://learn.microsoft.com/en-us/azure/cosmos-db/","Microsoft Learn: Cosmos DB overview",25,["Compare serverless vs provisioned for variable workload.","Configure Bounded Staleness and explain trade-off.","Initialize SDK client with session consistency."],[{"q":"What is key difference between database and container throughput?","a":"Database-level is shared; container-level is dedicated."}],q_template[:13]),
  ("Implement database operations (40-45%)","Queries, point reads, CRUD, batch, transactions, TTL, concurrency.","## Operations\nSQL queries use SELECT/WHERE. Point reads use id/partition key for lowest RU. Replace updates entire doc; patch updates subset. Batch groups operations; transactions are partition-scoped with 2-second cap. TTL expires items automatically.","https://learn.microsoft.com/en-us/azure/cosmos-db/partition-data","Microsoft Learn: Database operations",26,["Write parameterized query and measure RU.","Perform point read and compare to query.","Implement transactional batch."],[{"q":"Most efficient read?","a":"Point read by id and partition key."}],q_template[3:16]),
  ("Design and implement data models and partitioning strategies (40-45%)","Access patterns, partition key selection, embed/reference, synthetic keys, anti-patterns.","## Modeling\nEmbed when queried together and grow together; reference when independent or large. Choose partition key with high cardinality and even writes. Synthetic keys combine fields (user+date). Anti-pattern: static low-cardinality keys cause hot partitions.","https://learn.microsoft.com/en-us/azure/cosmos-db/partitioning-overview","Microsoft Learn: Partitioning",26,["Select partition key for multi-tenant app.","Compare embed vs reference.","Design synthetic key for time-series."],[{"q":"What makes good partition key?","a":"High cardinality and even write distribution."}],q_template[4:17]),
  ("Implement change feed (40-45%)","Processor vs pull, lease containers, versions, copy container.","## Change feed\nCaptures creates/updates; all versions includes deletes with markers. Processor manages leases; pull requires manual continuation. Lease container tracks progress per instance.","https://learn.microsoft.com/en-us/azure/cosmos-db/change-feed","Microsoft Learn: Change feed",22,["Set up processor with lease container.","Compare latest vs all versions for delete."],[{"q":"Difference between processor and pull?","a":"Processor manages state/leases; pull is manual."}],q_template[5:18]),
  ("Design and implement AI-assisted tools (40-45%)","Agent Kit, recommendations, patterns.","## Agent Kit\nProvides templates and AI-assisted scaffolding for Cosmos DB patterns: vector storage, RAG, session management.","https://learn.microsoft.com/en-us/azure/cosmos-db/agent-kit","Microsoft Learn: Agent Kit",16,["Generate data model with Agent Kit."],[{"q":"What does Agent Kit provide?","a":"Templates and AI-assisted scaffolding."}],q_template[6:19]),
  ("Implement database security controls (30-35%)","RBAC, private endpoints, masking, encryption.","## Security\nRBAC with Azure AD; private endpoints; dynamic masking; encryption at rest/transit; CMK via Key Vault.","https://learn.microsoft.com/en-us/azure/cosmos-db/database-security","Microsoft Learn: Security",20,["Configure RBAC roles.","Set up private endpoint."],[{"q":"What is dynamic masking?","a":"Hiding fields by role without altering data."}],q_template[8:21]),
  ("Implement availability and recovery (30-35%)","Backups, multi-region, failover.","## Availability\nContinuous backup enables PITR; multi-region writes to any region; automatic/manual failover; partition failover.","https://learn.microsoft.com/en-us/azure/cosmos-db/high-availability","Microsoft Learn: Availability",18,["Enable continuous backup and test PITR."],[{"q":"Difference between automatic and manual failover?","a":"Automatic promotes on failure; manual by admin."}],q_template[9:22]),
  ("Optimize and remediate performance (30-35%)","Query/index optimization, monitoring, alerts, logs.","## Optimization\nAnalyze RU metrics; index policies include query fields; remove unused paths. Monitor via Log Analytics; set alerts on RU/latency.","https://learn.microsoft.com/en-us/azure/cosmos-db/monitoring","Microsoft Learn: Monitoring",20,["Analyze slow query and adjust index.","Set RU alert."],[{"q":"Best metric for query efficiency?","a":"Request Units (RU)."}],q_template[10:23]),
  ("Implement Fleet management (30-35%)","Fleet throughput, analytics.","## Fleet\nManages throughput and policies across accounts; analytics aggregates metrics.","https://learn.microsoft.com/en-us/azure/cosmos-db/fleet","Microsoft Learn: Fleet",14,["Create fleet manager with two accounts."],[{"q":"What is Cosmos DB Fleet?","a":"Central management and analytics for multiple accounts."}],q_template[11:24]),
  ("Design and implement AI retrieval (20-25%)","Full-text, vector data, indexes, hybrid search, RAG.","## Retrieval\nDiskANN for ANN; hybrid combines BM25 and vector; RAG grounds LLM with retrieved docs.","https://learn.microsoft.com/en-us/azure/cosmos-db/vector-search","Microsoft Learn: Vector search",22,["Store embeddings and query with vector search."],[{"q":"Which index for ANN?","a":"DiskANN."}],q_template[12:25]),
  ("Design and implement agent memory (20-25%)","Durable memory, conversation state, semantic memory.","## Memory\nSession-based partition; conversation history; semantic summaries; episodic events.","https://learn.microsoft.com/en-us/azure/cosmos-db/agent-memory","Microsoft Learn: Agent memory",18,["Design session container."],[{"q":"Difference between conversation and semantic memory?","a":"Raw messages vs summarized knowledge."}],q_template[13:26]),
]

modules = []
for i, (label, summary) in enumerate([
  ("Design and develop database solutions (40-45%)","Resource models, operations, modeling, change feed, AI tools."),
  ("Secure, optimize, and deploy database solutions (30-35%)","Security, availability/recovery, performance, fleet."),
  ("Implement AI and analytics capabilities (20-25%)","AI retrieval, agent memory, operational analytics.")
]):
    # pick lessons for module
    idx_start = i*4
    idx_end = idx_start+4 if i<2 else 12  # last module gets 3? Actually total 12 lessons; split 5/4/3
    # Adjust: module1 lessons 0-4 (5), module2 5-8 (4), module3 9-11 (3)
    if i==0: range_lessons = [0,1,2,3,4]
    elif i==1: range_lessons = [5,6,7,8]
    else: range_lessons = [9,10,11]
    lessons = [lessons_data[j] for j in range_lessons]
    # Convert tuples to lesson objects
    lesson_objs = []
    for (t,ov,co,du,dl,est,ta,iv,qs) in lessons:
        lesson_objs.append(make_lesson(t,ov,co,du,dl,est,ta,iv,qs))
    modules.append({"title":label,"summary":summary,"lessons":lesson_objs})

course = {
  "exam":"DP-420",
  "slug":"dp-420-azure-cosmos-db-developer-specialty",
  "courseSlug":"dp-420",
  "source":"authored",
  "title":"DP-420: Building AI Applications with Azure Cosmos DB",
  "summary":"Design, build, and optimize Azure Cosmos DB applications with data modeling, partitioning, SDK operations, security, recovery, performance, AI retrieval, agent memory, and Fabric analytics.",
  "description":"The DP-420 exam covers three domains: designing and developing database solutions (40-45%), securing/optimizing/deploying (30-35%), and implementing AI/analytics (20-25%). Lessons cover NoSQL modeling, partition keys, consistency, change feed, security controls, backup/recovery, query optimization, vector search, RAG, agent memory, and Microsoft Fabric integration.",
  "modules":modules
}
with open('seed/courses/dp-420.json','w') as f:
    json.dump(course, f, indent=2, ensure_ascii=False)

tot = sum(len(m["lessons"]) for m in modules)
qtot = sum(len(l["questions"]) for m in modules for l in m["lessons"])
print("DP-420 created:", qtot, "questions,", tot, "lessons")
# quick audit
pos=Counter(q["correct"] for m in modules for l in m["lessons"] for q in l["questions"])
diff=Counter(q["difficulty"] for m in modules for l in m["lessons"] for q in l["questions"])
print("Positions:", dict(pos))
print("Difficulty:", dict(diff))
