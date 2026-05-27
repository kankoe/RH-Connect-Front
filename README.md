# RHConnect - Frontend 



##  Design "Wow-Factor"
- **Navigation Intelligente** : Header fixe avec ombre portée et menus contextuels selon le rôle.
- **Landing Page Publique** : Recherche d'offres d'emploi ultra-fluide et stylisée.
- **Dashboard Admin** : Une véritable tour de contrôle avec statistiques, gestion des offres et suivi des candidatures.
- **Expérience Candidat** : Formulaire de candidature modale professionnel pour l'envoi de CV.
- **Responsive** : Totalement adapté aux mobiles et tablettes.

##  Tech Stack
- **Framework** : Angular 17+
- **Styling** : Tailwind CSS 4 / CSS3 Custom
- **État** : Angular Signals (pour une réactivité maximale)
- **Routage** : Lazy loading pour des performances optimales

##  Flux Utilisateur
1. **Public** : Navigue sur les offres sans connexion.
2. **Candidat** : Se connecte -> Postule via une modale (CV URL) -> Confirme.
3. **Admin** : Se connecte -> Accède au Dashboard -> Gère les offres et les postulants -> Planifie des entretiens.

##  Lancement
1. Aller dans le dossier `FrontEnd`.
2. Installer les dépendances : `npm install`.
3. Lancer le projet : `npm start`.
4. Ouvrir `http://localhost:4200`.

##  Structure du Code
- `src/app/core` : Services API et Intercepteurs (JWT).
- `src/app/features/home` : Page d'accueil publique.
- `src/app/features/dashboard` : Module d'administration RH.
- `src/app/features/auth` : Login et Inscription.
