import json
from collections import Counter

with open(r'C:\CertForge\data\inbox\PMP.json') as f:
    data = json.load(f)

qs = data['questions']
# Trim to 40
qs = qs[:40]

# Adjust 5 questions with index 1 to index 3 by swapping options/reasons
changed = 0
for q in qs:
    if isinstance(q['c'], int) and q['c'] == 1 and changed < 5:
        q['o'][1], q['o'][3] = q['o'][3], q['o'][1]
        q['r'][1], q['r'][3] = q['r'][3], q['r'][1]
        q['c'] = 3
        changed += 1

# Convert last question (d3s5) to multi-response
last = qs[-1]
if last['k'] == 'PMP-d3s5':
    last['c'] = [0, 2]
    last['r'] = [
        "Correct: A delivered but unsustained change means the improvement work is incomplete; the task requires checking after handover.",
        "Wrong: Acceptance and closure confirm the deliverables, not that the organisational change has survived the handover.",
        "Correct: Checking whether the improvement is sustained is the final part of the task, and returning to the old process shows the gap.",
        "Wrong: Enforcement is one response, but the gap is the check that reveals the return, which must happen first."
    ]

final = {"exam":"PMP","slug":"pmi-project-management-professional","questions":qs}
with open(r'C:\CertForge\data\inbox\PMP.json', "w") as f:
    json.dump(final, f, indent=2, ensure_ascii=False)

with open(r'C:\CertForge\data\inbox\PMP.json') as f:
    data = json.load(f)
qs = data['questions']
print('Final count:', len(qs))
print('Single:', sum(1 for q in qs if isinstance(q['c'], int)))
print('Multi:', sum(1 for q in qs if isinstance(q['c'], list)))
keys = [q['k'] for q in qs]
print('Lessons:', sorted(set(keys)))
print('Per lesson:', dict(Counter(keys)))
single = [q['c'] for q in qs if isinstance(q['c'], int)]
print('Single spread:', dict(Counter(single)))
print('Max %:', max(Counter(single).values())/len(single)*100 if single else 0)
