# Talenleren

Web-app om Kroatisch (verhaal in Split) en Frans (verhaal in Marseille) te leren. Gewone HTML, CSS en JavaScript, zonder bouwstap.

- `public/data-hr.js` en `public/data-fr.js`: hoofdstukken, zinnen, uitleg, verhalen en gesprekken per taal
- `public/klank-fr.js`: hoe Franse zinnen klinken, in Nederlandse letters
- `public/stem-hr*` en `public/stem-fr*`: de stem van de app. `stem-xx.json` zegt per zin in welk pakje (`.bin`) het geluid zit
- `public/app.js`: oefeningen, niveau, training, profiel en bewaarcode
- `public/sw.js`: laat de app zonder internet werken. Verander bij elke aanpassing de versie in `V`, anders blijven telefoons de oude versie tonen.
- `src/index.js`: bewaart voortgang op Cloudflare achter een zelfgekozen code

Lokaal draaien: `npm install` en dan `npm run dev`. Cloudflare zet elke push naar `main` online met `npx wrangler deploy`.

De stemmen zijn gemaakt met Supertonic 3 van Supertone.
