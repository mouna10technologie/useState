import "./Compteur.css";
import { useState } from "react";

function Compteur() {
  let [compteur, setCompteur] = useState(0);
  let [name, setName] = useState("");
  let [paragraphe, setParagraphe] = useState("");
  return (
    <>
      <div className=" div_compteur">
        <button onClick={() => setCompteur(compteur + 1)}>incrementer</button>
        <h1>Compteur : {compteur}</h1>
        <button onClick={() => setCompteur(compteur - 1)}>decrementer</button>
      </div>
      <div className="div1"></div>

      <div className="div_name">
        <button onClick={() => setName("Tarik")}> Cliquer ici</button>
        <h1>Nom:{name}</h1>
        <button onClick={() => setName("Hind")}>Cliquer ici</button>
      </div>
      <div className="div2"></div>
      <div className="div_para">
        <button
          onClick={() =>
            setParagraphe(
              "React est une bibliothèque JavaScript développée par Facebook, utilisée pour construire des interfaces utilisateur interactives et réactives, principalement pour les applications web. Elle permet de créer des composants réutilisables qui gèrent leur propre état, ce qui rend le développement plus structuré et efficace. Grâce à son système de rendu virtuel (le Virtual DOM), React optimise les performances en mettant à jour uniquement les éléments modifiés de la page. C’est aujourd’hui l’un des outils les plus populaires pour développer des applications web modernes."
            )
          }
        >
          Clique here
        </button>
        <h1>{paragraphe}</h1>
        <button
          onClick={() =>
            setParagraphe(
              "Express est un framework web minimaliste et flexible pour Node.js, utilisé pour créer des applications web et des API. Il simplifie le développement côté serveur en fournissant un ensemble d’outils robustes pour gérer les requêtes HTTP, les routes, les middlewares, et les réponses. Grâce à sa légèreté et sa modularité, Express permet de créer des serveurs rapides et évolutifs tout en laissant la liberté aux développeurs d'ajouter les fonctionnalités dont ils ont besoin. Il est largement utilisé dans le développement de backends pour des applications web modernes."
            )
          }
        >
          Clique here
        </button>
      </div>
    </>
  );
}
export default Compteur;
