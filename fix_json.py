import json
with open(r'C:\CertForge\data\inbox\ISC2-ISSAP.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

questions = data['questions']
print("Before:", len(questions))
for i, q in enumerate(questions):
    has_ci = 'correctIndices' in q
    print(i, q['k'], 'c=', q['c'], 'correctIndices?', has_ci)
