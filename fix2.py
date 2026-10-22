import json
with open('C:\\CertForge\\data\\inbox\\CT-DATASYS-PLUS.json') as f:
    data = json.load(f)
q = data['questions']
q[22] = {
    "k":"CT-DATASYS-PLUS-d5s1",
    "p":"A database grows from 200 GB to 900 GB in two years, and the team must decide what storage to purchase before the next growth cycle. Which maintenance activity produces that decision, and what does it forecast?",
    "o":["Performance tuning, which improves the speed of the slowest statements","Capacity planning, which forecasts the growth of the data and the resources needed","Data masking, which protects sensitive values in non-production copies","Schema validation, which compares the tables against the agreed design"],
    "c":1,
    "d":2,
    "e":"Capacity planning forecasts how the data volume and resource requirements will grow, which is what a purchase decision needs. Tuning, masking and validation address the current workload, not the projected demand.",
    "r":["Wrong: Tuning improves the current workload speed and does not forecast future storage demand.","Correct: Capacity planning forecasts growth and provides the basis for the storage purchase decision.","Wrong: Masking protects values in copies and says nothing about how much storage is needed.","Wrong: Schema validation compares the design with the model and does not produce a growth forecast."],
    "s":"https://www.comptia.org/en-us/certifications/datasys/v2/"
}
with open('C:\\CertForge\\data\\inbox\\CT-DATASYS-PLUS.json','w') as f:
    json.dump(data, f, indent=2)

multis = [q for q in data['questions'] if isinstance(q['c'], list)]
print('Count:', len(data['questions']))
print('Lessons:', len({q['k'] for q in data['questions']}), sorted({q['k'] for q in data['questions']}))
print('Multi:', len(multis), [q['k'] for q in multis])
answers = [q['c'] for q in data['questions'] if not isinstance(q['c'], list)]
from collections import Counter
print('Single spread:', Counter(answers))
