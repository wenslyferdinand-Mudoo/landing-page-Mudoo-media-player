# Plan d’audit et de sécurisation — Landing Page Mudoo

**Portée connue :** landing page React 19, Tailwind, Framer Motion, React Router, Lucide; récupération dynamique des releases GitHub et téléchargement APK. Elle présente une application Android de lecture musicale locale.

## Priorités spécifiques

- Considérer le site comme une surface web publique : XSS, CSP, headers, HTTPS/HSTS, redirections, dépendances et sécurité de la chaîne de build.
- Auditer toute donnée distante affichée depuis GitHub Releases : validation du schéma, encodage, traitement des erreurs, cache et limites réseau.
- Valider les URLs de téléchargement et n’autoriser que les assets attendus du dépôt officiel; empêcher open redirect et liens arbitraires.
- Vérifier l’intégrité, la provenance, la version et la signature des APK publiés; afficher clairement version et date sans inventer de statut.
- Ne jamais embarquer de token GitHub ou secret privé dans le bundle client. Utiliser les API publiques sans authentification ou un proxy serveur sécurisé si nécessaire.
- Protéger les formulaires de contact/feedback éventuels contre spam, XSS et abus.
- Auditer analytics/consentement et les appels tiers; aligner les déclarations de confidentialité sur les flux réels, notamment analytics opt-in et paroles externes dans l’application.
- Vérifier les sourcemaps, fichiers .env, artefacts, Git history, dépendances npm et configuration Vercel.

## Tests exigés
Tests de validation des releases/URLs, liens malformés, versions absentes, API GitHub indisponible, XSS, CSP, headers, HTTPS, dépendances, secrets, sourcemaps, redirections et accessibilité des pages.

## Garde-fous
Ne pas modifier le design, SEO, animations, parcours de téléchargement ou contenu marketing sans preuve et non-régression. La landing page ne doit jamais annoncer une capacité de sécurité ou de confidentialité que l’application Android ne démontre pas.

## Livrables
Matrice des flux tiers; résultats des tests; constats P0–P3; PR de corrections; vérification de la chaîne APK; liste des déclarations de confidentialité/marketing à corriger.
