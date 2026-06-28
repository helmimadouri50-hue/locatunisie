"use client";

import Image from "next/image";

export default function DetailsLogementCard({ logement }) {
  const handleReserve = () => {
    alert("Réservation confirmée ✅");
  };

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <Image
        src={logement.image}
        alt={logement.nom}
        width={900}
        height={500}
        className="w-full h-96 object-cover"
      />

      <div className="p-6 space-y-3">
        <h1 className="text-2xl font-bold">{logement.nom}</h1>

        <p className="text-gray-600">{logement.description}</p>

        <p className="font-semibold text-blue-600">
          💰 Prix : {logement.prix} TND / nuit
        </p>

        <p className="text-gray-500">
          📍 Localisation : {logement.localisation}
        </p>

        <button
          onClick={handleReserve}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
        >
          Réserver
        </button>
      </div>
    </div>
  );
}