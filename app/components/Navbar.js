"use client";

import { useState } from "react";
import Link from "next/link";
import { FaHome, FaBuilding, FaUserPlus, FaEnvelope, FaBars } from "react-icons/fa";

export default function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white shadow px-6 py-3">
      
      {/* TOP BAR */}
      <div className="flex items-center justify-between">
        
        {/* LOGO */}
        <div className="flex items-center gap-2 text-emerald-600 font-bold text-lg">
          <FaBuilding />
          <span>LocaTunisie</span>
        </div>

        {/* HAMBURGER (mobile) */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          <FaBars />
        </button>

        {/* DESKTOP LINKS */}
        <div className="hidden md:flex gap-6 font-medium items-center">
          
          <Link href="/" className="flex items-center gap-1 hover:text-amber-500">
            <FaHome /> Accueil
          </Link>

          <Link href="/logements" className="hover:text-amber-500">
            Logements
          </Link>

          <Link href="/inscription" className="flex items-center gap-1 hover:text-amber-500">
            <FaUserPlus /> Inscription
          </Link>

          <Link href="/contact" className="flex items-center gap-1 hover:text-amber-500">
            <FaEnvelope /> Contact
          </Link>

          <button className="bg-emerald-500 text-white px-4 py-1 rounded hover:bg-amber-500">
            Connexion
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden flex flex-col gap-4 mt-4 font-medium">
          
          <Link href="/" className="hover:text-amber-500">Accueil</Link>
          <Link href="/logements" className="hover:text-amber-500">Logements</Link>
          <Link href="/inscription" className="hover:text-amber-500">Inscription</Link>
          <Link href="/contact" className="hover:text-amber-500">Contact</Link>

          <button className="bg-emerald-500 text-white px-4 py-2 rounded">
            Connexion
          </button>

        </div>
      )}
    </nav>
  );
}