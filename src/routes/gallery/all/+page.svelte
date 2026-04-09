<script lang="ts">
	import GalleryGrid from '$lib/components/GalleryGrid.svelte';
	import GalleryHeader from '$lib/components/GalleryHeader.svelte';
	import { shaders } from '$lib/shaders';
	import { getContext } from 'svelte';
	import type { ColorScheme } from '$lib/color-schemes';
	const getScheme = getContext<() => ColorScheme>('colorScheme');
</script>

<svelte:head>
	<title>全シェーダー — Radiant</title>
</svelte:head>

<GalleryHeader title="全シェーダー" description="{shaders.length}個の本格シェーダー＆エフェクト。クリックして探索、設定、ダウンロード。" count={shaders.length} />
<GalleryGrid shaders={shaders} scheme={getScheme()} />
