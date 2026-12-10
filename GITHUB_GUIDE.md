# A PM's Guide to Git, GitHub & Claude Code

## 1. The mental model (in plain English)

| Term | Analogy | What it really is |
|------|---------|-------------------|
| **Repository (repo)** | A shared Google Drive folder with full version history | The project's files plus every change ever made |
| **Commit** | A labeled "save point" | A snapshot of changes with a message explaining *why* |
| **Branch** | A draft copy you can edit without touching the original | A separate line of work. `main`/`master` is the "live" version |
| **Push** | Uploading your draft | Sending your local commits to GitHub |
| **Pull request (PR)** | "Suggest changes" mode, plus a review meeting | A request to merge your branch into `main`, where others review it |
| **Review** | Comments on a doc | Teammates comment on specific lines, approve, or request changes |
| **Merge** | Accepting the suggestions | Your branch's changes become part of `main` |
| **CI / checks** | An automatic proofreader | Tests that run on every PR (green ✓ / red ✗) |

**The core loop:** branch → change → commit → push → open PR → review → merge.

## 2. What happened in this practice session

1. Started from `master` (the live version, which already had PR #1 merged).
2. Worked on a branch: `claude/github-workflow-practice-msffmq`.
3. Made **3 small commits**, one per idea (logic+tests, UI, docs).
4. Pushed the branch to GitHub.
5. Opened a **pull request** describing what changed and how to test it.
6. **You** review and merge it on github.com.

## 3. Best practices

**Branches**
- Never commit straight to `main`. Always branch.
- Name branches clearly: `feature/csv-export`, `fix/login-typo`, `docs/onboarding`.
- One branch = one purpose. Small branches get reviewed faster.

**Commits**
- Small and focused. "Add CSV export button" beats "lots of changes".
- Message format: a short summary line (≤ ~50 chars, imperative: "Add", "Fix"),
  a blank line, then *why* if it isn't obvious.

**Pull requests**
- Keep PRs small (under ~300 lines changed is a good rule of thumb).
- The description should answer: *What changed? Why? How do I test it?*
  Link the ticket (Linear/Jira) and add screenshots for UI changes.
- Use **Draft PRs** for early feedback ("not ready to merge, but take a look").
- Don't merge your own PR at work unless your team says that's OK. Get an approval.
- Wait for checks to go green before merging.

**Safety**
- Never commit secrets (API keys, passwords, `.env` files).
- Don't "force push" to shared branches. It rewrites history others rely on.
- If you're unsure, push to a branch and open a draft PR. Nothing reaches
  `main` until someone merges it, so a branch is a safe sandbox.

## 4. How to use this at your company

**Good PM-sized contributions (start here):**
- Copy/text changes, typos, error messages, empty states
- Docs: READMEs, onboarding guides, product specs living in the repo
- Feature flags / config values (with an engineer reviewing)
- Small UI tweaks, prototypes on a branch to show an idea instead of describing it
- *Reading* code: ask Claude "How does checkout pricing work?" or
  "What would it take to add X?" before writing a spec

**Etiquette:**
- Tell your eng lead you're doing this, and ask what's in bounds.
- Read the repo's `CONTRIBUTING.md`, PR template, and `CLAUDE.md` if they exist.
- Ask for review from the code owner. Expect feedback; that's the process working.
- Start with tiny PRs to learn the team's CI and review norms.

**Ways to use Claude Code at work:**
- **Claude Code on the web / mobile (what you used here):** connect GitHub,
  pick the company repo, describe the task. Claude works on a branch, pushes it,
  and can open the PR. You need access to the repo, and your org may need to
  install the Claude GitHub App.
- **Claude Code CLI / desktop / IDE:** runs on your own computer against
  a local copy of the repo. Useful when you need to run the app locally.
- **GitHub Action (`@claude` in a PR or issue):** if your team sets it up,
  you can tag Claude in a PR comment to make changes or answer questions.

**Example prompts:**
- "Explain how this repo is organized like I'm a PM."
- "Change the empty-state text on the dashboard to '...' and open a draft PR."
- "Find where we send the welcome email and summarize what it says."
- "Review my PR #42 for bugs."
- "Prototype a 'save for later' button on a branch so I can show the team."

## 5. Commands cheat sheet (Claude runs these for you, but it helps to recognize them)

```bash
git status                    # what's changed?
git checkout -b feature/x     # make a new branch
git add <file>                # stage a change for the next commit
git commit -m "Add X"         # save a snapshot
git push -u origin feature/x  # upload the branch to GitHub
git pull                      # get the latest changes from GitHub
git log --oneline             # history
```
