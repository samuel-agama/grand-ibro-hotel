import { Suspense } from "react";
import { RoomsBrowser } from "@/components/RoomsBrowser";

type RoomsSearchParams = Promise<{
  branch?: string | string[];
}>;

export default function RoomsPage({
  searchParams,
}: {
  searchParams: RoomsSearchParams;
}) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#0F0E47] px-4 py-20 text-center text-[#8686AC]">
          Loading rooms...
        </main>
      }
    >
      <RoomsPageContent searchParams={searchParams} />
    </Suspense>
  );
}

async function RoomsPageContent({ searchParams }: { searchParams: RoomsSearchParams }) {
  const { branch } = await searchParams;
  const requestedBranch = Array.isArray(branch) ? branch[0] : branch;
  const initialBranch =
    requestedBranch === "main" || requestedBranch === "annex" || requestedBranch === "all"
      ? requestedBranch
      : "all";

  return <RoomsBrowser initialBranch={initialBranch} />;
}
