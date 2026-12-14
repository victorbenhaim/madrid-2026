# Les notifications du voyage (madrid-notifs)

L'app s'abonne et envoie son planning ; ce serveur envoie chaque rappel à l'heure, une seule fois.
En ligne : https://afterz.today/madrid-notifs/ (serveur d'Afterz, dossier `~/madrid-notifs`).

- Essais : `node --test test/*.test.mjs` (un faux service push local, qui déchiffre les messages).
- Déployer (fichiers listés, chemins absolus, jamais `--delete`) :
  `cd ~/dev/madrid-2026/notifs && rsync -a -R serveur.mjs lib Dockerfile .dockerignore deploiement ubuntu@129.159.157.136:~/madrid-notifs/`
  puis `ssh ubuntu@129.159.157.136 'cd ~/madrid-notifs/deploiement && sudo docker compose up -d --build'`.
- La clé privée VAPID est créée au premier démarrage dans `~/madrid-notifs/donnees` : jamais dans git.
- Vérifier : `curl -s https://afterz.today/madrid-notifs/sante` → `"ok":true`.
- Journal : `ssh ubuntu@129.159.157.136 'sudo docker logs --since 1h madrid-notifs-madrid-notifs-1 2>&1 | grep notifs'`.
