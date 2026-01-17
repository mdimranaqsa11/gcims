import { Roboto } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
});

export const metadata = {
  title: "GCIMS - Global Council of Integrative Medical Sciences",
  description:
    "Global Council of Integrative Medical Sciences offers accredited courses in medical sicence and healthcare education across the worl.",
  keywords: "GCIMS, healthcare education, medical sciences the world",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${roboto.className} antialiased dark bg-[#0A0B10] `}>
        <Navigation />
        <main className="bg-background text-foreground">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
