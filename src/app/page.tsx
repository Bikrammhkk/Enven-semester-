import { Header } from "@/components/header";
import { PaperFetcherClient } from "@/components/paper-fetcher-client";
import { fetchPapersAction } from "./actions";

export default async function Home() {
  const initialPapers = await fetchPapersAction();

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1">
        <div className="container py-8">
          <PaperFetcherClient initialPapers={initialPapers} />
        </div>
      </main>
      <footer className="py-6 md:px-8 md:py-0 border-t">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} PaperFetcher. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
