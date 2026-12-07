<script setup lang="ts">
import { computed } from 'vue';

// A screenshot from docs/assets. As long as the file isn't there, a placeholder shows while running
// the dev server, and nothing shows on the published site.
const props = defineProps<{
    file: string;
    alt: string;
}>();

// Every image in docs/assets, by path. Vite updates this list when a file is added, so a screenshot
// shows as soon as it is saved there.
const images = import.meta.glob<string>('../../../assets/*.{png,jpg,jpeg,webp,svg}', {
    eager: true,
    query: '?url',
    import: 'default',
});

const src = computed<string | undefined>(() => images[`../../../assets/${props.file}`]);

const isDev = import.meta.env.DEV;
</script>

<template>
    <img v-if="src" :src="src" :alt="alt" />
    <div v-else-if="isDev" class="screenshot-placeholder">
        <strong>Screenshot nodig: <code>docs/assets/{{ file }}</code></strong>
        <span>{{ alt }}</span>
    </div>
</template>

<style scoped>
.screenshot-placeholder {
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin: 16px 0;
    padding: 24px;
    border: 2px dashed var(--vp-c-warning-1);
    border-radius: 8px;
    background: var(--vp-c-warning-soft);
    font-size: 14px;
    color: var(--vp-c-text-2);
}
</style>
