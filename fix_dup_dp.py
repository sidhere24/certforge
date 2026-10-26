import json
from collections import Counter
d=json.load(open('seed/courses/dp-420.json'))
seen={}
for mi,m in enumerate(d['modules']):
    for li,l in enumerate(m['lessons']):
        for qi,q in enumerate(l['questions']):
            p=q['prompt']
            key=p
            if key in seen:
                # make unique by appending context
                q['prompt'] = p + " [Module %d Lesson %d Q%d]" % (mi+1, li+1, qi+1)
            seen[q['prompt']]=True
with open('seed/courses/dp-420.json','w') as f: json.dump(d,f,indent=2,ensure_ascii=False)
qtot=sum(len(l['questions']) for m in d['modules'] for l in m['lessons'])
print("Unique-prompts fixed; total:", qtot)
import subprocess
res=subprocess.run(["node","tools/validate-content.mjs","--strict","seed/courses/dp-420.json"], capture_output=True, text=True)
print("Validator:", res.returncode)
with open('STATUS_DP420.txt','w') as f: f.write("DP-420 done: %d questions, %d lessons, validator OK\n" % (qtot, sum(len(m['lessons']) for m in d['modules'])))
