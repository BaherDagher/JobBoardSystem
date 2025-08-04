# 🧩 Jobify - Modern Job Board System

A responsive and modern Job Board System built with **Next.js**, **Redux Toolkit**, **Tailwind CSS**,  **Formik**,  **Yup**, **Framer Motion** and **Firebase**.
It supports full authentication, role-based access (Admin & Job Seeker), job posting management, applicant tracking, and user insights—all built with scalability and mobile-first responsiveness in mind.

---

## 🚀 Features

- 👤 **Job Seekers**
  - Register and Login.
  - View List of Available Jobs.
  - View Job Details
  - Submit Job Application (resume text and cover letter)
  - View a List of Previously Submitted Applications

- 🛠️ **Admin**
  - Dashboard with List of All Job Postings
  - Ability to Add, Update, Delete jobs
  - View List of All Job Seekers
  - View Submitted Applications for Each Job

- 🔐 **Authentication (Firebase)**
  - Email/Password Registration & Login
  - Google Sign-In
  - 🔁 Forgot Password (Reset via Email with validation + email existence check)
  - Form validation powered by **Formik** and **Yup** for all forms

- 🧠 **State Management**
  - Global state using **Redux Toolkit**

- 💅 **UI & Styling**
  - Built entirely with **Tailwind CSS**
  - Fully responsive design
  - Lucide React for clean and lightweight icons
  
- 💅 **Animation**
  - Built with **Framer Motion**

- 🛠️ Well-structured, scalable folder architecture
- ✨ Clean, accessible UI and animations

---

## 🛠 Tech Stack

- **Frontend**: Next.js (App Router), React, Tailwind CSS
- **Auth/DB**: Firebase (Auth + Firestore)
- **State**: Redux Toolkit
- **Validation**: Formik + Yup
- **Animation**: Framer Motion

---

<pre><code>## 🧩 Folder Structure
```
dashboard/
├── public/                    # Static assets (images, icons, etc.)
├── src/
│   ├── app/                   # Next.js App Router pages and layout
│   ├── components/            # Reusable UI components (forms, charts, navbar, etc.)
│   ├── firebase/              # Firebase configuration and helper functions
│   ├── redux/                 # Redux Toolkit store, slices, and hooks
│   ├── Data/                  # Static or mock data used in the dashboard
│   └── styles/                # Global styles (if using a styles folder)
├── .env.local                 # Environment variables (Firebase credentials)
├── README.md                  # Project overview and instructions
├── package.json               # Project dependencies and scripts
├── tailwind.config.js         # Tailwind CSS configuration
└── next.config.js             # Next.js configuration
```
</code></pre>
---


## 📦 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/BaherDagher/JobBoardSystem
cd JobBoardSystem
```

### 2. Install Dependencies

```bash
npm install
```

### 3.Setup Firebase

1.	Go to console.firebase.google.com and create a new project

2.	After the project is created, click on the Web (</>) icon to register a new web app.
	•	Enter a nickname for your app (e.g., admin-dashboard) and click “Register app”.

3.	Firebase will now show your Firebase configuration object. It looks like this:

             const firebaseConfig = {
                                        apiKey: "your_api_key",
                                        authDomain: "your_project.firebaseapp.com",
                                        projectId: "your_project_id",
                                        storageBucket: "your_project.appspot.com",
                                        messagingSenderId: "your_sender_id",
                                        appId: "your_app_id",
                                    };

4.	Create a .env.local file in the root directory of your project and paste your credentials like this: 

    •	NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
	  •	NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
    •   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
    •   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
    •   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
    •   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id 

    !!! NOTE: Ensure the environment variables are correctly named as shown. These values are exposed to the browser, so prefix them with NEXT_PUBLIC_ !!!

5.	In the Firebase console, go to Authentication > Sign-in method, and enable:
	•	Email/Password
	•	Google Sign-In

6.	Go to Firestore Database, create a new database in test mode (for development).


### 4. Run the Development Server

```bash
npm run dev
```

---


## 🧠 Implementation Approach

This dashboard was built with scalability and maintainability in mind:

	•	Authentication is handled through Firebase using both email/password and Google providers.
	•	Form Validation is centralized with Yup + Formik for consistency across login, register and forget password.
	•	Redux Toolkit is used to globally manage user and data state.
	•	UI is made modular with Tailwind for a clean, responsive, and professional design.


## 📬 Contact

For questions or suggestions:

Baher Osama Farouk Dagher
📧 baherosama5828@gmail.com
🌐 https://www.linkedin.com/in/baher-dagher/