import Link from "next/link";
import { FaHome, FaBuilding, FaUserPlus, FaEnvelope } from "react-icons/fa";

export default function NavBar() {
  return (
    <nav className="bg-white shadow px-6 py-3 flex items-center justify-between">

      {/* LOGO */}
      <div className="flex items-center gap-2 text-emerald-600 font-bold text-lg">
        <FaBuilding />
        <span>LocaTunisie</span>
      </div>

      {/* LINKS */}
      <div className="flex gap-6 font-medium">
        
        <Link
          href="/"
          className="flex items-center gap-1 hover:text-amber-500 transition"
        >
          <FaHome />
          Accueil
        </Link>

        <Link
          href="/logements"
          className="hover:text-amber-500 transition"
        >
          Logements
        </Link>

        <Link
          href="/inscription"
          className="flex items-center gap-1 hover:text-amber-500 transition"
        >
          <FaUserPlus />
          Inscription
        </Link>

        <Link
          href="/contact"
          className="flex items-center gap-1 hover:text-amber-500 transition"
        >
          <FaEnvelope />
          Contact
        </Link>
      </div>

      {/* BUTTON */}
      <button className="bg-emerald-500 text-white px-4 py-1 rounded hover:bg-amber-500 transition">
        Connexion
      </button>

    </nav>
  );
}