import type { ReactNode } from "react";
import "./globals.css";

export const metadata = { title: "momo-shop" };

const RootLayout = ({ children }: { children: ReactNode }) => {
  return (
    <html lang="zh-Hant">
      <body className="bg-[#f2f2f2] font-sans text-[#222]">{children}</body>
    </html>
  );
};

export default RootLayout;
