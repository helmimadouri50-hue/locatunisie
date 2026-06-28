import Image from "next/image";

export default function LogementCard({ logement }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <Image
        src={logement.image}
        alt={logement.nom}
        width={300}
        height={200}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">
        <h2 className="text-xl font-bold text-orange-500">
          {logement.nom}
        </h2>

        <p className="text-gray-500">
          {logement.localisation}
        </p>

        <p className="text-green-600 font-bold mt-2">
          {logement.prix} TND / nuit
        </p>
      </div>
    </div>
  );
}