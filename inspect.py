with open('C:/CertForge/data/inbox/ITIL5-FDN.json') as f:
    content = f.read()
print('Length chars:', len(content))
print('Exam occurrences:', content.count('"exam"'))
print('Questions array count:', content.count('"k"'))
