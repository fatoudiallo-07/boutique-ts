console.log("La boutique démarre");
import "./style.css";
import type { Produit } from "./types";
import { formatPrix , panierVersTexte , texteVersPanier} from "./outils";
import { produits } from "./produit";
import type { LignePanier } from "./types";
import { ajouterAuPanier, retirerDuPanier, nombreArticles, resumeCommande, quantiteDans , changerQuantite, codeValide} from "./panier";
import type { Tri } from "./types";
import { trierProduits, estTri } from "./outils";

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
const champRecherche = trouver<HTMLInputElement>("#recherche");
const filtreCategorie = trouver<HTMLSelectElement>("#filtre-categorie");
const catalogue = trouver<HTMLDivElement>("#catalogue");
const listePanier = trouver<HTMLUListElement>("#lignes-panier");
const zoneTotal = trouver<HTMLElement>("#total");
const messageVide = trouver<HTMLParagraphElement>("#panier-vide");
const boutonVider = trouver<HTMLButtonElement>("#vider");
const choixTri = trouver<HTMLSelectElement>("#tri");
let tri: Tri = "aucun";
const formPromo = trouver<HTMLFormElement>("#form-promo");
const champCode = trouver<HTMLInputElement>("#code");
const messageCode = trouver<HTMLParagraphElement>("#message-code");
const zoneSousTotal = trouver<HTMLSpanElement>("#sous-total");
const zoneRemise = trouver<HTMLSpanElement>("#remise");
const zoneLivraison = trouver<HTMLSpanElement>("#livraison");
let codeApplique = "";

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
  bouton.type = "button";

   const stock = document.createElement("p");
  const reste = produit.stock - quantiteDans(panier, produit.id);
  bouton.textContent = "Ajouter au panier";

  if (produit.stock === 0) {
    stock.textContent = "Rupture de stock";
    bouton.textContent = "Épuisé";
    bouton.disabled = true;
  } else if (reste === 0) {
    stock.textContent = "Tout le stock est dans votre panier";
    bouton.textContent = "Stock atteint";
    bouton.disabled = true;
  } else if (reste <= 3) {
    stock.textContent = `Plus que ${reste} disponible(s)`;
  } else {
    stock.textContent = `En stock : ${reste}`;
  }

  bouton.addEventListener("click", () => {
    panier = ajouterAuPanier(panier, produit);
    afficherPanier();
  });

  carte.append(titre, prix, stock, bouton);
  return carte;
}

// Afficher le catalogue
function produitsAffiches(): Produit[] {
  const texte = champRecherche.value.trim().toLowerCase();
  const categorie = filtreCategorie.value;

  return produits.filter(
    (produit) =>
      (categorie === "toutes" || produit.categorie === categorie) &&
      produit.nom.toLowerCase().includes(texte)
  );
}

function afficherCatalogue(): void {
    const liste = trierProduits(produitsAffiches(), tri);

  if (liste.length === 0) {
    const message = document.createElement("p");
    message.textContent = "Aucun produit ne correspond à votre recherche.";
    catalogue.replaceChildren(message);
    return;
  }

  catalogue.replaceChildren(...liste.map(creerCarte));
}


const CLE_PANIER = "boutique-panier";
let panier: LignePanier[] = texteVersPanier(localStorage.getItem(CLE_PANIER), produits);

function creerBouton(texte: string, action: () => void): HTMLButtonElement {
  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.textContent = texte;
  bouton.addEventListener("click", action);
  return bouton;
}

function creerLignePanier(ligne: LignePanier): HTMLLIElement {
  const li = document.createElement("li");
  const id = ligne.produit.id;

  const moins = creerBouton("-", () => {
    panier = changerQuantite(panier, id, -1);
    afficherPanier();
  });

  const plus = creerBouton("+", () => {
    panier = changerQuantite(panier, id, 1);
    afficherPanier();
  });
  plus.disabled = ligne.quantite >= ligne.produit.stock;

  const retirer = creerBouton("Retirer", () => {
    panier = retirerDuPanier(panier, id);
    afficherPanier();
  });

  li.append(
    moins,
    ` ${ligne.quantite} `,
    plus,
    ` ${ligne.produit.nom} : ${formatPrix(ligne.produit.prix * ligne.quantite)} `,
    retirer
  );
  return li;
}

function afficherPanier(): void {
  listePanier.replaceChildren(...panier.map(creerLignePanier));
   const resume = resumeCommande(panier, codeApplique);
  zoneSousTotal.textContent = formatPrix(resume.sousTotal);
  zoneRemise.textContent = formatPrix(resume.remise);
  zoneLivraison.textContent = resume.livraison === 0 ? "Offerte" : formatPrix(resume.livraison);
  zoneTotal.textContent = formatPrix(resume.total);
  compteur.textContent = String(nombreArticles(panier));
    messageVide.hidden = panier.length > 0;
  boutonVider.disabled = panier.length === 0;
    localStorage.setItem(CLE_PANIER, panierVersTexte(panier));
}

// Démarrage (toujours en dernier)
afficherCatalogue();
afficherPanier();
champRecherche.addEventListener("input", afficherCatalogue);
filtreCategorie.addEventListener("change", afficherCatalogue);

boutonVider.addEventListener("click", () => {
  if (confirm("Vider le panier ?")) {
    panier = [];
    afficherPanier();
  }
    afficherCatalogue();
});
choixTri.addEventListener("change", () => {
  if (estTri(choixTri.value)) {
    tri = choixTri.value;
    afficherCatalogue();
  }
});

formPromo.addEventListener("submit", (event) => {
  event.preventDefault();
  codeApplique = champCode.value;
  messageCode.textContent = codeValide(codeApplique)
    ? "Code TERANGA10 appliqué : 10 % de remise."
    : "Code inconnu.";
  afficherPanier();
});