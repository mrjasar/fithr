import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Moony | admin",
  description: "Workforce + time-tracking SaaS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sl">
      <body className="min-h-screen bg-[#EFF1F4]">{children}</body>
    </html>
  );
}
