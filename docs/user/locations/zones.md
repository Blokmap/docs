# Zones

Een zone is een deel van je locatie met een eigen aantal plaatsen en eigen regels voor reserveren en inchecken. Denk aan een leeszaal, een stille ruimte en een groepslokaal in hetzelfde gebouw. Elke locatie start met één zone die de hele locatie omvat.

De [openingsuren](./openings/) gelden voor de hele locatie, dus voor alle zones samen.

Klik op **Zones** in de balk bovenaan het dashboard, of op de kaart **Zones & Reserveren**. Daarvoor heb je het recht **Instellingen Beheren** nodig. Bovenaan wissel je tussen **Zones** en [Grondplannen](./ground-plans).

## Hoe studenten een plaats krijgen

Een student reserveert een tijdslot op de locatie, niet in een bepaalde zone. Blokmap zoekt een vrije plaats in een reserveerbare zone. De student kan aangeven in welke zones die het liefst zit. Dat is geen garantie: zijn die zones vol, dan komt de student in een andere zone terecht. Study buddies die samen reserveren, zitten in dezelfde zone zolang er plaats is. Lees [Hoe Blokmap je plaats kiest](/user/students/making-reservations#hoe-blokmap-je-plaats-kiest) in de studentenhandleiding.

Plaatsen in een zone die niet reserveerbaar is, zien studenten als plaatsen **Zonder reservatie**: daar kan je gewoon binnenlopen.

## Het overzicht

Per zone zie je de naam, het aantal zitplaatsen, de periode waarin de zone actief is en het grondplan waarop ze staat. De kolommen **Reserveerbaarheid**, **QR check-in** en **Stoelreservatie** tonen de belangrijkste instellingen. Zones die afgelopen zijn, staan grijs onderaan.

Zoek een zone met **Zones zoeken**. Klik op een zone om ze te bewerken.

<Screenshot file="location-zones.png" alt="Het overzicht van de zones van een locatie, met per zone het aantal plaatsen, de reserveerbaarheid, QR check-in en stoelreservatie" />

## Een zone toevoegen of bewerken

Klik op **Zone toevoegen**, of klik op een bestaande zone. Je komt op een pagina met deze onderdelen:

### Zonegegevens

Geef de zone een **Naam** die studenten ter plaatse herkennen, bijvoorbeeld "Leeszaal 1e verdieping". De Nederlandse naam is verplicht, Engels en Frans zijn optioneel.

### Afbeelding van de zone

Voeg eventueel één foto toe, zodat studenten de zone herkennen. De foto wordt bijgesneden in de verhouding 16:9.

### Capaciteit en zichtbaarheid

- **Zitplaatsen**: hoeveel plaatsen de zone telt.
- **Actief vanaf**: de eerste dag waarop de zone bestaat.
- **Actief tot**: de eerste dag waarop de zone niet meer bestaat. Laat dit leeg als de zone blijft bestaan.

Buiten die periode zien studenten de zone niet en kan niemand er reserveren. Een zone verbergen doe je dus door een einddatum in te vullen.

### Reservatie-instellingen

- **Reserveerbaar vanaf** en **Reserveerbaar tot**: de dagen waarvoor studenten een plaats in deze zone kunnen reserveren. De einddatum telt niet mee. Laat **Reserveerbaar vanaf** leeg om reservaties in deze zone uit te schakelen.
- **Automatisch individuele stoelen aanwijzen.**: elke reservatie krijgt een stoelnummer. Staat dit uit, dan kiest de student ter plaatse zelf een vrije plaats in de zone.

Wanneer studenten een tijdslot kunnen reserveren, stel je in bij het [reservatievenster](./reservations/booking-window).

### Check-in

Dit onderdeel verschijnt als de zone reserveerbaar is.

- **Check-in via QR-code inschakelen**: studenten bevestigen hun aanwezigheid door een QR-code te scannen. Zie [Check-in en QR-codes](./reservations/qr-codes).
- **Check-inperiode**: wanneer studenten kunnen inchecken, ten vroegste 2 uur voor en ten laatste 6 uur na de start van hun tijdslot. Standaard is dat van 30 minuten voor tot 30 minuten na de start.

Wie niet incheckt tijdens die periode, krijgt automatisch de status **Afwezig** en de plaats komt vrij.

Klik bovenaan op **Aanmaken** of **Opslaan**.

<Screenshot file="location-zone-form.png" alt="De pagina om een zone te bewerken, met de onderdelen Zonegegevens, Capaciteit en zichtbaarheid, Reservatie-instellingen en Check-in" />

## Een zone opsplitsen

Wil je vanaf een bepaalde datum een zone in twee verdelen, laat de oude zone dan eindigen op die datum en laat de nieuwe zones op diezelfde dag starten.

Een voorbeeld: de leeszaal met 80 plaatsen wordt vanaf 1 maart een stille zaal en een groepszaal van elk 40 plaatsen.

1. Vul bij de leeszaal **Actief tot** 1 maart in.
2. Voeg de zone "Stille zaal" toe met 40 **Zitplaatsen** en **Actief vanaf** 1 maart.
3. Doe hetzelfde voor "Groepszaal".

## Meerdere zones tegelijk aanpassen

1. Vink de zones aan, of klik op **Alle getoonde zones selecteren**.
2. Klik op **Selectie bewerken**.
3. Kies in het venster **Geselecteerde zones bewerken** wat je wil wijzigen:
   - bij **Stoelreservatie** en **Check-in**: **Aan**, **Uit** of **Behouden**;
   - vink **Reserveerbaarheid**, **Actieve periode wijzigen** of **Check-inperiode wijzigen** aan om voor alle geselecteerde zones dezelfde data of dezelfde periode in te stellen.
4. Klik op **Wijzigingen toepassen**.

Enkel wat je wijzigt, wordt toegepast. Met **Behouden** houdt elke zone haar eigen instelling. Lukt het voor sommige zones niet, dan zie je welke, en probeer je het voor die zones opnieuw met **Opnieuw proberen**.

<Screenshot file="location-zones-bulk.png" alt="Het venster Geselecteerde zones bewerken, met de keuzes Behouden, Aan en Uit en de vinkjes voor data en check-inperiode" />

## Een zone verwijderen

Klik naast de zone op **Verwijderen** en bevestig. Alle reservaties in die zone worden mee verwijderd, ook die uit het verleden.

Wil je een zone niet meer gebruiken, vul dan liever een **Actief tot** in. Dan blijven de reservaties bewaard. Verwijder ook nooit de laatste zone van je locatie: zonder zone kan niemand reserveren.
