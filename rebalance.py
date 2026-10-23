import json
with open(r'C:\CertForge\data\inbox\ISC2-ISSAP.json', 'r', encoding='utf-8') as f:
    data = json.load(f)
questions = data['questions']
# Fix multi-response format first
for q in questions:
    if 'correctIndices' in q:
        q['c'] = q['correctIndices']
        del q['correctIndices']
# Remove last 2 to get 40
questions = questions[:40]
# Now manually set spread. We have 40 questions. Target: 10 each for 0,1,2,3.
# Let's find the indices of questions with each c value.
for i in range(len(questions)):
    q = questions[i]
    print(i, q['k'], 'c=', q['c'], 'o=', [o[:30] for o in q['o']])
