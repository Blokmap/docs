<script setup lang="ts">
import artevelde from '@/assets/partners/artevelde.png';
import hogent from '@/assets/partners/hogent.png';
import luca from '@/assets/partners/luca.png';
import odisee from '@/assets/partners/odisee.png';
import stadgent from '@/assets/partners/stadgent.png';
import ugent from '@/assets/partners/ugent.png';

// Widths compensate for the different amount of padding baked into each PNG,
// so the logos look roughly the same size.
const partners = [
    { name: 'Universiteit Gent', src: ugent, href: 'https://www.ugent.be', width: 150 },
    { name: 'Stad Gent', src: stadgent, href: 'https://stad.gent', width: 100 },
    { name: 'HOGENT', src: hogent, href: 'https://www.hogent.be', width: 85 },
    { name: 'Arteveldehogeschool', src: artevelde, href: 'https://www.arteveldehs.be', width: 130 },
    { name: 'Odisee', src: odisee, href: 'https://odisee.be', width: 105 },
    { name: 'LUCA School of Arts', src: luca, href: 'https://luca-arts.be', width: 70 },
];
</script>

<template>
    <div class="partner-carousel" role="region" aria-label="Partners">
        <!-- The list is rendered twice so the -50% translate loops seamlessly. -->
        <div class="partner-carousel__track">
            <ul v-for="copy in 2" :key="copy" :aria-hidden="copy === 2 ? 'true' : undefined">
                <li v-for="partner in partners" :key="partner.name">
                    <a
                        :href="partner.href"
                        :title="partner.name"
                        :style="{ width: `${partner.width}px` }"
                        :tabindex="copy === 2 ? -1 : undefined"
                        target="_blank"
                        rel="noreferrer">
                        <img :src="partner.src" :alt="partner.name" />
                    </a>
                </li>
            </ul>
        </div>
    </div>
</template>

<style scoped>
.partner-carousel {
    margin: 24px 0;
    overflow: hidden;
    mask-image: linear-gradient(to right, transparent, #000 10%, #000 90%, transparent);
}

.partner-carousel__track {
    display: flex;
    width: max-content;
    animation: partner-scroll 30s linear infinite;
}

.partner-carousel:hover .partner-carousel__track {
    animation-play-state: paused;
}

.partner-carousel ul {
    display: flex;
    align-items: center;
    gap: 40px;
    margin: 0;
    padding: 0 20px;
    list-style: none;
}

.partner-carousel li {
    margin: 0;
}

.partner-carousel a {
    display: block;
}

/* The logos are white on transparent: darken them in light mode. */
.partner-carousel img {
    display: block;
    width: 100%;
    border-radius: 0;
    filter: brightness(0);
    opacity: 0.55;
    transition: opacity 0.2s;
}

.dark .partner-carousel img {
    filter: none;
    opacity: 0.7;
}

.partner-carousel a:hover img {
    opacity: 1;
}

@keyframes partner-scroll {
    to {
        transform: translateX(-50%);
    }
}

@media (prefers-reduced-motion: reduce) {
    .partner-carousel__track {
        animation: none;
    }
}
</style>
