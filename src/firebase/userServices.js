import {
  doc,
  setDoc,
  addDoc,
  collection,
  Timestamp,
  query,
  deleteDoc,
  updateDoc,
  getDoc,
  getDocs,
  where,
} from "firebase/firestore";
import { auth, db } from "./firebaseConfiguration";

// import { mockJobs, mockApplications, mockJobSeekers } from "@/Data/mockData";

const addNewUser = async (uid, name, email) => {
  try {
    await setDoc(doc(db, "users", uid), {
      name,
      email,
      uid,
      createdAt: Timestamp.now(),
    });
  } catch (error) {
    console.error("Error writing new user to Firestore:", error);
    throw error;
  }
};

const checkUserEmailExists = async (email) => {
  try {
    const q = query(collection(db, "users"), where("email", "==", email));
    const snapshot = await getDocs(q);
    return snapshot.size > 0;
  } catch (error) {
    console.error("Error checking user email:", error);
    return false;
  }
};
const submitApplicationToFirestore = async (applicationData) => {
  try {
    const user = auth.currentUser;

    const data = {
      ...applicationData,
      userId: user?.uid || null,
      submittedAt: Timestamp.now(),
      status: "pending",
    };

    const docRef = await addDoc(collection(db, "applications"), data);
    return docRef.id;
  } catch (error) {
    console.error("Error submitting application:", error);
    throw error;
  }
};

// export const seedMockData = async () => {
//   try {
//     // Seed Jobs
//     for (const job of mockJobs) {
//       await setDoc(doc(collection(db, "jobs"), job.id), job);
//     }

//     // Seed Applications
//     for (const application of mockApplications) {
//       await setDoc(
//         doc(collection(db, "applications"), application.id),
//         application
//       );
//     }

//     // Seed Job Seekers (Users)
//     for (const user of mockJobSeekers) {
//       await setDoc(doc(collection(db, "users"), user.id), user);
//     }

//     console.log("✅ Mock data seeded successfully.");
//   } catch (error) {
//     console.error("❌ Error seeding mock data:", error);
//   }
// };

export const fetchJobs = async () => {
  const q = query(collection(db, "jobs"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

export const fetchUserApplications = async (userId) => {
  try {
    const q = query(
      collection(db, "applications"),
      where("userId", "==", userId)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  } catch (error) {
    console.error("Error fetching applications:", error);
    throw error;
  }
};

export const fetchApplications = async () => {
  const q = query(collection(db, "applications"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

export const fetchUsers = async () => {
  const q = query(collection(db, "users"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

const addJob = async (jobData) => {
  try {
    const docRef = await addDoc(collection(db, "jobs"), jobData);
    return docRef.id;
  } catch (error) {
    console.error("Error adding job:", error);
    throw error;
  }
};

const updateJob = async (id, jobData) => {
  try {
    const jobRef = doc(db, "jobs", id);
    await updateDoc(jobRef, jobData);
  } catch (error) {
    console.error("Error updating job:", error);
    throw error;
  }
};

const deleteJob = async (id) => {
  try {
    const jobRef = doc(db, "jobs", id);
    await deleteDoc(jobRef);
  } catch (error) {
    console.error("Error deleting job:", error);
    throw error;
  }
};



export {
  addNewUser,
  checkUserEmailExists,
  submitApplicationToFirestore,
  fetchJobs,
  fetchApplications,
  fetchUsers,
  addJob,
  updateJob,
  deleteJob,
  fetchUserApplications
};
