<script lang="ts">
  import '../app.css';
  import { onMount, type Snippet } from 'svelte';
  import { demoStore } from '$lib/stores/demoStore.svelte';
  import { ensureAccessibleFgForBg, hexToRgba, mixHex, pickAccessibleContrast } from '$lib/utils/contrast';

  let { children }: { children: Snippet } = $props();

  const THEME_PAGE_BG: Record<string, string> = {
    'warm-paper': '#FBF8F3',
    lavender: '#FAF9FC',
    ocean: '#F7FAFC',
    midnight: '#090D12',
    forest: '#080F0C',
    sunset: '#0F0A0C',
  };

  onMount(() => {
    demoStore.hydrate();
  });

  $effect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    root.dataset.theme = demoStore.theme;

    const custom = demoStore.customAccent;
    const isDark = demoStore.accentDiagnostics.isDarkTheme;
    const pageBg = THEME_PAGE_BG[demoStore.theme] ?? (isDark ? '#090D12' : '#FBF8F3');

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', pageBg);
    }

    if (custom) {
      const brandBg = ensureAccessibleFgForBg(custom, '#FFFFFF', 4.5);
      const brandOn = pickAccessibleContrast(brandBg);
      const brandHover = mixHex(brandBg, isDark ? '#FFFFFF' : '#000000', 0.14);
      const brandText = ensureAccessibleFgForBg(custom, pageBg, 4.5);
      root.style.setProperty('--brand', brandBg);
      root.style.setProperty('--brand-hover', brandHover);
      root.style.setProperty('--brand-on', brandOn);
      root.style.setProperty('--brand-text', brandText);
      root.style.setProperty('--brand-soft', hexToRgba(custom, isDark ? 0.16 : 0.10));
    } else {
      root.style.removeProperty('--brand');
      root.style.removeProperty('--brand-hover');
      root.style.removeProperty('--brand-on');
      root.style.removeProperty('--brand-text');
      root.style.removeProperty('--brand-soft');
    }
  });
</script>

<a
  href="#main-content"
  class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-[var(--brand)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--brand-on)] focus:shadow-lg"
>
  Skip to content
</a>

{@render children()}
