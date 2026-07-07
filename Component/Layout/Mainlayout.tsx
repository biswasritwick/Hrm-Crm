import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <Sidebar />

      <main className="ml-[280px] pt-[80px] min-h-screen bg-[#0f1729] p-8">
        {children}
      </main>

      <Footer />
    </>
  );
}