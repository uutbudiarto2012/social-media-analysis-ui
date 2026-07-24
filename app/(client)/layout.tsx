import MainNavbar from "@/components/navigations/navbars";
import FooterSection from "./components/footer-section";

export default function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <MainNavbar />
      <main>
        {children}
      </main>
      <FooterSection />
    </>
  );
}
