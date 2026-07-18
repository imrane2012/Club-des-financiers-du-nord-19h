Club des Financiers du Nord — v10
==================================

Déploiement recommandé : Cloudflare Pages
-----------------------------------------
1) Pousser ce dossier sur GitHub.
2) Créer un projet Cloudflare Pages connecté au dépôt.
3) Configuration :
   - Framework preset : None
   - Build command : laisser vide
   - Build output directory : .
4) Ajouter les variables d’environnement dans Cloudflare Pages :
   - ADMIN_USER = admin
   - ADMIN_PASSWORD = admin
   - SESSION_SECRET = une longue chaîne secrète
5) Créer la base D1 :
   wrangler d1 create cfn-events
   puis remplacer database_id dans (pas de wrangler.toml requis pour Pages)
   puis exécuter :
   wrangler d1 execute cfn-events --file=schema.sql --remote

Admin cachée
------------
URL : /cfn2008 (alias /cfn2008ph)
Connexion par défaut dans ce pack : admin / admin
(à changer une fois le site en production)

Documents
---------
Les fichiers officiels sont déjà placés dans /documents avec des noms propres :
- statuts-cfn.pdf
- charte-cfn.pdf
- invitation-reunion-bureau.doc
- pv-reunion-bureau.doc
- demande-adhesion-cfn.doc
- renouvellement-adhesion-cfn.doc
- rib-cfn.pdf

Membres du bureau
------------------
Les portraits sont extraits du PowerPoint et rangés dans /assets/members/.


Update:
- Mobile navigation improved (horizontal scroll on small screens).
- Event cards collapse cleanly when no images are available.
- Added a Partners tab copied from the previous v3 structure.
- Event gallery supports swipe left/right on mobile.
