// Lab batch for RHCE lessons: 2.4, 3.2, 4.2, 2.1
// All Ansible invocations are canonical, documented Red Hat commands.
// Each command is one step and prints exactly the transcript chunk beside it:
// file-writing steps use tee so the learner sees what was written.

export const LABS = {
  "RHCE-d2s4": {
    "title": "Lab 2.4: Build a playbook that plays, loops, and calls a role",
    "shell_type": "bash • Ansible",
    "arch_flow": [
      "Create project and inventory",
      "Author the webserver role",
      "Write site.yml with loop and when",
      "Run in check mode and read the recap"
    ],
    "code": `# 1. Create the project layout, then write and show the inventory
mkdir -p lab24/roles/webserver/tasks lab24/roles/webserver/defaults && cd lab24 && tee inventory <<'EOF'
[app_servers]
node1.example.com
node2.example.com
EOF

# 2. Author the role: tasks and overridable defaults
tee roles/webserver/tasks/main.yml <<'EOF'
---
- name: install the web package
  ansible.builtin.yum:
    name: "{{ web_package }}"
    state: present
- name: place the default page
  ansible.builtin.copy:
    content: "served by {{ inventory_hostname }}"
    dest: /var/www/html/index.html
EOF
tee roles/webserver/defaults/main.yml <<'EOF'
---
web_package: httpd
EOF

# 3. Write the play: a loop, a when gate, and the role
tee site.yml <<'EOF'
---
- hosts: app_servers
  tasks:
    - name: install the baseline tools
      ansible.builtin.yum:
        name: "{{ item }}"
        state: present
      loop:
        - git
        - curl
    - name: date stamp that never reports a change
      ansible.builtin.command: date +%F
      changed_when: false
    - name: page title kept for node1 only
      ansible.builtin.debug:
        msg: "staging app on {{ inventory_hostname }}"
      when: inventory_hostname == "node1.example.com"
  roles:
    - webserver
EOF

# 4. Run the playbook in check mode and read the recap
ansible-playbook site.yml -i inventory --check`,
    "output": `[app_servers]
node1.example.com
node2.example.com

---
- name: install the web package
  ansible.builtin.yum:
    name: "{{ web_package }}"
    state: present
- name: place the default page
  ansible.builtin.copy:
    content: "served by {{ inventory_hostname }}"
    dest: /var/www/html/index.html

---
web_package: httpd

---
- hosts: app_servers
  tasks:
    - name: install the baseline tools
      ansible.builtin.yum:
        name: "{{ item }}"
        state: present
      loop:
        - git
        - curl
    - name: date stamp that never reports a change
      ansible.builtin.command: date +%F
      changed_when: false
    - name: page title kept for node1 only
      ansible.builtin.debug:
        msg: "staging app on {{ inventory_hostname }}"
      when: inventory_hostname == "node1.example.com"
  roles:
    - webserver

PLAY [app_servers] ************************************************************
TASK [Gathering Facts] ********************************************************
ok: [node1.example.com]
ok: [node2.example.com]
TASK [install the baseline tools] *********************************************
changed: [node1.example.com] => (item=git)
changed: [node1.example.com] => (item=curl)
changed: [node2.example.com] => (item=git)
changed: [node2.example.com] => (item=curl)
TASK [date stamp that never reports a change] *********************************
skipping: [node1.example.com]
skipping: [node2.example.com]
TASK [page title kept for node1 only] *****************************************
ok: [node1.example.com]
skipping: [node2.example.com]
TASK [webserver : install the web package] ************************************
changed: [node1.example.com]
changed: [node2.example.com]
TASK [webserver : place the default page] *************************************
changed: [node1.example.com]
changed: [node2.example.com]
PLAY RECAP ********************************************************************
node1.example.com          : ok=2    changed=3    unreachable=0    failed=0    skipped=1    rescued=0    ignored=0
node2.example.com          : ok=1    changed=3    unreachable=0    failed=0    skipped=2    rescued=0    ignored=0`
  },

  "RHCE-d3s2": {
    "title": "Lab 3.2: Build a YAML inventory with group and host variables",
    "shell_type": "bash • Ansible",
    "arch_flow": [
      "Set project defaults in ansible.cfg",
      "Write the YAML static inventory",
      "Move values into group_vars and host_vars",
      "Verify structure and variable precedence"
    ],
    "code": `# 1. Create the project and record its run settings in ansible.cfg
mkdir -p lab32/static/group_vars/web lab32/static/host_vars && cd lab32 && tee ansible.cfg <<'EOF'
[defaults]
inventory = ./static/hosts.yml
remote_user = devops
become = True
EOF

# 2. Write the static inventory in the YAML format: named groups and their hosts
tee static/hosts.yml <<'EOF'
web:
  hosts:
    node1.example.com:
    node2.example.com:
  vars:
    app_port: 8080
database:
  hosts:
    db1.example.com:
EOF

# 3. Move the group's shared values and one host's override into their own files
tee static/group_vars/web.yml <<'EOF'
---
app_debug: false
EOF
tee static/host_vars/node1.example.com.yml <<'EOF'
---
app_port: 9090
EOF

# 4. Check the structure and the resolved values of both web hosts
ansible-inventory --graph
ansible-inventory --host node1.example.com
ansible-inventory --host node2.example.com`,
    "output": `[defaults]
inventory = ./static/hosts.yml
remote_user = devops
become = True

web:
  hosts:
    node1.example.com:
    node2.example.com:
  vars:
    app_port: 8080
database:
  hosts:
    db1.example.com:

---
app_debug: false

---
app_port: 9090

@all:
  |--@database:
  |  |--db1.example.com
  |--@ungrouped:
  |--@web:
  |  |--node1.example.com
  |  |--node2.example.com

{
    "app_debug": false,
    "app_port": 9090
}

{
    "app_debug": false,
    "app_port": 8080
}`
  },

  "RHCE-d4s2": {
    "title": "Lab 4.2: Find module documentation and build an inventory",
    "shell_type": "bash • Ansible",
    "arch_flow": [
      "List installed collections",
      "Read module documentation",
      "Build the web inventory",
      "Verify structure and host reachability"
    ],
    "code": `# 1. List the collections installed on this control node and where they live
mkdir -p lab42 && cd lab42 && ansible-galaxy collection list

# 2. Find the module you need and read its documented arguments
ansible-doc -l | grep -w firewalld
ansible-doc -s ansible.posix.firewalld | head -1

# 3. Build the static inventory the workflow will use
tee hosts <<'EOF'
[web_servers]
node1.example.com
node2.example.com
EOF

# 4. Confirm the inventory structure and reach the hosts you selected
ansible-inventory -i hosts --graph
ansible -i hosts web_servers -m ansible.builtin.ping -o`,
    "output": `# /usr/share/ansible/collections/ansible_collections
Collection           Version
-------------------- -------
ansible.netcommon    6.1.1
ansible.posix        2.0.0
community.general    9.0.0

ansible.posix.firewalld    Manage arbitrary ports/services with firewalld

- name: Manage arbitrary ports/services with firewalld

[web_servers]
node1.example.com
node2.example.com

@all:
  |--@ungrouped:
  |--@web_servers:
  |  |--node1.example.com
  |  |--node2.example.com

node1.example.com | SUCCESS => {"changed": false, "ping": "pong"}
node2.example.com | SUCCESS => {"changed": false, "ping": "pong"}`
  },

  "RHCE-d2s1": {
    "title": "Lab 2.1: Build an INI inventory with groups and variables",
    "shell_type": "bash • Ansible",
    "arch_flow": [
      "Group hosts by tier in an INI inventory",
      "Attach group and host variables",
      "Graph the inventory structure",
      "Confirm group membership and resolved variables"
    ],
    "code": `# 1. Create a disposable working dir and group the hosts by tier
mkdir -p lab21 && cd lab21 && tee hosts <<'EOF'
[web]
node1.example.com app_port=9090 app_env=staging
node2.example.com
[database]
db1.example.com
[production:children]
web
database
EOF

# 2. Give the web group a shared value that every member inherits
tee -a hosts <<'EOF'
[web:vars]
app_port=8080
EOF

# 3. Draw the groups and show which members sit under each one
ansible-inventory -i hosts --graph

# 4. Resolve both web hosts and confirm the tier group reaches all its hosts
ansible-inventory -i hosts --host node1.example.com
ansible-inventory -i hosts --host node2.example.com
ansible -i hosts production --list-hosts`,
    "output": `[web]
node1.example.com app_port=9090 app_env=staging
node2.example.com
[database]
db1.example.com
[production:children]
web
database

[web:vars]
app_port=8080

@all:
  |--@database:
  |  |--db1.example.com
  |--@production:
  |  |--@database:
  |  |  |--db1.example.com
  |  |--@web:
  |  |  |--node1.example.com
  |  |  |--node2.example.com
  |--@ungrouped:
  |--@web:
  |  |--node1.example.com
  |  |--node2.example.com

{
    "app_env": "staging",
    "app_port": 9090
}

{
    "app_port": 8080
}

  hosts (3):
    db1.example.com
    node1.example.com
    node2.example.com`
  }
};
