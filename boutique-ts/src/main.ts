console.log("La boutique démarre");
import "./style.css";

// Imports

// Fonction trouver()
function trouver<T extends HTMLElement>(selecteur: string): T {
    const element = document.querySelector<T>(selecteur);

    if (!element) {
        throw new Error(`Élément ${selecteur} introuvable : vérifiez index.html`);
    }

    return element;
}

// Les six constantes
const compteur = trouver<HTMLSpanElement>("#compteur");
const recherche = trouver<HTMLInputElement>("#recherche");
const filtreCategorie = trouver<HTMLSelectElement>("#filtre-categorie");
const catalogue = trouver<HTMLDivElement>("#catalogue");
const lignesPanier = trouver<HTMLUListElement>("#lignes-panier");
const total = trouver<HTMLElement>("#total");