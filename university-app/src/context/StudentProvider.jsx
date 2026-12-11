import { useState } from "react";
import { StudentContext } from "./StudentContext";
import { initialEtudiants } from "../data/student";

export function StudentProvider({ children }) {
  const [etudiants, setEtudiants] = useState(initialEtudiants);

  // Ajouter un étudiant
  function ajouterEtudiant(nouvelEtudiant) {
    const etudiantAvecId = { ...nouvelEtudiant, id: Date.now() };
    setEtudiants((anciens) => [...anciens, etudiantAvecId]);
  }

  // Supprimer un étudiant
  function supprimerEtudiant(id) {
    setEtudiants((anciens) => anciens.filter((etudiant) => etudiant.id !== id));
  }

  // Modifier un étudiant
  function enregistrerModification(etudiantModifie) {
    setEtudiants((anciens) =>
      anciens.map((etudiant) =>
        etudiant.id === etudiantModifie.id
          ? { ...etudiant, ...etudiantModifie }
          : etudiant,
      ),
    );
  }

  return (
    <StudentContext.Provider
      value={{
        etudiants,
        ajouterEtudiant,
        supprimerEtudiant,
        enregistrerModification,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}
