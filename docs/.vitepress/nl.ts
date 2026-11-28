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
                            text: 'Zones en zitplaatsen',
                            link: '/user/students/making-reservations#zones-en-zitplaatsen',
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
                            text: 'Reservaties terugvinden',
                            link: '/user/students/making-reservations#reservaties-terugvinden',
                        },
                        {
                            text: 'Reservatiestatus',
                            link: '/user/students/making-reservations#status-van-een-reservatie',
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
                            text: 'Herinneringen',
                            link: '/user/students/managing-profile#herinneringen-voor-reservaties',
                        },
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
                        {
                            text: 'Overzicht',
                            link: '/user/locations/',
                        },
                        { text: 'Locatie aanmaken', link: '/user/locations/creating-location' },
                        { text: 'Zones en zitplaatsen', link: '/user/locations/zones' },
                    ],
                },
                {
                    text: 'Instellingen',
                    link: '/user/locations/settings/',
                    items: [
                        { text: 'Algemeen', link: '/user/locations/settings/general' },
                        { text: 'Afbeeldingen', link: '/user/locations/settings/images' },
                    ],
                },
                {
                    text: 'Openingstijden',
                    items: [
                        { text: 'Enkele openingstijden', link: '/user/locations/openings/' },
                        {
                            text: 'Herhalende openingstijden',
                            link: '/user/locations/openings/repeating',
                        },
                    ],
                },
                {
                    text: 'Reservaties',
                    items: [
                        {
                            text: 'Reservaties beheren',
                            link: '/user/locations/reservations/',
                        },
                        { text: 'Aanwezigheden', link: '/user/locations/reservations/qr-codes' },
                        {
                            text: 'Strafpunten',
                            link: '/user/locations/reservations/penalty-points',
                        },
                    ],
                },
                {
                    text: 'Toegangsbeheer',
                    items: [
                        { text: 'Beheerders', link: '/user/locations/access/' },
                        { text: 'Rollen & Rechten', link: '/user/locations/access/roles' },
                        { text: 'Blacklist', link: '/user/locations/blacklist' },
                    ],
                },
            ],
            '/user/institutions/': [
                {
                    text: 'Aan de slag',
                    items: [{ text: 'Dashboard & Overzicht', link: '/user/institutions/' }],
                },
                {
                    text: 'Locaties',
                    items: [
                        {
                            text: 'Locaties beheren',
                            link: '/user/institutions/locations',
                        },
                    ],
                },
                {
                    text: 'Leden',
                    items: [
                        {
                            text: 'Leden beheren',
                            link: '/user/institutions/members',
                        },
                    ],
                },
                {
                    text: 'Toegangsbeheer',
                    items: [
                        { text: 'Beheerders', link: '/user/institutions/access/' },
                        { text: 'Rollen & Rechten', link: '/user/institutions/access/roles' },
                        { text: 'Blacklist', link: '/user/institutions/blacklist' },
                    ],
                },
            ],
        },
    },
};
