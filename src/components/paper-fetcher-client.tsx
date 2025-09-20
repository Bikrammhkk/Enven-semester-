"use client";

import { useState, useMemo, useTransition } from "react";
import type { QuestionPaper } from "@/lib/types";
import { PaperCard } from "./paper-card";
import { SearchControls } from "./search-controls";
import { fetchPapersAction } from "@/app/actions";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Frown } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardFooter, CardHeader } from "@/components/ui/card";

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
    const allYears = initialPapers.map((p) => p.year);
    return [...new Set(allYears)].sort((a, b) => b - a);
  }, [initialPapers]);

  const uniqueSubjects = useMemo(() => {
    const allSubjects = initialPapers.map((p) => p.subject);
    return [...new Set(allSubjects)].sort();
  }, [initialPapers]);

  const filteredPapers = useMemo(() => {
    return papers
      .filter((paper) => {
        const query = searchQuery.toLowerCase();
        return (
          paper.title.toLowerCase().includes(query) ||
          paper.subject.toLowerCase().includes(query) ||
          String(paper.year).includes(query)
        );
      })
      .filter((paper) => {
        return selectedYear === "all" || paper.year === parseInt(selectedYear);
      })
      .filter((paper) => {
        return selectedSubject === "all" || paper.subject === selectedSubject;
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
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: 8 }).map((_, i) => (
        <Card key={i}>
            <CardHeader className="flex-row items-start gap-4 space-y-0">
                <Skeleton className="h-12 w-12 rounded-lg shrink-0" />
                <div className="space-y-2 w-full">
                    <Skeleton className="h-5 w-4/5" />
                    <Skeleton className="h-4 w-3/5" />
                </div>
            </CardHeader>
            <CardFooter>
                <Skeleton className="h-10 w-full" />
            </CardFooter>
        </Card>
      ))}
    </div>
  );

  return (
    <>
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

      {isPending ? (
        renderSkeletons()
      ) : filteredPapers.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredPapers.map((paper) => (
            <PaperCard key={paper.id} paper={paper} />
          ))}
        </div>
      ) : (
        <div className="flex justify-center items-center py-20">
            <Alert className="max-w-md">
              <Frown className="h-4 w-4" />
              <AlertTitle>No Papers Found</AlertTitle>
              <AlertDescription>
                No question papers match your current search and filter criteria. Try adjusting your search or refreshing the list.
              </AlertDescription>
            </Alert>
        </div>
      )}
    </>
  );
}
