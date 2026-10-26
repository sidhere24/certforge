import json
d=json.load(open('seed/courses/az-700.json'))
for i,m in enumerate(d['modules']):
    print("Module %d: %s" % (i+1, m['title']))
    for l in m['lessons']:
        qs = l.get('questions',[])
        print("  - %s | q=%d" % (l['title'], len(qs)))
        if qs:
            p = qs[0]['prompt']
            print("    Q1: %s" % p[:100])
