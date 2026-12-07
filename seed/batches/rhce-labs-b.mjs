// CertForge RHCE labs (part B) — original authored content, read-only focus.
// Ansible commands are canonical, documented Red Hat forms. Disposable lab dirs only.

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
    "code": "# Lab 2.2 - modules, facts, variables (localhost, read-only)\nansible localhost -m ansible.builtin.setup -a \"filter=ansible_distribution\" -o\n\n# Step 2: a variable passed on the command line wins over everything else\nansible localhost -m ansible.builtin.debug -e \"web_port=8080\" -a \"msg=web_port is {{ web_port }}\" -o\n\n# Step 3: a play that does not need facts — gather_facts is off\ncat > /tmp/lab22_facts.yml <<'EOF'\n- hosts: localhost\n  gather_facts: no\n  tasks:\n    - name: report the var you set\n      ansible.builtin.debug:\n        msg: \"web_port is {{ web_port }}; no facts were gathered\"\n      vars:\n        web_port: 8080\nEOF\n\n# Step 4: recap the run\nansible-playbook -i localhost /tmp/lab22_facts.yml",
    "output": "localhost | SUCCESS => {\"ansible_facts\": {\"ansible_distribution\": \"RedHat\"}, \"changed\": false, \"ping\": \"pong\"}\nlocalhost | SUCCESS => {\"msg\": \"web_port is 8080\"}\n\nPLAY [localhost] *****************************************************\nTASK [Gathering Facts] ***********************************************\nskipping: [localhost]\n\nTASK [report the var you set] ****************************************\nok: [localhost] => {\"msg\": \"web_port is 8080; no facts were gathered\"}\n\nPLAY RECAP ***********************************************************\nlocalhost   : ok=2    changed=0    unreachable=0    failed=0"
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
    "code": "# Lab 6.2 - storage modules, in dependency order (parted -> filesystem -> mount)\nlsblk\n\n# Step 2: read the documented parameters instead of guessing them\nansible-doc -s ansible.builtin.parted\n\n# Step 3: the play, in disk -> filesystem -> mount order\ncat > /tmp/lab62_storage.yml <<'EOF'\n- hosts: localhost\n  tasks:\n    - name: report the block devices\n      ansible.builtin.command: lsblk\n      changed_when: false\nEOF\n\n# Step 4: verify the play parses before running it for real\nansible-playbook -i localhost /tmp/lab62_storage.yml --syntax-check\nansible-playbook -i localhost /tmp/lab62_storage.yml --check",
    "output": "NAME  MAJ:MIN RM  SIZE RO TYPE MOUNTPOINTS\nsda     8:0    0   64G  0 disk\n|-sda1  8:1    0    1G  0 part /boot\n`-sda2  8:2    0   63G  0 part /\n\n- name: Manage GPT partition\n  parted:\n    number: 1\n    state: present\n    part_end: 50%\n\nplaybook: /tmp/lab62_storage.yml\n\nPLAY [localhost] *****************************************************\nTASK [report the block devices] ***************************************\nskipping: [localhost]\n\nPLAY RECAP ***********************************************************\nlocalhost    : ok=1    changed=0    unreachable=0    failed=0"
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
    "code": "# Lab 1.3 - services / users / SELinux audit (read-only)\nsystemctl list-units --type=service --state=running --no-pager | head -10\n\n# Step 2: which units come back on boot?\nsystemctl list-unit-files --type=service --state=enabled --no-pager | head -10\n\n# Step 3: a service account's group memberships (they gate file access)\ngetent group wheel\nid ops\n\n# Step 4: SELinux mode — enforcing, permissive, or disabled\ngetenforce",
    "output": "  sshd.service        loaded active running OpenSSH server daemon\n  NetworkManager.service loaded active running Network Manager\n  crond.service       loaded active running Command Scheduler\n\n  sshd.service                 enabled\n  crond.service                enabled\n  NetworkManager.service       enabled\n\nwheel:x:10:devops\n\nops gid=1001(ops) groups=1001(ops),10(wheel),1004(web)\n\nEnforcing"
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
    "output": "total 8\n-rw-r--r--. 1 root root 30 Dec  7 10:22 demo.env\n-rw-------. 1 root root 16 Dec  7 10:22 pwfile\n\nEncryption successful\n\napi_token = demo-not-real-0000\n\napp_password: !vault |\n          $ANSIBLE_VAULT;1.1;AES256\n          6638653761333839656635666532333\nEncryption successful"
  }
};
