import Link from "next/link";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-white mt-10">

      <div className="max-w-5xl mx-auto p-6 flex flex-col md:flex-row items-center justify-between gap-6">

        {/* TEXTE */}
        <p className="text-sm">
          LocaTunisie © {new Date().getFullYear()}
        </p>

        {/* LINK CONTACT */}
        <Link
          href="/contact"
          className="hover:text-emerald-400 transition"
        >
          Contact
        </Link>

        {/* SOCIAL LINKS */}
        <div className="flex gap-4 text-xl">
          <a href="#" className="hover:text-blue-500 transition">
            <FaFacebook />
          </a>

          <a href="#" className="hover:text-pink-500 transition">
            <FaInstagram />
          </a>

          <a href="#" className="hover:text-sky-400 transition">
            <FaTwitter />
          </a>
        </div>

      </div>
    </footer>
  );
}