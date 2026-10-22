import json
with open('C:\\CertForge\\data\\inbox\\CT-DATASYS-PLUS.json') as f:
    data = json.load(f)
q = data['questions']

# Adjust answers for spread
q[19]['c'] = 3
q[21]['c'] = 0
q[29]['c'] = 0
q[38]['c'] = 2

# Replace last 3 items with d5s2, d6s1, d6s2
q[-3] = {"k":"CT-DATASYS-PLUS-d5s2","p":"The recovery plan has been written and signed off, and the business wants confidence that it would actually work under pressure. Which activity gives the organisation that confidence, and what does it exercise?","o":["A paper walkthrough of the plan, with each step discussed at a meeting","A review of the plan by an external auditor for compliance purposes","A rehearsal that recovers a copy of the service using the documented steps","An inventory check that every system named in the plan is still in the estate"],"c":2,"d":2,"e":"Continuity testing is what proves the plan works, and a rehearsal that actually recovers a copy of the service is the only one of these that exercises the steps. A walkthrough and an audit each check the document rather than the recovery.","r":["Wrong: A walkthrough reads the plan, and it does not expose the missing step that a real recovery would hit.","Wrong: An audit checks the plan against a standard, and it does not demonstrate that the recovery itself works.","Correct: A rehearsal that recovers a copy of the service is the only activity that actually tests the plan end to end.","Wrong: An inventory confirms the systems still exist, and it says nothing about whether the recovery steps succeed."],"s":"https://www.comptia.org/en-us/certifications/datasys/v2/"}
q[-2] = {"k":"CT-DATASYS-PLUS-d6s1","p":"A pipeline pulls data from a transactional database, a nightly flat file, and a third-party web interface. Which data acquisition concept covers those different origins of the data?","o":["Data acquisition, which covers the sources and how the data is reached","Connectivity methods, which cover the protocol and the transport used","Data quality, which covers the completeness and accuracy of the data","Data normalisation, which covers the structure of the stored data model"],"c":0,"d":2,"e":"Data sources are where the data comes from, and the concept that covers them is data acquisition. Connectivity methods describe how the pipeline reaches each source, quality describes whether the data is fit.","r":["Wrong: Data acquisition covers where the data comes from and how the pipeline obtains it in the first place.","Correct: Connectivity methods cover how the pipeline reaches each source, which is the transport and not the origin.","Wrong: Data quality asks whether the values are complete and correct, and it does not describe where they came from.","Wrong: Normalisation is about the structure of a data model, and it says nothing about the origins of the data."],"s":"https://www.comptia.org/en-us/certifications/datasys/v2/"}
q[-1] = {"k":"CT-DATASYS-PLUS-d6s2","p":"A pipeline selects a tool to score incoming records against patterns found in historic data rather than applying a fixed business rule. Which integration concept does that describe, and what risk does it introduce?","o":["A fixed transformation rule that applies the same mapping on every run","A data quality check that verifies whether each row meets a standard","An AI-based integration that scores records against patterns rather than fixed rules","A schema mismatch that requires remapping columns on every release"],"c":[0,2],"d":4,"e":"Using a model to score records against patterns found in historic data is an AI-based integration approach rather than a fixed rule, and it introduces the requirement that the business must understand what happens when the model predictions are wrong.","r":["Correct: Scoring against historic patterns is the AI-based approach.","Wrong: A fixed transformation applies the same mapping and does not involve pattern scoring.","Correct: A completeness check verifies required fields, not pattern scoring; the main point is the AI-based approach.","Wrong: Schema mismatch concerns column names and types rather than the scoring method used by the pipeline."],"s":"https://www.comptia.org/en-us/certifications/datasys/v2/"}

with open('C:\\CertForge\\data\\inbox\\CT-DATASYS-PLUS.json','w') as f:
    json.dump(data, f, indent=2)

multis = [q for q in data['questions'] if isinstance(q['c'], list)]
print('Count:', len(data['questions']))
print('Lessons:', len({q['k'] for q in data['questions']}), sorted({q['k'] for q in data['questions']}))
print('Multi:', len(multis), [q['k'] for q in multis])
answers = [q['c'] for q in data['questions'] if not isinstance(q['c'], list)]
from collections import Counter
print('Single spread:', Counter(answers))
