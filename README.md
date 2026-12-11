# St James Exam Tracker

An exam results tracker for Nat Salisbury's classes at St James School, Exeter (Year 11 to start with). It is built from the exam features of Vertexly Statistics, with question practice removed and classes added.

## How it works
- **Teacher dashboard** (`teacher` login):
  - **Class switcher**: everything below is for the chosen class.
  - **Overview**: every student against every exam set to the class, showing grade, marks, latest grade and change since the previous exam. Click a student to see their dashboard.
  - **Exam Results**: set up an exam with grade boundaries, upload its QLA (or leave the marks blank) and set it to one or more classes. You can also enter marks online, view results with red/amber/green colours and question pictures, use whiteboard view, and export a QLA in Nat's Marksheet / Pupils Report / Teacher Report format. **Students enter own marks** can be switched on or off for each exam in each class. Exams set to other classes are listed in the **Exam library**.
  - **Sets of papers**: GCSE papers usually come in sets of 3. Make a set and add Paper 1, 2 and 3 to it. The set page shows each student's score on every paper, their running total, and the overall grade. Until every paper is sat, the grade is projected from the boundaries of the papers sat so far. The overall boundaries are the papers' boundaries added up, unless you enter the set's own in Set settings. The Overview adds a set total column.
  - **Students**: create accounts for the class, with printable login slips. You can also reset passwords, move students to another class, or remove them.
  - **Classes**: add, rename or delete classes.
  - **▶ View as student**: a read-only view of any student's dashboard.
- **Students**:
  - **Dashboard**: estimated GCSE grade from the latest exam, recent exams, what to work on, and an exam tracker chart showing grade and marks.
  - **My Exams**: sets first, each with every paper's score, a running-total bar and the overall or projected grade. Then single papers. Each paper shows results question by question with RAG colours and question pictures. When marks entry is open, students enter their own marks, which count straight away.

Each student belongs to one class. Saving marks for one class never changes another class's results.

## Structure
- `public/index.html`: the whole front end (one page).
- `src/worker.js`: the API (logins, classes, exams, results), running as a Cloudflare Worker.
- `wrangler.jsonc`: Cloudflare config. Binds the D1 database `st-james-exam-tracker`.
- `migrations/0001_schema.sql`: the database tables.
- `public/papers/<examId>/`: built-in question pictures (`<question>.jpg` plus an `index.json` list). These are only served to logged-in users.

## Adding a paper
Send Claude the exam PDF, plus the mark scheme if possible. Claude makes the blank QLA, cuts out the question pictures, and adds the exam with its grade boundaries. Nothing goes live until Nat taps PUSH.

## Security notes
- Passwords are stored as salted PBKDF2-SHA256 hashes.
- Logins use an HttpOnly session cookie that lasts 30 days.
- The site stores no student names or emails. Usernames are pseudonymous (e.g. `11x07`).
