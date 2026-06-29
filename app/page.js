import Link from "next/link";

export default function Home() {
  return (
    <main
      className="min-h-screen flex flex-col justify-center items-center bg-cover bg-center px-4"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1564013799919-ab600027ffc6')",
      }}
    >
      <div className="bg-black/60 p-6 sm:p-8 rounded-lg text-center w-full max-w-md sm:max-w-lg">
        
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-6">
          Bienvenue sur Location TN
        </h1>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          
          <Link
            href="/logements"
            className="bg-blue-600 text-white px-5 py-3 rounded hover:bg-blue-700 w-full sm:w-auto"
          >
            Voir les logements
          </Link>

          <Link
            href="/contact"
            className="bg-green-600 text-white px-5 py-3 rounded hover:bg-green-700 w-full sm:w-auto"
          >
            Contactez-nous
          </Link>

        </div>
      </div>
    </main>
  );
}