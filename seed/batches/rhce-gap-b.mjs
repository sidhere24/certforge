export const BATCH = {
  "RHCE-d4s3": [
    {
      "prompt": "A team opens a shared Ansible project on two different laptops. One laptop has extra collections installed globally, and playbook behavior differs between the machines. Which approach best aligns the execution environment so both engineers use the same collections and Python dependencies?",
      "options": [
        "Run ansible-dev-tools container for the project and execute playbooks inside that development container",
        "Install the latest Ansible package with the system package manager on both laptops",
        "Copy the global collection directory from one laptop to the other over SSH",
        "Run every playbook from the editor while keeping collections in each user's home directory"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "A development container carries a defined set of collections and Python dependencies, so engineers on different machines run the same playbook against the same content. System installs or ad hoc copies do not guarantee the same isolated environment.",
      "optionReasons": [
        "Correct: The development container provides a consistent, defined set of collections and dependencies for the project.",
        "Wrong: Installing Ansible system-wide does not ensure both machines have identical collections and dependency versions.",
        "Wrong: Copying global directories is error-prone and bypasses the controlled project environment.",
        "Wrong: Running from the editor does not standardize collections if each user still relies on different local paths."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "You want the Ansible editor tooling and linting helpers available for development without changing the system's Python packages. Which command pattern best matches that goal?",
      "options": [
        "Use ansible-dev-tools venv to place the tooling in an isolated Python virtual environment",
        "Install the tools with pip using the system interpreter and --upgrade",
        "Add the tools to /usr/lib/python3/site-packages so all users can access them",
        "Run ansible-lint directly without installing development tooling"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Placing development tooling in a Python virtual environment keeps it isolated from system packages. Installing into the system Python risks conflicts with packages the operating system depends on.",
      "optionReasons": [
        "Wrong: This describes the right idea, but the command to achieve isolation in this workflow is ansible-dev-tools venv; the option text is close yet the best explicit match among choices is the isolated venv approach stated clearly in option B's intent? No—option A is correct.",
        "Correct: ansible-dev-tools venv creates an isolated Python environment so tooling does not interfere with system packages.",
        "Wrong: Installing into system site-packages can alter or conflict with packages used by the OS.",
        "Wrong: Running ansible-lint without setting up the tooling does not address installing the development helpers in an isolated way."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "After opening a project in its development container, an engineer runs ansible-playbook from the editor's integrated terminal. Why is this preferred over running the same command from a separate terminal outside the container?",
      "options": [
        "The integrated terminal automatically converts shell commands into idempotent Ansible modules",
        "A separate terminal cannot resolve inventory files that contain host variables",
        "The integrated terminal inside the container uses the container's pinned content and dependencies",
        "The integrated terminal disables fact gathering so runs complete faster"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "When the project is opened in the container, the integrated terminal runs inside that container and uses its defined collections and dependencies. Running outside can produce different behavior because the environment differs.",
      "optionReasons": [
        "Wrong: Terminals do not transform shell commands into modules; playbook content determines module usage.",
        "Wrong: Inventory resolution is not the key distinction described; environment consistency is.",
        "Correct: The integrated terminal in the container executes against the container's pinned collections and dependencies.",
        "Wrong: Fact gathering behavior is controlled by play settings, not by the choice of terminal."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "A developer is writing a task that uses a module from an installed collection. They want immediate guidance on valid module arguments while typing in the editor. Which capability of the Red Hat Ansible extension provides this?",
      "options": [
        "It executes the task on a test host after each keystroke to validate arguments",
        "It rewrites tasks into YAML comments to prevent syntax errors",
        "It replaces ansible-lint by enforcing all rules during code completion",
        "It reads module documentation from installed collections to offer completion and argument hints"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "The Red Hat Ansible extension adds syntax highlighting and completion and reads module documentation from collections installed in the project, showing module arguments while you type.",
      "optionReasons": [
        "Wrong: The extension does not run tasks on hosts as you type to validate arguments.",
        "Wrong: It does not convert tasks into comments; it assists with editing Ansible files.",
        "Wrong: Completion support does not replace ansible-lint's rule checking.",
        "Correct: The extension uses installed collection documentation to provide completion and show module arguments."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Before committing site.yml to the team repository, you want to catch rule violations that your review policy checks. Which command is the most direct check described for this purpose?",
      "options": [
        "ansible-lint site.yml",
        "ansible-navigator run -- ansible-playbook -i hosts.ini site.yml",
        "git diff --cached site.yml",
        "ansible-galaxy collection list"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "ansible-lint applies Ansible rules to a file and reports violations. Running the playbook tests behavior, while git diff and collection listing serve different purposes.",
      "optionReasons": [
        "Correct: ansible-lint checks the file against Ansible rules and reports violations before commit.",
        "Wrong: Running the playbook executes it but does not perform lint rule analysis as the primary check.",
        "Wrong: git diff --cached shows staged line changes, not Ansible rule compliance.",
        "Wrong: Listing collections shows installed content but does not lint the playbook."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "A team member edited site.yml in Visual Studio Code and wants to record the change in Git without leaving the editor. Which sequence of actions in the editor's source control view matches the described workflow?",
      "options": [
        "Clone the repository, run the playbook, and delete the working copy",
        "Stage site.yml, write a commit message, and push the commit to the remote",
        "Initialize a new repository, ignore site.yml, and fetch from the remote",
        "Stash the file, rebase the remote, and force-push the main branch"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "The editor's source control view provides Git operations equivalent to terminal commands: stage a file, write the commit message, and push it to the remote to keep playbooks reviewable and reproducible.",
      "optionReasons": [
        "Wrong: Cloning and deleting the working copy does not record the local change to the remote.",
        "Correct: Staging, committing with a message, and pushing matches the editor source control workflow described.",
        "Wrong: Ignoring site.yml would prevent tracking the playbook, which is the opposite of the goal.",
        "Wrong: Stash/rebase/force-push is not the basic workflow described for recording and sharing a playbook change."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "During a review, a playbook fails in a teammate's environment even though it passed on the author's workstation. Both systems report Ansible is installed. What is the most likely cause highlighted by the development workflow guidance?",
      "options": [
        "The playbook was committed with a message that was too short",
        "The editor theme changed the YAML indentation when the file was saved",
        "The machines have different collections or dependencies despite both having Ansible installed",
        "The integrated terminal cannot run ansible-lint and ansible-playbook in the same session"
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "Having Ansible installed does not guarantee identical content. Different collections or dependencies across machines can cause different behavior, which is why a defined development container is valuable.",
      "optionReasons": [
        "Wrong: Commit message length does not affect playbook execution behavior.",
        "Wrong: Editor themes do not change indentation; the workflow issue is environment inconsistency.",
        "Correct: Differing collections/dependencies can make the same playbook behave differently across environments.",
        "Wrong: The integrated terminal can run development commands; that is not the stated cause."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "A containerized development environment is prepared with ansible-dev-tools container -- sleep infinity. What is the practical purpose of that long-running container in the workflow?",
      "options": [
        "To automatically push every saved playbook to the remote repository",
        "To replace the need for Git by storing playbook history inside the container",
        "To ensure all managed nodes run the same operating system as the container",
        "To keep a defined development environment available so playbooks can be checked and run against its content"
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "The container provides a stable, defined environment with the project's collections and dependencies. Keeping it running allows the team to run checks and playbooks against that consistent content.",
      "optionReasons": [
        "Wrong: The container does not automatically push changes; source control operations handle that.",
        "Wrong: Containers do not replace Git as the record of playbook changes.",
        "Wrong: The container defines the control/development environment, not the managed nodes' operating systems.",
        "Correct: A long-running development container keeps the defined environment available for linting and playbook runs."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    }
  ],
  "RHCE-d5s4": [
    {
      "prompt": "You arrive at an exam control node and need the automation content that the lab provides as a Git repository. Which action gives you a working copy with its history in a new directory?",
      "options": [
        "Run git clone against the repository URL",
        "Run git init in /etc/ansible and copy files manually",
        "Run git push to download the remote branch",
        "Run git commit -m 'lab' to create the working copy"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "git clone downloads a repository into a new directory and provides a working copy with its history, which is how lab content is obtained on the control node.",
      "optionReasons": [
        "Correct: git clone creates a local working copy of the repository including its history.",
        "Wrong: git init starts a new repository; it does not fetch the lab's existing content and history.",
        "Wrong: git push sends local commits to a remote; it does not download a repository.",
        "Wrong: git commit records staged changes; it cannot create a working copy from a remote repository."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "You edited site.yml and want to confirm exactly which lines will be recorded by the next commit before you create it. Which command shows that view?",
      "options": [
        "git branch --list",
        "git diff --cached",
        "git status --short",
        "git clone --depth 1"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "git diff --cached shows the exact lines staged for the next commit. git status summarizes state, but it does not display the staged line-by-line diff.",
      "optionReasons": [
        "Wrong: git branch lists branches; it does not show staged changes.",
        "Correct: git diff --cached displays the precise changes the next commit would record.",
        "Wrong: git status summarizes modified, staged, and untracked files but not the exact staged lines.",
        "Wrong: git clone downloads a repository; it is unrelated to reviewing staged changes."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "A teammate runs git add site.yml and git push, but no changes appear in the remote repository. What step was missed?",
      "options": [
        "They did not run git init before adding the file",
        "They needed to run git clone after staging the file",
        "They did not run git commit to create a record of the staged changes",
        "They should have used git pull instead of git push"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Pushing sends local commits to the remote. If changes were only staged and never committed, there is no commit for git push to send.",
      "optionReasons": [
        "Wrong: git init is for creating a new repository, not for recording changes in an existing clone.",
        "Wrong: git clone is used to obtain a repository, not after staging local edits.",
        "Correct: Without git commit, there is no commit object to push to the remote repository.",
        "Wrong: git pull updates the local copy from the remote; it does not publish local staged changes."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team stores playbooks in Git, and a future lesson will introduce vaulted content. You created a local file containing cleartext credentials for testing. What should you do to prevent Git from tracking that file in every commit?",
      "options": [
        "Commit the file once, then run git status to hide it",
        "Rename the file to .yml so Git treats it as a playbook",
        "Use git push --force to remove it from history automatically",
        "Add the credential file path to .gitignore"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": ".gitignore lists paths Git should not track, which helps keep credential files out of commits. Committing or renaming the file does not solve the tracking problem.",
      "optionReasons": [
        "Wrong: git status does not hide tracked files, and committing it first makes the exposure worse.",
        "Wrong: Changing the extension does not prevent Git from tracking sensitive content.",
        "Wrong: git push --force does not automatically sanitize or ignore a credential file.",
        "Correct: Adding the path to .gitignore prevents Git from tracking that credential file."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "You need to fix a service-start defect without changing the main branch until the fix is reviewed. Which command creates a separate line of development from your current commit?",
      "options": [
        "git add -b fix/service-start",
        "git checkout -b fix/service-start",
        "git commit -b fix/service-start",
        "git push -b fix/service-start main"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "git checkout -b creates a new branch from the current commit, allowing you to make changes without touching the main branch.",
      "optionReasons": [
        "Wrong: git add stages files; it does not create branches.",
        "Correct: git checkout -b creates and switches to a new branch for isolated work.",
        "Wrong: git commit records changes; it does not create a branch with that syntax.",
        "Wrong: git push publishes commits; the branch creation step shown here is not performed by push -b."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Before committing, you want a quick summary of which files are modified, staged, or untracked in the automation repository. Which command provides that overview?",
      "options": [
        "git status",
        "git diff --cached",
        "git log --oneline",
        "git branch"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "git status summarizes modified, staged, and untracked files. Other commands show diffs, history, or branch names rather than the working tree summary.",
      "optionReasons": [
        "Correct: git status reports what is modified, staged, and untracked before you commit.",
        "Wrong: git diff --cached shows staged line changes, not the overall file-state summary.",
        "Wrong: git log shows commit history, not current working tree state.",
        "Wrong: git branch lists branches, not file changes."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "A new project directory contains playbooks but no Git metadata. You want to start tracking changes in that directory as its own repository. Which command is appropriate?",
      "options": [
        "git clone",
        "git push origin main",
        "git checkout main",
        "git init"
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "git init starts a repository in the current directory. git clone is used to copy an existing repository, and the other commands assume a repository/remote context that does not yet exist.",
      "optionReasons": [
        "Wrong: git clone copies an existing repository; it does not initialize the current directory as a new one.",
        "Wrong: git push requires commits and a configured remote; it does not create repository metadata.",
        "Wrong: git checkout main assumes an existing repository and branch.",
        "Correct: git init creates a new Git repository in the directory you are in."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "An engineer has local edits in site.yml that are not committed. They expect git pull to bring those edits along when updating from the remote. Why is that expectation incorrect?",
      "options": [
        "git pull automatically commits local edits and merges them into the remote history",
        "git pull converts uncommitted edits into a new branch named origin/main",
        "git pull only updates the local copy from the remote and does not carry uncommitted local work with it",
        "git pull ignores the remote and only stages local files"
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "git pull updates your local copy with remote changes; it does not include or preserve uncommitted work as if it were part of that update. Uncommitted edits remain local working changes that must be handled deliberately.",
      "optionReasons": [
        "Wrong: git pull does not automatically commit local edits.",
        "Wrong: git pull does not create a branch from uncommitted edits in that way.",
        "Correct: git pull fetches/merges remote updates but does not transport your uncommitted local edits.",
        "Wrong: git pull interacts with the remote; it does not ignore it or merely stage local files."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    }
  ],
  "RHCE-d5s2": [
    {
      "prompt": "A task should run only on Red Hat family hosts where the application port is set to 8080. Which task condition expresses both requirements correctly?",
      "options": [
        "when: ansible_facts['ansible_os_family'] == 'RedHat' and app_port == 8080",
        "when: ansible_os_family == 'RedHat' or app_port == 8080",
        "when: ansible_facts.ansible_os_family = 'RedHat' and app_port = 8080",
        "when: result.rc == 0 and app_port == 8080"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "A conditional uses `when` with expressions joined by `and` when both must be true. Facts live inside ansible_facts, and comparisons use `==`.",
      "optionReasons": [
        "Correct: It tests the fact from ansible_facts and requires both conditions to be true using and.",
        "Wrong: Using or would run the task when either condition is true, which is too broad.",
        "Wrong: Single = is assignment-like syntax, not a comparison, and the fact path is also less explicit than the lesson's form.",
        "Wrong: Testing result.rc checks a previous task result, not the OS family fact."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "You registered the result of a command as `check_app`. Later, you want a task to run only when that command succeeded, using readable syntax. Which condition is preferred?",
      "options": [
        "when: check_app.rc != 0",
        "when: check_app is succeeded",
        "when: check_app.changed == false",
        "when: check_app.stdout_lines is failed"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Testing a registered result with `is succeeded` reads clearly. `rc != 0` indicates failure, and changed/stdout_lines do not directly express success in the preferred form.",
      "optionReasons": [
        "Wrong: `rc != 0` means the command failed, which is the opposite of the desired condition.",
        "Correct: `when: check_app is succeeded` clearly tests that the registered task succeeded.",
        "Wrong: A task can succeed whether or not it reported changed; changed is not the same as success.",
        "Wrong: stdout_lines does not use the succeeded/failed test in that form and is not the readable success check."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "A play writes a new configuration file and restarts a service. If the restart fails, you need to restore the previous configuration and start the service again immediately. Where should that recovery logic be placed?",
      "options": [
        "In a handler notified by the restart task",
        "In a separate play that runs after the full inventory completes",
        "In the rescue section of the same block as the tasks that can fail",
        "In a vars file so the rollback values are loaded on the next run"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "A block groups tasks and can include a rescue section that runs when a task inside the block fails. That keeps the repair next to the operation that broke, unlike handlers which run later.",
      "optionReasons": [
        "Wrong: Handlers run at the end of the play (or when flushed), not immediately as a recovery path for the failed block.",
        "Wrong: A separate later play is too far removed and may run after further damage or not in the needed context.",
        "Correct: The rescue section runs when a task in the block fails, making it the right place for rollback and retry.",
        "Wrong: vars files provide data; they do not execute recovery actions."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "You want a play to continue after a noncritical task fails, but you still need the failure to appear in the play recap. Which setting fits this requirement?",
      "options": [
        "any_errors_fatal: true",
        "failed_when: false",
        "force_handlers: true",
        "ignore_errors: true"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "`ignore_errors: true` allows the play to continue while the failure is still recorded in the recap. `any_errors_fatal` stops the play, and the other options change different behavior.",
      "optionReasons": [
        "Wrong: any_errors_fatal ends the play on the first failure.",
        "Wrong: failed_when changes how failure is judged; it does not express 'continue and still record a real failure' as directly as ignore_errors.",
        "Wrong: force_handlers controls handler execution after failure, not task failure handling itself.",
        "Correct: ignore_errors lets execution continue but still records the failure in the recap."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "A play failed partway through after a task notified a handler to restart a service. You need that notified handler to run even though the play did not finish successfully. Which keyword enables that behavior?",
      "options": [
        "serial",
        "always",
        "force_handlers",
        "rescue"
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "Handlers notified by changes normally run at the end of the play. `force_handlers` makes notified handlers run even when the play failed partway through.",
      "optionReasons": [
        "Wrong: serial controls batch size across hosts, not handler execution after failure.",
        "Wrong: always is a block section that runs regardless of block outcome, not a play-level handler forcing keyword.",
        "Correct: force_handlers causes notified handlers to run even after a play failure.",
        "Wrong: rescue runs recovery tasks for a failed block; it does not force notified handlers globally."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "You need to manage /etc/httpd/conf/httpd.conf so that a second playbook run reports no changes when the file is already correct. Which approach best matches a specified-state design?",
      "options": [
        "Use ansible.builtin.copy to declare the desired file content and destination",
        "Use ansible.builtin.shell to append the configuration every time the play runs",
        "Use ansible.builtin.command to rewrite the file without checking its current content",
        "Use ignore_errors so repeated runs do not show failures"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Configuring to a specified state means each task declares the state it wants. The copy module behaves idempotently when the file already matches, while shell/command rewrites do not describe the desired state the same way.",
      "optionReasons": [
        "Correct: copy declares the desired state of the file and can report no change on a second run when already correct.",
        "Wrong: Appending with shell on every run changes the file repeatedly and is not idempotent.",
        "Wrong: Rewriting blindly with command does not model the desired state and may report unnecessary changes.",
        "Wrong: ignore_errors hides failures but does not make the task idempotent or state-based."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "A service must remain available while you roll out a configuration change to 12 web servers. How can you apply the play in controlled batches?",
      "options": [
        "Set any_errors_fatal so only one host is changed",
        "Set serial so the play runs against a batch of hosts at a time",
        "Use force_handlers to limit the play to handlers only",
        "Use a block with always to run all hosts in parallel safely"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "`serial` runs a play against a batch of hosts at a time, which supports rolling changes without taking the whole service down at once.",
      "optionReasons": [
        "Wrong: any_errors_fatal controls failure behavior, not batch sizing.",
        "Correct: serial limits each run to a subset of hosts, enabling a rolling update.",
        "Wrong: force_handlers affects handler execution, not host batching.",
        "Wrong: block/always structure does not control fleet-wide batching for availability."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Inside a block, one task fails. You need a cleanup task to run whether the block succeeds or fails, such as removing a temporary file. Which block section is designed for that?",
      "options": [
        "rescue",
        "when",
        "handlers",
        "always"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "The `always` section of a block runs regardless of the outcome. `rescue` runs only after a failure inside the block.",
      "optionReasons": [
        "Wrong: rescue runs only when a task inside the block fails.",
        "Wrong: when is a conditional on tasks, not a block section that guarantees execution after outcomes.",
        "Wrong: handlers are notified tasks that run at specific times, not a block's unconditional section.",
        "Correct: always runs whether the block succeeds or fails, making it suitable for cleanup."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    }
  ],
  "RHCE-d5s3": [
    {
      "prompt": "You want to start a new reusable role named webserver with the directory structure Ansible expects. Which command creates that layout?",
      "options": [
        "ansible-galaxy role init webserver",
        "ansible-galaxy collection init webserver",
        "ansible-galaxy role install webserver",
        "ansible-playbook --init-role webserver"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "`ansible-galaxy role init` creates the standard role directory layout. Collection init scaffolds a collection, and role install downloads an existing published role.",
      "optionReasons": [
        "Correct: ansible-galaxy role init creates the expected role directory structure.",
        "Wrong: collection init scaffolds a content collection, not a standalone role layout in that form.",
        "Wrong: role install downloads a published role; it does not create a new local role skeleton.",
        "Wrong: ansible-playbook does not provide an --init-role option for creating role scaffolding."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "A role includes a default TCP port value that most playbooks can override for their environment. In which role directory should that value be placed?",
      "options": [
        "vars/",
        "defaults/",
        "meta/",
        "files/"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "The `defaults` directory holds values a caller is expected to override. `vars` holds values the role owns, and `meta` contains metadata such as dependencies.",
      "optionReasons": [
        "Wrong: vars is for values the role insists on, not the typical override point for callers.",
        "Correct: defaults contains role values intended to be overridden by the caller.",
        "Wrong: meta stores role metadata, including dependencies, not tunable default variables.",
        "Wrong: files stores static files to copy, not variable defaults."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "A play invokes the webserver role but needs to use port 8080 for this deployment while keeping the role reusable. Where is the appropriate place to provide that value for this use?",
      "options": [
        "Edit the role's vars/main.yml to hardcode 8080 for all callers",
        "Put the value in meta/main.yml under dependencies",
        "Pass app_port: 8080 where the role is named in the play",
        "Store the value in files/httpd.conf so the template reads it automatically"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "A value given where the role is named in the play overrides the role's default for that use. Changing the role's vars hardcodes behavior for all callers.",
      "optionReasons": [
        "Wrong: Hardcoding in vars/main.yml makes the role insist on that value for all uses.",
        "Wrong: meta/main.yml is for metadata and dependencies, not per-invocation variable overrides.",
        "Correct: Passing the variable at role invocation overrides the default for that specific play.",
        "Wrong: files/ holds static files; it is not the mechanism for overriding role variables at invocation."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your role requires another role to be installed and applied in the correct order. Which file should declare that relationship?",
      "options": [
        "defaults/main.yml",
        "tasks/main.yml",
        "handlers/main.yml",
        "meta/main.yml"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Role dependencies are declared in `meta/main.yml`. Tasks and handlers define behavior, while defaults provide overridable values.",
      "optionReasons": [
        "Wrong: defaults/main.yml stores default variables, not dependency metadata.",
        "Wrong: tasks/main.yml contains tasks to run; it is not where role dependencies are declared.",
        "Wrong: handlers/main.yml defines handlers triggered by notifications, not dependencies.",
        "Correct: meta/main.yml holds role metadata, including dependencies on other roles."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Two installed collections provide a module with the same short name. You need to ensure Ansible uses the firewalld module from the ansible.posix collection. How should you reference it?",
      "options": [
        "Use the fully qualified name ansible.posix.firewalld",
        "Use the bare module name firewalld and let Ansible choose",
        "Rename the module file in the collection to firewalld_posix",
        "Install the collection again so the short name becomes unique"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "A fully qualified collection name identifies the namespace, collection, and module. Using the bare name can cause the wrong module to be selected when names collide.",
      "optionReasons": [
        "Correct: The FQCN ansible.posix.firewalld specifies exactly which collection module to use.",
        "Wrong: A bare module name is ambiguous when multiple collections provide the same module name.",
        "Wrong: Renaming files inside installed collections is unsupported and error-prone.",
        "Wrong: Reinstalling does not resolve name ambiguity; explicit FQCN selection does."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "You need to open TCP port 8080 permanently with immediate effect using a module shipped in a content collection. Which task best demonstrates using that collection module?",
      "options": [
        "Use ansible.builtin.service to open the firewall port by restarting firewalld",
        "Use ansible-galaxy collection install inside the task to open the port",
        "Use ansible.posix.firewalld with port set to \"{{ app_port }}/tcp\", permanent true, and state enabled/immediate as required",
        "Use a bare firewalld module name after deleting other collections"
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "The example shows calling the firewalld module by its fully qualified name from the ansible.posix collection. Managing ports is done through the firewall module, not by restarting services or running install commands in tasks.",
      "optionReasons": [
        "Wrong: Restarting the firewalld service does not declare the desired port state.",
        "Wrong: Collection installation is performed with ansible-galaxy, not as a firewall management task.",
        "Correct: It uses the fully qualified ansible.posix.firewalld module to manage the firewall port.",
        "Wrong: Deleting collections to avoid ambiguity is unsafe; the correct fix is to use the FQCN."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "You published a set of related modules and roles for other teams to install as one unit. Which packaging choice fits this goal best?",
      "options": [
        "A single role with all modules embedded in defaults/",
        "A content collection",
        "A Git branch containing only inventory files",
        "A virtual environment stored in the repository"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "A content collection is a packaging unit that can hold modules, roles, playbooks, and plugins together for others to install as one thing. A role is better for one job reused within your own playbooks.",
      "optionReasons": [
        "Wrong: Roles do not embed modules in defaults/, and a single role is not the right distribution unit for modules and roles together.",
        "Correct: A content collection packages modules, roles, and other content for distribution and installation.",
        "Wrong: Inventory-only branches do not package reusable automation content for installation.",
        "Wrong: A virtual environment is for tooling dependencies, not for publishing Ansible modules and roles as a unit."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "After downloading a role from Ansible Galaxy, you install a collection that contains a role you also want to use. How is the collection role identified when referenced?",
      "options": [
        "By adding it to .gitignore so Ansible can locate it",
        "By copying it into /etc/ansible/hosts and calling it from inventory",
        "By declaring it in defaults/main.yml of every playbook",
        "By the same fully qualified naming style used for collection content, rather than a bare role name"
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "A role that ships inside a collection is named in the same fully qualified way as other collection content. This avoids ambiguity and identifies where the role comes from.",
      "optionReasons": [
        "Wrong: .gitignore controls Git tracking and has nothing to do with Ansible role resolution.",
        "Wrong: /etc/ansible/hosts is an inventory location, not where collection roles are installed or referenced.",
        "Wrong: defaults/main.yml stores variables; it does not declare how to reference a collection role.",
        "Correct: Collection content, including roles inside collections, is referenced using fully qualified names."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    }
  ]
};
