import { Bricolage_Grotesque } from "next/font/google";
import StyledComponentsRegistry from "@/lib/registry";
import "./globals.css";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"] });

export const metadata = {
  title: "Multi-Step Form",
  description:
    "A four-step sign-up form for a gaming subscription, with a live order total, validation and a final review.",
  authors: [{ name: "Mukesh Sharma", url: "https://mukesh-sharma.vercel.app/" }],
  creator: "Mukesh Sharma",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={bricolage.className}>
        <StyledComponentsRegistry>{children}</StyledComponentsRegistry>
      </body>
    </html>
  );
}
