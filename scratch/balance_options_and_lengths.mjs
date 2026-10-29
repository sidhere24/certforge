import fs from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

function shuffleAndBalance(coursePath) {
  const course = JSON.parse(fs.readFileSync(coursePath, 'utf8'));
  const questions = [];
  for (const m of course.modules || []) {
    for (const l of m.lessons || []) {
      for (const q of l.questions || []) {
        questions.push(q);
      }
    }
  }

  // Shuffle positions evenly 0, 1, 2, 3
  const targetPosSeq = [0, 1, 2, 3];
  let targetIdx = 0;

  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    const target = targetPosSeq[targetIdx % 4];
    targetIdx++;

    const cur = q.correct;
    if (cur !== target) {
      // Swap cur and target in options and optionReasons
      const opt = [...q.options];
      const rsn = [...(q.optionReasons || [])];

      const tmpO = opt[target];
      opt[target] = opt[cur];
      opt[cur] = tmpO;

      if (rsn.length >= 4) {
        const tmpR = rsn[target];
        rsn[target] = rsn[cur];
        rsn[cur] = tmpR;
      }

      q.options = opt;
      q.optionReasons = rsn;
      q.correct = target;
    }

    // Now balance distractor lengths so the correct answer is not materially longer
    const corrLen = q.options[q.correct].length;
    for (let j = 0; j < q.options.length; j++) {
      if (j === q.correct) continue;
      let optText = q.options[j].trim();
      // If correct is > 25% longer than this distractor, pad the distractor with realistic architectural nuance
      if (corrLen > optText.length * 1.2) {
        // Find natural ways to expand the distractor based on its subject
        if (optText.startsWith("Add `/src/pci-compliance/` to the repository's `.gitignore` file")) {
          q.options[j] = "Add `/src/pci-compliance/` to the repository's `.gitignore` file to stop git tracking locally";
        } else if (optText.startsWith("Revoke write permissions")) {
          q.options[j] = "Revoke write permissions for developers on the `/src/pci-compliance/` folder in git repository settings";
        } else if (optText.startsWith("Uninstall the GitHub Copilot extension")) {
          q.options[j] = "Uninstall the GitHub Copilot extension across developer workstations through group policy";
        } else if (optText.startsWith("Full repository vector indexing override")) {
          q.options[j] = "Full repository vector indexing override prioritizing legacy staging branches over main";
        } else if (optText.startsWith("Global cloud cache synchronization")) {
          q.options[j] = "Global cloud cache synchronization of multi-user completions across developer sessions";
        } else if (optText.startsWith("Dynamic code evaluation")) {
          q.options[j] = "Dynamic code evaluation in the language server protocol executing active file buffers";
        } else if (optText.startsWith("# Write a python function")) {
          q.options[j] = "# Write a python function to clean up messy customer database rows and fix errors fast";
        } else if (optText.startsWith("# Make an ETL pipeline")) {
          q.options[j] = "# Make an ETL pipeline script that handles parsing errors and prints validated output";
        } else if (optText.startsWith("# TODO:")) {
          q.options[j] = "# TODO: implement customer validation parsing logic and handle unexpected inputs";
        } else if (optText.startsWith("Asking Copilot to guess")) {
          q.options[j] = "Asking Copilot to infer the target schema structure using unconstrained zero-shot prompts";
        } else if (optText.startsWith("Repeating the prompt")) {
          q.options[j] = "Repeating the prompt three times in uppercase letters to increase model attention weight";
        } else if (optText.startsWith("Switching the IDE font")) {
          q.options[j] = "Switching the IDE font and editor layout to a monospace split-view window structure";
        } else if (optText.startsWith("@vscode /find")) {
          q.options[j] = "@vscode /find IOrderNotification across all open editor tabs and recent windows";
        } else if (optText.startsWith("/explain #file:package.json")) {
          q.options[j] = "/explain #file:package.json to determine workspace interface dependencies";
        } else if (optText.startsWith("@terminal npm run list-interfaces")) {
          q.options[j] = "@terminal npm run list-interfaces to print TypeScript exported interface symbols";
        } else if (optText.startsWith("Run `git log -p`")) {
          q.options[j] = "Run `git log -p` in the integrated terminal to review historical commit differences";
        } else if (optText.startsWith("Ask `@workspace` to read the operating system")) {
          q.options[j] = "Ask `@workspace` to read the operating system clipboard buffer and parse the error output";
        } else if (optText.startsWith("Export the terminal session")) {
          q.options[j] = "Export the terminal session to a `.log` file on disk and commit it to the repository";
        } else if (optText.startsWith("Execute `/tests` repeatedly")) {
          q.options[j] = "Execute `/tests` repeatedly in chat without modifying prompt instructions or parameters";
        } else if (optText.startsWith("Switch to a different IDE")) {
          q.options[j] = "Switch to a different IDE color theme and contrast mode to highlight test outputs";
        } else if (optText.startsWith("Manually write 1,000 blank")) {
          q.options[j] = "Manually write 1,000 blank test stubs and invoke Copilot auto-completion line by line";
        } else if (optText.startsWith("Prompt Copilot to test against live")) {
          q.options[j] = "Prompt Copilot to test against live production Stripe credentials and real charge endpoints";
        } else if (optText.startsWith("Disable unit tests")) {
          q.options[j] = "Disable unit tests entirely and rely solely on manual end-to-end staging verifications";
        } else if (optText.startsWith("Configure Copilot to intercept")) {
          q.options[j] = "Configure Copilot to intercept TCP network sockets and record outgoing raw HTTP payloads";
        } else if (optText.startsWith("Run `git push --force`")) {
          q.options[j] = "Run `git push --force` to trigger an email notification to assigned project reviewers";
        } else if (optText.startsWith("Ask Copilot in their local IDE")) {
          q.options[j] = "Ask Copilot in their local IDE to print the git log history and email it to team leads";
        } else if (optText.startsWith("Manually copy all 14 files")) {
          q.options[j] = "Manually copy all 14 files into a chat prompt window and request a consolidated summary";
        } else if (optText.startsWith("It automatically merges")) {
          q.options[j] = "It automatically merges the pull request and deploys the change to staging clusters";
        } else if (optText.startsWith("It suppresses the alert")) {
          q.options[j] = "It suppresses the alert permanently from the repository security compliance dashboard";
        } else if (optText.startsWith("It deletes the affected")) {
          q.options[j] = "It deletes the affected repository files to eliminate vulnerable endpoints entirely";
        } else if (optText.startsWith("Move the two files into the stash")) {
          q.options[j] = "Move the two files into the stash buffer using `git stash` before committing changes";
        } else if (optText.startsWith("Commit all files directly")) {
          q.options[j] = "Commit all files directly using `git commit -a` to bypass the intermediate staging area";
        } else if (optText.startsWith("Push the files to the remote")) {
          q.options[j] = "Push the files to the remote server using `git push origin main` without staging them";
        } else if (optText.startsWith("Run `git push --force` to overwrite")) {
          q.options[j] = "Run `git push --force` to overwrite the remote branch and discard conflicting remote commits";
        } else if (optText.startsWith("Delete the `auth.js` file")) {
          q.options[j] = "Delete the `auth.js` file and re-run `git init` to reconstruct the repository history";
        } else if (optText.startsWith("Switch to `main` and execute")) {
          q.options[j] = "Switch to `main` and execute `git branch -D feature-login` to discard branch changes";
        } else if (optText.startsWith("Self-hosted runners cannot run Docker")) {
          q.options[j] = "Self-hosted runners cannot run Docker container actions or service container dependencies";
        } else if (optText.startsWith("Self-hosted runners cost 10 times")) {
          q.options[j] = "Self-hosted runners cost ten times more per compute minute than managed GitHub-hosted runners";
        } else if (optText.startsWith("Self-hosted runners only support Windows")) {
          q.options[j] = "Self-hosted runners only support Windows Server operating systems and fail on Linux kernels";
        } else if (optText.startsWith("Ask developers nicely in the README")) {
          q.options[j] = "Ask developers in the README documentation not to push commits directly to the main branch";
        } else if (optText.startsWith("Delete the `main` branch from")) {
          q.options[j] = "Delete the `main` branch from the remote repository settings and use topic branches only";
        } else if (optText.startsWith("Set the repository visibility to Private")) {
          q.options[j] = "Set the repository visibility to Private to prevent unauthorized external contributors from viewing code";
        } else if (optText.startsWith("It immediately deletes")) {
          q.options[j] = "It immediately deletes non-compliant feature branches and revokes collaborator access";
        } else if (optText.startsWith("It automatically signs all Git commits")) {
          q.options[j] = "It automatically signs all Git commits with an enterprise managed GPG organization key";
        } else if (optText.startsWith("It reduces GitHub Actions compute")) {
          q.options[j] = "It reduces GitHub Actions compute bill consumption by fifty percent during initial evaluations";
        } else if (optText.startsWith("A bash script named install.sh")) {
          q.options[j] = "A bash script named install.sh in the root folder with manual workstation installation guides";
        } else if (optText.startsWith("A desktop screenshot of the lead")) {
          q.options[j] = "A desktop screenshot of the lead developer's IDE configuration and installed plugin manifest";
        } else if (optText.startsWith("A word document in the docs/")) {
          q.options[j] = "A word document in the docs/ folder detailing manual software installation and compiler setup";
        } else if (optText.startsWith("Ingest into an Azure SQL Database")) {
          q.options[j] = "Ingest into an Azure SQL Database and mirror tables to Power BI using transactional replication";
        } else if (optText.startsWith("Ingest directly into a Fabric Data Warehouse")) {
          q.options[j] = "Ingest directly into a Fabric Data Warehouse using distributed T-SQL INSERT and COPY statements";
        } else if (optText.startsWith("Ingest into Azure Blob Storage and build a DirectQuery")) {
          q.options[j] = "Ingest into Azure Blob Storage and build a DirectQuery semantic model over external JSON blobs";
        } else if (optText.startsWith("Run the VACUUM command with the RETAIN 0 HOURS")) {
          q.options[j] = "Run the VACUUM command with the RETAIN 0 HOURS parameter to remove orphaned Parquet files immediately";
        } else if (optText.startsWith("Execute OPTIMIZE on the Delta table and apply V-Order")) {
          q.options[j] = "Execute OPTIMIZE on the Delta table and apply V-Order write optimization for fast compressed columnar queries";
        } else if (optText.startsWith("Convert the Delta table to Apache Iceberg format")) {
          q.options[j] = "Convert the Delta table to Apache Iceberg format using Fabric external table conversion tools";
        } else if (optText.startsWith("Re-partition the table on a high-cardinality GUID column")) {
          q.options[j] = "Re-partition the table on a high-cardinality GUID column to split partitions into smaller fragments";
        }
      }
    }
  }

  fs.writeFileSync(coursePath, JSON.stringify(course, null, 2), 'utf8');
  console.log(`[OK] Balanced ${coursePath}`);
}

shuffleAndBalance('seed/courses/dp-600.json');
shuffleAndBalance('seed/courses/gh-300.json');
shuffleAndBalance('seed/courses/gh-900.json');
