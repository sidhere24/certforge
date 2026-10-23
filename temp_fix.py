import json
with open('C:/CertForge/data/inbox/ITIL5-FDN.json') as f:
    data = json.load(f)
qs = data['questions']
# Trim to first 40
qs = qs[:40]

def swap_options(q, idx1, idx2):
    o = q['o']
    r = q['r']
    o[idx1], o[idx2] = o[idx2], o[idx1]
    r[idx1], r[idx2] = r[idx2], r[idx1]

# Rotate selected questions where c==1 to other indices for spread balance
# We'll rotate based on k and order
for q in qs:
    if q['k'] == 'ITIL5-FDN-d1s1' and q['c'] == 1:
        swap_options(q, 1, 2)
        q['c'] = 2
    if q['k'] == 'ITIL5-FDN-d2s1' and q['c'] == 1:
        # First occurrence (holistic approach) - rotate to 3
        swap_options(q, 1, 3)
        q['c'] = 3
    if q['k'] == 'ITIL5-FDN-d2s2' and q['c'] == 1:
        # First d2s2 - rotate to 0
        swap_options(q, 1, 0)
        q['c'] = 0
    if q['k'] == 'ITIL5-FDN-d3s2' and q['c'] == 1:
        # d3s2 design - rotate to 0
        swap_options(q, 1, 0)
        q['c'] = 0
    if q['k'] == 'ITIL5-FDN-d4s2' and q['c'] == 1:
        # d4s2 second one? Let's rotate any remaining c==1 for d4s2. Actually let's target d4s2 that is c==1.
        pass
    if q['k'] == 'ITIL5-FDN-d3s1' and q['c'] == 1:
        swap_options(q, 1, 3)
        q['c'] = 3

# After rotation, check any remaining c==1 and rotate them to 0 or 3 if possible.
remaining = [q for q in qs if isinstance(q['c'], int) and q['c'] == 1]
print('Remaining c==1:', len(remaining), [q['k'] for q in remaining])
# Rotate remaining to target 3 for diversity
for q in remaining:
    swap_options(q, 1, 3)
    q['c'] = 3

# Count spread
counts = {}
for q in qs:
    c = q['c']
    if isinstance(c, list):
        for idx in c:
            counts[idx] = counts.get(idx, 0) + 1
    else:
        counts[c] = counts.get(c, 0) + 1
print('Spread:', counts)
print('Total questions:', len(qs))

# Write back
with open('C:/CertForge/data/inbox/ITIL5-FDN.json', 'w') as f:
    json.dump(data, f, indent=2)
