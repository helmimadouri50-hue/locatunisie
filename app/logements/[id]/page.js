import logements from "../../data/logements";
import DetailsLogementCard from "../../components/DetailsLogementCard";

export default function LogementDetailsPage({ params }) {
  const logement = logements.find((l) => l.id === Number(params.id));

  if (!logement) {
    return (
      <div className="p-6 text-red-500">
        Logement introuvable
      </div>
    );
  }

  return (
    <main className="container mx-auto p-6">
      <DetailsLogementCard logement={logement} />
    </main>
  );
}