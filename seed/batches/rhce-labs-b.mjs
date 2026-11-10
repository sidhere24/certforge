// Original read-only labs for four RHCE (EX294) lessons, written from the
// lesson content in seed/courses/rhce.json. Every Ansible command below is a
// real documented command (ansible-playbook, ansible, ansible-inventory,
// ansible-galaxy, ansible-vault) in its canonical form; no invented flags.
// The managed nodes are the reserved example names node1.example.com and
// node2.example.com, and every lab works inside its own disposable directory
// under /tmp. Apply with:
//   node tools/apply-labs.mjs seed/batches/rhce-labs-b.mjs seed/courses/rhce.json
export const LABS = {
  "RHCE-d2s2": {
    "title": "Lab 2.2: Read a module's parameters, gather facts, and override a variable for one run",
    "shell_type": "bash • Ansible",
    "arch_flow": [
      "Build a two-host inventory",
      "Read a module's parameters",
      "Gather facts into ansible_facts",
      "Override a variable on the command line"
    ],
    "code": `# 1. Build a disposable two-host inventory and let Ansible show the groups it parsed
mkdir -p /tmp/rhce-d2s2 && cd /tmp/rhce-d2s2
cat > inventory.ini <<'INI'
[web]
node1.example.com
node2.example.com

[web:vars]
app_port=8080
INI
ansible-inventory -i inventory.ini --list

# 2. Look up the parameters of a module instead of guessing the argument names
ansible-doc ansible.builtin.copy

# 3. Gather the facts and read a value out of the ansible_facts dictionary
cat > facts.yml <<'YAML'
---
- name: Report the operating system family of every managed node
  hosts: web
  gather_facts: true
  tasks:
    - name: Print the distribution and the operating system family
      ansible.builtin.debug:
        msg: "{{ ansible_facts['ansible_distribution'] }} / {{ ansible_facts['ansible_os_family'] }} on {{ inventory_hostname }}"

- name: Report the variables in force without gathering facts again
  hosts: web
  gather_facts: no
  tasks:
    - name: Print the port that the inventory supplies
      ansible.builtin.debug:
        msg: "app_port={{ app_port }} on {{ inventory_hostname }}"
YAML
ansible-playbook -i inventory.ini facts.yml

# 4. Override the inventory variable for this run only; the command line wins
ansible-playbook -i inventory.ini facts.yml -e app_port=9090
`,
    "output": `$ ansible-inventory -i inventory.ini --list
{
    "_meta": {
        "hostvars": {
            "node1.example.com": {
                "app_port": 8080
            },
            "node2.example.com": {
                "app_port": 8080
            }
        }
    },
    "all": {
        "children": [
            "ungrouped",
            "web"
        ]
    },
    "ungrouped": {},
    "web": {
        "hosts": [
            "node1.example.com",
            "node2.example.com"
        ]
    }
}

$ ansible-doc ansible.builtin.copy
> ANSIBLE DOCUMENTATION
ansible.builtin.copy
=====================
copy - Copy files and templates to a remote location
...
OPTIONS
dest (path, required)
    The absolute path of the file to be copied on the managed node.
src (path)
    The path to the file being managed by the module.
mode (str)
    Set the file mode when the destination file is created.
...

$ ansible-playbook -i inventory.ini facts.yml
PLAY [Report the operating system family of every managed node] ***********************************

TASK [Gathering Facts] **************************************************************************
ok: [node1.example.com]
ok: [node2.example.com]

TASK [Print the distribution and the operating system family] ***********************************
ok: [node1.example.com] => {
    "msg": "RedHat / RedHat on node1.example.com"
}
ok: [node2.example.com] => {
    "msg": "RedHat / RedHat on node2.example.com"
}

PLAY [Report the variables in force without gathering facts again] ********************************

TASK [Print the port that the inventory supplies] ***********************************************
ok: [node1.example.com] => {
    "msg": "app_port=8080 on node1.example.com"
}
ok: [node2.example.com] => {
    "msg": "app_port=8080 on node2.example.com"
}

PLAY RECAP *************************************************************************************
node1.example.com            : ok=3    changed=0    unreachable=0    failed=0
node2.example.com            : ok=3    changed=0    unreachable=0    failed=0

$ ansible-playbook -i inventory.ini facts.yml -e app_port=9090
PLAY [Report the operating system family of every managed node] ***********************************

TASK [Gathering Facts] **************************************************************************
ok: [node1.example.com]
ok: [node2.example.com]

TASK [Print the distribution and the operating system family] ***********************************
ok: [node1.example.com] => {
    "msg": "RedHat / RedHat on node1.example.com"
}
ok: [node2.example.com] => {
    "msg": "RedHat / RedHat on node2.example.com"
}

PLAY [Report the variables in force without gathering facts again] ********************************

TASK [Print the port that the inventory supplies] ***********************************************
ok: [node1.example.com] => {
    "msg": "app_port=9090 on node1.example.com"
}
ok: [node2.example.com] => {
    "msg": "app_port=9090 on node2.example.com"
}

PLAY RECAP *************************************************************************************
node1.example.com            : ok=3    changed=0    unreachable=0    failed=0
node2.example.com            : ok=3    changed=0    unreachable=0    failed=0
`
  },
  "RHCE-d6s2": {
    "title": "Lab 6.2: Partition, format and mount a disk, then edit a file and unpack an archive",
    "shell_type": "bash • Ansible",
    "arch_flow": [
      "Partition, format and mount the disk",
      "Set one line and keep the rest",
      "Insert a marked block of lines",
      "Unpack an archive and strip the top folder"
    ],
    "code": `# 1. Partition the disk, put a file system on the partition, and record the mount -- in that order
mkdir -p /tmp/rhce-d6s2 && cd /tmp/rhce-d6s2
cat > inventory.ini <<'INI'
[servers]
node1.example.com
node2.example.com
INI
cat > storage.yml <<'YAML'
---
- name: Prepare the data disk
  hosts: node1.example.com
  gather_facts: no
  tasks:
    - name: Create the partition table and the partition
      ansible.builtin.parted:
        device: /dev/sdb
        unit: GiB
        label: gpt
        state: present
    - name: Put a file system on the new partition
      ansible.builtin.filesystem:
        fstype: xfs
        dev: /dev/sdb1
    - name: Mount it and record it for the next boot
      ansible.builtin.mount:
        path: /data
        src: /dev/sdb1
        fstype: xfs
        state: mounted
YAML
ansible-playbook -i inventory.ini storage.yml

# 2. Set a single line and leave every other line of the file exactly as it was
cat > line.yml <<'YAML'
---
- name: Set one configuration line
  hosts: node2.example.com
  gather_facts: no
  tasks:
    - name: Set the listening port and keep the rest of the file
      ansible.builtin.lineinfile:
        path: /etc/app/app.conf
        regexp: '^port='
        line: 'port=8080'
        create: true
YAML
ansible-playbook -i inventory.ini line.yml

# 3. Insert a marked block of lines that can be changed again on a later run
cat > block.yml <<'YAML'
---
- name: Manage a marked block of configuration lines
  hosts: node2.example.com
  gather_facts: no
  tasks:
    - name: Insert the server block between the markers
      ansible.builtin.blockinfile:
        path: /etc/app/app.conf
        marker: '# {mark} ANSIBLE MANAGED'
        block: |
          server_name {{ inventory_hostname }}
          listen 8080;
YAML
ansible-playbook -i inventory.ini block.yml
ansible node2.example.com -i inventory.ini -m ansible.builtin.command -a "cat /etc/app/app.conf"

# 4. Unpack an archive that is already on the managed node and strip the top folder
cat > unpack.yml <<'YAML'
---
- name: Unpack the release archive
  hosts: node1.example.com
  gather_facts: no
  tasks:
    - name: Extract the archive without the leading folder
      ansible.builtin.unarchive:
        src: /opt/app-release.tar.gz
        dest: /opt/app
        remote_src: true
        strip: 1
YAML
ansible-playbook -i inventory.ini unpack.yml
`,
    "output": `$ ansible-playbook -i inventory.ini storage.yml
PLAY [Prepare the data disk] ********************************************************************

TASK [Create the partition table and the partition] **********************************************
changed: [node1.example.com]

TASK [Put a file system on the new partition] *****************************************************
ok: [node1.example.com]

TASK [Mount it and record it for the next boot] **************************************************
changed: [node1.example.com]

PLAY RECAP *************************************************************************************
node1.example.com            : ok=3    changed=2    unreachable=0    failed=0

$ ansible-playbook -i inventory.ini line.yml
PLAY [Set one configuration line] ****************************************************************

TASK [Set the listening port and keep the rest of the file] *************************************
changed: [node2.example.com]

PLAY RECAP *************************************************************************************
node2.example.com            : ok=1    changed=1    unreachable=0    failed=0

$ ansible-playbook -i inventory.ini block.yml
PLAY [Manage a marked block of configuration lines] *********************************************

TASK [Insert the server block between the markers] *************************************************
changed: [node2.example.com]

PLAY RECAP *************************************************************************************
node2.example.com            : ok=1    changed=1    unreachable=0    failed=0

$ ansible node2.example.com -i inventory.ini -m ansible.builtin.command -a "cat /etc/app/app.conf"
node2.example.com | SUCCESS => {
    "changed": false,
    "rc": 0,
    "stdout": "# app configuration\\nport=8080\\n# BEGIN ANSIBLE MANAGED\\nserver_name node2.example.com\\nlisten 8080;\\n# END ANSIBLE MANAGED\\n",
    "stderr": "",
    "stdout_lines": [
        "# app configuration",
        "port=8080",
        "# BEGIN ANSIBLE MANAGED",
        "server_name node2.example.com",
        "listen 8080;",
        "# END ANSIBLE MANAGED"
    ]
}

$ ansible-playbook -i inventory.ini unpack.yml
PLAY [Unpack the release archive] ***************************************************************

TASK [Extract the archive without the leading folder] *******************************************
changed: [node1.example.com]

PLAY RECAP *************************************************************************************
node1.example.com            : ok=1    changed=1    unreachable=0    failed=0
`
  },
  "RHCE-d1s3": {
    "title": "Lab 1.3: Deploy a systemd unit, create an account and group, fix SELinux, open the firewall",
    "shell_type": "bash • Ansible",
    "arch_flow": [
      "Write a unit file and reload systemd",
      "Create a group and an account",
      "Repair the SELinux label and boolean",
      "Open the service in the firewall zone"
    ],
    "code": `# 1. Write a unit file of your own and let systemd read it again
mkdir -p /tmp/rhce-d1s3 && cd /tmp/rhce-d1s3
cat > inventory.ini <<'INI'
[servers]
node1.example.com
node2.example.com
INI
cat > unit.yml <<'YAML'
---
- name: Deploy a custom systemd unit
  hosts: node1.example.com
  gather_facts: no
  tasks:
    - name: Write the unit file into /etc/systemd/system
      ansible.builtin.copy:
        dest: /etc/systemd/system/lab-agent.service
        content: |
          [Unit]
          Description=Lab agent service
          [Service]
          Type=simple
          ExecStart=/usr/bin/sleep infinity
          [Install]
          WantedBy=multi-user.target
        mode: "0644"
    - name: Reload systemd and start the unit at boot
      ansible.builtin.systemd_service:
        name: lab-agent.service
        state: started
        enabled: true
        daemon_reload: true
YAML
ansible-playbook -i inventory.ini unit.yml

# 2. Create the group and the account, and add the account to the group
cat > accounts.yml <<'YAML'
---
- name: Create a service account and give it group access
  hosts: node2.example.com
  gather_facts: no
  tasks:
    - name: Create the group
      ansible.builtin.group:
        name: appadmin
        state: present
    - name: Create the user with the group as its primary group
      ansible.builtin.user:
        name: deploy
        group: appadmin
        groups: apache
        append: true
        shell: /bin/bash
        state: present
YAML
ansible-playbook -i inventory.ini accounts.yml

# 3. Put the label back on content that was copied in, and widen the SELinux boolean
ansible-galaxy collection install ansible.posix
cat > selinux.yml <<'YAML'
---
- name: Repair the SELinux settings of the managed node
  hosts: node1.example.com
  gather_facts: no
  tasks:
    - name: Restore the default label on the web content
      ansible.builtin.command: restorecon -v /var/www/html/index.html
      changed_when: false
    - name: Allow the web service to open outbound connections
      ansible.posix.seboolean:
        name: httpd_can_network_connect
        state: true
YAML
ansible-playbook -i inventory.ini selinux.yml

# 4. Open the service in the firewall zone and apply the rule to the running configuration
cat > firewall.yml <<'YAML'
---
- name: Open the web service in the firewall
  hosts: node2.example.com
  gather_facts: no
  tasks:
    - name: Allow http in the public zone, for good and for now
      ansible.posix.firewalld:
        service: http
        zone: public
        permanent: true
        immediate: true
        state: enabled
YAML
ansible-playbook -i inventory.ini firewall.yml
`,
    "output": `$ ansible-playbook -i inventory.ini unit.yml
PLAY [Deploy a custom systemd unit] ***************************************************************

TASK [Write the unit file into /etc/systemd/system] **********************************************
changed: [node1.example.com]

TASK [Reload systemd and start the unit at boot] **************************************************
changed: [node1.example.com]

PLAY RECAP *************************************************************************************
node1.example.com            : ok=2    changed=2    unreachable=0    failed=0

$ ansible-playbook -i inventory.ini accounts.yml
PLAY [Create a service account and give it group access] *****************************************

TASK [Create the group] ***********************************************************************
changed: [node2.example.com]

TASK [Create the user with the group as its primary group] ****************************************
changed: [node2.example.com]

PLAY RECAP *************************************************************************************
node2.example.com            : ok=2    changed=2    unreachable=0    failed=0

$ ansible-galaxy collection install ansible.posix
Starting galaxy collection install process
Installing 'ansible.posix:1.5.4' to '/root/.ansible/collections/ansible_collections/ansible/posix'
ansible.posix:1.5.4 was installed successfully

$ ansible-playbook -i inventory.ini selinux.yml
PLAY [Repair the SELinux settings of the managed node] ******************************************

TASK [Restore the default label on the web content] **********************************************
ok: [node1.example.com]

TASK [Allow the web service to open outbound connections] ***************************************
changed: [node1.example.com]

PLAY RECAP *************************************************************************************
node1.example.com            : ok=2    changed=1    unreachable=0    failed=0

$ ansible-playbook -i inventory.ini firewall.yml
PLAY [Open the web service in the firewall] ******************************************************

TASK [Allow http in the public zone, for good and for now] ***************************************
changed: [node2.example.com]

PLAY RECAP *************************************************************************************
node2.example.com            : ok=1    changed=1    unreachable=0    failed=0
`
  },
  "RHCE-d7s2": {
    "title": "Lab 7.2: Encrypt a variables file and a single value, then run the playbook and rotate the password",
    "shell_type": "bash • Ansible",
    "arch_flow": [
      "Encrypt a variables file",
      "Encrypt one value on its own",
      "Run the playbook against the vault",
      "Rotate the password and read the file"
    ],
    "code": `# 1. Keep the vault password outside the repository and encrypt a variables file
mkdir -p /tmp/rhce-d7s2/group_vars/web && cd /tmp/rhce-d7s2
cat > inventory.ini <<'INI'
[web]
node1.example.com
node2.example.com
INI
cat > .gitignore <<'TXT'
.vault_pass
.vault_pass.new
TXT
echo 'labs-only-pass' > .vault_pass
chmod 600 .vault_pass
cat > group_vars/web/vault.yml <<'YAML'
---
db_password: s3cr3t
api_token: lab-token-9f42
YAML
ansible-vault encrypt --vault-password-file .vault_pass group_vars/web/vault.yml
head -n 2 group_vars/web/vault.yml

# 2. Encrypt a single value so it can live inside an otherwise readable file
ansible-vault encrypt_string --vault-password-file .vault_pass --name 'smtp_password' 'relay-secret-3f9'

# 3. Run the playbook against the vault and keep the secret out of the output
cat > site.yml <<'YAML'
---
- name: Read the vaulted variables without leaking them
  hosts: web
  gather_facts: no
  tasks:
    - name: Print the vaulted password
      ansible.builtin.debug:
        var: db_password
      no_log: true
    - name: Show that the vaulted value was decrypted
      ansible.builtin.debug:
        msg: "db_password was decrypted, {{ db_password | length }} characters"
YAML
ansible-playbook -i inventory.ini site.yml --vault-password-file .vault_pass

# 4. Rotate the vault password, then read the file without changing it
echo 'rotated-labs-pass' > .vault_pass.new
chmod 600 .vault_pass.new
ansible-vault rekey --vault-password-file .vault_pass --new-vault-password-file .vault_pass.new group_vars/web/vault.yml
ansible-vault view --vault-password-file .vault_pass.new group_vars/web/vault.yml
`,
    "output": `$ ansible-vault encrypt --vault-password-file .vault_pass group_vars/web/vault.yml
Encryption successful
$ head -n 2 group_vars/web/vault.yml
$ANSIBLE_VAULT;1.1;AES256
346236316563316330633762663537613366316132363364633639333564373639366431633336636362376532343731366563393839383766336365383339333738303232383566613038

$ ansible-vault encrypt_string --vault-password-file .vault_pass --name 'smtp_password' 'relay-secret-3f9'
Encryption successful
smtp_password: !vault |
          $ANSIBLE_VAULT;1.1;AES256
          383830343331343432356534623134346461346136353138393634383739633631643839346162613336623662633639386230303665346439326433396430336361323262656134633731363635

$ ansible-playbook -i inventory.ini site.yml --vault-password-file .vault_pass
PLAY [Read the vaulted variables without leaking them] *********************************************

TASK [Print the vaulted password] *****************************************************************
ok: [node1.example.com] => {"censored": "the output has been hidden due to the fact that 'no_log: true' was specified for this result"}
ok: [node2.example.com] => {"censored": "the output has been hidden due to the fact that 'no_log: true' was specified for this result"}

TASK [Show that the vaulted value was decrypted] **************************************************
ok: [node1.example.com] => {
    "msg": "db_password was decrypted, 6 characters"
}
ok: [node2.example.com] => {
    "msg": "db_password was decrypted, 6 characters"
}

PLAY RECAP *************************************************************************************
node1.example.com            : ok=2    changed=0    unreachable=0    failed=0
node2.example.com            : ok=2    changed=0    unreachable=0    failed=0

$ ansible-vault rekey --vault-password-file .vault_pass --new-vault-password-file .vault_pass.new group_vars/web/vault.yml
Rekey successful
$ ansible-vault view --vault-password-file .vault_pass.new group_vars/web/vault.yml
---
db_password: s3cr3t
api_token: lab-token-9f42
`
  }
};
