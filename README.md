# Mein vegetarisches Familien-Rezeptbuch

Mobile Web-App (reines HTML/CSS/JS, kein Build nötig): 72 vegetarische Rezepte (mit Ei und Milch, umschaltbar auf vegan)
(26 warm, 16 kalt, 14 süß für 3 Portionen, dazu 16 Kita-Vesperboxen mit je 3 Snacks für ein 2-jähriges Kind), Wochenplan, automatische
Einkaufsliste, Favoriten. Wocheneinkaufsliste mit Grundbedarf und eigenen Artikeln, Übergabe an die Einkaufslisten-App Pon (Zwischenablage, ein Artikel pro Zeile), Fotos per Kamera oder Galerie. Alle Daten bleiben lokal im Browser (localStorage).

Starten: `index.html` über einen beliebigen Webserver ausliefern, z. B. `python3 -m http.server`.

- `data.js` – Zutaten-Katalog (mit Nährwerten pro 100 g, Allergenen, Supermarkt-Bereich) und Rezepte
- `app.js` – Logik und Oberfläche
- `pics.js` – gezeichnete Illustrationen der Gerichte (SVG)
- `style.css` – Design (hell/dunkel)

Rezepte aus dem Netz nennen ihre Quelle. Deren Fotos (`fotos/`) sind urheberrechtlich geschützt und liegen
nicht im Repository; ohne sie zeigt die App die gezeichnete Illustration.

Nährwerte werden aus den Zutaten grob berechnet und sind Schätzwerte.
