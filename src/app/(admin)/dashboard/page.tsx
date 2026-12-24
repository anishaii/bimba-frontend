import type { Metadata } from "next";

export const metadata: Metadata = { title: "Admin · Bimba" };

// The overview (numbers and charts) is planned for later, so this page stays empty for now.
export default function AdminOverviewPage() {
  return (
    <div>
      <h1 className="text-3xl">Overview</h1>
    </div>
  );
}
