import type { Produit } from "./types.ts";

export const catalogue: Produit[] = [
  {
    id: 1,
    nom: "Boubou brodé",
    prix: 25000,
    categorie: "vetements",
    stock: 5
  },
  {
    id: 2,
    nom: "Chemise en wax",
    prix: 15000,
    categorie: "vetements",
    stock: 8
  },
  {
    id: 3,
    nom: "Sandales en cuir",
    prix: 12000,
    categorie: "chaussures",
    stock: 10
  },
  {
    id: 4,
    nom: "Babouches",
    prix: 10000,
    categorie: "chaussures",
    stock: 0
  },
  {
    id: 5,
    nom: "Sac en wax",
    prix: 18000,
    categorie: "accessoires",
    stock: 6
  },
  {
    id: 6,
    nom: "Décoration maison",
    prix: 20000,
    categorie: "maison",
    stock: 4
  }
];