import { auth, db } from "@/firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import {
  doc,
  setDoc,
  writeBatch,
  serverTimestamp,
  collection,
} from "firebase/firestore";

const QUIZ_IDS = ["math_basics", "spanish_1", "science_animals"];

export async function register({ email, password, name, age, grade, avatar }) {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(cred.user, { displayName: name, photoURL: avatar });

  const userRef = doc(db, "users", cred.user.uid);
  await setDoc(userRef, {
    uid: cred.user.uid,
    displayName: name,
    email,
    age,
    grade,
    avatar_url: avatar,
    level: 1,
    experience: 0,
    streak_days: 0,
    completed_lessons: 0,
    createdAt: serverTimestamp(),
    lastLogin: serverTimestamp(),
    role: "estudiante",
  });

  if (QUIZ_IDS.length) {
    const batch = writeBatch(db);
    QUIZ_IDS.forEach((qid) => {
      const qRef = doc(db, "users", cred.user.uid, "quizStats", qid);
      batch.set(qRef, { completed: false, mistakeFree: false, xpEarned: 0 });
    });
    await batch.commit();
  }

  const notesCollectionRef = collection(db, "users", cred.user.uid, "notes");
  const initialNoteRef = doc(notesCollectionRef);
  await setDoc(initialNoteRef, {
    content: "Bienvenido/a a RacoonClass, aquí podrás escribir tus notas personales.",
    date: serverTimestamp(),
    style: "lined",
  });

  return cred.user;
}

export async function login(email, password) {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
}

export async function logout() {
  await signOut(auth);
}