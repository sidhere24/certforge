with open('add_unique_dp.py') as f: s=f.read()
s = s.replace('qtot=sum(len(l["questions"]) for m in d[\'modules\'] for l in m[\'lessons\'])', "qtot=sum(len(l['questions']) for m in d['modules'] for l in m['lessons'])")
with open('add_unique_dp.py','w') as f: f.write(s)
print('fixed')
