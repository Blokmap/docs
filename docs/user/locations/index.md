# Locatiedashboard

Als locatiebeheerder stel je in wanneer je locatie open is, wie er kan reserveren en hoe bezoekers inchecken. Je krijgt toegang op een van twee manieren:

- iemand voegt je toe als [beheerder van de locatie](./access/), met een rol die bepaalt wat je mag;
- je bent beheerder van de organisatie waaronder de locatie valt, met het recht **Locaties Beheren** of **Organisatiebeheerder**. Dan mag je alles op elke locatie van die organisatie.

Wie een locatie [aanmaakt](./creating-location), wordt er automatisch beheerder van met de rol **Admin**.

## Je locaties openen

Klik op **Beheren** in de navigatiebalk, of ga op je profiel naar **Mijn Beheer**. Onder **Beheerbare locaties** staan de locaties die je kan beheren. Klik op een locatie om het dashboard te openen.

![Mijn Beheer](/assets/my-management.png)

## Het dashboard

Bovenaan staat de naam van de locatie, met een balk om tussen de beheerpagina's te wisselen: **Overzicht**, **Reservaties**, **Openingsuren**, **Check-in**, **Zones**, **Beheerders**, **Rollen**, **Blacklist** en **Instellingen**. Je ziet enkel de pagina's waarvoor je rol rechten geeft.

Het overzicht groepeert dezelfde pagina's in drie blokken:

- **Dagelijks beheer**: [Reservaties](./reservations/) en [Check-in & QR-codes](./reservations/qr-codes).
- **Locatie instellen**: [Openingsuren](./openings/), [Zones & Reserveren](./zones) en [Locatiegegevens](./settings/).
- **Team & toegang**: [Beheerders](./access/), [Rollen](./access/roles) en [Blacklist](./blacklist).

<Screenshot file="location-dashboard.png" alt="Het overzicht van een locatie, met de blokken Dagelijks beheer, Locatie instellen en Team & toegang" />

Een kaart waarvoor je geen rechten hebt, is grijs en heeft het label **Niet geautoriseerd**. Heeft de locatie geen enkele reserveerbare zone, dan staat er **Niet reserveerbaar** op de kaart **Reservaties**. Stel in dat geval eerst een [zone](./zones) reserveerbaar in.

## Status van de locatie

Bovenaan het overzicht staat een melding als studenten je locatie nog niet kunnen zien:

- **Deze locatie wacht nog op goedkeuring**: de organisatie of Blokmap moet de locatie nog goedkeuren. Zie [Goedkeuring](./creating-location#goedkeuring).
- **De locatie werd afgekeurd**: onder **Opgegeven reden** staat waarom, als de beoordelaar een reden invulde.
- **De locatie is onzichtbaar**: zet de zichtbaarheid aan in de [locatiegegevens](./settings/general#zichtbaarheid) om de locatie te publiceren.

## De locatie bekijken zoals een student

Klik op **Preview** om de publieke pagina van je locatie te openen, met de beschrijving, foto's, openingsuren en reservatiekalender. Met **Preview sluiten** ga je terug naar het dashboard. Doe dit na elke grote wijziging.

## Een locatie verwijderen

Dat kan niet vanaf het locatiedashboard. Valt de locatie onder een organisatie, dan kan een beheerder van die organisatie met **Locaties Beheren** ze verwijderen via [Locaties](/user/institutions/locations#een-locatie-verwijderen). Beheer je de locatie zelf, neem dan contact op met [contact@blokmap.com](mailto:contact@blokmap.com).

Wil je de locatie enkel tijdelijk verbergen, zet dan de zichtbaarheid uit.
