# Blox TCG — image de production (Bun).
FROM oven/bun:1

WORKDIR /app

# Le jeu complet : serveur, pages, styles et images.
COPY tcg ./tcg

ENV HOST=0.0.0.0
ENV PORT=8124
EXPOSE 8124

# Les comptes vivent dans /app/tcg/.data (volume Railway).
CMD ["bun", "/app/tcg/server.js"]
