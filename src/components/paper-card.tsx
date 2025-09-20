import { FileText, Download, Calendar, Book } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { QuestionPaper } from "@/lib/types";

type PaperCardProps = {
  paper: QuestionPaper;
};

export function PaperCard({ paper }: PaperCardProps) {
  return (
    <Card className="flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="flex-row items-start gap-4 space-y-0">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 shrink-0">
          <FileText className="h-6 w-6 text-primary" />
        </div>
        <div className="flex-1">
          <CardTitle className="text-lg">{paper.title}</CardTitle>
          <CardDescription className="mt-1">
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Book className="h-3 w-3" />
                {paper.subject}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="h-3 w-3" />
                {paper.year}
              </span>
            </div>
          </CardDescription>
        </div>
      </CardHeader>
      <CardFooter className="mt-auto pt-0">
        <Button asChild className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
          <a href={paper.downloadUrl} download target="_blank" rel="noopener noreferrer">
            <Download className="mr-2 h-4 w-4" />
            Download
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
