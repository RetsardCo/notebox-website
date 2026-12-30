<script lang="ts">
  import ArchitectureVault from '$lib/components/ArchitectureVault.svelte';
  import DownloadSection from '$lib/components/DownloadSection.svelte';
  import FeatureBento from '$lib/components/FeatureBento.svelte';
  import HeroSection from '$lib/components/HeroSection.svelte';
  import InteractiveSandbox from '$lib/components/InteractiveSandbox.svelte';
  import PerformanceCompare from '$lib/components/PerformanceCompare.svelte';
  import ShortcutsExplorer from '$lib/components/ShortcutsExplorer.svelte';
  import SiteFooter from '$lib/components/SiteFooter.svelte';
  import SiteHeader from '$lib/components/SiteHeader.svelte';
  import ThemeShowcase from '$lib/components/ThemeShowcase.svelte';
</script>

<SiteHeader />

<main id="main-content">
  <HeroSection />
  <InteractiveSandbox />
  <FeatureBento />
  <PerformanceCompare />
  <ThemeShowcase />
  <ArchitectureVault />
  <ShortcutsExplorer />
  <DownloadSection />
</main>

<SiteFooter />
