# Hajde! Kroatisch leren

Web-app met een verhaal in Split. Gewone HTML, CSS en JavaScript, zonder bouwstap.

- `public/data.js`: hoofdstukken, zinnen, uitleg, verhalen en gesprekken
- `public/app.js`: oefeningen, niveau, training, profiel en bewaarcode
- `public/sw.js`: laat de app zonder internet werken. Verander bij elke aanpassing de versie in `V`, anders blijven telefoons de oude versie tonen.
- `src/index.js`: bewaart voortgang op Cloudflare achter een zelfgekozen code

Lokaal draaien: `npm install` en dan `npm run dev`. Cloudflare zet elke push naar `main` online met `npx wrangler deploy`.
