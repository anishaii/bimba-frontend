import AdminHeader from "./dashboard/_components/AdminHeader";

// Shared by every admin page. Who may open these pages is decided by proxy.ts (and the backend checks the role again).
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AdminHeader />
      <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">{children}</div>
    </>
  );
}
