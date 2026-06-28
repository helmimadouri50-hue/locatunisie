import Link from "next/link";

export default function Home() {
  return (
    <main
      className="h-screen flex flex-col justify-center items-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1564013799919-ab600027ffc6')",
      }}
    >
      <div className="bg-black/50 p-8 rounded-lg text-center">
        <h1 className="text-4xl font-bold text-white mb-6">
          Bienvenue sur Location TN
        </h1>

        <div className="flex gap-4 justify-center">
          <Link
            href="/logements"
            className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700"
          >
            Voir les logements
          </Link>

          <Link
            href="/contact"
            className="bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700"
          >
            Contactez-nous
          </Link>
        </div>
      </div>
    </main>
  );
}