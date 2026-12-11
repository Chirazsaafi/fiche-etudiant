import { useState } from "react";
import { filieres } from "../data/student";

// Champs texte simples : [nom, libellé, type]
const champs = [
  ["nom", "Nom", "text"],
  ["prenom", "Prénom", "text"],
  ["email", "Email", "email"],
  ["telephone", "Téléphone", "tel"],
  ["anneeEtude", "Année d'étude", "text"],
  ["groupe", "Groupe", "text"],
  ["ville", "Ville", "text"],
];

function StudentForm({
  etudiantAModifier,
  onAjouterEtudiant,
  onModifierEtudiant,
}) {
  const [valeurs, setValeurs] = useState({
    nom: etudiantAModifier?.nom || "",
    prenom: etudiantAModifier?.prenom || "",
    email: etudiantAModifier?.email || "",
    telephone: etudiantAModifier?.telephone || "",
    filiere: etudiantAModifier?.filiere || "",
    anneeEtude: etudiantAModifier?.anneeEtude || "",
    groupe: etudiantAModifier?.groupe || "",
    ville: etudiantAModifier?.ville || "",
  });
  const [image, setImage] = useState(etudiantAModifier?.image || "");
  const [erreurs, setErreurs] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setValeurs({ ...valeurs, [name]: value });
  }

  function handleImage(e) {
    const fichier = e.target.files[0];
    if (fichier) {
      setImage(URL.createObjectURL(fichier));
    }
  }

  function validerFormulaire() {
    const nouvellesErreurs = {};

    if (!valeurs.nom.trim()) nouvellesErreurs.nom = "Le nom est obligatoire.";
    if (!valeurs.prenom.trim())
      nouvellesErreurs.prenom = "Le prénom est obligatoire.";

    if (!valeurs.email.trim()) {
      nouvellesErreurs.email = "L'email est obligatoire.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valeurs.email.trim())) {
      nouvellesErreurs.email = "Le format de l'email est invalide.";
    }

    if (!valeurs.telephone.trim()) {
      nouvellesErreurs.telephone = "Le téléphone est obligatoire.";
    } else if (!/^(\+216)?\d{8}$/.test(valeurs.telephone.replace(/\s/g, ""))) {
      nouvellesErreurs.telephone =
        "Entrez 8 chiffres, avec ou sans +216.";
    }

    if (!valeurs.filiere)
      nouvellesErreurs.filiere = "La filière est obligatoire.";

    setErreurs(nouvellesErreurs);
    return Object.keys(nouvellesErreurs).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validerFormulaire()) return;

    const etudiant = { image };
    for (const [cle, valeur] of Object.entries(valeurs)) {
      etudiant[cle] = valeur.trim();
    }

    if (etudiantAModifier) {
      onModifierEtudiant({ ...etudiant, id: etudiantAModifier.id });
    } else {
      onAjouterEtudiant(etudiant);
    }
  }

  return (
    // noValidate : on affiche nos propres messages d'erreur
    <form className="student-form" onSubmit={handleSubmit} noValidate>
      <h2>
        {etudiantAModifier ? "Modifier un étudiant" : "Ajouter un étudiant"}
      </h2>

      {champs.map(([name, libelle, type]) => (
        <div className="form-group" key={name}>
          <label htmlFor={name}>{libelle} :</label>
          <input
            id={name}
            name={name}
            type={type}
            value={valeurs[name]}
            onChange={handleChange}
          />
          {erreurs[name] && <span className="erreur">{erreurs[name]}</span>}
        </div>
      ))}

      <div className="form-group">
        <label htmlFor="filiere">Filière :</label>
        <select
          id="filiere"
          name="filiere"
          value={valeurs.filiere}
          onChange={handleChange}
        >
          <option value="">Choisir une filière</option>
          {filieres.map((filiere) => (
            <option key={filiere} value={filiere}>
              {filiere}
            </option>
          ))}
        </select>
        {erreurs.filiere && <span className="erreur">{erreurs.filiere}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="image">Image :</label>
        <input id="image" type="file" accept="image/*" onChange={handleImage} />
      </div>

      <button type="submit">
        {etudiantAModifier ? "Enregistrer" : "Ajouter"}
      </button>
    </form>
  );
}

export default StudentForm;
