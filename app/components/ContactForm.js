"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object().shape({
  nom: yup.string().min(4, "Nom doit avoir au moins 4 caractères").required(),
  email: yup.string().email("Email invalide").required(),
  telephone: yup.string(),
  message: yup
    .string()
    .max(30, "Message max 30 caractères")
    .required("Message obligatoire"),
});

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    console.log(data);
    alert("Message envoyé !");
    reset();
  };

  return (
    <div className="grid md:grid-cols-2 gap-8">
      {/* FORM */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-6 rounded-lg shadow space-y-4"
      >
        <div>
          <input
            type="text"
            placeholder="Nom"
            {...register("nom")}
            className="w-full border p-2 rounded"
          />
          <p className="text-red-500 text-sm">{errors.nom?.message}</p>
        </div>

        <div>
          <input
            type="email"
            placeholder="Email"
            {...register("email")}
            className="w-full border p-2 rounded"
          />
          <p className="text-red-500 text-sm">{errors.email?.message}</p>
        </div>

        <div>
          <input
            type="text"
            placeholder="Téléphone"
            {...register("telephone")}
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <textarea
            placeholder="Message"
            {...register("message")}
            className="w-full border p-2 rounded"
          />
          <p className="text-red-500 text-sm">{errors.message?.message}</p>
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Envoyer
        </button>
      </form>

      {/* INFOS FICTIVES */}
      <div className="bg-gray-100 p-6 rounded-lg shadow space-y-4">
        <img
          src="https://source.unsplash.com/800x500/?office,contact"
          alt="contact"
          className="rounded"
        />

        <h2 className="text-xl font-bold">Contactez-nous</h2>

        <p>📍 Adresse : 12 Rue de la Liberté, Tunis</p>
        <p>📞 Téléphone : +216 12 345 678</p>
        <p>📧 Email : contact@logements.tn</p>
      </div>
    </div>
  );
}