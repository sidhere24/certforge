import json
from collections import Counter
d=json.load(open('seed/courses/dp-420.json'))
# Rebalance by rotating correct positions deterministically across all questions
idx=0
for mi,m in enumerate(d['modules']):
    for li,l in enumerate(m['lessons']):
        for qi,q in enumerate(l['questions']):
            desired = idx % 4
            current = q['correct']
            if current != desired:
                opts=list(q['options']); reasons=list(q['optionReasons'])
                opts[current], opts[desired] = opts[desired], opts[current]
                reasons[current], reasons[desired] = reasons[desired], reasons[current]
                q['options']=opts; q['optionReasons']=reasons; q['correct']=desired
            idx+=1
c=Counter(q['correct'] for m in d['modules'] for l in m['lessons'] for q in l['questions'])
print("Balanced:", dict(c), "total", sum(c.values()))
with open('seed/courses/dp-420.json','w') as f: json.dump(d,f,indent=2,ensure_ascii=False)
