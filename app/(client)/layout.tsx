import MainNavbar from "@/components/navigations/navbars";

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
    </>
  );
}
