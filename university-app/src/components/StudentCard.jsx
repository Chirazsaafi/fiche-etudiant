import { useState } from "react";
import { Link } from "react-router-dom";
import defaultImage from "../assets/default.svg";

function StudentCard({ etudiant, onSupprimer, onModifier }) {
  // Au départ, les coordonnées sont masquées
  const [coordonneesVisibles, setCoordonneesVisibles] = useState(false);

  function basculerInformations() {
    setCoordonneesVisibles(!coordonneesVisibles);
  }

  return (
    <article className="card">
      <img
        src={etudiant.image || defaultImage}
        alt={`Photo de ${etudiant.prenom}`}
      />
      <h2>Fiche étudiant</h2>
      <p>
        Nom & Prénom : {etudiant.prenom} {etudiant.nom}
      </p>
      <p>Filière : {etudiant.filiere}</p>
      <p>Année : {etudiant.anneeEtude}</p>
      <p>Groupe : {etudiant.groupe}</p>
      <p>Ville : {etudiant.ville || "Non renseignée"}</p>

      {coordonneesVisibles && (
        <>
          <p>Email : {etudiant.email}</p>
          <p>Téléphone : {etudiant.telephone}</p>
        </>
      )}

      <div className="card-actions">
        <button type="button" onClick={basculerInformations}>
          {coordonneesVisibles
            ? "Masquer les informations"
            : "Afficher les informations"}
        </button>
        <button type="button" onClick={() => onModifier(etudiant)}>
          Modifier
        </button>
        <button
          type="button"
          className="danger"
          onClick={() => onSupprimer(etudiant.id)}
        >
          Supprimer
        </button>
        <Link to={`/etudiants/${etudiant.id}`}>Voir les détails</Link>
      </div>
    </article>
  );
}

export default StudentCard;
