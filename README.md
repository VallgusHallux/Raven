# Ordrensaren

Ett enkelt webbaserat spel där du laddar en textfil (t.ex. *The Raven*) och tar bort ord genom att klicka på dem.

## Regler

- Ladda upp en `.txt`-fil.
- Klicka på ord i texten.
- När du markerat **tre likadana ord** försvinner de.
- Målet är att ta bort alla ord i texten.

## Kör lokalt

### Alternativ 1: öppna filen direkt

Öppna `index.html` i en webbläsare.

### Alternativ 2 (rekommenderat): enkel lokal server

Kör i projektmappen:

```bash
python3 -m http.server 4173
```

Öppna sedan:

- <http://127.0.0.1:4173>

## Hur testar jag spelet?

1. Skapa en testfil, t.ex. `test.txt`, med innehåll:

```text
korp korp korp natt natt natt aldrig mer
```

2. Ladda upp filen i spelet.
3. Klicka tre gånger på ordet `korp` → alla tre ska försvinna.
4. Klicka tre gånger på ordet `natt` → alla tre ska försvinna.
5. Kontrollera att status-raden visar att färre ord återstår.
6. När alla ord är borttagna ska vinstmeddelandet visas.

### Snabb checklista

- Samma ord med olika versaler (t.ex. `Korp` och `korp`) räknas som samma ord.
- Tecken som punkt och kommatecken ska ligga kvar och inte vara klickbara.
- Om ett ord bara finns 1–2 gånger går det inte att ta bort (det krävs tre).
