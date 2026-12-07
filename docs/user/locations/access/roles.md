# Rollen en rechten

Een rol bundelt rechten. Elke [beheerder](./) van de locatie krijgt één rol. Klik op **Rollen** in de balk bovenaan het dashboard. Daarvoor heb je het recht **Rollen Beheren** nodig.

Elke locatie heeft de rol **Admin**, met alle rechten. Wie een locatie aanmaakt, krijgt die rol. Geef ze enkel aan mensen die alles moeten kunnen.

## Beschikbare rechten

| Recht | Wat het toelaat |
| --- | --- |
| Locatiebeheerder | Alles. |
| Openingstijden Beheren | [Openingsuren](../openings/) en het [reservatievenster](../reservations/booking-window) beheren. |
| Reservaties Beheren | [Reservaties](../reservations/) bekijken en aanpassen, en de [blacklist](../blacklist) beheren. |
| Instellingen Beheren | [Locatiegegevens](../settings/), [zones](../zones) en [grondplannen](../ground-plans) beheren. |
| Leden Beheren | [Beheerders](./) toevoegen, hun rol wijzigen en verwijderen. |
| Rollen Beheren | Rollen aanmaken, bewerken en verwijderen. |
| QR-code Genereren | De [check-in-QR-code en zitplaatslabels](../reservations/qr-codes) downloaden en het check-inscherm openen. |
| QR-codes Vernieuwen | Bedoeld om alle QR-codes van de locatie ongeldig te maken. Dat kan nog niet in Blokmap. |

Wil iemand in het reservatievenster ook de **Extra weken vooruit** of de **Wachtzaal (minuten)** wijzigen, dan heeft die naast **Openingstijden Beheren** ook **Instellingen Beheren** nodig.

## Een voorgemaakte rol toevoegen

Klik op **Rol toevoegen**. Het venster **Voorgemaakte rollen** opent. Bestaat enkel de rol **Admin**, dan opent dit venster vanzelf.

| Rol | Rechten | Voor wie |
| --- | --- | --- |
| **Toezichthouder** | Reservaties Beheren, QR-code Genereren, QR-codes Vernieuwen | Wie aan de ingang staat en de check-in opvolgt. |
| **Coordinator** | Alle rechten behalve Locatiebeheerder | Wie de locatie mee beheert, inclusief openingsuren, instellingen, beheerders en rollen. |

Klik op **Toevoegen** bij een rol om ze meteen aan te maken. Bestaat de rol al, dan staat er **Leden toevoegen**: daarmee voeg je meteen een beheerder met die rol toe. Een voorgemaakte rol met rechten die je zelf niet hebt, zie je niet.

<Screenshot file="location-role-presets.png" alt="Het venster Voorgemaakte rollen, met de rollen Toezichthouder en Coordinator en onderaan Zelf een rol samenstellen" />

## Zelf een rol samenstellen

1. Klik in hetzelfde venster op **Zelf een rol samenstellen**.
2. Geef de rol een **Naam** van maximaal 16 tekens, zonder spaties. Elke rol op de locatie heeft een andere naam.
3. Vink de **Permissies** aan. Je ziet enkel rechten die je zelf hebt.
4. Klik op **Opslaan**.

Geef een rol enkel de rechten die nodig zijn voor de taak.

<Screenshot file="location-role-builder.png" alt="Het venster om zelf een rol samen te stellen, met het veld Naam en de lijst met permissies" />

## Een rol toewijzen, bewerken of verwijderen

Een rol aanmaken geeft nog niemand toegang. Open het actiemenu naast een rol:

- **Leden toevoegen**: voeg een beheerder toe met deze rol al ingevuld.
- **Bewerken**: wijzig de naam en de rechten. De wijziging geldt meteen voor iedereen met die rol.
- **Verwijderen**: Blokmap vraagt een bevestiging. Beheerders met die rol hebben daarna **Geen rol**.

De rol **Admin** en rollen met rechten die je zelf niet hebt, kan je niet aanpassen. Je ziet dan **Deze rol kan niet worden aangepast.**
