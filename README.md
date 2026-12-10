# YRK Visuals

Site vitrine bilingue pour YRK Visuals, photographe et vidéaste automobile. Il présente les services, les tarifs, une galerie et un formulaire de contact.

## Pages

| Page | Français | English |
|---|---|---|
| Accueil | `index.html` | `html-css-js/eng/index-en.html` |
| Galerie | `html-css-js/fr/galerie.html` | `html-css-js/eng/galerie-en.html` |
| Tarifs | `html-css-js/fr/tarifs.html` | `html-css-js/eng/tarifs-en.html` |
| Contact | `html-css-js/fr/contact.html` | `html-css-js/eng/contact-en.html` |

## Lancer le site en local

Le site est statique : pas d’installation ni de compilation nécessaire. Depuis le dossier du projet, lance un serveur local :

```bash
python -m http.server 8000
```

Puis ouvre <http://localhost:8000/> ou <http://localhost:8000/html-css-js/eng/index-en.html>.

Tu peux aussi ouvrir les fichiers HTML directement dans un navigateur. Un serveur local donne toutefois des chemins plus proches de ceux du site en ligne.

## Organisation

- `html-css-js/fr/` : pages et styles français.
- `html-css-js/eng/` : pages et styles anglais.
- `images/` : photos, logos et icônes utilisés par le site.
- `nouveau header/` : fichier de maquette du nouvel en-tête.
- `ancien-css(backup)/` : anciennes feuilles de style conservées en sauvegarde.

Le site utilise HTML, CSS et un peu de JavaScript pour le formulaire de contact. Le formulaire envoie ses demandes avec FormSubmit.

## À faire

La note du projet mentionne le carrousel, l’ajout de photos et la galerie à terminer.


---

# YRK Visuals (English)

Bilingual showcase website for YRK Visuals, an automotive photographer and videographer. It presents the services, pricing, gallery, and contact form.

## Pages

| Page | Fran?ais | English |
|---|---|---|
| Home | `index.html` | `html-css-js/eng/index-en.html` |
| Gallery | `html-css-js/fr/galerie.html` | `html-css-js/eng/galerie-en.html` |
| Pricing | `html-css-js/fr/tarifs.html` | `html-css-js/eng/tarifs-en.html` |
| Contact | `html-css-js/fr/contact.html` | `html-css-js/eng/contact-en.html` |

## Run locally

This is a static website. No installation or build step is needed. From the project folder, start a local server:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000/> or <http://localhost:8000/html-css-js/eng/index-en.html>.

You can also open the HTML files directly in a browser. A local server provides paths closer to those used on the live site.

## Project structure

- `html-css-js/fr/`: French pages and stylesheets.
- `html-css-js/eng/`: English pages and stylesheets.
- `images/`: photos, logos, and icons used by the site.
- `nouveau header/`: mockup file for the new header.
- `ancien-css(backup)/`: older stylesheets kept as backups.

The site uses HTML, CSS, and a little JavaScript for the contact form. Form submissions are handled by FormSubmit.

## To do

The project notes mention building a carousel, finding more images, and finishing the gallery.
