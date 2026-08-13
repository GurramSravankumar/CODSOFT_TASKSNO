# 🚀 CodSoft Backend Development Internship

Welcome to the central repository containing the backend microservices built during the **CodSoft Backend Development Internship**. This repository consists of 5 independent RESTful API applications, focusing on highly secured backend architectures, proper validation, scaling techniques, and CRUD capabilities.

---

## 🛠️ Tech Stack & Technologies Used

- **Framework:** Node.js with Express.js
- **Database:** MongoDB (via Mongoose)
- **Validation:** Joi (Input validation schemas)
- **Authentication:** JSON Web Tokens (JWT) & bcryptjs
- **Cross-Origin Configuration:** CORS
- **Environment Management:** dotenv

---

## 📂 Projects / Tasks Completed

### 1️⃣ Task 1: Student Record Management API
A comprehensive REST API to manage University records mapping students to courses through enrollments.
- Built explicit CRUD functionalities across multiple dependent Entities.
- Includes advanced pagination, regex search, and dynamic sorting.

### 2️⃣ Task 2: Contact Management System
A secure, systematic contact storage REST architecture replacing standard phonebooks.
- Strict logic for tracking uniqueness based on `email` to avoid redundancies.
- Includes `Joi` validation preventing improper formatting on insertion.

### 3️⃣ Task 3: To-Do List Backend
A minimal yet heavily fortified task tracking API.
- Implements tracking of `isCompleted` states securely.
- Bonus features utilized: Advanced filtering by priority level (`Low/Medium/High`) and assigning individual Due Dates.

### 4️⃣ Task 4: Library Management System
A comprehensive relational inventory manager designed to replicate a real-world library stock system.
- Engineered safe logic that tracks exact `availableCopies` stock limits.
- Features `Issues` and `Returns` workflows preventing duplicate issues against the same user and auto-calculating returned stock limits dynamically.

### 5️⃣ Task 5: Online Quiz System
A full-stack algorithmic system designed to autonomously parse user inputs and output grade certifications.
- Hardened with **JWT Authentication** requiring "Admin" scopes to create/mutate quizzes.
- Includes embedded sub-documents rendering multiple-choice questions dynamically.
- Implements **Negative Marking** mapping and automatic `certificateEligibility` flags based on final algorithm thresholds.

---

## ⚙️ How to Run Locally

If you're eager to spin up any of the applications locally, follow these simple steps:

1. Clone the repository:
   ```bash
   git clone https://github.com/GurramSravankumar/CODSOFT_TASKSNO.git
   ```
2. Navigate to your desired task folder (e.g., Task 5):
   ```bash
   cd Task5_OnlineQuiz
   ```
3. Install strict dependencies:
   ```bash
   npm install
   ```
4. Define your `MONGO_URI` connection strings in the `.env` file (currently mapped to default localhost).
5. Start the server:
   ```bash
   node server.js
   ```

Happy coding!🚀
