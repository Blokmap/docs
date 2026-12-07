# Locatie aanmaken

Iedereen met een Blokmap-account kan een locatie indienen: een studentenhuis met een vrije ruimte, een bibliotheek, een campus of een gemeentelijke studiezaal.

## De wizard openen

Open het menu rechtsboven en klik onder **Zelf een locatie aanbieden?** op **Aan de slag**.

Ben je beheerder van een organisatie, dan kan je ook op **Locatie indienen** klikken op de pagina [Locaties](/user/institutions/locations) van je organisatie. De organisatie is dan al ingevuld.

## Wie beheert de locatie?

Eerst vraagt Blokmap **Wie beheert de nieuwe locatie?**

- **Ikzelf**: je beheert de locatie op eigen naam, bijvoorbeeld een ongebruikte kamer.
- **Ik namens een organisatie**: de locatie valt onder een organisatie of een groep binnen een organisatie. Zoek de organisatie bij **Kies de locatiebeheerder**.

Je keuze staat daarna bovenaan de wizard. Met **Bewerken** pas je ze nog aan.

::: warning Misbruik
Dien enkel locaties in die je echt mag aanbieden. Misbruik leidt tot een blokkering van je account.
:::

## De stappen

### 1. Overzicht

- **Naam van de locatie**: de naam zoals studenten ze zien.
- **Korte omschrijving**: maximaal 50 tekens, bijvoorbeeld "Stille leeszaal met zicht op de Schelde".
- **Uitgebreide beschrijving**: praktische informatie zoals de ingang, huisregels en toegankelijkheid.
- **Kenmerken van de locatie**: tags zoals wifi of stopcontacten.
- Het adres. Controleer of de marker op de kaart bij de ingang staat.

Meer uitleg over deze velden staat bij [Algemene gegevens](./settings/general). Klik op **Volgende Stap**.

<!-- <Screenshot file="location-submit-overview.png" alt="De eerste stap van de wizard Locatie Toevoegen, met naam, beschrijvingen, kenmerken en adres" /> -->

### 2. Afbeeldingen

Voeg 1 tot 6 foto's toe. De eerste wordt de hoofdafbeelding. Zie [Afbeeldingen](./settings/images).

### 3. Instellingen

Hier stel je de eerste [zone](./zones) van de locatie in. Elke locatie start met één zone die de hele locatie omvat.

| Instelling | Standaard | Betekenis |
| --- | --- | --- |
| **Aantal zitplaatsen** | 20 | Hoeveel mensen tegelijk kunnen reserveren. |
| **De locatie is zichtbaar** | aan | Studenten zien de locatie zodra ze goedgekeurd is. Zet dit uit als je de locatie later wil publiceren. |
| **De locatie is reserveerbaar** | aan | Studenten moeten vooraf een plaats reserveren. |
| **Automatisch individuele stoelen aanwijzen.** | uit | Elke reservatie krijgt een stoelnummer. Anders kiest de student zelf een vrije plaats. |
| **Studenten moeten inchecken bij aankomst** | aan | Studenten bevestigen hun aanwezigheid met een QR-code. |
| **Aanmeldingsperiode** | 30 minuten voor tot 30 minuten na de start | Wanneer studenten kunnen inchecken. |
<!-- 
<Screenshot file="location-submit-settings.png" alt="De stap Instellingen van de wizard, met het aantal zitplaatsen en de schakelaars voor zichtbaarheid, reservaties en check-in" /> -->

Al deze instellingen kan je achteraf per zone wijzigen.

### Indienen

Klik op **Locatie indienen**. Blokmap maakt de locatie aan, voegt de tags toe en uploadt de foto's. Daarna kan je meteen op **Openingstijden toevoegen** klikken.

::: warning Niet herladen
De wizard bewaart niets tussendoor. Herlaad je de pagina of sluit je het tabblad, dan ben je wat je invulde kwijt.
:::

## Goedkeuring

Een nieuwe locatie is pas zichtbaar voor studenten nadat ze goedgekeurd is:

- Beheer je de locatie zelf, dan keurt Blokmap ze goed.
- Valt ze onder een organisatie, dan keurt een beheerder van die organisatie met **Locaties Beheren** ze goed. Heb je zelf **Locaties Aanmaken** of **Locaties Beheren** in die organisatie, dan is je locatie meteen goedgekeurd.

Tot dan staat bovenaan het dashboard **Deze locatie wacht nog op goedkeuring**. Je kan de locatie in de tussentijd al volledig instellen.

## Na het aanmaken

Je wordt automatisch beheerder van de locatie met de rol **Admin**. Werk daarna deze lijst af:

1. [Openingsuren](./openings/) toevoegen. Zonder openingsuren kan niemand reserveren.
2. Bepalen [wanneer bezoekers kunnen reserveren](./reservations/booking-window).
3. Extra [zones](./zones) toevoegen als je locatie uit meerdere ruimtes bestaat.
4. De [check-in-QR-code](./reservations/qr-codes) afdrukken als je met check-in werkt.
5. Collega's toevoegen als [beheerder](./access/).

Controleer het resultaat via **Preview** op het dashboard.
