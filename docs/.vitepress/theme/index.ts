import PartnerCarousel from './components/PartnerCarousel.vue';
import './style.css';
import type { Theme } from 'vitepress';
import DefaultTheme from 'vitepress/theme';

export default {
    extends: DefaultTheme,
    enhanceApp({ app }) {
        app.component('PartnerCarousel', PartnerCarousel);
    },
} satisfies Theme;
