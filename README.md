# Webshop-Grundgerüst

Statisches Webshop-Grundgerüst für Fußballsoftware im Rahmen der LVA „Daten- und Informatikrecht“ an der TU Wien. Die Website besteht aus HTML, CSS und Vanilla JavaScript und benötigt für den Betrieb keinen Build-Schritt.

Der Demo-Warenkorb verwaltet die Menge eines Produktplatzhalters im Browserspeicher der aktuellen Tab-Sitzung. Auf der Produktseite lässt sich der Platzhalter hinzufügen. Im Warenkorb lässt sich die Menge ändern oder der Platzhalter entfernen.

## Projektstruktur

| Dateien | Inhalt |
| --- | --- |
| `index.html`, `shop.html` | Startseite und Shop mit Produktkarte |
| `product.html`, `cart.html` | Produktdetailseite und Demo-Warenkorb |
| `about.html`, `contact.html` | Unternehmensdaten und Kontaktplatzhalter |
| `impressum.html`, `privacy.html`, `license.html`, `accessibility.html`, `copyright.html` | Seiten mit TODO-Platzhaltern für die eigenständige Ausarbeitung |
| `assets/css/styles.css` | Gemeinsames responsives Layout und Gestaltung |
| `assets/js/shop.js` | Funktionen des Demo-Warenkorbs |
| `.nojekyll` | Statische Veröffentlichung über GitHub Pages |
| `README.md`, `AI_USAGE.md` | Projektanleitung und Dokumentation der KI-Nutzung |

## Lokal starten

Mit installiertem Python 3 im Repository-Ordner ausführen:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Danach die [Startseite im Browser](http://127.0.0.1:8000/) öffnen. Unter Windows kann der Python-Launcher `py -3` verwendet werden, falls `python` im Terminal nicht verfügbar ist. Den lokalen Server mit `Strg+C` beenden.

## Über GitHub Pages veröffentlichen

1. Wenn die Website veröffentlicht werden soll, den gewünschten Stand auf den GitHub-Branch `main` pushen.
2. Im GitHub-Repository **Settings** → **Pages** öffnen.
3. Unter **Build and deployment** für **Source** die Option **Deploy from a branch** wählen.
4. Den Branch `main` und den Ordner `/ (root)` auswählen und über **Save** speichern.
5. Nach der Bereitstellung die auf der Pages-Einstellungsseite angezeigte Website-Adresse öffnen.

[GitHub-Dokumentation zur Veröffentlichungsquelle](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## KI-Nutzung

Die Erklärung zur KI-Nutzung und der Umfang der initialen Umsetzung stehen in [AI_USAGE.md](AI_USAGE.md).
