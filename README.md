# RodentTube

Dit project valt onder de Attribution-NonCommercial-ShareAlike (CC BY-NC-SA) licentie.
Met deze code kan je je muziek op een eigen website laten horen en omzetten in een app. Werkt ook op Smart TV als webapp.

## Wat kan RodentTube?

- **Direct streamen** — nummers starten meteen, zonder eerst te downloaden.
- **Echte playerbalk** onderaan: vorige/volgende, zoeken in het nummer (seek), volume,
  afspeelsnelheid, slaaptimer, downloadknop en deel-link per nummer (`?nummer=...`).
- **Shuffle en herhalen** (uit / hele lijst / één nummer), met vorige-knop die je
  shuffle-geschiedenis onthoudt.
- **Favorieten en laatst afgespeeld** — bewaard in je browser (localStorage), geen account nodig.
- **Zoeken en sorteren** op titel, plus filters: Alle / Favorieten / Laatst afgespeeld.
- **Verder luisteren waar je was** — laatste nummer en positie worden onthouden.
- **Media Session** — bediening via lockscreen, koptelefoon en TV.
- **Toetsenbord & afstandsbediening** — pijltjes door de kaarten, Enter = spelen,
  spatie = pauze, `N`/`P` = volgende/vorige, `S` = shuffle, `R` = herhalen,
  `F` = favoriet, `M` = dempen, `/` = zoeken.
- **PWA** — installeerbaar als app; de app-shell en afbeeldingen werken offline
  (muziek streamt altijd direct, zodat seeken snel blijft).
- **Sprookjesmelding** bij het openen (niets is echt); wordt per browsersessie onthouden.

## Eigen muziek toevoegen

1. Zet je muziekbestanden in de map `audio/`.
2. Zet een passende foto in de map `images/` (bijv. van Pixabay of Pexels).
3. Voeg het nummer toe aan `content.json`:

   ```json
   {
     "title": "Mijn nummer",
     "artist": "FC Knaagdier",
     "src": "audio/Mijn nummer.mp3",
     "poster": "images/mijn-foto.jpg"
   }
   ```

   `artist` is optioneel; zonder artist toont de speler "FC Knaagdier".
4. Tweak het extra met de achtergrond en het logo in `content.json` onder `site`,
   en de teksten van de sprookjesmelding onder `notice`.

## Draaien

Het is een statische site: zet alle bestanden op een webserver (of GitHub/Gitea Pages)
en open `index.html`. Lokaal testen kan met bijvoorbeeld:

```bash
python3 -m http.server 8000
# open daarna http://localhost:8000
```

Let op: openen via `file://` werkt niet, omdat `content.json` dan niet geladen kan worden.
