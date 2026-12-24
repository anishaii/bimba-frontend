import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import LogProvider from "@/components/log/LogProvider";

// Shared by every page that has the navbar and footer.
export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <LogProvider>
      <Navbar />
      <div className="flex-1">{children}</div>
      <Footer />
    </LogProvider>
  );
}
