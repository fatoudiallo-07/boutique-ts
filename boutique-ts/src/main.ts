console.log("La boutique démarre");
import "./style.css";
import type { Produit } from "./types";
import { formatPrix } from "./outils";
import { produits } from "./produit";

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

// Créer une carte pour chaque produit
function creerCarte(produit: Produit): HTMLElement {
    const carte = document.createElement("article");
    carte.className = "carte";

    const titre = document.createElement("h3");
    titre.textContent = produit.nom;

    const prix = document.createElement("p");
    prix.className = "prix";
    prix.textContent = formatPrix(produit.prix);

    const bouton = document.createElement("button");

    if (produit.stock === 0) {
        bouton.textContent = "Épuisé";
        bouton.disabled = true;
    } else {
        bouton.textContent = "Ajouter au panier";
    }

    carte.append(titre, prix, bouton);

    return carte;
}

// Afficher le catalogue
function afficherCatalogue(): void {
    catalogue.replaceChildren(
        ...produits.map((produit) => creerCarte(produit))
    );
}

// Lancer l'affichage
afficherCatalogue();