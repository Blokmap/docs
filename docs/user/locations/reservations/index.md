# Reservaties

Klik op **Reservaties** in de balk bovenaan het dashboard. Hier zie je per dag wie er gereserveerd heeft, en pas je reservaties aan. Daarvoor heb je het recht **Reservaties Beheren** nodig.

Staat er **Niet reserveerbaar** op de kaart **Reservaties** in het overzicht, dan heeft je locatie geen reserveerbare [zone](../zones).

Bovenaan de pagina stel je met **Instellen** het [reservatievenster](./booking-window) in: wanneer studenten je openingstijden kunnen reserveren.

## Reservaties van een dag bekijken

De maandkalender toont per dag hoeveel bevestigde reservaties er zijn. Klik op een dag om de lijst **Reservaties op** die dag te zien. Zoek iemand met het zoekveld: je kan zoeken op naam, gebruikersnaam of e-mailadres.

<Screenshot file="location-reservations-day.png" alt="De pagina Reservaties, met de maandkalender en daaronder de reservaties van de gekozen dag" />

De lijst is per persoon gegroepeerd. Aansluitende tijdsloten van dezelfde persoon staan samen op één rij, met:

- **Tijdstip**: van wanneer tot wanneer;
- **Aangemaakt op**: wanneer de student reserveerde;
- **Zone / plaats**: de zone en, als die er is, het stoelnummer;
- **Status**: zie hieronder. Hebben de tijdsloten in een rij niet allemaal dezelfde status, dan staat er **Statussen**.

## Statussen

| Status | Betekenis |
| --- | --- |
| **Wachtend** | Blokmap zoekt nog een plaats. Dat duurt meestal maar enkele seconden. |
| **Wachtzaal** | De student reserveerde tijdens de [wachtzaal](./booking-window#de-wachtzaal). De plaatsen worden verloot zodra de openingstijden vrijkomen. |
| **Bevestigd** | De student heeft een plaats. |
| **Afgewezen** | Er was geen plaats meer, of een beheerder wees de reservatie af. |
| **Aanwezig** | De student checkte in, of een beheerder zette de reservatie op aanwezig. |
| **Afwezig** | De student checkte niet in tijdens de check-inperiode, of een beheerder zette de reservatie op afwezig. |

Een reservatie wordt enkel vanzelf **Afwezig** in een zone met [check-in via QR-code](./qr-codes). In andere zones blijft een reservatie **Bevestigd**, tenzij je de status zelf aanpast.

Iemand op de [blacklist](../blacklist) kan niet reserveren. Zo'n poging verschijnt niet in de lijst.

## Een reservatie aanpassen

1. Klik op de drie puntjes rechts op de rij. Een venster toont de reservaties van die persoon op die dag.
2. Open het menu naast een blok en kies bij **Status wijzigen** een nieuwe status: **Bevestigd**, **Afgewezen**, **Afwezig** of **Aanwezig**. Of kies **Verwijderen**.
3. Wil je maar één tijdslot uit een blok aanpassen, klik dan op het aantal tijdssloten onder het blok. Elk tijdslot krijgt dan een eigen menu.

<Screenshot file="location-reservations-manage.png" alt="Het venster om de reservaties van één persoon te beheren, met per blok de status en het menu Status wijzigen" />

Verwijderen gebeurt zonder bevestiging. De plaats komt meteen vrij voor iemand anders.

Iemand handmatig inchecken doe je door de status op **Aanwezig** te zetten. Doe dat enkel als je zeker weet dat de persoon er is.

Een reservatie maken voor iemand anders kan niet. Vraag de student om zelf te reserveren.
