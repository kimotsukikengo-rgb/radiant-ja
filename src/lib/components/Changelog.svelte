<section class="changelog" id="changelog">
	<header>
		<h2>更新履歴</h2>
	</header>
	<div class="entries">
		<div class="entry">
			<div class="entry-header">
				<span class="version">v1.1</span>
				<span class="date">2026年3月19日</span>
			</div>
			<ul>
				<li>全シェーダーにマウス＆タッチ操作を追加 — 移動、クリック、ドラッグで操作可能</li>
				<li>新シェーダー追加：Feedback Loop、Dither Gradient、Analog Drift、Shattered Plains、Painted Strata、Synth Ribbon、Hologram Glitch</li>
				<li>Moonlit Rippleを3Dパース、フレネル水面、波の強度調整で刷新</li>
				<li>Eclipse Glowを改善 — 非対称コロナ、柔らかいダイヤモンドリング、より綺麗なパーティクル</li>
				<li>ギャラリーにライブモード切替を追加 — 表示中の全シェーダーをプレビュー可能</li>
				<li>シェーダーごとのデフォルトカラースキーム対応</li>
				<li>多数のシェーダーでパフォーマンス改善</li>
			</ul>
		</div>
		<div class="entry">
			<div class="entry-header">
				<span class="version">v1.0</span>
				<span class="date">2026年3月18日</span>
			</div>
			<ul>
				<li>50以上の本格シェーダー＆エフェクトを含む初回リリース</li>
				<li>タグ、テクニック、インスピレーション別フィルタリング付きギャラリー</li>
				<li>カラースキーム選択機能付きインタラクティブホームページ</li>
				<li>MITライセンス、依存関係ゼロ</li>
			</ul>
		</div>
	</div>
</section>

<style>
	.changelog {
		scroll-margin-top: var(--nav-height, 56px);
		padding: 5rem 3rem;
		max-width: 900px;
		margin: 0 auto;
		border-top: 1px solid rgba(200, 149, 108, 0.08);
	}
	header {
		margin-bottom: 2.5rem;
	}
	header h2 {
		font-size: 1.5rem;
		font-weight: 300;
		letter-spacing: 0.05em;
		color: #c8956c;
	}
	.entries {
		display: flex;
		flex-direction: column;
		gap: 2.5rem;
	}
	.entry {
		padding-left: 1.5rem;
		border-left: 1px solid rgba(200, 149, 108, 0.15);
	}
	.entry-header {
		display: flex;
		align-items: baseline;
		gap: 1rem;
		margin-bottom: 0.75rem;
	}
	.version {
		font-size: 0.9rem;
		font-weight: 500;
		color: rgba(232, 224, 216, 0.8);
	}
	.date {
		font-size: 0.75rem;
		color: rgba(232, 224, 216, 0.3);
	}
	ul {
		list-style: none;
		padding: 0;
		margin: 0;
	}
	li {
		font-size: 0.82rem;
		line-height: 1.7;
		color: rgba(232, 224, 216, 0.45);
		padding-left: 1rem;
		position: relative;
	}
	li::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0.55em;
		width: 4px;
		height: 4px;
		border-radius: 50%;
		background: rgba(200, 149, 108, 0.3);
	}
	li + li {
		margin-top: 0.25rem;
	}

	@media (max-width: 640px) {
		.changelog {
			padding: 3rem 1.5rem;
		}
	}
</style>
