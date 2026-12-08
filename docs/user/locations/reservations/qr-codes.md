# Check-in en QR-codes

In een zone met **Check-in via QR-code inschakelen** bevestigen studenten bij aankomst dat ze er zijn, door een QR-code te scannen. Wie niet incheckt tijdens de check-inperiode, krijgt de status **Afwezig** en de plaats komt vrij voor iemand anders. Check-in en de check-inperiode stel je per [zone](../zones#check-in) in.

Klik op **Check-in** in de balk bovenaan het dashboard, of op de kaart **Check-in & QR-codes**. Je komt op de pagina **Check-in QR-codes**. Daarvoor heb je het recht **QR-code Genereren** nodig.

<Screenshot file="location-check-in.png" alt="De pagina Check-in QR-codes, met de QR-code voor de hele locatie en daaronder de zitplaatslabels per zone" />

## Eén QR-code voor de hele locatie

Met één code aan de ingang kunnen studenten inchecken voor elke zone. Je hebt dus geen aparte code per zone nodig.

1. Klik op **QR-code (SVG)**.
2. Kies in het venster **QR-code downloaden** de periode waarin de code werkt, met **Geldig vanaf** en **Geldig tot**. Standaard is dat een jaar vanaf nu.
3. Klik op **QR-code downloaden (SVG)**.

Druk de code af of verwerk ze in een eigen affiche, en hang ze aan de ingang. Na de datum bij **Geldig tot** werkt de code niet meer. Vervang ze tijdig door een nieuwe.

## Een scherm aan de ingang

In plaats van een afgedrukte code kan je een scherm aan de ingang zetten. De code op het scherm verandert elke minuut, zodat een foto van de code later niet meer werkt.

- **Toon QR & live feed** opent het scherm in je browser. Daarvoor moet je aangemeld zijn.
- **Schermlink kopiëren** kopieert een link die werkt zonder aanmelden, bijvoorbeeld voor een computer aan de ingang. Wie de link heeft, kan het scherm openen en dus van overal inchecken. Open de link enkel op dat scherm en deel hem met niemand anders. Een link intrekken kan je niet zelf.

<Screenshot file="location-qr-feed.png" alt="Het check-inscherm, met de QR-code die elke minuut vernieuwt en rechts de recente scans" />

Naast de code staan de **Recente scans**: wie net incheckte, met de voornaam en de eerste letter van de achternaam, en of het lukte (**Aanwezigheid bevestigd**) of niet (**Check-in mislukt**). Een scan verdwijnt na 30 seconden. Staat er **Verbinding verbroken** in plaats van **Live**, controleer dan de internetverbinding van het scherm.

Heb je ook **Reservaties Beheren**, dan zie je daaronder **Alle reservaties vandaag**. Daar zoek je iemand op naam en pas je de status aan, bijvoorbeeld om iemand handmatig op **Aanwezig** te zetten.

## Zitplaatslabels

In een zone met **Automatisch individuele stoelen aanwijzen.** krijgt elke student een stoelnummer. Voor zo'n zone kan je labels afdrukken om op de tafels te kleven, met de naam van de zone en het stoelnummer. Klik bij de zone op **Bekijk … zitplaatslabels**.

Voor zones zonder stoelnummers zie je **Zitplaatslabels zijn beschikbaar voor zones met stoelreservaties.**

<Screenshot file="location-seat-labels.png" alt="De pagina Zitplaatslabels, met het labelformaat, de optie om QR-codes toe te voegen en een voorbeeld van de labels" />

1. Kies bij **Labelformaat** het formaat van je labelprinter: 2 × 1.25 in (Zebra), 57 × 32 mm (Dymo 11354), 62 × 29 mm (Brother DK-11209), 89 × 36 mm (Dymo 99012) of 4 × 6 in. Met **Aangepast formaat** vul je zelf een **Breedte** en **Hoogte** in, tussen 10 en 300 mm. Je browser onthoudt je keuze.
2. Vink eventueel **QR-codes op zitplaatslabels toevoegen** aan. Dan kan een student ook de code op de eigen stoel scannen om in te checken. De code aan de ingang scannen blijft altijd volstaan.
3. Klik op **Alles downloaden · Sticker (PDF)** voor alle labels in één bestand, of op **Alles downloaden · SVG (ZIP)** als je ze zelf verder wil opmaken. Je kan ook per stoel een label downloaden.

QR-codes op zitplaatslabels verlopen niet.

::: tip Afdrukken
Elke pagina van de PDF is één label. Druk af met het labelformaat als papierformaat, zonder te schalen. Komen de labels blanco uit je printer, druk de PDF dan af vanuit een PDF-lezer in plaats van vanuit de browser.
:::

## Wat doet de student?

De student scant de code met de camera-app op een smartphone of via **Open scanner** op het Blokmap-profiel. De student moet de check-in afronden en de succesmelding controleren. Een student checkt één keer in per reeks aansluitende reservaties: die ene check-in bevestigt ook de reservaties die er zonder gat op volgen. Na een onderbreking (bijvoorbeeld een middagpauze) checkt de student opnieuw in bij het begin van de volgende reeks. Zie de [studentengids voor check-in](/user/students/checking-in).

### Wat als een student geen smartphone heeft?

Zonder smartphone kan een student de QR-code niet scannen. De student vraagt dan bij aankomst aan een verantwoordelijke ter plekke om manueel in te checken. Dat doe je op de pagina [Reservaties](./):

1. Klik in de maandkalender op de dag van vandaag.
2. Zoek de student in de lijst **Reservaties op** die dag.
3. Klik op de drie puntjes rechts op de rij en zet het blok bij **Status wijzigen** op **Aanwezig** (zie [Een reservatie aanpassen](./#een-reservatie-aanpassen)).

## Als inchecken niet lukt

Controleer of de student een reservatie heeft voor vandaag, of de check-inperiode al begonnen is, en of de code aan de ingang nog geldig is. Lukt het niet, zet de reservatie dan zelf op **Aanwezig** via [Reservaties](./#een-reservatie-aanpassen). Doe dat enkel als je zeker weet dat de student er is.
