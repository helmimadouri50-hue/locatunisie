"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object().shape({
  nom: yup
    .string()
    .min(5, "Nom doit contenir au moins 5 caractères")
    .required("Nom obligatoire"),

  telephone: yup
    .string()
    .matches(/^[0-9]{8}$/, "Téléphone doit contenir 8 chiffres")
    .required("Téléphone obligatoire"),

  motDePasse: yup
    .string()
    .min(6, "Mot de passe minimum 6 caractères")
    .required("Mot de passe obligatoire"),

  confirmation: yup
    .string()
    .oneOf([yup.ref("motDePasse")], "Les mots de passe ne correspondent pas")
    .required("Confirmation obligatoire"),

  acceptation: yup
    .boolean()
    .oneOf([true], "Vous devez accepter les conditions"),
});

export default function InscriptionForm() {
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
    alert("Inscription réussie ✅");
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white p-6 rounded-lg shadow space-y-4 max-w-md mx-auto"
    >
      {/* NOM */}
      <div>
        <input
          type="text"
          placeholder="Nom"
          {...register("nom")}
          className="w-full border p-2 rounded"
        />
        <p className="text-red-500 text-sm">{errors.nom?.message}</p>
      </div>

      {/* TELEPHONE */}
      <div>
        <input
          type="text"
          placeholder="Téléphone"
          {...register("telephone")}
          className="w-full border p-2 rounded"
        />
        <p className="text-red-500 text-sm">{errors.telephone?.message}</p>
      </div>

      {/* MOT DE PASSE */}
      <div>
        <input
          type="password"
          placeholder="Mot de passe"
          {...register("motDePasse")}
          className="w-full border p-2 rounded"
        />
        <p className="text-red-500 text-sm">{errors.motDePasse?.message}</p>
      </div>

      {/* CONFIRMATION */}
      <div>
        <input
          type="password"
          placeholder="Confirmation mot de passe"
          {...register("confirmation")}
          className="w-full border p-2 rounded"
        />
        <p className="text-red-500 text-sm">{errors.confirmation?.message}</p>
      </div>

      {/* CHECKBOX */}
      <div className="flex items-center gap-2">
        <input type="checkbox" {...register("acceptation")} />
        <label>J'accepte les conditions</label>
      </div>
      <p className="text-red-500 text-sm">
        {errors.acceptation?.message}
      </p>

      {/* BUTTON */}
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded w-full"
      >
        S'inscrire
      </button>
    </form>
  );
}