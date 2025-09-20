"use server";

import { getQuestionPapers } from "@/lib/firebase";
import type { QuestionPaper } from "@/lib/types";

export async function fetchPapersAction(): Promise<QuestionPaper[]> {
    const papers = await getQuestionPapers();
    // Simulate network delay for better UX on refresh
    await new Promise(resolve => setTimeout(resolve, 500));
    return papers;
}
