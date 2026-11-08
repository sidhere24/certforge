    {
      "prompt": "Your team needs to create a playbook that can be reviewed by other team members before it's deployed to production. Which Git operation should you use to push your committed changes to the remote repository where other team members can review them?",
      "options": [
        "Use git push to send your local commits to the remote repository.",
        "Use git merge to combine your changes with the remote branch.",
        "Use git pull to fetch and merge changes from the remote repository.",
        "Use git fetch to download objects from the remote repository."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Git push sends your local commits to the remote repository, making them available for other team members to review. This is essential for collaborative development where team members need to review changes before deploying them to production.",
      "optionReasons": [
        "Correct: Git push sends your local commits to the remote repository, making them available for other team members to review before deployment.",
        "Wrong: Git merge combines branches but doesn't send your changes to the remote repository for review.",
        "Wrong: Git pull fetches and merges changes but doesn't send your changes to the remote repository.",
        "Wrong: Git fetch downloads objects but doesn't push your changes to the remote repository."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team needs to work on a critical bug fix that must be deployed urgently to production. The fix should be made directly to the main branch to minimize time to resolution. Which Git operation should you use to edit files on the main branch?",
      "options": [
        "Use git checkout -b to create a new branch and edit files on that branch.",
        "Use git checkout to switch to the main branch and edit files directly.",
        "Use git merge to merge changes from another branch into the main branch.",
        "Use git rebase to reapply commits on top of the main branch."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Git checkout allows you to switch to the main branch and edit files directly, which is the appropriate approach for urgent bug fixes that need to be deployed immediately to production. This minimizes the time to resolution by avoiding the overhead of creating and merging branches.",
      "optionReasons": [
        "Wrong: Git checkout -b creates a new branch, which adds unnecessary complexity for urgent bug fixes.",
        "Correct: Git checkout lets you switch to the main branch and edit files directly, which is ideal for urgent bug fixes that need immediate deployment to production.",
        "Wrong: Git merge combines branches but doesn't directly enable editing on the main branch.",
        "Wrong: Git rebase reapplies commits but doesn't directly enable editing on the main branch."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team needs to create a playbook that follows Ansible's recommended directory structure for roles. Which directory should contain the variables that can be overridden by playbooks that use the role?",
      "options": [
        "The defaults directory, which contains the overridable values that callers are expected to override.",
        "The vars directory, which contains the values the role itself owns.",
        "The tasks directory, which contains the work the role performs.",
        "The meta directory, which contains the metadata for the role."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "The defaults directory is specifically designed to contain values that callers are expected to override. This is the standard Ansible role structure, where playbooks can override default values while the role provides sensible defaults.",
      "optionReasons": [
        "Correct: The defaults directory contains the overridable values that callers are expected to override, which is the standard Ansible role structure.",
        "Wrong: The vars directory contains values the role insists on and is harder for callers to override.",
        "Wrong: The tasks directory contains the work the role performs and is not where configuration values are stored.",
        "Wrong: The meta directory contains metadata for the role and is not where configuration values are stored."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team needs to implement a playbook that can handle conditional execution based on the presence of specific variables. The playbook should only execute certain tasks when specific variables are present. Which Ansible feature should you use?",
      "options": [
        "Use the when: lookup(' ansible_var_name ') to check if variables are present before executing tasks.",
        "Use the set_fact module to set variables based on their presence.",
        "Use the debug module to print variables for manual review.",
        "Use the include_vars module to load additional variables."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "The when: lookup allows you to check if specific variables are present before executing tasks. This makes it ideal for creating playbooks that can conditionally execute based on the presence of variables, ensuring that only relevant tasks are executed.",
      "optionReasons": [
        "Correct: The when: lookup allows you to check if specific variables are present before executing tasks, making it ideal for conditional execution based on variable presence.",
        "Wrong: The set_fact module sets variables but doesn't check their presence before executing tasks.",
        "Wrong: The debug module prints variables but doesn't provide conditional execution based on their presence.",
        "Wrong: The include_vars module loads additional variables but doesn't provide conditional execution based on their presence."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team needs to implement a playbook that can handle different types of errors and continue execution. The playbook should provide different error handling strategies for different situations. Which combination of Ansible features should you use to achieve this?",
      "options": [
        "Use the ignore_errors: true setting for all tasks to ensure they all continue execution after failures.",
        "Use the rescue section within blocks to handle specific errors and continue execution.",
        "Use the failed_when: false setting to prevent tasks from marking playbook execution as failed.",
        "Use the when: condition to skip tasks based on specific conditions."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "A rescue section within blocks provides a structured way to handle specific errors and continue execution. This combination of features allows you to create playbooks that can handle different types of errors while maintaining the ability to continue execution and record the failures for later review.",
      "optionReasons": [
        "Wrong: Using ignore_errors: true for all tasks doesn't provide the structured error handling needed for different error types.",
        "Correct: A rescue section within blocks provides a structured way to handle specific errors and continue execution, which is ideal for different error handling scenarios.",
        "Wrong: The failed_when: false setting marks all failures as successes and doesn't provide proper error handling.",
        "Wrong: The when: condition skips tasks based on conditions but doesn't handle the errors themselves."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team needs to create a playbook that follows Ansible's recommended directory structure for roles. Which directory should contain the variables that can be overridden by playbooks that use the role?",
      "options": [
        "The defaults directory, which contains the overridable values that callers are expected to override.",
        "The vars directory, which contains the values the role itself owns.",
        "The tasks directory, which contains the work the role performs.",
        "The meta directory, which contains the metadata for the role."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "The defaults directory is specifically designed to contain values that callers are expected to override. This is the standard Ansible role structure, where playbooks can override default values while the role provides sensible defaults.",
      "optionReasons": [
        "Correct: The defaults directory contains the overridable values that callers are expected to override, which is the standard Ansible role structure.",
        "Wrong: The vars directory contains values the role insists on and is harder for callers to override.",
        "Wrong: The tasks directory contains the work the role performs and is not where configuration values are stored.",
        "Wrong: The meta directory contains metadata for the role and is not where configuration values are stored."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    }
  ]
};