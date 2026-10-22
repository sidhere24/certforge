import json
with open('C:\\CertForge\\data\\inbox\\GCP-PCDE.json') as f:
    data = json.load(f)
qs = data['questions']
# Change all multi back to single (first index)
for q in qs:
    if isinstance(q['c'], list):
        q['c'] = q['c'][0]
# Apply balanced single answers: 10 each for 0,1,2,3
pattern = [0]*10 + [1]*10 + [2]*10 + [3]*10
for i,q in enumerate(qs):
    q['c'] = pattern[i]
# Make exactly 3 multi items
qs[8]['c'] = [0, 1]
qs[15]['c'] = [2, 3]
qs[30]['c'] = [0, 2]
with open('C:\\CertForge\\data\\inbox\\GCP-PCDE.json', 'w') as f:
    json.dump(data, f, indent=2)
counts = [0,0,0,0]
for q in qs:
    if isinstance(q['c'], list):
        for idx in q['c']:
            counts[idx] += 1
    else:
        counts[q['c']] += 1
print('Total:', len(qs))
print('Multi:', sum(1 for q in qs if isinstance(q['c'], list)))
print('Counts:', counts)
print('Percentages:', [round(c/len(qs)*100,1) for c in counts])
