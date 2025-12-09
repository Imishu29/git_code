/**
 * ============================================
 *         GIT - VERSION CONTROL SYSTEM
 * ============================================
 * 
 * 🧑‍💻 CREATOR & HISTORY
 * ----------------------
 * • Created by: Linus Torvalds (also creator of Linux kernel)
 * • Created on: April 2005
 * • Reason: Licensing issues with BitKeeper (previous proprietary system)
 * • Purpose: To manage Linux kernel development
 * 
 * 
 * ============================================
 *         BASIC GIT COMMANDS & CONCEPTS
 * ============================================
 * 
 * 📁 1. INITIALIZING A REPOSITORY
 * --------------------------------
 * Command: git init
 * 
 * What happens:
 *   → Creates a hidden ".git" folder in your project
 *   → Git starts tracking changes in this folder
 *   → To see hidden files: ls -a (Linux command, -a = all files)
 * 
 * 
 * 📝 2. FILE TRACKING STATUS
 * ---------------------------
 * U = Untracked (file not yet added to git)
 * A = Added (file staged/added to index)
 * M = Modified (tracked file has changes)
 * 
 * 
 * ➕ 3. ADDING FILES (STAGING)
 * -----------------------------
 * Command: git add <filename>    → Add single file
 * Command: git add .             → Add ALL files at once
 * 
 * What happens:
 *   → Files move to "staging area" (index inside .git folder)
 *   → To view index internally: cd .git → cat index
 *   → Better way to check: git status
 * 
 * 
 * ✅ 4. COMMITTING CHANGES
 * -------------------------
 * Command: git commit -m "your message"
 * 
 * What happens:
 *   → Git generates a unique HASH CODE for each commit
 *   → Hash = Your Code + SHA-1 Algorithm
 * 
 * 💡 Important:
 *   → If you commit same content again, hash will be SAME
 *   → Git compares new hash with existing hash
 *   → If match found → "nothing to commit" message appears
 * 
 * 
 * 📊 5. CHECKING STATUS & LOGS
 * -----------------------------
 * Command: git status        → Shows current state of files
 * Command: git log           → Shows complete commit history
 * Command: git log --oneline → Shows short commit ID & message
 * 
 * 
 * ============================================
 *      ⏪ GOING BACK TO PREVIOUS COMMITS
 *         (HEAD Movement & Reset)
 * ============================================
 * 
 * 🎯 SCENARIO: You want to go back to old commit and DELETE new commits
 * 
 * 
 * 📌 BEFORE RESET:
 * ----------------
 *   [Commit 1] ←── [Commit 2] ←── [Commit 3] ←── HEAD (master)
 *     abc123         def456         ghi789
 *                                      ↑
 *                                 (Current Position)
 * 
 * 
 * 🔥 METHOD 1: git reset --hard (DANGEROUS - Deletes Everything)
 * ---------------------------------------------------------------
 * 
 * Command: git reset --hard <commit-hash>
 * Example: git reset --hard def456
 * 
 * 📌 AFTER RESET:
 *   [Commit 1] ←── [Commit 2] ←── HEAD (master)
 *     abc123         def456
 *                      ↑
 *               (New HEAD Position)
 *               
 *   [Commit 3] → ❌ DELETED PERMANENTLY!
 *     ghi789
 * 
 * ⚠️ WARNING: 
 *   → Commit 3 is GONE FOREVER
 *   → All changes in working directory also DELETED
 *   → USE WITH CAUTION!
 * 
 * 
 * 🔄 METHOD 2: git reset --soft (Safe - Keeps Changes)
 * -----------------------------------------------------
 * 
 * Command: git reset --soft <commit-hash>
 * Example: git reset --soft def456
 * 
 * What happens:
 *   → HEAD moves to old commit
 *   → New commits are removed from history
 *   → BUT changes are kept in STAGING AREA
 *   → You can re-commit if needed
 * 
 * 
 * 📝 METHOD 3: git reset --mixed (Default - Keeps in Working Dir)
 * ----------------------------------------------------------------
 * 
 * Command: git reset --mixed <commit-hash>
 * OR just: git reset <commit-hash>
 * 
 * What happens:
 *   → HEAD moves to old commit
 *   → Changes are kept in WORKING DIRECTORY (unstaged)
 *   → You need to git add again if you want to commit
 * 
 * 
 * ============================================
 *         RESET OPTIONS COMPARISON
 * ============================================
 * 
 * | Option   | HEAD Moves | Staging Area | Working Directory |
 * |----------|------------|--------------|-------------------|
 * | --soft   | ✅ Yes     | ✅ Keeps     | ✅ Keeps          |
 * | --mixed  | ✅ Yes     | ❌ Clears    | ✅ Keeps          |
 * | --hard   | ✅ Yes     | ❌ Clears    | ❌ Clears         |
 * 
 * 
 * ============================================
 *      🛠️ STEP-BY-STEP: DELETE FUTURE COMMITS
 * ============================================
 * 
 * GOAL: Go to Commit 2 and DELETE Commit 3 permanently
 * 
 * Step 1: Check commit history
 *         git log --oneline
 *         
 *         Output:
 *         ghi789 (HEAD -> master) third commit
 *         def456 second commit
 *         abc123 first commit
 * 
 * Step 2: Copy the hash of commit you want to go to (def456)
 * 
 * Step 3: Reset to that commit
 *         git reset --hard def456
 * 
 * Step 4: Verify
 *         git log --oneline
 *         
 *         Output:
 *         def456 (HEAD -> master) second commit
 *         abc123 first commit
 *         
 *         → Commit 3 is GONE! ✅
 * 
 * 
 * ============================================
 *      🌐 FORCE PUSH TO REMOTE (After Reset)
 * ============================================
 * 
 * If you already pushed commits to GitHub/remote:
 * 
 * Command: git push --force
 * OR:      git push -f
 * OR:      git push origin master --force
 * 
 * ⚠️ WARNING: 
 *   → This rewrites remote history
 *   → Other team members will have conflicts
 *   → Only do this if you're SURE!
 * 
 * 
 * ============================================
 *         VISUAL DIAGRAM OF RESET
 * ============================================
 * 
 * 🔴 BEFORE:
 * 
 *   Working Dir     Staging      Repository
 *       |              |              |
 *       |              |         [C1]←[C2]←[C3]←HEAD
 *       |              |              |
 * 
 * 
 * 🟢 AFTER git reset --hard C2:
 * 
 *   Working Dir     Staging      Repository
 *   (cleaned)       (cleaned)        |
 *       |              |         [C1]←[C2]←HEAD
 *       |              |              |
 *                                [C3] ❌ DELETED
 * 
 * 
 * ============================================
 *         GIT INTERNAL ARCHITECTURE
 * ============================================
 * 
 * 🔗 DATA STRUCTURE USED: LINKED LIST
 * ------------------------------------
 * 
 *   [Commit 1] ←── [Commit 2] ←── [Commit 3] ←── HEAD (master/main)
 *       ↑              ↑              ↑
 *     hash1          hash2          hash3
 * 
 * • Each commit points to its parent commit
 * • HEAD pointer → Points to current/latest commit
 * • master/main → Default branch name
 * 
 * 
 * ============================================
 *         QUICK REFERENCE CHEAT SHEET
 * ============================================
 * 
 * | Command                      | Purpose                           |
 * |------------------------------|-----------------------------------|
 * | git init                     | Initialize repository             |
 * | git add <file>               | Stage single file                 |
 * | git add .                    | Stage all files                   |
 * | git status                   | Check file status                 |
 * | git commit -m "msg"          | Commit with message               |
 * | git commit -am "msg"         | Add + Commit (existing files)     |
 * | git log                      | View commit history               |
 * | git log --oneline            | View short commit history         |
 * | ls -a                        | View hidden files (like .git)     |
 * | git reset --soft <hash>      | Go back, keep staged changes      |
 * | git reset --mixed <hash>     | Go back, keep working dir changes |
 * | git reset --hard <hash>      | Go back, DELETE everything        |
 * | git push --force             | Force push to remote              |
 * 
 * 
 * ============================================
 *         WORKFLOW DIAGRAM
 * ============================================
 * 
 *   WORKING DIRECTORY    STAGING AREA    LOCAL REPOSITORY
 *   (Your Files)         (Index)         (Commits)
 *         |                  |                |
 *         |--- git add ----->|                |
 *         |                  |--- git commit->|
 *         |                  |                |
 *         |<----------- git checkout ---------|
 *         |                  |                |
 *         |<---------- git reset --hard ------|  (Deletes all)
 *         |                  |<-- git reset --|  (--soft/--mixed)
 * 
 * 
 * ============================================
 *         INTERVIEW TIPS 💡
 * ============================================
 * 
 * Q: Why was Git created?
 * A: Linus Torvalds created Git in 2005 due to licensing 
 *    issues with BitKeeper for Linux kernel development.
 * 
 * Q: What data structure does Git use?
 * A: Git uses a Linked List structure where each commit 
 *    points to its parent. HEAD points to the latest commit.
 * 
 * Q: What is a Git hash?
 * A: A unique identifier generated using SHA-1 algorithm 
 *    based on commit content. Same content = Same hash.
 * 
 * Q: Difference between git add and git commit?
 * A: git add → moves files to staging area
 *    git commit → saves staged changes to repository
 * 
 * Q: How to delete future commits and go back?
 * A: Use git reset --hard <commit-hash>
 *    This moves HEAD to old commit and deletes newer commits.
 * 
 * Q: Difference between reset --soft, --mixed, --hard?
 * A: --soft  → Keeps changes staged
 *    --mixed → Keeps changes unstaged (default)
 *    --hard  → Deletes everything permanently
 * 
 * 
 * ============================================
 *         FILE STATUS SYMBOLS
 * ============================================
 * 
 * U (Untracked)  → New file, git doesn't know about it
 * A (Added)      → File added to staging/index
 * M (Modified)   → Tracked file has been changed
 * D (Deleted)    → File has been deleted
 * R (Renamed)    → File has been renamed
 * 
 */
/**
 * ============================================
 *    ⏪ GO BACK WITHOUT DELETING COMMITS
 * ============================================
 * 
 * 🎯 SCENARIO: Sirf purane commit pe jana hai, delete nahi karna
 * 
 * 
 * ============================================
 *         METHOD 1: git checkout (BEST WAY)
 * ============================================
 * 
 * Command: git checkout <commit-hash>
 * Example: git checkout def456
 * 
 * 📌 BEFORE:
 *   [C1] ←── [C2] ←── [C3] ←── HEAD (master)
 *   abc123   def456   ghi789
 *                        ↑
 *                   (Current)
 * 
 * 📌 AFTER checkout def456:
 *   [C1] ←── [C2] ←── [C3] ←── master
 *   abc123   def456   ghi789
 *              ↑
 *            HEAD (detached)
 * 
 * ✅ Commit 3 SAFE hai! Delete nahi hua!
 * ✅ Sirf HEAD move hua C2 pe
 * ✅ Master abhi bhi C3 pe point kar raha hai
 * 
 * 
 * ⚠️ DETACHED HEAD STATE:
 * ------------------------
 * → HEAD kisi branch pe nahi hai
 * → Sirf temporarily old code dekh rahe ho
 * → Changes save nahi honge (unless new branch banao)
 * 
 * 
 * 🔙 WAPAS LATEST PE AANA:
 * -------------------------
 * Command: git checkout master
 * OR:      git checkout main
 * 
 * → HEAD wapas latest commit pe aa jayega
 * → Sab kuch normal ho jayega
 * 
 * 
 * ============================================
 *         METHOD 2: git switch (NEW WAY)
 * ============================================
 * 
 * Command: git switch --detach <commit-hash>
 * Example: git switch --detach def456
 * 
 * 🔙 WAPAS AANA:
 * Command: git switch master
 * 
 * 
 * ============================================
 *         VISUAL COMPARISON
 * ============================================
 * 
 * 
 *  🔴 git reset --hard (DELETES)
 *  ──────────────────────────────
 *  
 *  BEFORE: [C1]←[C2]←[C3]←HEAD
 *  AFTER:  [C1]←[C2]←HEAD
 *                [C3] ❌ GONE FOREVER!
 * 
 * 
 *  🟢 git checkout (SAFE - NO DELETE)
 *  ────────────────────────────────────
 *  
 *  BEFORE: [C1]←[C2]←[C3]←HEAD(master)
 *  
 *  AFTER:  [C1]←[C2]←[C3]←(master)
 *                ↑
 *              HEAD (detached)
 *  
 *  → C3 SAFE! Kuch delete nahi hua!
 * 
 * 
 * ============================================
 *         STEP-BY-STEP EXAMPLE
 * ============================================
 * 
 * Step 1: Check commits
 *         git log --oneline
 *         
 *         Output:
 *         ghi789 (HEAD -> master) third commit
 *         def456 second commit  
 *         abc123 first commit
 * 
 * Step 2: Go to second commit (without deleting)
 *         git checkout def456
 *         
 *         Message: "You are in 'detached HEAD' state..."
 * 
 * Step 3: Dekho old code, explore karo
 *         (Files will show old state)
 * 
 * Step 4: Wapas latest pe aao
 *         git checkout master
 *         
 *         → Back to normal! ✅
 * 
 * 
 * ============================================
 *         QUICK COMPARISON TABLE
 * ============================================
 * 
 * | Command                  | Commits Delete? | Safe? |
 * |--------------------------|-----------------|-------|
 * | git checkout <hash>      | ❌ NO           | ✅    |
 * | git switch --detach      | ❌ NO           | ✅    |
 * | git reset --soft         | ✅ YES          | ⚠️    |
 * | git reset --mixed        | ✅ YES          | ⚠️    |
 * | git reset --hard         | ✅ YES          | 🔴    |
 * 
 * 
 * ============================================
 *         COMMON COMMANDS SUMMARY
 * ============================================
 * 
 * | Purpose                    | Command                    |
 * |----------------------------|----------------------------|
 * | Go back (safe, no delete)  | git checkout <hash>        |
 * | Return to latest           | git checkout master        |
 * | Go back (delete commits)   | git reset --hard <hash>    |
 * | See commit history         | git log --oneline          |
 * 
 * 
 * ============================================
 *         INTERVIEW QUESTION 💡
 * ============================================
 * 
 * Q: git checkout vs git reset mein kya difference hai?
 * 
 * A: 
 *    git checkout <hash>
 *    → Sirf HEAD move hota hai
 *    → Commits safe rehte hain
 *    → Temporary visit (detached HEAD)
 *    → git checkout master se wapas aa sakte ho
 * 
 *    git reset --hard <hash>
 *    → HEAD move hota hai
 *    → Future commits DELETE ho jate hain
 *    → Permanent change
 *    → Recovery mushkil hai
 * 
 */

/**
 * ============================================
 *    ⏪ git reset --soft (BEST METHOD)
 * ============================================
 * 
 * 🎯 SCENARIO: Purane commit pe jana hai, changes bhi safe rahein
 * 
 * Command: git reset --soft <commit-hash>
 * Example: git reset --soft def456
 * 
 * 
 * ============================================
 *         KYA HOTA HAI?
 * ============================================
 * 
 * 📌 BEFORE:
 *   [C1] ←── [C2] ←── [C3] ←── HEAD (master)
 *   abc123   def456   ghi789
 * 
 * 📌 AFTER git reset --soft def456:
 *   [C1] ←── [C2] ←── HEAD (master)
 *   abc123   def456
 * 
 * 
 * ✅ HEAD move ho gaya C2 pe
 * ✅ C3 ke CHANGES staging area mein SAFE hain!
 * ✅ Agar chahein toh dobara commit kar sakte ho
 * ✅ Kuch bhi lost nahi hua!
 * 
 * 
 * ============================================
 *         --soft vs --hard vs checkout
 * ============================================
 * 
 * 
 *  🟢 git reset --soft (BEST)
 *  ───────────────────────────
 *  → HEAD moves ✅
 *  → Changes STAGED mein safe ✅
 *  → Re-commit kar sakte ho ✅
 * 
 * 
 *  🔴 git reset --hard (DANGEROUS)
 *  ─────────────────────────────────
 *  → HEAD moves ✅
 *  → Changes DELETE ❌
 *  → Recovery mushkil ❌
 * 
 * 
 *  🟡 git checkout (Temporary)
 *  ────────────────────────────
 *  → HEAD moves ✅
 *  → Detached HEAD state ⚠️
 *  → Sirf dekhne ke liye, permanent nahi
 * 
 * 
 * ============================================
 *         COMPARISON TABLE
 * ============================================
 * 
 * | Command        | HEAD | Staging | Working Dir | Best For        |
 * |----------------|------|---------|-------------|-----------------|
 * | --soft         | ✅   | ✅ SAFE | ✅ SAFE     | Re-commit       |
 * | --mixed        | ✅   | ❌      | ✅ SAFE     | Re-add + commit |
 * | --hard         | ✅   | ❌      | ❌ DELETE   | Full delete     |
 * | checkout       | ✅   | -       | -           | Just view       |
 * 
 * 
 * ============================================
 *         STEP-BY-STEP EXAMPLE
 * ============================================
 * 
 * Step 1: git log --oneline
 *         
 *         ghi789 (HEAD -> master) third commit
 *         def456 second commit  
 *         abc123 first commit
 * 
 * 
 * Step 2: git reset --soft def456
 *         
 *         → HEAD moved to C2
 * 
 * 
 * Step 3: git status
 *         
 *         Changes to be committed:
 *           (C3 ke saare changes yahan dikhenge - STAGED!)
 * 
 * 
 * Step 4: Options ab:
 * 
 *         Option A: Dobara commit karo
 *                   git commit -m "new message"
 * 
 *         Option B: Changes modify karo, phir commit
 *                   (edit files) → git commit -m "updated"
 * 
 *         Option C: Changes hatao (agar nahi chahiye)
 *                   git reset HEAD -- .
 * 
 * 
 * ============================================
 *         WHY --soft IS BEST? 💡
 * ============================================
 * 
 * 1️⃣ SAFE → Kuch delete nahi hota
 * 
 * 2️⃣ FLEXIBLE → Changes staged mein hain
 *              → Edit kar sakte ho
 *              → Re-commit kar sakte ho
 * 
 * 3️⃣ UNDO POSSIBLE → Galti ho toh fix easy
 * 
 * 4️⃣ NO DATA LOSS → Sab kuch recoverable
 * 
 * 
 * ============================================
 *         QUICK COMMANDS
 * ============================================
 * 
 * | Purpose                    | Command                    |
 * |----------------------------|----------------------------|
 * | Go back (changes staged)   | git reset --soft <hash>    |
 * | Check staged changes       | git status                 |
 * | Re-commit                  | git commit -m "msg"        |
 * | See commits                | git log --oneline          |
 * 
 */