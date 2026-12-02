#!/usr/bin/env python3
"""Avertit Bing (et les moteurs IndexNow) que les pages du site ont changé.

Lit le plan du site en ligne et envoie toutes ses adresses en une seule
requête à https://api.indexnow.org/indexnow. La clé est publique par
conception : elle est servie à la racine du site
(public/<clé>.txt) pour prouver que l'envoi vient bien du propriétaire.

Utilisation :
    python3 scripts/indexnow.py            # envoi réel
    python3 scripts/indexnow.py --dry-run  # affiche les adresses sans rien envoyer

Lancé automatiquement par .github/workflows/indexnow.yml après chaque
déploiement de production réussi. Aucune dépendance hors bibliothèque standard.
"""

import http.client
import json
import sys
import time
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET

HOTE = "www.najemcleanservice.ma"
CLE = "feac23043f1c61849db54157036668c4"
SITEMAP = f"https://{HOTE}/sitemap.xml"
POINT_ENVOI = "https://api.indexnow.org/indexnow"
NS = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}


def lire_sitemap() -> bytes:
    # Trois essais : une lecture coupée en route ne doit pas faire échouer l'envoi.
    for essai in range(3):
        try:
            with urllib.request.urlopen(SITEMAP, timeout=30) as reponse:
                return reponse.read()
        except (http.client.IncompleteRead, urllib.error.URLError):
            if essai == 2:
                raise
            time.sleep(5)
    raise RuntimeError("inaccessible")


def lire_adresses() -> list[str]:
    racine = ET.fromstring(lire_sitemap())
    adresses = [loc.text.strip() for loc in racine.findall("s:url/s:loc", NS) if loc.text]
    # IndexNow refuse les adresses d'un autre hôte que celui déclaré.
    return [a for a in adresses if a.startswith(f"https://{HOTE}/")]


def envoyer(adresses: list[str]) -> int:
    corps = json.dumps(
        {
            "host": HOTE,
            "key": CLE,
            "keyLocation": f"https://{HOTE}/{CLE}.txt",
            "urlList": adresses,
        }
    ).encode("utf-8")
    requete = urllib.request.Request(
        POINT_ENVOI,
        data=corps,
        headers={"Content-Type": "application/json; charset=utf-8"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(requete, timeout=30) as reponse:
            return reponse.status
    except urllib.error.HTTPError as erreur:
        return erreur.code


def main() -> int:
    adresses = lire_adresses()
    print(f"{len(adresses)} adresses lues dans {SITEMAP}")
    if not adresses:
        print("Plan du site vide : rien à envoyer.")
        return 1
    if "--dry-run" in sys.argv:
        print("\n".join(adresses))
        return 0
    statut = envoyer(adresses)
    # 200 : reçu ; 202 : reçu, clé en cours de vérification.
    print(f"Réponse IndexNow : {statut}")
    return 0 if statut in (200, 202) else 1


if __name__ == "__main__":
    sys.exit(main())
