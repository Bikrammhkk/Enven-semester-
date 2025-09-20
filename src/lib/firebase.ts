import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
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

// Data is fetched from the `papers` node now.
export async function getQuestionPapers(): Promise<QuestionPaper[]> {
    try {
        const response = await fetch(`${firebaseConfig.databaseURL}/papers.json`);
        if (!response.ok) {
            throw new Error('Failed to fetch data from Firebase.');
        }
        const papersData = await response.json();

        if (papersData) {
            const papersArray: QuestionPaper[] = Object.keys(papersData).map(key => ({
                id: key,
                ...papersData[key]
            })).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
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
