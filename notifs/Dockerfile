# Les notifications du guide Madrid : un petit serveur Node sans dépendance.
FROM node:22-alpine
WORKDIR /app
COPY serveur.mjs ./
COPY lib ./lib
USER node
EXPOSE 5240
CMD ["node", "serveur.mjs"]
