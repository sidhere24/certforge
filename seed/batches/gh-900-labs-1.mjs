// Lab batch for GH-900: the Git lessons that teach concrete commands.
// Keys are the lesson source_keys in seed/courses/gh-900.json (d<module>s<lesson>).
// Every command appears in its lesson (code fence, task, question option or
// explanation); transcripts are representative git output, consistent with
// each other rather than copied from one machine.
export const LABS = {
  "d1s1": {
    "title": "Lab: Git Architecture, Object Model, and Local Workflow",
    "shell_type": "bash · git",
    "arch_flow": [
      "Initialize the object store",
      "Read the three zones",
      "Stage one file",
      "Commit and graph"
    ],
    "code": `# 1. Create an empty repository - the .git object store appears here
git init

# 2. The three zones: working directory, index, HEAD
git status

# 3. Working directory -> staging area (index)
git add src/index.js

# 4. Index -> repository: a commit snapshot with metadata
git commit -m "feat: initialize express application router"

# 5. Walk the commit graph
git log --oneline --graph`,
    "output": `Initialized empty Git repository in /home/admin/project/.git/

On branch main
No commits yet
Untracked files:
  (use "git add <file>..." to include in what will be committed)
	src/
nothing added to commit but untracked files present (use "git add" to track)

(no output - src/index.js is now staged in the index)

[main (root-commit) 9f2c1ab] feat: initialize express application router
 1 file changed, 14 insertions(+)
 create mode 100644 src/index.js

* 9f2c1ab (HEAD -> main) feat: initialize express application router`,
  },
  "d1s2": {
    "title": "Lab: Branching, Merging, and Conflict Resolution",
    "shell_type": "bash · git",
    "arch_flow": [
      "Create the feature branch",
      "Commit on the branch",
      "Merge and hit the conflict",
      "Resolve and finalize"
    ],
    "code": `# 1. Branch off main to isolate the login work
git switch -c feature-login

# 2. Stage the edited file
git add auth.js

# 3. Commit the feature change
git commit -m "feat: add login timeout"

# 4. main also changed auth.js - merging it back raises a conflict
git merge main

# 5. Resolve the markers by hand, then stage the result
git add auth.js

# 6. Finalize the merge commit
git commit -m "merge: resolve auth.js conflict"`,
    "output": `Switched to a new branch 'feature-login'

(no output - auth.js is staged)

[feature-login 4b8e2d1] feat: add login timeout
 1 file changed, 3 insertions(+), 1 deletion(-)

Auto-merging auth.js
CONFLICT (content): Merge conflict in auth.js
Automatic merge failed; fix conflicts and then commit the result.

(no output - the resolved auth.js is staged)

[feature-login 8c1f9a2] merge: resolve auth.js conflict`,
  },
  "d5s1": {
    "title": "Lab: Previous Year Questions - GH-900 Git and Repositories",
    "shell_type": "bash · git",
    "arch_flow": [
      "Clone the full history",
      "Fetch for inspection",
      "Pull to integrate",
      "Branch and check state"
    ],
    "code": `# 1. Get a complete local copy, history included
git clone https://github.com/acme/app.git

# 2. Download remote commits for inspection only
git fetch origin

# 3. Download and integrate in one step
git pull

# 4. Isolate new work on a branch
git switch -c feature-x

# 5. Confirm the working tree is clean
git status`,
    "output": `Cloning into 'app'...
remote: Enumerating objects: 24, done.
remote: Counting objects: 100% (24/24), done.
remote: Compressing objects: 100% (18/18), done.
remote: Total 24 (delta 4), reused 24 (delta 4), pack-reused 0
Receiving objects: 100% (24/24), 5.12 KiB | 1.20 MiB/s, done.
Resolving deltas: 100% (4/4), done.

From github.com:acme/app
   8c1f9a2..4b8e2d1  main       -> origin/main

Updating 8c1f9a2..4b8e2d1
Fast-forward
 README.md | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)

Switched to a new branch 'feature-x'

On branch feature-x
nothing to commit, working tree clean`,
  },
  "d6s1": {
    "title": "Lab: GH-900 Git (Depth 1)",
    "shell_type": "bash · git",
    "arch_flow": [
      "Clone with origin set",
      "Fetch without merging",
      "Pull to integrate",
      "Unstage, keep edits"
    ],
    "code": `# 1. Clone wires up origin and checks out the default branch
git clone https://github.com/acme/app.git

# 2. Fetch downloads new commits without touching the working tree
git fetch origin

# 3. Pull fetches and merges into the current branch
git pull

# 4. Stage a change...
git add config.json

# 5. ...then unstage it without losing the edits
git restore --staged config.json`,
    "output": `Cloning into 'app'...
remote: Enumerating objects: 31, done.
remote: Counting objects: 100% (31/31), done.
remote: Compressing objects: 100% (21/21), done.
remote: Total 31 (delta 7), reused 31 (delta 7), pack-reused 0
Receiving objects: 100% (31/31), 6.84 KiB | 1.71 MiB/s, done.
Resolving deltas: 100% (7/7), done.

From github.com:acme/app
   9f2c1ab..8c1f9a2  main       -> origin/main

Updating 9f2c1ab..8c1f9a2
Fast-forward
 src/index.js | 4 +++-
 1 file changed, 3 insertions(+), 1 deletion(-)

(no output - config.json is staged)

(no output - config.json is unstaged again; the edits stay in the working tree)`,
  },
  "d7s2": {
    "title": "Lab: GH-900 Commits and Branches (Depth 2)",
    "shell_type": "bash · git",
    "arch_flow": [
      "Amend the last commit",
      "Stash unfinished work",
      "Restore the stash",
      "Cherry-pick one commit"
    ],
    "code": `# 1. Rewrite the most recent commit message
git commit --amend -m "feat: correct the commit message"

# 2. Shelve uncommitted work before switching branches
git stash

# 3. Bring the shelved work back
git stash pop

# 4. Copy a single commit from another branch
git cherry-pick a1b2c3d`,
    "output": `[feature-y 5d2a8c4] feat: correct the commit message
 Date: Mon Dec 7 09:12:44 2026 +0000
 1 file changed, 2 insertions(+), 1 deletion(-)

Saved working directory and index state WIP on feature-y: 5d2a8c4 feat: correct the commit message

On branch feature-y
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
	modified:   app.js
no changes added to commit (use "git add" and/or "git commit -a")
Dropped refs/stash@{0} (3c9e0b7a1f2d4e5a6b7c8d9e0f1a2b3c4d5e6f7)

[feature-y 9e7d1f3] fix: guard against null config
 Author: Dev <dev@example.com>
 Date: Mon Dec 7 08:55:10 2026 +0000
 1 file changed, 4 insertions(+)`,
  },
};
