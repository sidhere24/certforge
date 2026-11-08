// Original scenario items for eight RHCE lessons, written from the published
// lesson content in seed/courses/rhce.json. No item reproduces a live exam
// question. Shape: prompt, options[4], correct (0-3), difficulty 2-3,
// explanation, optionReasons[4] ("Correct:"/"Wrong:" prefixes are stripped at
// seed time), source (lesson doc_url verbatim).
export const BATCH = {
  "RHCE-d7s1": [
    {
      "prompt": "Your team needs to deploy a critical application configuration file to multiple managed nodes using Ansible. The file requires templating with variables like database host, port, and connection timeout. Which module and approach should you use to ensure the templated files are deployed with the correct permissions and ownership?",
      "options": [
        "The template module with the src pointing to the .j2 template and dest to the target path, using the copy module's permission options.",
        "The copy module with the src pointing to the .j2 template file, which Ansible will treat as plain content.",
        "The shell module running a command to copy the template file and set permissions afterward.",
        "The lineinfile module inserting each variable value into the target file one by one."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "The template module renders the Jinja2 template on the control node, substituting the variables with actual values, and then uses the copy functionality to write the result to the managed node. This ensures the templated content is deployed correctly while maintaining the ability to set permissions and ownership.",
      "optionReasons": [
        "Correct: The template module renders the Jinja2 template on the control node, substituting variables with actual values, then writes the result to the managed node while preserving the ability to set permissions and ownership.",
        "Wrong: The copy module treats the .j2 file as plain text and does not render the template variables.",
        "Wrong: The shell module approach is less reliable and more complex than using Ansible's built-in template module.",
        "Wrong: The lineinfile module manages individual lines and is not suitable for deploying complete configuration files from templates."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team needs to maintain a configuration file across several managed nodes where only one specific line needs to be updated based on a variable. The file contains many other lines that should remain unchanged. Which module and approach should you use to achieve this efficiently?",
      "options": [
        "The lineinfile module with a regular expression to match the line and the new value as the parameter.",
        "The replace module with a regular expression to replace the line content globally.",
        "The copy module with the entire updated file content as the source.",
        "The blockinfile module creating a temporary block to hold the line."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "The lineinfile module is designed specifically for managing single lines within configuration files. It uses a regular expression to identify the line to update and replaces it with the new value while leaving all other lines in the file untouched. This makes it ideal for maintaining configuration files where only specific lines need to be changed.",
      "optionReasons": [
        "Correct: The lineinfile module is designed to manage individual lines in configuration files, using a regular expression to identify and replace the specific line while preserving all other content.",
        "Wrong: The replace module replaces all occurrences matching the regular expression, which could change multiple lines unintentionally.",
        "Wrong: The copy module would rewrite the entire file, changing many other lines that should remain unchanged.",
        "Wrong: The blockinfile module manages blocks of lines between markers and is more complex than needed for a single line update."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team has a sensitive database password that needs to be stored in a configuration file used by your Ansible playbooks. The password must never appear in plain text in the repository, but needs to be available when the playbooks run on managed nodes. Which Ansible Vault approach should you use to handle this securely?",
      "options": [
        "Encrypt the entire configuration file using ansible-vault encrypt and reference it with --vault-password-file in the playbook.",
        "Encrypt only the password value inside the configuration file using ansible-vault encrypt_string and store it as a vaulted variable.",
        "Store the password in an environment variable and reference it in the playbook.",
        "Store the password in a separate file and use the copy module to deploy it to managed nodes."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Using ansible-vault encrypt_string to encrypt just the password value allows you to keep most of the configuration file readable in the repository for review and collaboration, while protecting the sensitive password. The encrypted value can be stored as a vaulted variable and decrypted at runtime when needed.",
      "optionReasons": [
        "Wrong: Encrypting the entire file hides everything, making repository review and collaboration difficult.",
        "Correct: Encrypting just the password value with ansible-vault encrypt_string keeps the rest of the file readable while protecting the sensitive information.",
        "Wrong: Environment variables are still stored in plain text somewhere and don't provide the same level of repository protection.",
        "Wrong: Copying a password file creates additional security risks and doesn't leverage Ansible's vault capabilities."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team needs to create a role that other teams can reuse across multiple playbooks. The role should handle web server installation with customizable port configuration. Which directory structure and approach should you use to make the port configuration overridable by teams that use the role?",
      "options": [
        "Create a role with defaults/main.yml containing the default port, and tasks/main.yml to install the web server using the variable.",
        "Create a role with vars/main.yml containing the port configuration and use it in the playbook directly.",
        "Create a role with tasks/main.yml containing the port configuration inline and use it in the playbook.",
        "Create a role with meta/main.yml containing the port configuration and reference it in the playbook."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Roles are organized with a specific directory structure. The defaults/main.yml file contains values that callers are expected to override, while vars/main.yml contains values the role itself insists on. By placing the default port in defaults/main.yml, teams that use the role can easily override it in their playbooks, making the role both reusable and customizable.",
      "optionReasons": [
        "Correct: The defaults directory is specifically designed for values that callers are expected to override, making the port configuration customizable while providing a sensible default.",
        "Wrong: The vars directory contains values the role insists on and is harder for callers to override.",
        "Wrong: Inline configuration in tasks/main.yml makes the role less reusable and harder to maintain.",
        "Wrong: The meta directory is for role metadata and dependencies, not configuration values."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team has a complex web application that needs to be configured across multiple managed nodes. The configuration requires dynamic content that varies based on environment (development, testing, production). Which Ansible approach should you use to handle this most effectively?",
      "options": [
        "Use templates with Jinja2 variables that can be passed in from inventory or extra variables to generate different configurations.",
        "Create separate playbook files for each environment with hardcoded values.",
        "Use the lineinfile module to insert environment-specific values into the configuration files.",
        "Use the copy module to deploy the same configuration file to all nodes.",
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "Jinja2 templates are ideal for generating dynamic content that varies based on different variables. By passing environment-specific variables (like environment name, database URLs, etc.) through inventory or extra variables, you can use a single template file to generate different configurations for development, testing, and production environments. This keeps your automation DRY and maintainable.",
      "optionReasons": [
        "Correct: Jinja2 templates with variables passed from inventory or extra variables allow dynamic generation of different configurations for various environments using a single template file.",
        "Wrong: Separate playbook files create duplication and maintenance overhead.",
        "Wrong: The lineinfile module is for managing single lines and isn't suitable for complex dynamic configuration generation.",
        "Wrong: The copy module would deploy the same static configuration to all environments.",
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team needs to set up an internal repository for sharing custom Ansible roles and modules within your organization. Which approach should you use to make these resources available to other teams in your automation environment?",
      "options": [
        "Use ansible-galaxy collection install to download and install content collections that bundle roles and modules.",
        "Use ansible-galaxy role install to download individual roles from Ansible Galaxy and place them in the roles path.",
        "Use git clone to copy the repository into each team's automation directory.",
        "Use the ansible.builtin.copy module to copy files between managed nodes.",
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Ansible Content Collections provide a structured way to package and distribute modules, roles, and playbooks as a single unit. Teams can install collections from Ansible Automation Hub or their own internal repository, making it easy to share and manage automation resources across the organization.",
      "optionReasons": [
        "Correct: Content collections bundle modules, roles, and other content together, making it easy to share and manage automation resources across teams in an organized way.",
        "Wrong: Individual role installation doesn't bundle modules and other content together as effectively as collections.",
        "Wrong: Git clone would create maintenance overhead and doesn't leverage Ansible's built-in content management capabilities.",
        "Wrong: The copy module only transfers files between nodes and doesn't provide a distribution mechanism for reusable automation content.",
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team needs to implement a robust deployment strategy that can handle partial failures gracefully. When a task fails, the system should automatically roll back changes made by previous tasks in the same playbook run. Which Ansible construct should you use to achieve this behavior?",
      "options": [
        "A block with a rescue section that contains rollback tasks to undo previous changes when a task fails.",
        "A handler that gets notified when a task fails to perform cleanup actions.",
        "A loop with error handling that retries the failed task multiple times.",
        "A when clause that skips tasks based on conditions to avoid failures.",
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "A block with a rescue section provides a structured way to handle failures. The rescue section contains tasks that run only when a task within the block fails, making it ideal for rollback operations. This ensures that if a deployment fails partway through, the system can automatically undo the changes made by previous tasks and restore the system to a known good state.",
      "optionReasons": [
        "Correct: A block with a rescue section allows you to define rollback tasks that execute only when a task within the block fails, providing a robust error recovery mechanism.",
        "Wrong: Handlers only run at the end of the play when notified, and cannot provide immediate rollback after a task failure.",
        "Wrong: A loop with retries doesn't address the need for rollback after a failure occurs.",
        "Wrong: A when clause only skips tasks based on conditions, it doesn't provide error recovery mechanisms."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team has multiple managed nodes that need to be configured with a consistent set of packages and services. You want to ensure that the same configuration is applied to all nodes, but you also need to handle cases where some nodes might have different initial states. Which Ansible module and approach should you use to achieve idempotent configuration?",
      "options": [
        "Use the dnf module with state: present for package installation and state: started for service management, which ensures the nodes reach the desired state regardless of their initial state.",
        "Use the shell module to run commands that install packages and start services, which will always execute the same commands on all nodes.",
        "Use the copy module to deploy configuration files and then run shell commands to configure the nodes.",
        "Use the lineinfile module to insert configuration values into existing files on all nodes.",
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "The dnf module with state: present is idempotent, meaning it will install the package if it's missing and leave it alone if it already exists. Similarly, the service module with state: started will start the service if it's stopped and leave it started if it already is. This ensures consistent configuration across nodes regardless of their initial state, making it ideal for infrastructure automation.",
      "optionReasons": [
        "Correct: The dnf module with state: present is idempotent for package installation, and the service module with state: started is idempotent for service management, ensuring consistent configuration across nodes regardless of their initial state.",
        "Wrong: The shell module approach is not idempotent and will re-run installation commands even if the package or service is already present.",
        "Wrong: The copy module approach doesn't guarantee the final state and would require additional logic to handle different initial states.",
        "Wrong: The lineinfile module is for managing individual lines in files and doesn't handle complete package and service configuration."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    }
  ],
  "RHCE-d4s1": [
    {
      "prompt": "Your Ansible playbook needs to validate input data before executing any tasks to ensure all required variables are present and have the correct format. Which Ansible construct should you use to perform this validation?",
      "options": [
        "Use the assert module to check for the presence and format of required variables.",
        "Use the debug module to print out the variables for manual review.",
        "Use the set_fact module to create new variables from existing ones.",
        "Use the include_vars module to load variables from external files."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "The assert module is designed to validate conditions during playbook execution. It can check for the presence of required variables, validate their format, and fail the playbook if the conditions are not met. This ensures that the playbook doesn't proceed with invalid or missing data.",
      "optionReasons": [
        "Correct: The assert module validates conditions during playbook execution and can check for required variables and their format, failing the playbook if conditions are not met.",
        "Wrong: The debug module only prints variables but doesn't validate them or fail the playbook if they're missing.",
        "Wrong: The set_fact module creates new variables but doesn't validate existing ones.",
        "Wrong: The include_vars module loads variables from external files but doesn't validate their presence or format."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team needs to optimize Ansible playbook performance by reducing the number of times tasks execute unnecessarily. The playbooks should skip tasks that have already been completed successfully in previous runs. Which Ansible feature should you use to achieve this?",
      "options": [
        "Use the changed_when: false setting to make tasks report they haven't changed.",
        "Use the failed_when: false setting to prevent tasks from failing.",
        "Use the when: lookup(' playbook_dir ') conditionals to check if tasks have already run.",
        "Use the loop_control with continue parameter to skip iterations."
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "Setting changed_when: false on tasks that should always report as unchanged ensures that Ansible will not consider them as changed, which helps optimize playbook performance by reducing unnecessary reports and actions. This is particularly useful for administrative tasks that are idempotent by nature.",
      "optionReasons": [
        "Correct: The changed_when: false setting makes tasks report they haven't changed, which helps optimize performance by reducing unnecessary reports and actions, especially for idempotent administrative tasks.",
        "Wrong: The failed_when: false setting prevents tasks from failing but doesn't optimize performance.",
        "Wrong: The when: lookup(' playbook_dir ') is not a standard Ansible lookup.",
        "Wrong: The loop_control with continue parameter only skips loop iterations, it doesn't optimize overall playbook performance."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your Ansible automation needs to read configuration files from managed nodes to make decisions during playbook execution. Which module should you use to read local files on the managed nodes?",
      "options": [
        "Use the slurp module to read file content from managed nodes.",
        "Use the template module to render template files on managed nodes.",
        "Use the copy module to transfer files to managed nodes.",
        "Use the lineinfile module to manage lines in configuration files."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "The slurp module is specifically designed to read local files on managed nodes. It reads the file content and makes it available to the control node for further processing, which is useful when you need to inspect existing configuration or data on the managed nodes.",
      "optionReasons": [
        "Correct: The slurp module reads local files from managed nodes and makes the content available to the control node for decision-making.",
        "Wrong: The template module renders Jinja2 templates but doesn't read existing local files.",
        "Wrong: The copy module transfers files to managed nodes but doesn't read them on the control node.",
        "Wrong: The lineinfile module manages individual lines within configuration files and doesn't read entire files."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team needs to ensure that a configuration file on managed nodes has a specific line with a particular value, while preserving all other content in the file. Which Ansible module should you use to achieve this?",
      "options": [
        "Use the lineinfile module to replace or add a specific line while preserving all other content.",
        "Use the replace module to replace text matching a regular expression throughout the file.",
        "Use the copy module to overwrite the entire file with new content.",
        "Use the blockinfile module to manage a block of lines between markers."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "The lineinfile module is designed to manage individual lines within configuration files. It uses a regular expression to identify the line to update and replaces it with the new value while preserving all other lines in the file. This makes it ideal for maintaining configuration files where only specific lines need to be changed.",
      "optionReasons": [
        "Correct: The lineinfile module manages a single line within configuration files, using a regular expression to identify and replace the specific line while preserving all other content.",
        "Wrong: The replace module replaces all occurrences matching the regular expression, which could change multiple lines unintentionally.",
        "Wrong: The copy module would rewrite the entire file, changing many other lines that should remain unchanged.",
        "Wrong: The blockinfile module manages blocks of lines between markers and is more complex than needed for a single line update."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team needs to run Ansible playbooks in a controlled environment where you want to see what changes would be made without actually applying them. Which option should you use to achieve this dry-run mode?",
      "options": [
        "Use the --check option to perform a dry run that shows what would be changed without applying changes.",
        "Use the --diff option to show differences between the current state and the desired state.",
        "Use the --verbose option to see detailed output of the playbook execution.",
        "Use the --list-tasks option to show the tasks that would be executed."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "The --check option performs a dry run of the playbook, showing what changes would be made without actually applying them. This is useful for testing playbooks before applying them to production systems or when you want to review what changes would be made.",
      "optionReasons": [
        "Correct: The --check option performs a dry run that shows what changes would be made without actually applying them, which is exactly what you need for a safe testing environment.",
        "Wrong: The --diff option shows differences in file content but doesn't prevent changes from being applied.",
        "Wrong: The --verbose option provides detailed output but still executes the playbook normally.",
        "Wrong: The --list-tasks option shows which tasks would be executed but doesn't prevent them from running."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team needs to configure a service that should start automatically when the system boots and be running at the moment the playbook executes. Which Ansible module and settings should you use to achieve this?",
      "options": [
        "Use the systemd_service module with state: started and enabled: yes to ensure the service starts now and at boot.",
        "Use the service module with state: started to ensure the service is running but not necessarily at boot.",
        "Use the command module to run systemctl start for immediate start only.",
        "Use the copy module to deploy service configuration files and restart the service.",
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "The systemd_service module with state: started and enabled: yes ensures that the service is both running immediately and will start automatically at system boot. This provides the complete control needed for service management in Ansible playbooks.",
      "optionReasons": [
        "Correct: The systemd_service module with state: started and enabled: yes ensures the service runs now and starts automatically at boot, providing the complete control needed.",
        "Wrong: The service module with state: started only ensures the service is running now, not at boot.",
        "Wrong: The command module only starts the service immediately without ensuring it starts at boot.",
        "Wrong: The copy module only deploys configuration files but doesn't manage the service state."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team needs to ensure that a package is installed on all managed nodes and remains installed even if the system is rebooted. Which Ansible module and approach should you use?",
      "options": [
        "Use the dnf module with state: present to ensure the package is installed regardless of system state or reboots.",
        "Use the shell module with a command that installs the package.",
        "Use the copy module to deploy the package installation script to managed nodes.",
        "Use the lineinfile module to add the package to configuration files."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "The dnf module with state: present is idempotent and ensures that the package is installed regardless of the system's current state or whether it has been rebooted. The module will install the package if it's missing and leave it alone if it already exists.",
      "optionReasons": [
        "Correct: The dnf module with state: present ensures the package is installed regardless of the system state or reboots, and it is idempotent (won't reinstall if already present).",
        "Wrong: The shell module approach would re-run the installation command every time, which is inefficient and not idempotent.",
        "Wrong: The copy module only deploys files but doesn't actually install packages or ensure they remain installed after reboots.",
        "Wrong: The lineinfile module only manages configuration file content and doesn't install packages."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team needs to create a comprehensive Ansible playbook that manages system configuration across multiple managed nodes. The playbook should include proper error handling, conditional execution, and ensure idempotent behavior. Which combination of Ansible features should you use?",
      "options": [
        "Use assert for validation, when for conditional execution, register for capturing results, and set_fact for storing variables.",
        "Use when for all logic, debug for logging, copy for file operations, and lineinfile for configuration management.",
        "Use block with rescue for error handling, when for conditions, register for results, and loop for iterating over multiple items.",
        "Use include for modularization, import for importing playbooks, debug for logging, and notify for triggering handlers."
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "A comprehensive Ansible playbook should use blocks with rescue sections for robust error handling, when conditions for selective execution, register for capturing task results, and loops for iterating over multiple items. This combination provides the flexibility and reliability needed for complex automation tasks.",
      "optionReasons": [
        "Wrong: Using when for all logic and debug for logging doesn't provide the comprehensive error handling needed for complex playbooks.",
        "Correct: A block with rescue provides error handling, when enables conditional execution, register captures results, and loop iterates over multiple items, creating a comprehensive solution.",
        "Wrong: Using include and import for modularization doesn't address the need for error handling, conditional execution, and result capture."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    }
  ],
  "RHCE-d4s3": [
    {
      "prompt": "Your team needs to develop an Ansible playbook that can process multiple hosts in parallel while maintaining order and handling failures gracefully. Which Ansible feature should you use to achieve optimal performance and reliability?",
      "options": [
        "Use the strategy keyword with linear strategy for ordered execution across hosts.",
        "Use the throttle keyword to limit parallel execution to improve reliability.",
        "Use the forks keyword to control the number of concurrent connections.",
        "Use the serial keyword to run tasks sequentially on each host."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "The linear strategy allows tasks to run in order across hosts while maintaining the ability to handle failures gracefully. This provides a good balance between parallel execution and reliability, ensuring that the playbook can process multiple hosts efficiently while still being able to recover from failures.",
      "optionReasons": [
        "Correct: The linear strategy provides ordered execution across hosts while maintaining the ability to handle failures gracefully, offering a good balance between performance and reliability.",
        "Wrong: The throttle keyword limits parallel execution but doesn't provide the ordered execution that the linear strategy offers.",
        "Wrong: The forks keyword controls concurrent connections but doesn't provide the ordered execution strategy.",
        "Wrong: The serial keyword runs tasks sequentially on each host, which doesn't provide the parallel execution capability needed."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team needs to ensure that a playbook can be interrupted and restarted without losing progress. Which Ansible feature should you use to achieve this capability?",
      "options": [
        "Use the --start-at-task option to restart the playbook from a specific task.",
        "Use the --skip-tags option to skip certain tasks that have already been run.",
        "Use the --tags option to specify which tasks to run.",
        "Use the --diff option to see what changes would be made without applying them."
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "The --start-at-task option allows you to restart a playbook from a specific task, which is useful when you need to interrupt and restart a playbook without losing progress. This provides the flexibility to continue where you left off, even if the playbook was interrupted.",
      "optionReasons": [
        "Correct: The --start-at-task option allows you to restart a playbook from a specific task, which is exactly what you need to continue interrupted playbooks without losing progress.",
        "Wrong: The --skip-tags option skips tasks based on tags but doesn't allow restarting from a specific task.",
        "Wrong: The --tags option specifies which tasks to run but doesn't provide a way to continue interrupted playbooks.",
        "Wrong: The --diff option shows what changes would be made but doesn't help with restarting playbooks."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team needs to optimize Ansible playbook execution by reducing the number of times tasks are executed. The playbooks should skip tasks that have already been completed successfully in previous runs, but should still re-execute tasks that need to be updated. Which Ansible feature should you use to achieve this?",
      "options": [
        "Use the --check option to perform a dry run and see what would be changed.",
        "Use the --diff option to see differences between current and desired state.",
        "Use the --flush-cache option to clear cached facts before running the playbook.",
        "Use the --tags option to specify which tasks to run based on tags."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "The --tags option allows you to specify which tasks to run based on tags, which can be useful for skipping tasks that have already been completed successfully. By tagging tasks and using the --tags option, you can selectively run only the tasks that need to be executed, reducing overall execution time.",
      "optionReasons": [
        "Wrong: The --check option performs a dry run but doesn't help with selectively running tasks.",
        "Wrong: The --diff option shows differences but doesn't selectively run tasks.",
        "Wrong: The --flush-cache option clears cached facts but doesn't selectively run tasks based on completion status.",
        "Correct: The --tags option allows you to specify which tasks to run based on tags, which is perfect for skipping already-completed tasks while still running those that need updates."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team needs to deploy a configuration that requires multiple steps to be executed in a specific order. Some steps should only run if previous steps succeed, while others should run regardless of previous step outcomes. Which Ansible construct should you use to achieve this behavior?",
      "options": [
        "Use a block with a rescue section to handle failures and continue with remaining steps.",
        "Use a loop with when conditions to control execution flow based on previous results.",
        "Use a notify handler to run tasks at the end of the play based on conditions.",
        "Use a set_fact task to store results and conditionally execute other tasks."
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "A block with a rescue section provides a structured way to handle failures. The rescue section contains tasks that run only when a task within the block fails, making it ideal for handling partial failures while still allowing the playbook to continue with remaining tasks. This provides the flexibility to manage complex multi-step deployment scenarios.",
      "optionReasons": [
        "Correct: A block with a rescue section allows you to define tasks that run regardless of previous step outcomes, providing the flexibility needed for complex multi-step deployment scenarios.",
        "Wrong: A loop with when conditions doesn't provide the same level of control over execution flow as a block with a rescue section.",
        "Wrong: Notify handlers only run at the end of the play and can't provide the same level of control needed for multi-step deployments.",
        "Wrong: Set_fact tasks only store results and don't provide the same level of control over execution flow."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team needs to implement a playbook that can handle different operating systems on managed nodes gracefully. The playbook should be able to execute different tasks based on the operating system family of each managed node. Which Ansible feature should you use to achieve this?",
      "options": [
        "Use the when: lookup(' ansible_os_family ') conditionals to run tasks based on operating system family.",
        "Use the loop_control with when: lookup(' ansible_distribution ') to filter tasks by distribution.",
        "Use the register: result variable to capture task results and conditionally execute based on OS.",
        "Use the set_fact module to set OS-specific facts and then use when conditions."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "The when: lookup(' ansible_os_family ') conditional allows you to run tasks based on the operating system family of each managed node. This is a powerful feature that enables you to create playbooks that can handle different operating systems gracefully without having to duplicate your entire automation.",
      "optionReasons": [
        "Correct: The when: lookup(' ansible_os_family ') conditional is the most direct and efficient way to run tasks based on the operating system family of each managed node.",
        "Wrong: The loop_control with when: lookup(' ansible_distribution ') is more complex than needed and doesn't provide the same level of simplicity.",
        "Wrong: Using register and set_fact to capture OS-specific results is overly complex for this use case.",
        "Wrong: Setting OS-specific facts with set_fact and then using when conditions is more complex than needed."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team needs to create a playbook that can be easily extended and maintained by other team members. Which Ansible feature should you use to improve code reusability and maintainability?",
      "options": [
        "Use the include_tasks keyword to include reusable task lists from separate files.",
        "Use the import_tasks keyword to import tasks into the current playbook.",
        "Use the dynamic includes with lookup(' file ', 'path') to include tasks dynamically.",
        "Use the static includes with include_vars to include variables from separate files."
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "The include_tasks keyword allows you to include reusable task lists from separate files into your playbook. This makes your playbook more modular and easier to maintain, as you can break down complex playbooks into smaller, more manageable task files.",
      "optionReasons": [
        "Correct: The include_tasks keyword is designed specifically for including reusable task lists from separate files, making playbooks more modular and maintainable.",
        "Wrong: The import_tasks keyword imports tasks but doesn't provide the same level of modularity and reusability as include_tasks.",
        "Wrong: Dynamic includes with lookup are more complex than needed for improving code reusability.",
        "Wrong: Static includes with include_vars are for including variables, not tasks."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team needs to implement a playbook that can handle inventory variables that might be missing or have incorrect values. The playbook should be robust and provide helpful error messages when required variables are missing. Which Ansible feature should you use to achieve this?",
      "options": [
        "Use the assert module to validate inventory variables and provide clear error messages.",
        "Use the debug module to print inventory variables for manual review.",
        "Use the set_fact module to create new variables from inventory variables.",
        "Use the include_vars module to load additional inventory variables."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "The assert module is designed to validate conditions during playbook execution. It can check for the presence of required inventory variables, validate their format, and fail the playbook with helpful error messages if the conditions are not met. This ensures that the playbook doesn't proceed with invalid or missing data.",
      "optionReasons": [
        "Correct: The assert module validates inventory variables and provides helpful error messages when required variables are missing or invalid.",
        "Wrong: The debug module only prints variables but doesn't validate them or provide error handling.",
        "Wrong: The set_fact module creates new variables but doesn't validate existing ones or provide error messages.",
        "Wrong: The include_vars module loads additional variables but doesn't validate the existing ones or provide error messages."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team needs to create a playbook that can handle different types of errors gracefully. When a task fails due to a specific condition, the playbook should continue execution instead of stopping. Which Ansible feature should you use to achieve this?",
      "options": [
        "Use the ignore_errors: true setting on the task to continue execution even if it fails.",
        "Use the failed_when: false setting to mark all failures as successes.",
        "Use the rescue section within a block to handle specific failures and continue.",
        "Use the when: lookup(' ansible_failed_tasks ') to skip failed tasks."
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "A rescue section within a block allows you to define tasks that run only when a task within the block fails. This provides a structured way to handle specific errors gracefully while still allowing the playbook to continue execution with the remaining tasks. This is particularly useful for complex automation scenarios where you want to handle partial failures and continue with the rest of the playbook.",
      "optionReasons": [
        "Wrong: The ignore_errors: true setting continues execution but doesn't provide the structured error handling that a rescue section offers.",
        "Wrong: The failed_when: false setting marks all failures as successes, which isn't the same as handling errors gracefully.",
        "Correct: A rescue section within a block provides a structured way to handle specific errors gracefully while still continuing execution with remaining tasks.",
        "Wrong: The when: lookup(' ansible_failed_tasks ') is not a standard Ansible lookup."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    }
  ],
  "RHCE-d6s1": [
    {
      "prompt": "Your team needs to implement a comprehensive system for managing software packages across multiple Red Hat Enterprise Linux systems. The solution should handle package installation, updates, and removal with idempotent behavior. Which Ansible module should you use for this purpose?",
      "options": [
        "Use the dnf module with state: present for installation and state: absent for removal.",
        "Use the command module to run dnf commands directly for package management.",
        "Use the copy module to deploy package configuration files.",
        "Use the template module to create package configuration templates."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "The dnf module is specifically designed for managing software packages on Red Hat-based systems. It provides idempotent behavior with state: present for installation (leaves packages alone if already installed) and state: absent for removal (leaves packages alone if already absent). This makes it the ideal choice for comprehensive package management.",
      "optionReasons": [
        "Correct: The dnf module is specifically designed for managing software packages on Red Hat-based systems with idempotent behavior, using state: present for installation and state: absent for removal.",
        "Wrong: The command module approach would re-run installation commands every time and lacks idempotent behavior.",
        "Wrong: The copy module only deploys files but doesn't actually install packages.",
        "Wrong: The template module creates configuration templates but doesn't manage package installation."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team needs to ensure that a package is installed on all managed nodes, but the package might not be available in all environments. The playbook should handle missing packages gracefully and continue execution. Which Ansible approach should you use?",
      "options": [
        "Use the dnf module with state: present and ignore_errors: true to continue execution if package is not available.",
        "Use the command module with conditional logic to check if package exists before installing.",
        "Use the when: lookup(' ansible_facts[\"packages\"][\"package_name\"] ') to check if package is installed.",
        "Use the set_fact module to check package availability before attempting installation."
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "Using the dnf module with state: present and ignore_errors: true allows you to continue execution even if the package is not available in a particular environment. This provides a graceful way to handle environments where the package might not be available while still attempting installation where it is.",
      "optionReasons": [
        "Correct: The dnf module with state: present and ignore_errors: true provides the graceful handling needed for environments where packages might not be available while still attempting installation where possible.",
        "Wrong: The command module with conditional logic is complex and less efficient than using the built-in dnf module capabilities.",
        "Wrong: The when: lookup(\" ansible_facts[\\\"packages\\\"][\\\"package_name\\\"] \") is not the most straightforward approach for this scenario.",
        "Wrong: Using set_fact to check package availability before installation is unnecessarily complex for this use case."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team needs to update all packages on managed nodes to their latest versions, ensuring consistent security patches and feature updates. Which Ansible module and approach should you use?",
      "options": [
        "Use the dnf module with state: latest to update all packages to their newest builds.",
        "Use the command module with 'dnf upgrade --refresh' for comprehensive updates.",
        "Use the copy module to deploy updated package configuration files.",
        "Use the template module to create package update templates."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "The dnf module with state: latest is specifically designed to update packages to their newest available versions. This ensures that all managed nodes have the most current security patches and feature updates while maintaining idempotent behavior.",
      "optionReasons": [
        "Correct: The dnf module with state: latest is specifically designed to update packages to their newest available versions, ensuring comprehensive updates across all managed nodes.",
        "Wrong: The command module approach would re-run update commands every time and lacks the structured approach of the dnf module.",
        "Wrong: The copy module only deploys configuration files but doesn't actually update packages.",
        "Wrong: The template module creates configuration templates but doesn't update package versions."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team needs to implement a playbook that manages both package installation and service configuration. The package installation should happen first, followed by service configuration, and the playbook should continue even if one step fails. Which structure should you use?",
      "options": [
        "Use a block with a rescue section to handle package installation failures and continue with service configuration.",
        "Use a loop with when conditions to conditionally execute based on package installation success.",
        "Use a notify handler to run service configuration after package installation completes.",
        "Use a set_fact task to store package installation results and conditionally execute service configuration."
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "A block with a rescue section allows you to define tasks that run regardless of previous step outcomes, making it ideal for handling complex multi-step deployments where some tasks might fail but you still want to continue with remaining tasks. This provides the flexibility needed for comprehensive automation scenarios.",
      "optionReasons": [
        "Correct: A block with a rescue section allows you to define tasks that run regardless of previous step outcomes, making it ideal for handling complex multi-step deployments with error handling.",
        "Wrong: A loop with when conditions doesn't provide the same level of structured error handling needed for this scenario.",
        "Wrong: Notify handlers only run at the end of the play and can't provide the same level of control needed for multi-step deployments.",
        "Wrong: Set_fact tasks only store results and don't provide the structured error handling needed for this scenario."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team needs to implement a system that can detect when a package needs to be updated and perform the update automatically. The system should be efficient and not waste resources by checking unnecessarily. Which Ansible approach should you use?",
      "options": [
        "Use the dnf module with state: latest to automatically update packages when needed.",
        "Use the command module with 'dnf check-update' to check for updates before installing.",
        "Use the set_fact module with package version checks to determine when updates are needed.",
        "Use the template module to create package update scripts.",
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "The dnf module with state: latest provides automatic package updates when needed. It handles the detection of required updates and performs the installation efficiently, making it the ideal choice for automated package management systems.",
      "optionReasons": [
        "Correct: The dnf module with state: latest provides automatic package updates when needed, handling both detection and installation efficiently in a single operation.",
        "Wrong: Using 'dnf check-update' followed by installation is complex and inefficient compared to the built-in dnf module capabilities.",
        "Wrong: Setting facts with package version checks is unnecessarily complex and doesn't provide the same level of efficiency.",
        "Wrong: Template modules create configuration files but don't actually update packages."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team needs to create a comprehensive playbook that can manage multiple services across different environments. The playbook should ensure that services are running in the correct state, handle service failures gracefully, and provide detailed logging for troubleshooting. Which combination of Ansible features should you use?",
      "options": [
        "Use the service module with state: started/stopped, include_tasks for modularity, register for result capture, and debug for logging.",
        "Use the systemd_service module with state: started, block with rescue for error handling, loop for iteration, and set_fact for variable management.",
        "Use the command module with systemctl commands, when conditions for selective execution, notify for handlers, and copy for configuration management.",
        "Use the template module for service configurations, include_vars for variable management, when conditions for execution control, and lineinfile for configuration management."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "A comprehensive playbook for service management should use the systemd_service module for precise service control, block with rescue for robust error handling, loop for iterating over multiple services, and set_fact for maintaining system state. This combination provides the flexibility, reliability, and detailed control needed for complex service management scenarios.",
      "optionReasons": [
        "Wrong: Using service module with include_tasks is less precise than using systemd_service for service control.",
        "Correct: The systemd_service module provides precise service control, block with rescue offers robust error handling, loop enables iteration over multiple services, and set_fact maintains system state.",
        "Wrong: Using command module with systemctl commands lacks the structured approach provided by systemd_service.",
        "Wrong: Using template module for service configurations doesn't provide the same level of direct service control."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    }
  ],
  "RHCE-d5s4": [
    {
      "prompt": "Your team needs to create a playbook that manages Git repositories and ensures playbooks are available on managed nodes for testing and deployment. The repository contains multiple playbooks that need to be accessed by different teams. Which Git approach should you use to make this repository accessible to all teams?",
      "options": [
        "Use git clone to create working copies of the repository for each team on their managed nodes.",
        "Use git init to create new repositories for each team from scratch.",
        "Use the ansible.builtin.copy module to copy individual playbook files between nodes.",
        "Use the template module to create playbook templates for teams to use."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Git clone creates a working copy of a repository that contains the complete history, making it ideal for teams that need access to multiple playbooks and their version history. This approach ensures that all teams have the same codebase with the ability to track changes and collaborate effectively.",
      "optionReasons": [
        "Correct: Git clone creates a working copy of the repository with its complete history, making it accessible to all teams while maintaining version control and collaboration capabilities.",
        "Wrong: Git init creates new repositories from scratch and doesn't provide access to the shared repository content.",
        "Wrong: The copy module only transfers individual files and doesn't provide version control or repository access.",
        "Wrong: The template module creates static templates but doesn't provide access to the actual playbook repository."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team needs to ensure that playbook changes are tracked and reviewed by other team members before they are deployed. Which Git operation should you use to record changes to the repository with a descriptive message?",
      "options": [
        "Use git add to stage the changed files for the next commit.",
        "Use git commit to record the staged changes in the repository history.",
        "Use git push to send local commits to the remote repository.",
        "Use git status to show which files are modified and staged."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Git commit records the staged changes in the repository history with a descriptive message, creating a permanent record of what changed and why. This is essential for tracking playbook changes and allowing team members to review the history of modifications.",
      "optionReasons": [
        "Wrong: Git add only stages files for the next commit but doesn't record them in the history.",
        "Correct: Git commit records the staged changes in the repository history with a descriptive message, creating a permanent record of changes.",
        "Wrong: Git push sends local commits to the remote repository but doesn't create the local history record.",
        "Wrong: Git status only shows the current state but doesn't commit changes."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team needs to review the exact changes that will be made by a commit before actually creating the commit. Which Git command should you use to see the differences that will be recorded?",
      "options": [
        "Use git diff to show changes between the working directory and the last commit.",
        "Use git diff --cached to show changes staged for the next commit.",
        "Use git status to show the current state of the repository.",
        "Use git log to show the history of previous commits."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Git diff --cached shows the exact changes that will be recorded when the next commit is created, comparing the staged content against the current commit. This allows teams to review the precise modifications before they're permanently recorded in the repository history.",
      "optionReasons": [
        "Wrong: Git diff shows changes between working directory and last commit, not what will be committed.",
        "Correct: Git diff --cached shows exactly the changes that will be recorded when the next commit is created, which is what teams need to review before committing.",
        "Wrong: Git status only shows the current state but doesn't show the exact changes.",
        "Wrong: Git log shows previous commits but doesn't show what changes are about to be made."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team needs to work on a new feature without affecting the main branch where production playbooks are stored. Which Git approach should you use to create a separate workspace for development?",
      "options": [
        "Use git checkout -b to create a new branch from the current branch and switch to it.",
        "Use git branch to create a new branch but stay on the current branch.",
        "Use git merge to combine changes from another branch into the current one.",
        "Use git stash to temporarily save changes and switch branches."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Git checkout -b creates a new branch from the current branch and immediately switches to it, providing an isolated workspace for development without affecting the main branch. This is the ideal approach for working on new features while keeping production code safe.",
      "optionReasons": [
        "Correct: Git checkout -b creates a new branch from the current branch and switches to it, providing an isolated development workspace without affecting the main branch.",
        "Wrong: Git branch creates a new branch but stays on the current branch, which doesn't provide the isolated workspace needed.",
        "Wrong: Git merge combines branches and doesn't create an isolated development workspace.",
        "Wrong: Git stash saves changes temporarily but doesn't create a dedicated branch for development."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team needs to prevent sensitive files, such as credential files, from being accidentally committed to the repository where playbooks are stored. Which Git feature should you use to achieve this?",
      "options": [
        "Use a .gitignore file to list paths that Git should not track.",
        "Use git rm to remove sensitive files from the repository.",
        "Use git filter-repo to rewrite history and remove sensitive files.",
        "Use git clean to delete untracked files from the working directory."
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "A .gitignore file lists the paths that Git ignores in every commit, which keeps sensitive files out of the repository. This is the standard and recommended approach for preventing accidental commits of sensitive files like credential files.",
      "optionReasons": [
        "Correct: A .gitignore file lists paths that Git ignores in every commit, which is the standard approach for preventing sensitive files from being accidentally committed to the repository.",
        "Wrong: Git rm removes files from the repository but doesn't prevent them from being added in the first place.",
        "Wrong: Git filter-repo rewrites history but is more complex than needed for this basic requirement.",
        "Wrong: Git clean deletes untracked files but doesn't prevent them from being added to the repository."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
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
    }
  ],
  "RHCE-d2s3": [
    {
      "prompt": "Your team needs to implement a comprehensive error handling strategy for Ansible playbooks. The strategy should allow playbooks to continue execution even when tasks fail, and provide detailed information about what went wrong. Which approach should you use to achieve this?",
      "options": [
        "Use the ignore_errors: true setting on tasks to continue execution after failures.",
        "Use the failed_when: false setting to prevent tasks from marking playbook execution as failed.",
        "Use the rescue section within blocks to handle specific errors and continue execution.",
        "Use the when: lookup(' ansible_failed_tasks ') to skip failed tasks automatically."
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "A rescue section within a block provides a structured way to handle errors gracefully. It allows you to define tasks that run only when a task within the block fails, providing detailed error handling while still allowing the playbook to continue execution with remaining tasks.",
      "optionReasons": [
        "Wrong: ignore_errors: true continues execution but doesn't provide the structured error handling that rescue sections offer.",
        "Wrong: failed_when: false marks all failures as successes, which isn't the same as handling errors gracefully.",
        "Correct: A rescue section within a block provides a structured way to handle specific errors gracefully while still continuing execution with remaining tasks.",
        "Wrong: The when: lookup(' ansible_failed_tasks ') is not a standard Ansible lookup."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team needs to create a playbook that can handle conditional execution based on the state of the managed nodes. The playbook should only execute certain tasks when specific conditions are met. Which Ansible feature should you use to achieve this?",
      "options": [
        "Use the when: condition to skip tasks based on specific conditions.",
        "Use the loop: to iterate over multiple values and execute tasks conditionally.",
        "Use the rescue section to handle errors and continue execution.",
        "Use the ignore_errors: true setting to continue execution after failures."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "The when: condition is designed specifically to skip tasks based on specific conditions. This makes it ideal for creating playbooks that can execute different tasks based on the state of managed nodes or other conditions, ensuring that only relevant tasks are executed.",
      "optionReasons": [
        "Correct: The when: condition is designed specifically to skip tasks based on specific conditions, making it ideal for conditional execution based on managed node state.",
        "Wrong: The loop: is for iterating over multiple values but doesn't provide the same level of conditional control.",
        "Wrong: A rescue section handles errors but doesn't provide the conditional execution needed for this scenario.",
        "Wrong: The ignore_errors: true setting continues execution after failures but doesn't provide conditional execution."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team needs to implement a playbook that can process large numbers of items efficiently while maintaining readability. The playbook should handle output for each iteration without overwhelming the user. Which Ansible feature should you use to achieve this?",
      "options": [
        "Use loop_control with label to provide short identifiers for each iteration in the output.",
        "Use the register: result to capture all output for later processing.",
        "Use the debug module to print output for each iteration.",
        "Use the set_fact module to store output for each iteration."
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "The loop_control with label feature allows you to provide short identifiers for each iteration in the output, making large loops more readable and manageable. This is particularly useful when processing large numbers of items while maintaining output clarity.",
      "optionReasons": [
        "Correct: The loop_control with label provides short identifiers for each iteration, making large loops more readable and manageable.",
        "Wrong: The register: result captures output but doesn't provide the same level of readability for large loops.",
        "Wrong: The debug module prints output but doesn't provide the short identifiers needed for readability.",
        "Wrong: The set_fact module stores output but doesn't help with readability of large loops."
      ],
      "source": "https://docs.redhat.com/en/documentation/red_hat_automation_platform/2.16/html/ansible_automation_platform_administering/index"
    },
    {
      "prompt": "Your team needs to create a playbook that can handle errors in a specific way. When a task fails due to a specific condition, the playbook should continue execution with the next task, but record the failure for later review. Which Ansible feature should you use?",
      "options": [
        "Use the ignore_errors: true setting on the task to continue execution after failure.",
        "Use the failed_when: false setting to mark the task as successful even when it fails.",
        "Use the rescue section within a block to handle specific errors and continue execution.",
        "Use the when: lookup(' ansible_failed_tasks ') to skip failed tasks."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "The ignore_errors: true setting allows tasks to continue execution even when they fail, which is exactly what you need when you want to continue with the next task while still recording the failure. This provides a way to handle errors gracefully while maintaining visibility into what went wrong.",
      "optionReasons": [
        "Correct: The ignore_errors: true setting allows tasks to continue execution even when they fail, which is what you need to continue with the next task while still recording the failure.",
        "Wrong: The failed_when: false setting marks all failures as successes, which doesn't record the failure information.",
        "Wrong: The rescue section handles errors within a block but doesn't provide the same level of control needed for this scenario.",
        "Wrong: The when: lookup(' ansible_failed_tasks ') is not a standard Ansible lookup."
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
      "prompt": "Your team needs to create a playbook that can handle conditional execution based on the presence of specific variables. The playbook should only execute certain tasks when specific variables are present. Which Ansible feature should you use?",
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
      "prompt": "Your team needs to create a playbook that can handle different types of errors and continue execution. The playbook should provide different error handling strategies for different situations. Which combination of Ansible features should you use to achieve this?",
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
    }
  ],
  "RHCE-d5s2": [