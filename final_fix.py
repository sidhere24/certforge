import json
with open('C:/CertForge/data/inbox/ITIL5-FDN.json') as f:
    data = json.load(f)
qs = data['questions']
# Trim to 40 by removing last 2
qs = qs[:40]
# Fix any remaining c==1 by swapping with index 2 (so c becomes 2) and adjusting option/reason arrays
for q in qs:
    if isinstance(q['c'], int) and q['c'] == 1:
        o = q['o']
        r = q['r']
        o[1], o[2] = o[2], o[1]
        r[1], r[2] = r[2], r[1]
        q['c'] = 2
        # Note: the explanation still refers to the same text content (now at index 2), which is fine.
# Verify
print('Count:', len(qs))
counts = {}
multis = [q for q in qs if isinstance(q['c'], list)]
print('Multi-response:', len(multis))
for q in qs:
    c = q['c']
    if isinstance(c, list):
        for i in c:
            counts[i] = counts.get(i, 0) + 1
    else:
        counts[c] = counts.get(c, 0) + 1
print('Spread:', counts)
with open('C:/CertForge/data/inbox/ITIL5-FDN.json', 'w') as f:
    json.dump(data, f, indent=2)
print('Saved.')
