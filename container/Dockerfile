# Verwende eine Node-Version als Basis
FROM node:18

# Erstelle ein Arbeitsverzeichnis im Container
WORKDIR /app

# Kopiere package.json und installiere Abhängigkeiten
COPY package*.json ./
RUN npm install

# Kopiere den Rest des Codes
COPY . .

# Server läuft auf Port 3000
EXPOSE 3000

# Befehl zum Starten der App
CMD ["node", "index.js"]