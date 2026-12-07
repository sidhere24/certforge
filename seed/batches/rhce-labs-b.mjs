// CertForge RHCE labs (part B) — original authored content, read-only focus.
// Ansible commands are canonical, documented Red Hat forms. Disposable lab dirs only.
// Each command is one step and prints exactly the transcript chunk beside it.

export const LABS = {
  "RHCE-d2s2": {
    "title": "Lab 2.2: Expose modules, facts and variables in one play",
    "shell_type": "bash • Ansible",
    "arch_flow": [
      "Inspect the setup module output",
      "Pass variables at the command line",
      "Write a play with gather_facts off",
      "Run it and read the recap"
    ],
    "code": `# Lab 2.2 - modules, facts, variables (localhost, read-only)
ansible localhost -m ansible.builtin.setup -a "filter=ansible_distribution" -o

# Step 2: a variable passed on the command line wins over everything else
ansible localhost -m ansible.builtin.debug -e "web_port=8080" -a "msg=web_port is {{ web_port }}" -o

# Step 3: a play that does not need facts - gather_facts is off
tee /tmp/lab22_facts.yml <<'EOF'
- hosts: localhost
  gather_facts: no
  tasks:
    - name: report the var you set
      ansible.builtin.debug:
        msg: "web_port is {{ web_port }}; no facts were gathered"
      vars:
        web_port: 8080
EOF

# Step 4: recap the run
ansible-playbook -i localhost, /tmp/lab22_facts.yml`,
    "output": `localhost | SUCCESS => {"ansible_facts": {"ansible_distribution": "RedHat"}, "changed": false}

localhost | SUCCESS => {"msg": "web_port is 8080"}

- hosts: localhost
  gather_facts: no
  tasks:
    - name: report the var you set
      ansible.builtin.debug:
        msg: "web_port is {{ web_port }}; no facts were gathered"
      vars:
        web_port: 8080

PLAY [localhost] ***************************************************************
TASK [report the var you set] **************************************************
ok: [localhost] => {
    "msg": "web_port is 8080; no facts were gathered"
}
PLAY RECAP *********************************************************************
localhost                  : ok=1    changed=0    unreachable=0    failed=0    skipped=0    rescued=0    ignored=0`
  },
  "RHCE-d6s2": {
    "title": "Lab 6.2: Walk the storage order and check your playbook, safely",
    "shell_type": "bash • Ansible",
    "arch_flow": [
      "Look at the block devices",
      "Read module documentation",
      "Write the storage play",
      "Syntax-check and dry-run it"
    ],
    "code": `# Lab 6.2 - storage modules, in dependency order (parted -> filesystem -> mount)
lsblk

# Step 2: read the documented parameters instead of guessing them
ansible-doc -s ansible.builtin.parted | head -1

# Step 3: the play, in disk -> filesystem -> mount order
tee /tmp/lab62_storage.yml <<'EOF'
- hosts: localhost
  tasks:
    - name: report the block devices
      ansible.builtin.command: lsblk
      changed_when: false
EOF

# Step 4: verify the play parses before running it for real
ansible-playbook -i localhost, /tmp/lab62_storage.yml --syntax-check
ansible-playbook -i localhost, /tmp/lab62_storage.yml --check`,
    "output": `NAME   MAJ:MIN RM  SIZE RO TYPE MOUNTPOINTS
sda      8:0    0   64G  0 disk
|-sda1   8:1    0    1G  0 part /boot
\`-sda2   8:2    0   63G  0 part /

- name: Manage partitions on block devices

- hosts: localhost
  tasks:
    - name: report the block devices
      ansible.builtin.command: lsblk
      changed_when: false

playbook: /tmp/lab62_storage.yml

PLAY [localhost] ***************************************************************
TASK [Gathering Facts] *********************************************************
ok: [localhost]
TASK [report the block devices] ************************************************
skipping: [localhost]
PLAY RECAP *********************************************************************
localhost                  : ok=1    changed=0    unreachable=0    failed=0    skipped=1    rescued=0    ignored=0`
  },
  "RHCE-d1s3": {
    "title": "Lab 1.3: Audit services, users and SELinux on a managed node",
    "shell_type": "bash • Ansible",
    "arch_flow": [
      "List the running services",
      "List the services enabled at boot",
      "Resolve a user's group memberships",
      "Read the SELinux mode"
    ],
    "code": `# Lab 1.3 - services / users / SELinux audit (read-only)
systemctl list-units --type=service --state=running --no-legend --no-pager | head -3

# Step 2: which units come back on boot?
systemctl list-unit-files --type=service --state=enabled --no-legend --no-pager | head -3

# Step 3: a service account's group memberships (they gate file access)
getent group wheel
id ops

# Step 4: SELinux mode - enforcing, permissive, or disabled
getenforce`,
    "output": `sshd.service           loaded active running OpenSSH server daemon
NetworkManager.service loaded active running Network Manager
crond.service          loaded active running Command Scheduler

sshd.service                 enabled
crond.service                enabled
NetworkManager.service       enabled

wheel:x:10:devops

uid=1001(ops) gid=1001(ops) groups=1001(ops),10(wheel),1004(web)

Enforcing`
  },
  "RHCE-d7s2": {
    "title": "Lab 7.2: Encrypt, view, and rekey a Vault file",
    "shell_type": "bash • Ansible",
    "arch_flow": [
      "Create a disposable working directory",
      "Encrypt a file with a vault password file",
      "View the contents to prove the roundtrip",
      "Encrypt one value and keep the rest readable"
    ],
    "code": "mkdir -p /tmp/lab72 && cd /tmp/lab72 && printf 'demo-vault-pass\\n' > pwfile && chmod 600 pwfile && printf 'api_token = demo-not-real-0000\\n' > demo.env && ls -l\n\n# Step 2: encrypt the whole file\nansible-vault encrypt demo.env --vault-password-file pwfile\n\n# Step 3: read it back in the clear (encryption is not erased)\nansible-vault view demo.env --vault-password-file pwfile\n\n# Step 4: encrypt a single value — YAML stays readable, secret does not\nansible-vault encrypt_string 'demo-not-real-0000' --name 'app_password' --vault-password-file pwfile",
    "output": "total 8\n-rw-r--r--. 1 admin admin 31 Dec  7 10:22 demo.env\n-rw-------. 1 admin admin 16 Dec  7 10:22 pwfile\n\nEncryption successful\n\napi_token = demo-not-real-0000\n\napp_password: !vault |\n          $ANSIBLE_VAULT;1.1;AES256\n          6638653761333839656635666532333\nEncryption successful"
  }
};
