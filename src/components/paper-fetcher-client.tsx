"use client";

import { useState, useMemo, useTransition } from "react";
import type { QuestionPaper } from "@/lib/types";
import { PaperCard } from "./paper-card";
import { SearchControls } from "./search-controls";
import { fetchPapersAction } from "@/app/actions";
import { Frown, RefreshCw } from "lucide-react";
import { Button } from "./ui/button";

type PaperFetcherClientProps = {
  initialPapers: QuestionPaper[];
};

export function PaperFetcherClient({ initialPapers }: PaperFetcherClientProps) {
  const [papers, setPapers] = useState<QuestionPaper[]>(initialPapers);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedYear, setSelectedYear] = useState("all");
  const [selectedSubject, setSelectedSubject] = useState("all");
  const [isPending, startTransition] = useTransition();

  const uniqueYears = useMemo(() => {
    const allYears = initialPapers.map((p) => p.year).filter(Boolean);
    // @ts-ignore
    return [...new Set(allYears)].sort((a, b) => b - a);
  }, [initialPapers]);

  const uniqueSubjects = useMemo(() => {
    const allSubjects = initialPapers.map((p) => p.subject).filter(Boolean);
    // @ts-ignore
    return [...new Set(allSubjects)].sort();
  }, [initialPapers]);

  const filteredPapers = useMemo(() => {
    return papers
      .filter((paper) => {
        const query = searchQuery.toLowerCase().trim();
        if (!query) return true;
        return (
          paper.title?.toLowerCase().includes(query) ||
          paper.subject?.toLowerCase().includes(query) ||
          String(paper.year).includes(query)
        );
      })
      .filter((paper) => {
        if (selectedYear === 'all') return true;
        return paper.year === parseInt(selectedYear);
      })
      .filter((paper) => {
        if (selectedSubject === 'all') return true;
        return paper.subject === selectedSubject;
      });
  }, [papers, searchQuery, selectedYear, selectedSubject]);

  const handleRefresh = () => {
    startTransition(async () => {
      const newPapers = await fetchPapersAction();
      setPapers(newPapers);
      setSearchQuery("");
      setSelectedYear("all");
      setSelectedSubject("all");
    });
  };

  const renderSkeletons = () => (
    <div className="flex justify-center items-center py-16">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-accent border-t-primary" />
    </div>
  );

  return (
    <>
      <div className="mb-6 rounded-2xl border border-border-color bg-card p-4 sm:p-7 shadow-md">
        <SearchControls
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedYear={selectedYear}
          setSelectedYear={setSelectedYear}
          selectedSubject={selectedSubject}
          setSelectedSubject={setSelectedSubject}
          onRefresh={handleRefresh}
          isRefreshing={isPending}
          years={uniqueYears}
          subjects={uniqueSubjects}
        />

        <div className="mt-6">
          {isPending ? (
            renderSkeletons()
          ) : filteredPapers.length > 0 ? (
            <div className="flex flex-col -my-1">
              {filteredPapers.map((paper, index) => (
                <PaperCard key={paper.id} paper={paper} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 px-4 sm:px-10 text-text-muted">
                <h3 className="text-lg font-semibold text-text-primary">No Matching Papers Found</h3>
                <p className="mt-2">The paper you are looking for is not yet available.</p>
            </div>
          )}
        </div>
      </div>
      
       <Button onClick={handleRefresh} disabled={isPending} className="fixed bottom-4 right-4 h-14 w-14 rounded-full p-0 shadow-lg sm:bottom-6 sm:right-6 sm:w-auto sm:px-6 sm:rounded-3xl hover:scale-105 hover:-translate-y-1 transform transition-all duration-200 bg-primary text-primary-foreground hover:bg-primary/90">
         <RefreshCw className={`h-5 w-5 ${isPending ? "animate-spin" : ""}`} />
         <span className="hidden sm:inline-block sm:ml-2">Reset & View All</span>
       </Button>
    </>
  );
}
