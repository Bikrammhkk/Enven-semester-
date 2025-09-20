import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import { getDatabase, ref, get } from "firebase/database";
import type { QuestionPaper } from "@/lib/types";

const firebaseConfig = {
    apiKey: "AIzaSyD4AduRftjuvRjQVyaG599TBrwg2MUl82U",
    authDomain: "previous-year-question-p-15701.firebaseapp.com",
    databaseURL: "https://previous-year-question-p-15701-default-rtdb.firebaseio.com",
    projectId: "previous-year-question-p-15701",
    storageBucket: "previous-year-question-p-15701.firebasestorage.app",
    messagingSenderId: "557731065291",
    appId: "1:557731065291:web:213770145be93fa9bd1a4e"
};

let app: FirebaseApp;
if (!getApps().length) {
    app = initializeApp(firebaseConfig);
} else {
    app = getApps()[0];
}

const db = getDatabase(app, "https://previous-year-question-p-15701-default-rtdb.firebaseio.com/?ns=previous-year-question-p-15701-default-rtdb");

// For this app to work, you need to seed your Firebase Realtime Database.
// Add a "questionPapers" node at the root with data in the following format.
// Also, place a PDF file (e.g., 'mock-paper.pdf') in the '/public' directory of your project.
/*
{
  "questionPapers": {
    "cs2023": { "title": "Computer Science Mid-Term", "subject": "Computer Science", "year": 2023, "downloadUrl": "/mock-paper.pdf" },
    "ma2023": { "title": "Mathematics Final", "subject": "Mathematics", "year": 2023, "downloadUrl": "/mock-paper.pdf" },
    "ph2022": { "title": "Physics I", "subject": "Physics", "year": 2022, "downloadUrl": "/mock-paper.pdf" },
    "ch2022": { "title": "Chemistry Annual", "subject": "Chemistry", "year": 2022, "downloadUrl": "/mock-paper.pdf" },
    "bi2021": { "title": "Biology Prelims", "subject": "Biology", "year": 2021, "downloadUrl": "/mock-paper.pdf" },
    "cs2021": { "title": "Data Structures", "subject": "Computer Science", "year": 2021, "downloadUrl": "/mock-paper.pdf" },
    "ma2022": { "title": "Calculus II", "subject": "Mathematics", "year": 2022, "downloadUrl": "/mock-paper.pdf" },
    "ph2023": { "title": "Quantum Mechanics", "subject": "Physics", "year": 2023, "downloadUrl": "/mock-paper.pdf" }
  }
}
*/

export async function getQuestionPapers(): Promise<QuestionPaper[]> {
    try {
        const papersRef = ref(db, 'questionPapers');
        const snapshot = await get(papersRef);
        if (snapshot.exists()) {
            const papersData = snapshot.val();
            const papersArray: QuestionPaper[] = Object.keys(papersData).map(key => ({
                id: key,
                ...papersData[key]
            }));
            return papersArray;
        } else {
            console.log("No data available in Firebase. Please seed the database.");
            return [];
        }
    } catch (error) {
        console.error("Error fetching question papers:", error);
        return [];
    }
}
