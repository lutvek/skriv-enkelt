# Skriv enkelt

Ett skrivspel för barn som precis har fått ett tangentbord. Byggt för iPad med
svenskt tangentbord, men fungerar i vilken webbläsare som helst.

## Vad man kan göra

- **Äventyret** – en karta med nivåer: bokstäver → korta ord → ord → långa ord →
  meningar (de sista med stor bokstav och punkt). Varje nivå ger 1–3 stjärnor.
- **Bokstavsregn** – bokstäver och korta ord faller mot havet. Skriv dem innan de landar.
- **Racet** – skriv ord för att köra ikapp traktorn och polisbilen. Motståndarna
  anpassar farten efter hur fort barnet skriver.
- **Klistermärken** – belöningar för klarade nivåer, nya rekord och vunna race.

Ett tangentbord på skärmen visar vilken tangent som är nästa, och färgerna visar
vilket finger som hör till tangenten. Orden läses upp med iPadens svenska röst.
Fel tangent ger aldrig minuspoäng – man försöker bara igen.

## Lägg på hemskärmen (iPad)

1. Öppna sidan i Safari.
2. Tryck på dela-knappen → **Lägg till på hemskärmen**.

Appen öppnas då i helskärm och fungerar även utan internet. Framstegen sparas på
enheten.

## Teknik

Ren HTML, CSS och JavaScript utan byggsteg. Publiceras med GitHub Pages direkt
från repots rot.

Kör lokalt:

```sh
python3 -m http.server 8000
```
