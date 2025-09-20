import { FileText, Download, Calendar, Book } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { QuestionPaper } from "@/lib/types";

type PaperCardProps = {
  paper: QuestionPaper;
};

function convertDriveLink(link: string | undefined): string {
    if (!link) return '#';
    try {
      const idMatch = link.match(/\/d\/([a-zA-Z0-9_-]{25,})/) ||
                      link.match(/[?&]id=([a-zA-Z0-9_-]{25,})/);
      if (idMatch && idMatch[1]) {
        return 'https://drive.google.com/uc?export=download&id=' + idMatch[1];
      }
    } catch (e) { console.error('Error parsing GDrive link:', e); }
    return link;
}

export function PaperCard({ paper }: PaperCardProps) {
  const downloadUrl = convertDriveLink(paper.link);

  return (
    <div className="flex items-center gap-4 px-3 py-3 transition-all duration-200 hover:bg-accent rounded-2xl">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-card border border-border-color text-primary">
        <FileText className="h-5 w-5" />
      </div>
      <div className="flex-grow">
        <strong className="font-semibold text-base text-text-primary">{paper.title || 'Untitled'}</strong>
        <div className="text-sm text-text-muted mt-0.5">
          {paper.subject || 'N/A'} &bull; {paper.year || 'N/A'}
        </div>
      </div>
      <div className="text-right">
          <Button asChild size="default" className="h-12 w-12 p-0 rounded-full sm:w-auto sm:px-5 sm:rounded-xl">
              <a href={downloadUrl} download target="_blank" rel="noopener noreferrer">
                <Download className="h-5 w-5" />
                <span className="hidden sm:inline">Download</span>
              </a>
          </Button>
      </div>
    </div>
  );
}
