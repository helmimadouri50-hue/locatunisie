import { Itim, Montserrat, Poppins } from "next/font/google";
import "./globals.css";

import Header from "./components/Header";
import NavBar from "./components/Navbar";
import Footer from "./components/Footer";

const itim = Itim({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-itim",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata = {
  title: "LocaTunisie",
  description:
    "Louez facilement des logements partout en Tunisie, à petits prix et en toute confiance",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="fr"
      className={`${itim.variable} ${montserrat.variable} ${poppins.variable}`}
    >
      <body className="min-h-screen flex flex-col">

        {/* HEADER */}
        <Header />

        {/* NAVBAR */}
        <NavBar />

        {/* CONTENT */}
        <main className="flex-1">
          {children}
        </main>

        {/* FOOTER */}
        <Footer />

      </body>
    </html>
  );
}