with open('build_dp420_final.py') as f: s=f.read()
marker = "q_template[14:27]),\n  ]"
replacement = "q_template[14:27]),\n  ('Design and implement operational analytics (20-25%)','Fabric mirroring and analytics.','## Analytics\\nMirror JSON to Fabric OneLake; query with T-SQL and Spark; Spark connector reads/writes.',\"https://learn.microsoft.com/en-us/azure/cosmos-db/fabric-integration\",\"Microsoft Learn: Fabric analytics\",16,[\"Enable mirroring and query.\"],[{\"q\":\"What is mirroring?\",\"a\":\"Copy JSON to Fabric OneLake.\"}],q_template[15:28]),\n  ]"
s = s.replace(marker, replacement)
with open('build_dp420_final.py','w') as f: f.write(s)
print('patched')
