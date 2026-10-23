import json
with open(r'C:\CertForge\data\inbox\PE-PRINCE2-PRAC.json') as f:
    data = json.load(f)
count = {}
for q in data['questions']:
    k = str(q['c'])
    count[k] = count.get(k, 0) + 1
print('Count:', len(data['questions']))
print('Spread:', count)
for k in sorted(count, key=lambda x: int(x) if x.isdigit() else x):
    print(k, count[k], '->', count[k]/len(data['questions'])*100, '%')
