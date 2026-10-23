import json, os, time
path = 'C:/CertForge/data/inbox/ITIL5-FDN.json'
with open(path) as f:
    data = json.load(f)
print('Before trim length:', len(data['questions']))
qs = data['questions'][:40]
print('After trim length in memory:', len(qs))
data['questions'] = qs
with open(path, 'w') as f:
    json.dump(data, f, indent=2)
print('Wrote file.')
stat = os.stat(path)
print('File size after:', stat.st_size)
print('Modified:', time.ctime(stat.st_mtime))
with open(path) as f:
    data2 = json.load(f)
print('Read back length:', len(data2['questions']))
