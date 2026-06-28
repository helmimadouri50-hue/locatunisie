import { FaHome } from "react-icons/fa";

export default function Header() {
  return (
    <header className="bg-white shadow p-4 flex items-center justify-center gap-3">
      <FaHome className="text-amber-500 text-2xl" />

      <h1 className="font-title text-3xl text-amber-500">
        LocaTunisie
      </h1>
    </header>
  );
}