import { useContext, useState } from "react";
import StudentCard from "../components/StudentCard";
import StudentForm from "../components/StudentForm";
import { StudentContext } from "../context/StudentContext";

function Etudiants() {
  const {
    etudiants,
    ajouterEtudiant,
    supprimerEtudiant,
    enregistrerModification,
  } = useContext(StudentContext);

  const [recherche, setRecherche] = useState("");
  const [etudiantAModifier, setEtudiantAModifier] = useState(null);
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);

  function fermerFormulaire() {
    setEtudiantAModifier(null);
    setAfficherFormulaire(false);
  }

  function basculerFormulaire() {
    setEtudiantAModifier(null);
    setAfficherFormulaire(!afficherFormulaire);
  }

  function modifierEtudiant(etudiant) {
    setEtudiantAModifier(etudiant);
    setAfficherFormulaire(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function supprimer(id) {
    supprimerEtudiant(id);
    if (etudiantAModifier?.id === id) fermerFormulaire();
  }

  // Filtrer par nom, prénom ou filière
  const texte = recherche.trim().toLowerCase();
  const etudiantsFiltres = etudiants.filter((etudiant) =>
    [etudiant.nom, etudiant.prenom, etudiant.filiere].some((valeur) =>
      valeur.toLowerCase().includes(texte),
    ),
  );

  return (
    <section>
      <h1>Gestion des étudiants</h1>

      <div className="actions">
        <button type="button" onClick={basculerFormulaire}>
          {afficherFormulaire ? "Fermer le formulaire" : "Ajouter un étudiant"}
        </button>
        <input
          type="search"
          aria-label="Rechercher"
          placeholder="Rechercher par nom ou filière..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
      </div>

      {afficherFormulaire && (
        <StudentForm
          key={etudiantAModifier ? etudiantAModifier.id : "ajout"}
          etudiantAModifier={etudiantAModifier}
          onAjouterEtudiant={(etudiant) => {
            ajouterEtudiant(etudiant);
            fermerFormulaire();
          }}
          onModifierEtudiant={(etudiant) => {
            enregistrerModification(etudiant);
            fermerFormulaire();
          }}
        />
      )}

      {etudiantsFiltres.length === 0 ? (
        <p>Aucun étudiant trouvé.</p>
      ) : (
        <div className="grid">
          {etudiantsFiltres.map((etudiant) => (
            <StudentCard
              key={etudiant.id}
              etudiant={etudiant}
              onSupprimer={supprimer}
              onModifier={modifierEtudiant}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Etudiants;
