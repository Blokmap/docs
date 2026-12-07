import { type DefaultTheme, type LocaleSpecificConfig } from 'vitepress';

export const nl: LocaleSpecificConfig<DefaultTheme.Config> = {
    lang: 'nl',
    themeConfig: {
        outline: { label: 'Op deze pagina' },
        docFooter: { prev: 'Vorige pagina', next: 'Volgende pagina' },
        lastUpdated: { text: 'Laatst bijgewerkt' },
        notFound: {
            title: 'PAGINA NIET GEVONDEN',
            quote: 'Deze pagina bestaat niet (meer). Misschien is ze verplaatst of hernoemd.',
            linkLabel: 'naar de startpagina',
            linkText: 'Terug naar de startpagina',
        },
        returnToTopLabel: 'Terug naar boven',
        sidebarMenuLabel: 'Menu',
        darkModeSwitchLabel: 'Weergave',
        lightModeSwitchTitle: 'Schakel naar lichte modus',
        darkModeSwitchTitle: 'Schakel naar donkere modus',
        langMenuLabel: 'Taal wijzigen',
        skipToContentLabel: 'Ga naar inhoud',

        nav: [
            {
                text: 'Studenten',
                link: '/user/students/',
            },
            {
                text: 'Beheerders',
                items: [
                    { text: 'Locatiebeheerders', link: '/user/locations/' },
                    { text: 'Organisatiebeheerders', link: '/user/institutions/' },
                ],
            },
        ],

        sidebar: {
            '/user/students/': [
                {
                    text: 'Aan de slag',
                    link: '/user/students/',
                    items: [
                        { text: 'Inloggen', link: '/user/students/#inloggen' },
                        { text: 'Blokmap gebruiken', link: '/user/students/#blokmap-gebruiken' },
                    ],
                },
                {
                    text: 'Bloklocaties zoeken',
                    link: '/user/students/finding-locations',
                    items: [
                        {
                            text: 'De kaart gebruiken',
                            link: '/user/students/finding-locations#de-kaart-gebruiken',
                        },
                        {
                            text: 'Zoeken op naam of plaats',
                            link: '/user/students/finding-locations#zoeken-op-naam-of-plaats',
                        },
                        {
                            text: 'Zoeken met filters',
                            link: '/user/students/finding-locations#zoeken-met-filters',
                        },
                    ],
                },
                {
                    text: 'Bloklocaties reserveren',
                    link: '/user/students/making-reservations',
                    items: [
                        {
                            text: 'Wat zijn zones?',
                            link: '/user/students/making-reservations#zones-en-zitplaatsen',
                        },
                        {
                            text: 'Wanneer kan je reserveren?',
                            link: '/user/students/making-reservations#wanneer-kan-je-reserveren',
                        },
                        {
                            text: 'Reservatiekalender',
                            link: '/user/students/making-reservations#reservatiekalender-openen',
                        },
                        {
                            text: 'Reserveren en annuleren',
                            link: '/user/students/making-reservations#reserveren-en-annuleren',
                        },
                        {
                            text: 'Voorkeur voor een zone',
                            link: '/user/students/making-reservations#voorkeur-voor-een-zone',
                        },
                        {
                            text: 'Hoe je plaats gekozen wordt',
                            link: '/user/students/making-reservations#hoe-blokmap-je-plaats-kiest',
                        },
                    ],
                },
                {
                    text: 'Study buddies',
                    link: '/user/students/study-buddies',
                    items: [
                        {
                            text: 'Een buddy toevoegen',
                            link: '/user/students/study-buddies#een-buddy-toevoegen',
                        },
                        {
                            text: 'Samen reserveren',
                            link: '/user/students/study-buddies#samen-reserveren',
                        },
                    ],
                },
                {
                    text: 'Je reservaties',
                    link: '/user/students/managing-reservations',
                    items: [
                        {
                            text: 'Reservaties terugvinden',
                            link: '/user/students/managing-reservations#reservaties-terugvinden',
                        },
                        {
                            text: 'Reservatiestatus',
                            link: '/user/students/managing-reservations#status-van-een-reservatie',
                        },
                        {
                            text: 'Opnieuw proberen',
                            link: '/user/students/managing-reservations#opnieuw-proberen',
                        },
                        {
                            text: 'Vroeger vertrekken',
                            link: '/user/students/managing-reservations#vroeger-vertrekken',
                        },
                    ],
                },
                {
                    text: 'Inchecken',
                    link: '/user/students/checking-in',
                    items: [
                        {
                            text: 'QR-code scannen',
                            link: '/user/students/checking-in#qr-code-scannen',
                        },
                        {
                            text: 'Je zitplaats vinden',
                            link: '/user/students/checking-in#je-zitplaats-vinden',
                        },
                        {
                            text: 'Als scannen niet lukt',
                            link: '/user/students/checking-in#als-scannen-niet-lukt',
                        },
                    ],
                },
                {
                    text: 'Je profiel beheren',
                    link: '/user/students/managing-profile',
                    items: [
                        {
                            text: 'Gekoppelde organisaties',
                            link: '/user/students/managing-profile#gekoppelde-organisaties',
                        },
                    ],
                },
            ],
            '/user/locations/': [
                {
                    text: 'Aan de slag',
                    items: [
                        { text: 'Locatiedashboard', link: '/user/locations/' },
                        { text: 'Locatie aanmaken', link: '/user/locations/creating-location' },
                    ],
                },
                {
                    text: 'Locatie instellen',
                    items: [
                        {
                            text: 'Locatiegegevens',
                            link: '/user/locations/settings/',
                            items: [
                                {
                                    text: 'Algemene gegevens',
                                    link: '/user/locations/settings/general',
                                },
                                { text: 'Afbeeldingen', link: '/user/locations/settings/images' },
                            ],
                        },
                        { text: 'Zones', link: '/user/locations/zones' },
                        { text: 'Grondplannen', link: '/user/locations/ground-plans' },
                        {
                            text: 'Openingsuren',
                            link: '/user/locations/openings/',
                            items: [
                                {
                                    text: 'Herhalen en opdelen',
                                    link: '/user/locations/openings/repeating',
                                },
                            ],
                        },
                    ],
                },
                {
                    text: 'Dagelijks beheer',
                    items: [
                        { text: 'Reservaties', link: '/user/locations/reservations/' },
                        {
                            text: 'Reservatievenster',
                            link: '/user/locations/reservations/booking-window',
                        },
                        {
                            text: 'Check-in en QR-codes',
                            link: '/user/locations/reservations/qr-codes',
                        },
                        {
                            text: 'Strafpunten',
                            link: '/user/locations/reservations/penalty-points',
                        },
                    ],
                },
                {
                    text: 'Team & toegang',
                    items: [
                        { text: 'Beheerders', link: '/user/locations/access/' },
                        { text: 'Rollen en rechten', link: '/user/locations/access/roles' },
                        { text: 'Blacklist', link: '/user/locations/blacklist' },
                    ],
                },
            ],
            '/user/institutions/': [
                {
                    text: 'Aan de slag',
                    items: [{ text: 'Organisatiedashboard', link: '/user/institutions/' }],
                },
                {
                    text: 'Structuur',
                    items: [
                        { text: 'Locaties', link: '/user/institutions/locations' },
                        { text: 'Leden', link: '/user/institutions/members' },
                    ],
                },
                {
                    text: 'Toegangscontrole',
                    items: [
                        { text: 'Beheerders', link: '/user/institutions/access/' },
                        { text: 'Rollen en rechten', link: '/user/institutions/access/roles' },
                        { text: 'Blacklist', link: '/user/institutions/blacklist' },
                    ],
                },
            ],
        },
    },
};
