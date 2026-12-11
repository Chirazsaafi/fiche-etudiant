import SlimImage from "../assets/slim.svg";
import SarraImage from "../assets/sarra.svg";
import AhmedImage from "../assets/ahmed.svg";
import MariemImage from "../assets/mariem.svg";
import YassineImage from "../assets/yassine.svg";

export const filieres = [
  "Génie Logiciel et Systèmes d'Information",
  "Licence Computer Science",
  "Licence Business Computing",
];

export const initialEtudiants = [
  {
    id: 1,
    prenom: "Slim",
    nom: "Boubaker",
    email: "slimboubaker@gmail.com",
    telephone: "+216 99 999 999",
    filiere: filieres[0],
    anneeEtude: "2ème année",
    groupe: "GLSI 2",
    ville: "Mahdia",
    image: SlimImage,
  },
  {
    id: 2,
    prenom: "Sarra",
    nom: "Trabelsi",
    email: "sarra.trabelsi@gmail.com",
    telephone: "+216 11 111 111",
    filiere: filieres[1],
    anneeEtude: "1ère année",
    groupe: "LCS 1",
    ville: "Sousse",
    image: SarraImage,
  },
  {
    id: 3,
    prenom: "Ahmed",
    nom: "Trabelsi",
    email: "ahmed.trabelsi@gmail.com",
    telephone: "+216 22 222 222",
    filiere: filieres[0],
    anneeEtude: "3ème année",
    groupe: "GLSI 3",
    ville: "Monastir",
    image: AhmedImage,
  },
  {
    id: 4,
    prenom: "Mariem",
    nom: "Khalfallah",
    email: "mariem.khalfallah@gmail.com",
    telephone: "+216 33 333 333",
    filiere: filieres[2],
    anneeEtude: "2ème année",
    groupe: "LBC 2",
    ville: "",
    image: MariemImage,
  },
  {
    id: 5,
    prenom: "Yassine",
    nom: "Ben Salem",
    email: "yassine.bensalem@gmail.com",
    telephone: "+216 44 444 444",
    filiere: filieres[0],
    anneeEtude: "1ère année",
    groupe: "GLSI 1",
    ville: "Sfax",
    image: YassineImage,
  },
];
