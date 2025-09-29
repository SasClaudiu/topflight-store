import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ToastProvider } from "@/providers/toast-provider";
import RootLayout from "@/components/layout/root-layout";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TopFlight Store",
  description: "Your premium e-commerce destination",
};

type RootLayoutProps = {
  children: React.ReactNode;
};

const Layout: React.FC<RootLayoutProps> = ({ children }) => {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ToastProvider />
        <RootLayout>{children}</RootLayout>
      </body>
    </html>
  );
};

export default Layout;
