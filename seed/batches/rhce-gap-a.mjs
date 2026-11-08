// Gap-fill batch A — RHCE lessons with scenario-style items grounded in the
// lesson's published teaching content. Original questions; not derived from
// any existing bank items.
export const BATCH = {
  "RHCE-d7s1": [
    {
      prompt: "Your template contains the line 'Listen {{ app_port | default(80) }}' and is rendered onto a fleet where only some nodes have app_port set. What happens on the nodes that do not have the variable?",
      options: [
        "The render fails on those hosts because the expression has no value",
        "It renders an empty string on those hosts and the service listens nowhere",
        "It renders 80 on those hosts because the default filter supplies the fallback",
        "It reuses the value that was rendered for the previous host in the batch"
      ],
      correct: 2,
      difficulty: 2,
      explanation: "The default filter gives an expression a fallback, so a node without app_port renders 80. A variable that is not defined and has no fallback is what makes the task fail for that host.",
      optionReasons: [
        "Wrong: The fallback exists exactly so the render succeeds where the variable is not set; only an undefined variable with no fallback fails the host.",
        "Wrong: default(80) substitutes 80, it does not substitute an empty string.",
        "Correct: The default filter supplies 80 on the nodes where app_port is not set, which stops the render failing on those hosts.",
        "Wrong: Every host is rendered with its own variable scope; values are never carried over from a previous host."
      ],
      source: "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      prompt: "A colleague expects the managed node to evaluate the Jinja2 expressions in your template locally, because that is where the file ends up. Where does the rendering actually happen, and why can the template use a fact of the target machine?",
      options: [
        "On the managed node, after the template file has been copied there unchanged",
        "On both nodes, with the managed node's rendered copy taking precedence",
        "On the control node, where the facts gathered from the managed node are already in scope as variables",
        "On the control node, but only for variables that are not facts"
      ],
      correct: 2,
      difficulty: 2,
      explanation: "The template module renders on the control node with the variables that are in scope, and the facts gathered from the managed node are in scope there even though the file is written on the managed node.",
      optionReasons: [
        "Wrong: The file is written to the managed node, but the expressions are rendered before it gets there; the managed node never evaluates Jinja2.",
        "Wrong: Rendering happens in one place only, on the control node.",
        "Correct: The control node holds the gathered facts as variables, which is why a template can use a fact of the machine it is about to be written to.",
        "Wrong: Facts are precisely the variables that are in scope during rendering on the control node."
      ],
      source: "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      prompt: "You run the same playbook twice and the second run reports the template task as unchanged. Which behaviour of the template module explains that?",
      options: [
        "The module keeps a per-host cache and skips any task that has already succeeded",
        "The module compares what it would write with what is already on the node and leaves the matching file alone",
        "The recap suppresses duplicate change reports for tasks with identical names",
        "The managed node stores the previous checksum in the file and refuses a rewrite"
      ],
      correct: 1,
      difficulty: 3,
      explanation: "The template module compares what it would write with what is already there, so a second run of the same play leaves the file alone and reports the task as unchanged.",
      optionReasons: [
        "Wrong: There is no success cache; the comparison is made against the actual file content on each run.",
        "Correct: The module compares the would-be result with the existing file and leaves it alone when they match, which is why the second run reports unchanged.",
        "Wrong: The recap counts outcomes; it does not decide whether a task is idempotent.",
        "Wrong: The check is done by the module before writing; the node does not veto the write."
      ],
      source: "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      prompt: "You want to leave a note inside a template for the next maintainer without the note appearing in the rendered configuration file. Which Jinja2 construct does that?",
      options: [
        "{% if note %} ... {% endif %}, a conditional block that hides its contents",
        "{% for note in notes %} ... {% endfor %}, a loop that prints nothing for an empty list",
        "{{ note }}, an expression whose value is empty on most nodes",
        "{# ... #}, a comment that never reaches the rendered file"
      ],
      correct: 3,
      difficulty: 2,
      explanation: "A Jinja2 comment is written {# ... #} and it never reaches the rendered file, unlike expressions and blocks which all produce output or structure.",
      optionReasons: [
        "Wrong: A conditional emits its body when the condition holds; with a truthy condition the note would be rendered.",
        "Wrong: A loop repeats its body once per list item; it is for repetition, not for comments.",
        "Wrong: {{ note }} substitutes the variable's value into the output; it does not suppress text.",
        "Correct: {# ... #} is the Jinja2 comment form and it never appears in the rendered file."
      ],
      source: "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      prompt: "A template prints '{{ db_password }}' with no fallback, and one managed node has no value for db_password in its scope. What is the outcome for that host?",
      options: [
        "The task succeeds and writes the placeholder text literally into the file",
        "The task succeeds and writes an empty password into the file",
        "The task fails for that host because the variable has no fallback",
        "The task succeeds on that host but marks it as changed on every run"
      ],
      correct: 2,
      difficulty: 2,
      explanation: "A variable that is not defined and has no default filter makes the task fail for that host, which is why the default filter exists for nodes that lack the value.",
      optionReasons: [
        "Wrong: Jinja2 expressions are evaluated, not copied; the literal text is never written.",
        "Wrong: An undefined variable without a fallback is an error, not an empty substitution.",
        "Correct: With no fallback the render cannot complete, so the task fails for that host only.",
        "Wrong: The failure stops the task; it does not produce a file at all."
      ],
      source: "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      prompt: "The configuration file you render is read by a service that runs as a dedicated user, and the file currently lands with root ownership and world-readable permissions you do not want. Where do you set the owner, group and mode so the rendered file has them every run?",
      options: [
        "On the template task itself, using its owner, group and mode settings",
        "In a separate file task that runs before the template task and pre-creates the file",
        "In the umask of the user that runs ansible-playbook on the control node",
        "In the permissions of the template file in the repository"
      ],
      correct: 0,
      difficulty: 2,
      explanation: "The template module can set the owner, the group and the mode of the file it writes, which is what a configuration file that a service reads has to have.",
      optionReasons: [
        "Correct: The template module applies owner, group and mode to the file it writes on every run.",
        "Wrong: Pre-creating the file does not help; the template module writes the file and applies its own settings.",
        "Wrong: The control node's umask does not govern the file attributes set on the managed node.",
        "Wrong: Repository file permissions are not transferred to the rendered file on the managed node."
      ],
      source: "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      prompt: "Your template must emit one ServerAlias line per entry in the server_aliases list. Which construct produces that?",
      options: [
        "{% if server_aliases %} ... {% endif %}, which renders the block only when the list is non-empty",
        "{% for alias in server_aliases %} ... {% endfor %}, which repeats the block once per value",
        "{{ server_aliases }}, which substitutes the whole list into one line",
        "{# server_aliases #}, which documents the list for the next maintainer"
      ],
      correct: 1,
      difficulty: 2,
      explanation: "A for block in Jinja2 repeats its body once for every value in the list, with the current value bound to the loop variable.",
      optionReasons: [
        "Wrong: A conditional chooses whether to render one block; it does not repeat anything per list entry.",
        "Correct: The for/endfor pair repeats the enclosed block once per value in server_aliases.",
        "Wrong: That prints the list's string form on a single line, not one directive per alias.",
        "Wrong: That is a comment and emits nothing at all."
      ],
      source: "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      prompt: "Your template prints the current date so the file records when it was rendered. Since then the task reports a change on every single run. What is the fix that restores idempotency?",
      options: [
        "Add --check so the repeated change is reported without being applied",
        "Switch from the template module to the copy module so the file is compared byte for byte",
        "Set mode to '0644' so the comparison ignores the differing line",
        "Remove the timestamp from the template so the rendered content is stable between runs"
      ],
      correct: 3,
      difficulty: 3,
      explanation: "Rendering a timestamp makes the file different on every run, so the module always sees a difference. Removing the volatile value makes the rendered content stable and the task unchanged on re-runs.",
      optionReasons: [
        "Wrong: Check mode only previews; the task would still report a change every time it is applied.",
        "Wrong: Copy transfers the file without rendering; it does not fix volatile content and loses templating.",
        "Wrong: The mode governs permissions only; it plays no part in the content comparison.",
        "Correct: A stable rendered file lets the module's comparison report unchanged on repeat runs."
      ],
      source: "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    }
  ],
  "RHCE-d4s1": [
    {
      prompt: "You want to see exactly which tasks the play would run, before any node is contacted. Which option prints that list?",
      options: [
        "ansible-playbook -i hosts.ini site.yml --check",
        "ansible-playbook -i hosts.ini site.yml --list-hosts",
        "ansible-playbook -i hosts.ini site.yml --list-tasks",
        "ansible-playbook -i hosts.ini site.yml --syntax-check"
      ],
      correct: 2,
      difficulty: 2,
      explanation: "--list-tasks prints the tasks the play would run; --list-hosts prints the hosts it would target, and --syntax-check only parses the file.",
      optionReasons: [
        "Wrong: --check runs the play in preview mode; it contacts the nodes and reports what would change.",
        "Wrong: --list-hosts prints the hosts the play would target, not the tasks it would run.",
        "Correct: --list-tasks prints the tasks the play would run without contacting any node.",
        "Wrong: --syntax-check parses the file and reports a problem; it does not enumerate the tasks."
      ],
      source: "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      prompt: "Before a maintenance window you want to confirm which hosts the play would target without running anything against them. Which option does that?",
      options: [
        "ansible-playbook -i hosts.ini site.yml --list-hosts",
        "ansible-playbook -i hosts.ini site.yml --list-tasks",
        "ansible-playbook -i hosts.ini site.yml --check --diff",
        "ansible-playbook -i hosts.ini site.yml --syntax-check"
      ],
      correct: 0,
      difficulty: 2,
      explanation: "--list-hosts prints the hosts the play would target, which is the safest pre-flight check before a real run.",
      optionReasons: [
        "Correct: --list-hosts prints the hosts the play would target and contacts nothing.",
        "Wrong: --list-tasks prints the tasks, not the hosts.",
        "Wrong: --check --diff previews changes by running against the nodes in check mode; it still engages the inventory.",
        "Wrong: --syntax-check only parses the file for errors; it does not show the target hosts."
      ],
      source: "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      prompt: "You are about to run a long playbook but you want every task except the noisy ones tagged 'debug' to execute for real. Which option gives you that?",
      options: [
        "--tags debug, which selects only the tasks that carry the debug tag",
        "--limit debug, which narrows the run to the hosts in the debug group",
        "--check --skip-tags debug, which previews the changes without applying them",
        "--skip-tags debug, which runs everything except the tasks that carry the debug tag"
      ],
      correct: 3,
      difficulty: 3,
      explanation: "--skip-tags selects the complement of a tag: every task that does not carry the given tag is run. --tags would do the opposite, and --limit works on hosts, not tags.",
      optionReasons: [
        "Wrong: --tags debug runs only the debug tasks, the exact opposite of what you want.",
        "Wrong: --limit narrows hosts by pattern; it does not select tasks by tag.",
        "Wrong: Adding --check previews rather than applies the run, which is not what was asked.",
        "Correct: --skip-tags debug excludes the debug-tagged tasks and runs the rest for real."
      ],
      source: "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      prompt: "A colleague asks you to run the playbook once with http_port set to 8080 without editing any file. Which option passes the value for that single run?",
      options: [
        "-b, which turns on privilege escalation for the run",
        "-e http_port=8080, which passes an extra variable for that run only",
        "--limit http_port=8080, which narrows the run to a matching host pattern",
        "--tags http_port=8080, which selects tasks by the tag they carry"
      ],
      correct: 1,
      difficulty: 2,
      explanation: "-e key=value passes an extra variable for that run; it overrides the value for this invocation without changing any file.",
      optionReasons: [
        "Wrong: -b is the privilege escalation flag; it has nothing to do with variables.",
        "Correct: -e key=value supplies the extra variable for this run only.",
        "Wrong: --limit takes a host pattern, not a variable assignment.",
        "Wrong: --tags selects tasks by tag; the value would not reach the variable."
      ],
      source: "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      prompt: "The tasks in your playbook must run with root privileges on the managed nodes, but the playbook itself does not set any escalation. Which option turns it on for the run?",
      options: [
        "-e, which passes an extra variable for that run",
        "--check, which runs the play so modules report changes without writing anything",
        "-b, which turns on privilege escalation for the run",
        "--diff, which shows the lines that would differ"
      ],
      correct: 2,
      difficulty: 2,
      explanation: "-b turns on privilege escalation for that run, which is how the tasks get the privileges they need without editing the playbook.",
      optionReasons: [
        "Wrong: -e passes variables; it does not change the privileges the tasks run with.",
        "Wrong: --check previews changes; it does not grant escalation.",
        "Correct: -b enables privilege escalation for the run.",
        "Wrong: --diff shows line differences; it changes nothing about privileges."
      ],
      source: "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      prompt: "The recap at the end of your run shows 'ok=6 changed=0 failed=0' for a host. A colleague says that means six tasks changed the host's configuration. What does ok=6 actually tell you?",
      options: [
        "Six tasks changed the host and zero tasks were skipped",
        "Six tasks failed but were recorded by ignore_errors",
        "Six tasks were skipped because of the tags in effect",
        "Six tasks completed without failing; ok does not by itself mean any change was made"
      ],
      correct: 3,
      difficulty: 3,
      explanation: "The recap counts hosts in each outcome; ok only says the task did not fail. A task that found nothing to do reports ok, which is why ok is not proof a change happened.",
      optionReasons: [
        "Wrong: changed=0 means no task changed anything; ok and changed are separate counters.",
        "Wrong: Failed tasks are counted in failed, even when ignore_errors lets the play continue.",
        "Wrong: Skipped tasks are counted in skipped, not in ok.",
        "Correct: ok counts tasks that did not fail; it says nothing on its own about whether a change was made."
      ],
      source: "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      prompt: "Your play needs collections and dependencies that are not installed on the control node directly, so the run must happen inside the container image that carries them. Which command starts the playbook that way?",
      options: [
        "ansible-navigator run, which runs the playbook inside an execution environment",
        "ansible-navigator playbook, which opens the interactive view to step through the play",
        "ansible-playbook --check, which runs the play without writing to the nodes",
        "ansible-playbook --syntax-check, which parses the file without contacting nodes"
      ],
      correct: 0,
      difficulty: 3,
      explanation: "ansible-navigator run runs the same play inside an execution environment, the container image that carries the collections and dependencies the play needs.",
      optionReasons: [
        "Correct: ansible-navigator run executes the playbook inside the configured execution environment.",
        "Wrong: ansible-navigator playbook opens the interactive view for stepping through a play before you run it; it is a different subcommand.",
        "Wrong: --check previews the run on the local control node toolchain; it does not use an execution environment.",
        "Wrong: --syntax-check only parses the file and contacts nothing."
      ],
      source: "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      prompt: "You want to inspect a play task by task and step through it interactively before committing to a run. Which command opens that view?",
      options: [
        "ansible-navigator run site.yml, which executes the play immediately",
        "ansible-navigator playbook site.yml, which opens the interactive view of the play",
        "ansible-playbook site.yml --list-tasks, which prints the task list and exits",
        "ansible-playbook site.yml --check, which applies nothing but still runs every task"
      ],
      correct: 1,
      difficulty: 3,
      explanation: "ansible-navigator playbook opens the interactive view where you step through a play before you run it; ansible-navigator run executes it.",
      optionReasons: [
        "Wrong: ansible-navigator run executes the play; it is not the step-through view.",
        "Correct: ansible-navigator playbook opens the interactive view for stepping through the play before running it.",
        "Wrong: --list-tasks prints the task list to stdout and exits; it is not interactive.",
        "Wrong: --check runs every task in preview mode; it is not an interactive stepper."
      ],
      source: "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    }
  ],
  "RHCE-d6s1": [
    {
      prompt: "You need the httpd package present on the managed nodes, but you do not care whether they run the very newest build, and the task must not change nodes that already have it. Which dnf state expresses that?",
      options: [
        "state: enabled, which turns the package's service on at boot",
        "state: present, so a node that already has the package is left alone",
        "state: latest, so every run upgrades the package to the newest build",
        "state: absent, so the task records that the package is not needed"
      ],
      correct: 1,
      difficulty: 2,
      explanation: "present means the package must be there, and a node that already has it is left alone, which is what makes the task repeatable.",
      optionReasons: [
        "Wrong: enabled is not a dnf package state; service enablement is the service module's job.",
        "Correct: present makes the task repeatable because a node that already carries the package is left unchanged.",
        "Wrong: latest also requires the newest build, so a node with an older build would change on every run.",
        "Wrong: absent removes the package, the opposite of the requirement."
      ],
      source: "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      prompt: "A security bulletin requires that the openssh package on every node be the newest build available, not merely installed. Which dnf state expresses that requirement?",
      options: [
        "state: absent, so the node removes superseded builds first",
        "state: present, which keeps whatever version the node already has",
        "state: enabled, which selects the newest build and starts the service",
        "state: latest, which requires the node to carry the newest build"
      ],
      correct: 3,
      difficulty: 2,
      explanation: "latest means the package must also be the newest build, which is what the bulletin demands, at the cost of the node changing whenever a newer build appears.",
      optionReasons: [
        "Wrong: absent removes the package entirely.",
        "Wrong: present leaves the node alone even when a newer build exists.",
        "Wrong: enabled is not a dnf package state.",
        "Correct: latest requires the node to carry the newest build of the package."
      ],
      source: "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      prompt: "You need to describe your internal package mirror on the managed nodes and have it usable in the same task, without a follow-up step to enable it. Which module does that?",
      options: [
        "ansible.builtin.dnf_repository, which writes the repository definition and can enable it in the same task",
        "ansible.builtin.dnf, which installs the packages the mirror serves",
        "ansible.builtin.service, which restarts the mirror's sync service",
        "ansible.posix.firewalld, which opens the port the mirror is served on"
      ],
      correct: 0,
      difficulty: 2,
      explanation: "dnf_repository writes a repository definition to the managed node and can enable it in the same task, which is what an internal mirror needs.",
      optionReasons: [
        "Correct: dnf_repository writes the repo definition and takes enabled: true to turn it on in the same task.",
        "Wrong: dnf installs packages; it does not write or enable repository definitions.",
        "Wrong: service manages services; it cannot describe a repository.",
        "Wrong: firewalld manages firewall rules; it has no role in repository configuration."
      ],
      source: "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      prompt: "Inside the dnf_repository definition for your internal mirror you need one setting that says package signatures must be verified before dnf accepts them. Which setting is that?",
      options: [
        "enabled, which controls whether the repository is offered to dnf at all",
        "baseurl, which names the address the packages are served from",
        "gpgcheck, which says whether the package signatures are checked",
        "description, which is shown when dnf lists the repositories"
      ],
      correct: 2,
      difficulty: 2,
      explanation: "The repository definition carries the address the packages are served from and the settings that say whether the signatures are checked; gpgcheck is the signature-check setting.",
      optionReasons: [
        "Wrong: enabled toggles the repository on or off; it does not verify signatures.",
        "Wrong: baseurl is the location of the mirror, not a trust setting.",
        "Correct: gpgcheck controls whether package signatures are checked, which is the trust anchor for the mirror.",
        "Wrong: description is cosmetic metadata shown in repository listings."
      ],
      source: "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      prompt: "You add a firewalld rule for port 8080/tcp without naming a zone, but traffic on the interface is still blocked. The rule landed in the default zone. What does the lesson say to check and fix?",
      options: [
        "Add immediate: true so the rule is applied to the running firewall at once",
        "Add permanent: true so the rule survives a reload of the firewall",
        "Move the service to a port the default zone already allows",
        "Set zone to the zone the interface actually belongs to, because the default zone is not necessarily that zone"
      ],
      correct: 3,
      difficulty: 3,
      explanation: "The zone option says which zone the rule belongs in, and the default zone is not necessarily the zone the interface sits in, which is the mistake people make most often.",
      optionReasons: [
        "Wrong: immediate applies the rule now, but the rule is still in the wrong zone and the traffic stays blocked.",
        "Wrong: permanent only stores the rule; it does not move it to the right zone.",
        "Wrong: Working around the wrong zone by changing the service port treats the symptom, not the mistake.",
        "Correct: Naming the zone the interface actually belongs to puts the rule where the traffic is evaluated."
      ],
      source: "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      prompt: "Your change sets permanent: true and permanent: true alone on the firewalld task. After the run, the test suite still cannot connect even though the task reported ok. What happened?",
      options: [
        "The rule was written to the stored configuration but not applied to the running firewall until it is reloaded",
        "The rule was applied to the running firewall but will be lost at the next reboot",
        "The task silently failed because permanent requires immediate to be set as well",
        "The rule was applied to every zone the interface has ever belonged to"
      ],
      correct: 0,
      difficulty: 2,
      explanation: "permanent writes the rule into the stored configuration and immediate applies it to the running firewall; without immediate the rule is stored but not applied until a reload.",
      optionReasons: [
        "Correct: permanent stores the rule; without immediate it is not applied to the running firewall until a reload.",
        "Wrong: That describes immediate without permanent, the mirror-image mistake.",
        "Wrong: permanent does not require immediate; they are independent settings that do different things.",
        "Wrong: permanent persists the rule in one zone; it has no cross-zone behaviour."
      ],
      source: "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      prompt: "A task must mask a unit so that nothing can start it, including manual starts and dependency pulls. Which module and why?",
      options: [
        "ansible.builtin.service, because it is the portable interface and covers every case including masking",
        "ansible.posix.firewalld, because masking is enforced at the network boundary",
        "ansible.builtin.systemd_service, because masking a unit is an option only systemd understands",
        "ansible.builtin.dnf, because masking is enforced by the package manager on install"
      ],
      correct: 2,
      difficulty: 3,
      explanation: "The systemd_service module talks to systemd directly and is the one to use when the task needs an option that only systemd understands, such as masking a unit.",
      optionReasons: [
        "Wrong: The portable service module covers most cases but cannot mask a unit.",
        "Wrong: firewalld manages firewall zones; it plays no part in unit masking.",
        "Correct: Masking is a systemd-only capability exposed by the systemd_service module.",
        "Wrong: dnf manages packages; it does not mask units."
      ],
      source: "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      prompt: "You test a firewall rule with immediate: true but without permanent: true, and the test passes. What is the state of the rule after the firewall is next reloaded or the node reboots?",
      options: [
        "The rule persists in the stored configuration and is re-applied automatically",
        "The rule is lost, because immediate applies to the running firewall only and permanent is what stores it",
        "The rule persists, because immediate implies permanent on the running firewall",
        "The rule is copied into every zone the interface belongs to on reload"
      ],
      correct: 1,
      difficulty: 2,
      explanation: "immediate applies the rule to the running firewall at once; permanent is the option that writes it into the stored configuration. Without permanent the rule vanishes on reload or reboot.",
      optionReasons: [
        "Wrong: Nothing is written to the stored configuration without permanent: true.",
        "Correct: immediate affects only the running firewall; permanent is required for the rule to survive a reload or reboot.",
        "Wrong: immediate and permanent are independent; neither implies the other.",
        "Wrong: firewalld does not propagate rules across zones."
      ],
      source: "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    }
  ],
  "RHCE-d2s3": [
    {
      prompt: "A task must run only on hosts whose OS family is RedHat, and you want the condition to read the gathered fact properly. Which expression in the when clause does that?",
      options: [
        "when: ansible_os_family == 'RedHat', which reads a bare top-level variable",
        "when: ansible_facts == 'RedHat', which compares the whole facts dictionary",
        "when: ansible_facts['ansible_os_family'] == 'RedHat', which reads the fact out of the ansible_facts dictionary",
        "when: os_family == 'RedHat', which relies on the fact being injected as a differently named variable"
      ],
      correct: 2,
      difficulty: 2,
      explanation: "The lesson's own example reads the fact out of the ansible_facts dictionary; relying on a bare fact name is the listed common mistake.",
      optionReasons: [
        "Wrong: Using when with a bare fact name instead of reading it out of ansible_facts is the mistake the lesson calls out.",
        "Wrong: ansible_facts is a dictionary of all facts; comparing it to a string is never true.",
        "Correct: Reading ansible_facts['ansible_os_family'] is the form the lesson itself uses for a condition on a gathered fact.",
        "Wrong: No such injected variable exists; the fact lives inside ansible_facts."
      ],
      source: "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      prompt: "Your task should run only when the host is both in the RedHat family and running systemd. How do you join the two tests in the when clause?",
      options: [
        "With and, because every condition joined with and must hold for the task to run",
        "With or, because any one of the joined conditions is enough for the task to run",
        "With not, which inverts each test so both must fail",
        "With xor, which runs the task when exactly one condition holds"
      ],
      correct: 0,
      difficulty: 2,
      explanation: "Several conditions joined with and must all hold; conditions joined with or need only one of them.",
      optionReasons: [
        "Correct: and requires every joined condition to be true, which is what 'both' demands.",
        "Wrong: or would run the task when either condition holds, which is broader than required.",
        "Wrong: not inverts a test; it does not combine two requirements.",
        "Wrong: xor is not a boolean join used in a when clause."
      ],
      source: "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      prompt: "A task may run when the host is either a RedHat-family system or a Debian-family system. How do you join the two tests?",
      options: [
        "With and, because both conditions must hold for the task to run",
        "With not, which enables the task when neither condition holds",
        "With then, which chains the two tests in sequence",
        "With or, because only one of the joined conditions needs to hold"
      ],
      correct: 3,
      difficulty: 2,
      explanation: "Conditions joined with or need only one of them to hold, which is exactly the either/or requirement.",
      optionReasons: [
        "Wrong: and would require a host to be both families at once, which no host is.",
        "Wrong: not inverts a test; it does not combine two alternatives.",
        "Wrong: there is no then connective in a when clause.",
        "Correct: or lets the task run when either of the joined conditions is true."
      ],
      source: "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      prompt: "A risky migration step needs a recovery path placed next to it: if anything inside the step fails, a set of repair tasks must run, but nothing should run when the step succeeds. Which construct fits?",
      options: [
        "A handler, because it runs at the end of the play after changes are notified",
        "A block with a rescue section, because the rescue tasks run only when something inside the block failed",
        "ignore_errors on the task, because the failure is then recorded and the play continues",
        "A loop, because the repair runs once per item in the migration list"
      ],
      correct: 1,
      difficulty: 3,
      explanation: "A block with a rescue section is the other answer besides ignore_errors: the recovery tasks run only when something inside the block failed, which is where a repair and a retry belong.",
      optionReasons: [
        "Wrong: A handler runs at the end of the play when notified by a change; it is not a recovery path tied to a failing block.",
        "Correct: rescue tasks execute only after a failure inside the block, which is exactly the required repair-on-failure semantics.",
        "Wrong: ignore_errors lets the play continue but attaches no recovery tasks at all.",
        "Wrong: A loop repeats a task; it does not react to failure."
      ],
      source: "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      prompt: "Your play rewrites a service's configuration file, and the service must be restarted, but only when the file actually changed and only after all the other tasks have run. What is the right construct?",
      options: [
        "A rescue section, because it runs at the end of the play",
        "ignore_errors, because the restart must survive a failure of the rewrite task",
        "A handler, because it is notified by a change and runs at the end of the play",
        "An always section, because it runs regardless of how the play ends"
      ],
      correct: 2,
      difficulty: 3,
      explanation: "A handler is a task that is notified by a change and runs at the end of the play, which is how a service is restarted after its configuration file has been rewritten.",
      optionReasons: [
        "Wrong: rescue runs only on failure inside a block; it neither waits for the end nor keys off changes.",
        "Wrong: ignore_errors only controls failure handling; it does not defer a restart to the end of the play.",
        "Correct: Handlers run at the end of the play when notified by a change, which matches restart-on-change semantics.",
        "Wrong: An always section runs even when the block failed; handlers are the change-triggered, end-of-play mechanism."
      ],
      source: "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      prompt: "Inside a loop, the task you are repeating needs the current value of the list being iterated. Which variable holds it?",
      options: [
        "item, the variable that holds the value of the current iteration",
        "The list variable itself, which resolves to the current entry inside the loop",
        "index, a counter that starts at zero for the first iteration",
        "label, the short identifier printed for each iteration"
      ],
      correct: 0,
      difficulty: 2,
      explanation: "The value of the current iteration is item; the list itself comes from a variable, a list written in the task, or the result of another task.",
      optionReasons: [
        "Correct: item is the variable that holds the current iteration's value.",
        "Wrong: The list variable is the whole list; using it as the value is the common mistake of not using the current item.",
        "Wrong: No such automatic counter is defined by the lesson; item carries the value.",
        "Wrong: label is a loop_control setting that shortens printed output; it is not bound to the value."
      ],
      source: "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      prompt: "A gradual rollout includes a step expected to fail on the nodes still being built. The play must carry on for those nodes, and you need recovery logic that runs only after that step fails, not at the end of the play. Which pairing does the lesson point to?",
      options: [
        "ignore_errors plus a handler, so the failure is logged and the recovery runs at the end of the play",
        "ignore_errors on the task alone, because the recap will then show the failure and nothing else is needed",
        "A loop over the affected nodes, so each node gets its own attempt and its own failure",
        "A block with a rescue section, so the recovery tasks sit next to the task that can fail and run only when it fails"
      ],
      correct: 3,
      difficulty: 3,
      explanation: "ignore_errors lets the play continue but attaches no recovery; a rescue section is where a repair and a retry belong because it runs only when something inside the block failed.",
      optionReasons: [
        "Wrong: A handler runs at the end of the play and only when notified by a change; it is the wrong place for immediate recovery.",
        "Wrong: ignore_errors records and continues but provides no recovery path at all.",
        "Wrong: A loop repeats a task; it does not react to or recover from failure.",
        "Correct: A block with rescue puts the recovery next to the failing task and runs it only on failure."
      ],
      source: "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      prompt: "A loop task sets the account name to \"{{ backup_accounts }}\" instead of \"{{ item }}\". What happens on each iteration?",
      options: [
        "Each iteration receives the current account, because Ansible substitutes the current entry automatically",
        "Every iteration uses the whole list as the value instead of the current item",
        "The task fails with an undefined variable error on the first iteration",
        "The loop runs once for the first entry and skips the rest"
      ],
      correct: 1,
      difficulty: 2,
      explanation: "The loop variable item holds the current iteration's value; using the list variable instead passes the entire list on every iteration, which is the mistake the lesson calls out.",
      optionReasons: [
        "Wrong: Ansible does not rewrite the variable for you; the expression is evaluated as written.",
        "Correct: Every iteration renders the whole list as the value because the current item was never referenced.",
        "Wrong: backup_accounts is defined, so no undefined-variable error occurs.",
        "Wrong: The loop still iterates fully; each iteration just receives the same whole-list value."
      ],
      source: "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    }
  ]
};
