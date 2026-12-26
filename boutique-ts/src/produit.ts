import type { Produit } from "./types";

export const produits: Produit[] = [
  { id: 1, nom: "T-shirt", prix: 5000, categorie: "vetements", stock: 10 },
  { id: 2, nom: "Jean", prix: 12000, categorie: "vetements", stock: 4 },
  { id: 3, nom: "Baskets", prix: 25000, categorie: "chaussures", stock: 0 },
  { id: 4, nom: "Sandales", prix: 8000, categorie: "chaussures", stock: 6 },
  { id: 5, nom: "Sac à dos", prix: 15000, categorie: "accessoires", stock: 3 },
  { id: 6, nom: "Lampe", prix: 9000, categorie: "maison", stock: 5 },
];