import PartnerCarousel from './components/PartnerCarousel.vue';
import Screenshot from './components/Screenshot.vue';
import './style.css';
import type { Theme } from 'vitepress';
import DefaultTheme from 'vitepress/theme';

export default {
    extends: DefaultTheme,
    enhanceApp({ app }) {
        app.component('PartnerCarousel', PartnerCarousel);
        app.component('Screenshot', Screenshot);
    },
} satisfies Theme;
