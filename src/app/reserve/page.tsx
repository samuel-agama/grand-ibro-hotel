import { Suspense } from "react";
import { ReserveForm } from "@/components/ReserveForm";
import { BranchId } from "@/data/hotelData";

type ReserveSearchParams = Promise<{
  room?: string | string[];
  branch?: string | string[];
}>;

export default function ReservePage({
  searchParams,
}: {
  searchParams: ReserveSearchParams;
}) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#0F0E47] px-4 py-20 text-center text-[#8686AC]">
          Preparing your reservation form...
        </main>
      }
    >
      <ReservePageContent searchParams={searchParams} />
    </Suspense>
  );
}

async function ReservePageContent({ searchParams }: { searchParams: ReserveSearchParams }) {
  const query = await searchParams;
  const room = Array.isArray(query.room) ? query.room[0] : query.room;
  const branchParam = Array.isArray(query.branch) ? query.branch[0] : query.branch;
  const branch: BranchId = branchParam === "annex" ? "annex" : "main";

  return <ReserveForm initialRoom={room} initialBranch={branch} />;
}
