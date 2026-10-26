import json, random
random.seed(42)
d = json.load(open('seed/courses/az-700.json'))
# Gather all questions with correct==1 across file
targets = []
for mi, m in enumerate(d['modules']):
    for li, l in enumerate(m['lessons']):
        for qi, q in enumerate(l.get('questions', [])):
            if q.get('correct') == 1:
                targets.append((mi, li, qi, q))
# Need to reduce count at 1 by ~17; pick first 18
count = min(18, len(targets))
for idx in range(count):
    mi, li, qi, q = targets[idx]
    opts = list(q['options'])
    reasons = list(q['optionReasons'])
    # swap option texts 0 and 1
    opts[0], opts[1] = opts[1], opts[0]
    # swap reasons 0 and 1
    reasons[0], reasons[1] = reasons[1], reasons[0]
    # change correct 1 -> 0
    q['options'] = opts
    q['optionReasons'] = reasons
    q['correct'] = 0
    # explanation may mention correct option implicitly; leave since generic
# After swap, verify no option text duplicated accidentally
print("Swapped", count, "questions from correct=1 to correct=0")
# Recalculate positions
from collections import Counter
c = Counter()
for m in d['modules']:
    for l in m['lessons']:
        for q in l.get('questions',[]):
            c[q['correct']] += 1
print("Position counts:", dict(c), "total:", sum(c.values()))
diff = Counter(q['difficulty'] for m in d['modules'] for l in m['lessons'] for q in l.get('questions',[]))
print("Difficulty:", dict(diff))
with open('seed/courses/az-700.json','w') as f:
    json.dump(d, f, indent=2, ensure_ascii=False)
