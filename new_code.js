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
 * | Command              | Purpose                        |
 * |----------------------|--------------------------------|
 * | git init             | Initialize repository          |
 * | git add <file>       | Stage single file              |
 * | git add .            | Stage all files                |
 * | git status           | Check file status              |
 * | git commit -m "msg"  | Commit with message  
 *  Short cmd of git add and commit
 * git commit -am "updated data"  (for alreadt created file ) , new file git add needed       |
 * | git log              | View commit history            |
 * | git log --oneline    | View short commit history      |
 * | ls -a                | View hidden files (like .git)  |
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
 * U (untarcked)
 * A (Added In Index)
 * M (Modified)
 * 
 */