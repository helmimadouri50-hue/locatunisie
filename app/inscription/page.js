import InscriptionForm from "../components/InscriptionForm";

export default function InscriptionPage() {
  return (
    <main className="container mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        Inscription
      </h1>

      <InscriptionForm />
    </main>
  );
}