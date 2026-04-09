export interface ShaderParam {
	name: string;
	label: string;
	min: number;
	max: number;
	step?: number;
	default: number;
}

export type ShaderTag = 'fill' | 'object' | 'particles' | 'physics' | 'noise' | 'organic' | 'geometric';

export const tagLabels: Record<ShaderTag, string> = {
	fill: 'フルキャンバス',
	object: '単体',
	particles: 'パーティクル',
	physics: '物理',
	noise: 'ノイズ',
	organic: 'オーガニック',
	geometric: 'ジオメトリック'
};

export type ShaderTechnique = 'canvas-2d' | 'webgl';

export const techniqueLabels: Record<ShaderTechnique, string> = {
	'canvas-2d': 'Canvas 2D',
	'webgl': 'WebGL'
};

export interface Shader {
	id: string;
	file: string;
	title: string;
	desc: string;
	tags: ShaderTag[];
	technique: ShaderTechnique;
	params?: ShaderParam[];
	inspiration?: string;
	credit?: string;
	creditUrl?: string;
	/** Override the default color scheme for this shader (e.g. 'blue') */
	defaultScheme?: string;
	/** Custom hero layout: shader runs full-viewport with params to reposition the focal element */
	heroConfig?: {
		params: { name: string; value: number }[];
	};
}

export const shaders: Shader[] = [
	{
		id: 'flow-field',
		file: 'flow-field.html',
		title: 'フローフィールド — パーティクルトレイル',
		desc: 'パーリンノイズの流れに沿って暖かいアンバーの軌跡を描くパーティクル。',
		tags: ['fill', 'particles', 'noise'],
		technique: 'canvas-2d',
		params: [
			{ name: 'SPEED', label: '流速', min: 0.3, max: 3.0, step: 0.1, default: 1.2 },
			{ name: 'NOISE_SCALE', label: 'パターンスケール', min: 0.001, max: 0.01, step: 0.0005, default: 0.0025 }
		]
	},
	{
		id: 'topographic',
		file: 'topographic.html',
		title: '地形等高線マップ',
		desc: 'マーチングスクエア等値線と標高ラベルによる生きた地形図。',
		tags: ['fill', 'noise', 'geometric'],
		technique: 'canvas-2d',
		params: [
			{ name: 'NUM_CONTOURS', label: '等高線密度', min: 4, max: 30, step: 1, default: 14 },
			{ name: 'TIME_SPEED', label: 'アニメーション速度', min: 0.0, max: 0.5, step: 0.01, default: 0.15 }
		]
	},
	{
		id: 'generative-tree',
		file: 'generative-tree.html',
		title: 'ジェネラティブ分岐ツリー',
		desc: 'L-systemに着想を得た、連続的に成長と再生を繰り返す樹木。',
		tags: ['object', 'organic'],
		technique: 'canvas-2d',
		params: [
			{ name: 'GROWTH_SPEED_BASE', label: '成長速度', min: 0.003, max: 0.025, step: 0.001, default: 0.008 },
			{ name: 'MAX_DEPTH', label: '枝の深さ', min: 4, max: 14, step: 1, default: 9 }
		]
	},
	{
		id: 'strange-attractor',
		file: 'strange-attractor.html',
		title: 'ストレンジアトラクター（ローレンツ）',
		desc: 'ローレンツ系の3D投影・回転と、光るパーティクルの軌跡。',
		tags: ['object', 'particles', 'physics'],
		technique: 'canvas-2d',
		params: [
			{ name: 'STEPS_PER_FRAME', label: 'シミュレーション速度', min: 1, max: 12, step: 1, default: 4 },
			{ name: 'TRAIL_LENGTH', label: '軌跡の長さ', min: 500, max: 4000, step: 100, default: 2000 },
			{ name: 'RHO', label: 'アトラクター形状', min: 15, max: 50, step: 0.5, default: 28 }
		]
	},
	{
		id: 'pendulum-wave',
		file: 'pendulum-wave.html',
		title: 'ペンデュラムウェーブ',
		desc: '物理ベースの振り子波が生み出す創発的な干渉パターン。',
		tags: ['object', 'physics'],
		technique: 'canvas-2d',
		params: [
			{ name: 'NUM_PENDULUMS', label: '振り子の数', min: 6, max: 40, step: 1, default: 20 },
			{ name: 'CYCLE_DURATION', label: '周期', min: 20, max: 120, step: 5, default: 60 }
		]
	},
	{
		id: 'phyllotaxis',
		file: 'phyllotaxis.html',
		title: 'フィロタキシス・スパイラル',
		desc: '黄金角スパイラルとフィボナッチ格子の接続。',
		tags: ['object', 'geometric', 'organic'],
		technique: 'canvas-2d',
		params: [
			{ name: 'MAX_POINTS', label: 'ポイント数', min: 500, max: 5000, step: 100, default: 2000 },
			{ name: 'SPREAD', label: '螺旋の密度', min: 0.003, max: 0.015, step: 0.0005, default: 0.0065 }
		]
	},
	{
		id: 'fluid-amber',
		file: 'fluid-amber.html',
		title: 'フルイドアンバー',
		desc: 'ドメインワープされたシンプレックスノイズによる有機的な流れと暖色パレット。',
		tags: ['fill', 'noise', 'organic'],
		technique: 'webgl',
		params: [
			{ name: 'timeScale', label: 'アニメーション速度', min: 0.0, max: 0.5, step: 0.01, default: 0.15 },
			{ name: 'ampDecay', label: 'ディテールレベル', min: 0.3, max: 0.7, step: 0.01, default: 0.48 }
		]
	},
	{
		id: 'champagne-fizz',
		file: 'champagne-fizz.html',
		title: 'シャンパンの泡立ち',
		desc: '揺れる物理演算で立ち上る泡、屈折ハイライトときらめくバースト。',
		inspiration: 'Sabrina Carpenter',
		tags: ['fill', 'particles', 'physics'],
		technique: 'canvas-2d',
		params: [
			{ name: 'BUBBLE_RATE', label: '泡の発生率', min: 1, max: 10, step: 1, default: 3 },
			{ name: 'RISE_SPEED', label: '上昇速度', min: 0.5, max: 4.0, step: 0.1, default: 1.5 }
		]
	},
	{
		id: 'sugar-glass',
		file: 'sugar-glass.html',
		title: 'シュガーグラス',
		desc: 'ボロノイ破砕パターンのキャラメリゼされた飴細工。亀裂から金色の光が漏れる。',
		inspiration: 'Sabrina Carpenter',
		tags: ['fill', 'geometric'],
		technique: 'webgl',
		params: [
			{ name: 'CRACK_SPEED', label: 'ひび割れ速度', min: 0.1, max: 2.0, step: 0.05, default: 0.5 },
			{ name: 'LIGHT_BLEED', label: '光の漏れ', min: 0.3, max: 2.0, step: 0.1, default: 1.0 }
		]
	},
	{
		id: 'resonant-strings',
		file: 'resonant-strings.html',
		title: 'レゾナント・ストリングス',
		desc: '定在波の倍音と倍音干渉、松脂の粒子を伴う振動するチェロの弦。',
		inspiration: 'Laufey',
		tags: ['object', 'physics'],
		technique: 'canvas-2d',
		params: [
			{ name: 'HARMONIC_COUNT', label: '倍音数', min: 1, max: 12, step: 1, default: 5 },
			{ name: 'VIBRATION_SPEED', label: '振動速度', min: 0.2, max: 3.0, step: 0.1, default: 1.0 }
		]
	},
	{
		id: 'chladni-resonance',
		file: 'chladni-resonance.html',
		title: 'クラドニ共鳴',
		desc: '振動する板の上に砂模様が形成され、金色の輝きとともにハーモニックモード間を遷移。',
		inspiration: 'Laufey',
		tags: ['object', 'geometric', 'physics'],
		technique: 'webgl',
		params: [
			{ name: 'MODE_SPEED', label: 'モード速度', min: 0.1, max: 2.0, step: 0.05, default: 0.5 },
			{ name: 'COMPLEXITY', label: '複雑さ', min: 2, max: 8, step: 1, default: 5 }
		]
	},
	{
		id: 'kinetic-grid',
		file: 'kinetic-grid.html',
		title: 'キネティックグリッド',
		desc: 'バネで接続されたグリッドメッシュに力のインパルスが伝播し、シアンとマゼンタの張力カラーで描画。',
		inspiration: 'Dua Lipa',
		tags: ['fill', 'physics'],
		technique: 'canvas-2d',
		params: [
			{ name: 'IMPULSE_RATE', label: 'インパルス頻度', min: 0.3, max: 3.0, step: 0.1, default: 0.7 },
			{ name: 'SPRING_TENSION', label: 'バネ張力', min: 0.2, max: 3.0, step: 0.1, default: 1.0 },
			{ name: 'IMPULSE_STRENGTH', label: 'インパルス力', min: 0.3, max: 3.0, step: 0.1, default: 1.0 },
			{ name: 'DAMPING', label: '減衰', min: 0.95, max: 0.995, step: 0.001, default: 0.978 },
			{ name: 'RETURN_FORCE', label: '復元力', min: 0.001, max: 0.01, step: 0.001, default: 0.003 }
		]
	},
	{
		id: 'strobe-geometry',
		file: 'strobe-geometry.html',
		title: 'ストロボジオメトリ',
		desc: 'シャープなネオン幾何学形状が振り付けられたシーケンスでフラッシュし、シアンからマゼンタへの残光が減衰。',
		inspiration: 'Dua Lipa',
		tags: ['fill', 'geometric'],
		technique: 'webgl',
		params: [
			{ name: 'FLASH_RATE', label: 'フラッシュ速度', min: 0.3, max: 2.0, step: 0.1, default: 0.7 },
			{ name: 'GLOW_INTENSITY', label: 'グロー', min: 0.3, max: 2.0, step: 0.1, default: 1.0 }
		]
	},
	{
		id: 'laser-labyrinth',
		file: 'laser-labyrinth.html',
		title: 'レーザーラビリンス',
		desc: '暗闇の中を交差するボリュメトリックレーザービーム。プリズムカラーと交差フレア。',
		inspiration: 'Dua Lipa',
		tags: ['fill', 'geometric'],
		technique: 'webgl',
		params: [
			{ name: 'SWEEP_SPEED', label: 'スイープ速度', min: 0.1, max: 2.0, step: 0.05, default: 0.5 },
			{ name: 'BEAM_INTENSITY', label: 'ビーム強度', min: 0.3, max: 2.0, step: 0.1, default: 1.0 }
		]
	},
	{
		id: 'bass-ripple',
		file: 'bass-ripple.html',
		title: 'バスリップル',
		desc: 'ビートに同期した波の変位とメタリックな鏡面光沢を持つ振動スピーカーメッシュ。',
		inspiration: 'Dua Lipa',
		tags: ['fill', 'physics'],
		technique: 'webgl',
		params: [
			{ name: 'BASS_FREQ', label: 'ビート速度', min: 0.1, max: 2.0, step: 0.1, default: 0.4 },
			{ name: 'BASS_INTENSITY', label: 'バス強度', min: 0.3, max: 2.0, step: 0.1, default: 1.0 }
		]
	},
	{
		id: 'ink-dissolve',
		file: 'ink-dissolve.html',
		title: 'インクディゾルブ',
		desc: '濃密なインクの触手がアンバー色の液体に広がる反応拡散分岐パターン。',
		inspiration: 'Billie Eilish',
		tags: ['fill', 'noise', 'organic'],
		technique: 'webgl',
		params: [
			{ name: 'SPREAD_SPEED', label: '拡散速度', min: 0.1, max: 1.5, step: 0.05, default: 0.4 },
			{ name: 'TENDRIL_DETAIL', label: '触手ディテール', min: 0.3, max: 2.0, step: 0.1, default: 1.0 }
		]
	},
	{
		id: 'sequin-wave',
		file: 'sequin-wave.html',
		title: 'スパンコールウェーブ',
		desc: 'メタリックなスパンコールディスクが流れる光を受けて鏡面反射と暖かいきらめきを放つグリッド。',
		inspiration: 'Taylor Swift',
		tags: ['fill', 'geometric'],
		technique: 'webgl',
		params: [
			{ name: 'WAVE_SPEED', label: 'ウェーブ速度', min: 0.1, max: 2.0, step: 0.05, default: 0.8 },
			{ name: 'SPARKLE_INTENSITY', label: 'きらめき', min: 0.3, max: 2.0, step: 0.1, default: 1.0 }
		]
	},
	{
		id: 'gilt-mosaic',
		file: 'gilt-mosaic.html',
		title: '金箔モザイク',
		desc: 'ビザンティン様式の金色モザイク壁。個々のタイルがろうそくの光を受けて煌めく。',
		inspiration: 'Beyoncé',
		tags: ['fill', 'geometric'],
		technique: 'webgl',
		params: [
			{ name: 'ANIM_MODE', label: 'ウェーブフリップ', min: 0.0, max: 1.0, step: 1.0, default: 1.0 },
			{ name: 'TILE_SCALE', label: 'タイルスケール', min: 0.3, max: 2.0, step: 0.1, default: 1.0 },
			{ name: 'WAVE_SPEED', label: 'ウェーブ速度', min: 0.5, max: 6.0, step: 0.1, default: 4.0 },
			{ name: 'WAVE_DELAY', label: 'ウェーブ遅延', min: 0.5, max: 4.0, step: 0.1, default: 1.5 },
			{ name: 'WAVE_DIR', label: 'ウェーブ方向', min: 0.0, max: 3.0, step: 1.0, default: 0.0 }
		]
	},
	{
		id: 'gilded-fracture',
		file: 'gilded-fracture.html',
		title: '金継ぎフラクチャー',
		desc: '金継ぎに着想を得た金色のひび割れが暗い表面に広がり、溶けた金の光が漏れ出す。',
		inspiration: 'Beyoncé',
		tags: ['fill', 'noise', 'organic'],
		technique: 'webgl',
		params: [
			{ name: 'CRACK_SPEED', label: 'ひび割れ速度', min: 0.05, max: 1.0, step: 0.05, default: 0.3 },
			{ name: 'GLOW_INTENSITY', label: 'グロー強度', min: 0.3, max: 2.0, step: 0.1, default: 1.0 }
		]
	},
	{
		id: 'radiant-geometry',
		file: 'radiant-geometry.html',
		title: 'ラディアントジオメトリ',
		desc: 'イスラム幾何学模様のアニメーション。金色の星形パターンと逆回転するトレーサリー。',
		inspiration: 'Beyoncé',
		tags: ['fill', 'geometric'],
		technique: 'webgl',
		params: [
			{ name: 'ROTATION_SPEED', label: '回転速度', min: 0.05, max: 1.0, step: 0.05, default: 0.3 },
			{ name: 'PATTERN_COMPLEXITY', label: '複雑さ', min: 0.3, max: 2.0, step: 0.1, default: 1.0 }
		]
	},
	{
		id: 'golden-throne',
		file: 'golden-throne.html',
		title: 'ゴールデンスローン',
		desc: '黄金比スパイラルと逆回転するレイヤーを持つ神聖幾何学マンダラ。',
		inspiration: 'Beyoncé',
		tags: ['object', 'geometric'],
		technique: 'webgl',
		params: [
			{ name: 'ROTATION_SPEED', label: '回転速度', min: 0.0, max: 1.0, step: 0.05, default: 0.3 },
			{ name: 'COMPLEXITY', label: '複雑さ', min: 2, max: 8, step: 1, default: 5 }
		]
	},
	{
		id: 'sacred-strange',
		file: 'sacred-strange.html',
		title: 'セイクリッド・ストレンジ',
		desc: 'フラクタル金色幾何学と重なる星形モチーフがドクター・ストレンジ風の次元パターンを生成。',
		inspiration: 'Benedict Cumberbatch',
		tags: ['fill', 'geometric'],
		technique: 'webgl',
		params: [
			{ name: 'ROTATION_SPEED', label: '回転速度', min: 0.05, max: 1.0, step: 0.05, default: 0.3 },
			{ name: 'PATTERN_COMPLEXITY', label: '複雑さ', min: 0.3, max: 2.0, step: 0.1, default: 1.0 },
			{ name: 'PATTERN', label: '次元シフト', min: 0.0, max: 0.15, step: 0.01, default: 0.05 }
		]
	},
	{
		id: 'tropical-heat',
		file: 'tropical-heat.html',
		title: 'トロピカルヒート',
		desc: '色収差とトロピカルカラーブルームを伴う陽炎の歪み。',
		inspiration: 'Bad Bunny',
		tags: ['fill', 'noise'],
		technique: 'webgl',
		params: [
			{ name: 'HEAT_INTENSITY', label: '熱強度', min: 0.2, max: 2.5, step: 0.1, default: 1.0 },
			{ name: 'COLOR_VIBRANCY', label: '色の鮮やかさ', min: 0.3, max: 1.5, step: 0.05, default: 0.8 }
		]
	},
	{
		id: 'neon-drip',
		file: 'neon-drip.html',
		title: 'ネオンドリップ',
		desc: '表面張力の物理演算で上方に滴るメタボールブロブと尾を引く触手。',
		inspiration: 'Bad Bunny',
		tags: ['fill', 'organic'],
		technique: 'webgl',
		params: [
			{ name: 'DRIP_SPEED', label: '滴下速度', min: 0.1, max: 1.5, step: 0.05, default: 0.5 },
			{ name: 'BLOB_COUNT', label: 'ブロブ数', min: 0.3, max: 2.0, step: 0.1, default: 1.0 }
		]
	},
	{
		id: 'voltage-arc',
		file: 'voltage-arc.html',
		title: 'ボルテージアーク',
		desc: '浮遊する導体点間で暖かい光を放ちながら弾けるプラズマ放電アーク。',
		inspiration: 'Bad Bunny',
		tags: ['object', 'physics'],
		technique: 'webgl',
		params: [
			{ name: 'ARC_INTENSITY', label: 'アーク強度', min: 0.3, max: 2.0, step: 0.1, default: 1.0 },
			{ name: 'CRACKLE_SPEED', label: 'スパーク速度', min: 0.1, max: 1.5, step: 0.05, default: 0.5 }
		]
	},
	{
		id: 'moonlit-ripple',
		file: 'moonlit-ripple.html',
		title: '月光の波紋',
		desc: '暗い水面に映る月の反射。多方向の波、フレネル反射、3Dパースペクティブ。',
		inspiration: 'SZA',
		tags: ['fill', 'noise'],
		technique: 'webgl',
		defaultScheme: 'blue',
		params: [
			{ name: 'RIPPLE_SPEED', label: '波紋速度', min: 0.1, max: 1.5, step: 0.05, default: 0.5 },
			{ name: 'MOON_GLOW', label: '月光', min: 0.3, max: 2.0, step: 0.1, default: 1.0 },
			{ name: 'CAMERA_TILT', label: 'カメラ傾き', min: -0.3, max: 1.0, step: 0.01, default: 0.15 },
			{ name: 'WAVE_INTENSITY', label: '波の強さ', min: 0.0, max: 3.0, step: 0.01, default: 1.0 }
		]
	},
	{
		id: 'eclipse-glow',
		file: 'eclipse-glow.html',
		title: 'エクリプスグロー',
		desc: '放射状ノイズ光線、ダイヤモンドリング効果、太陽風の流れを伴う日食コロナ。',
		inspiration: 'SZA',
		tags: ['object', 'noise'],
		technique: 'webgl',
		params: [
			{ name: 'CORONA_SIZE', label: 'コロナサイズ', min: 0.3, max: 2.0, step: 0.1, default: 1.0 },
			{ name: 'RAY_INTENSITY', label: '光線強度', min: 0.3, max: 2.0, step: 0.1, default: 1.0 }
		]
	},
	{
		id: 'diamond-caustics',
		file: 'diamond-caustics.html',
		title: 'ダイヤモンドコースティクス',
		desc: '回転するダイヤモンドのファセットを通して屈折した光がプリズム状のコースティクスパターンを投影します。',
		inspiration: 'Rihanna',
		tags: ['fill', 'geometric'],
		technique: 'webgl',
		params: [
			{ name: 'ROTATION_SPEED', label: '回転速度', min: 0.1, max: 2.0, step: 0.05, default: 0.5 },
			{ name: 'BRILLIANCE', label: '輝き', min: 0.3, max: 2.0, step: 0.1, default: 1.0 }
		]
	},
	{
		id: 'rain-on-glass',
		file: 'rain-on-glass.html',
		title: 'ガラスの雨',
		desc: '窓に付いた超リアルな水滴が、ぼやけた夜の街をリアルな軌跡の物理演算で屈折させます。',
		inspiration: 'Rihanna',
		credit: 'Inspired by the excellent work of Lucas Bebber',
		creditUrl: 'https://github.com/codrops/RainEffect',
		tags: ['fill', 'physics', 'noise'],
		technique: 'webgl',
		params: [
			{ name: 'RAIN_AMOUNT', label: '雨量', min: 0.1, max: 2.0, step: 0.1, default: 1.0 },
			{ name: 'REFRACTION', label: '屈折強度', min: 0.1, max: 3.0, step: 0.1, default: 1.0 }
		]
	},
	{
		id: 'rain-umbrella',
		file: 'rain-umbrella.html',
		title: '傘の上の雨',
		desc: '半透明の傘越しに街の灯りを見上げる視点。屈折する雨粒がドームを滑り落ち、ゆっくりとした歩行の揺れが加わります。',
		inspiration: 'Rihanna',
		credit: 'Inspired by the excellent work of Lucas Bebber',
		creditUrl: 'https://github.com/codrops/RainEffect',
		tags: ['fill', 'physics', 'noise'],
		technique: 'webgl',
		params: [
			{ name: 'RAIN_AMOUNT', label: '雨量', min: 0.1, max: 2.0, step: 0.1, default: 1.0 },
			{ name: 'REFRACTION', label: '屈折強度', min: 0.1, max: 3.0, step: 0.1, default: 1.0 },
			{ name: 'WALK_SPEED', label: '歩行速度', min: 0.0, max: 3.0, step: 0.1, default: 1.0 }
		]
	},
	{
		id: 'metamorphosis',
		file: 'metamorphosis.html',
		title: 'メタモルフォーシス',
		desc: 'レイマーチングによるメタボールが液体金属の表面で絶えず融合と分裂を繰り返します。',
		inspiration: 'Lady Gaga',
		tags: ['object', 'organic'],
		technique: 'webgl',
		params: [
			{ name: 'MORPH_SPEED', label: '変形速度', min: 0.1, max: 2.0, step: 0.05, default: 0.5 },
			{ name: 'BLOB_COUNT', label: 'ブロブ数', min: 2, max: 6, step: 1, default: 4 }
		]
	},
	{
		id: 'artpop-iridescence',
		file: 'artpop-iridescence.html',
		title: 'アートポップ・イリデッセンス',
		desc: '薄膜干渉によるホログラフィック膜が、うねる表面にプリズム状の色彩変化を生み出します。',
		inspiration: 'Lady Gaga',
		tags: ['fill', 'organic', 'noise'],
		technique: 'webgl',
		params: [
			{ name: 'FILM_THICKNESS', label: '膜の厚さ', min: 0.5, max: 3.0, step: 0.1, default: 1.0 },
			{ name: 'FLOW_SPEED', label: '流速', min: 0.1, max: 2.0, step: 0.1, default: 0.5 }
		],
		heroConfig: {
			params: [
				{ name: 'CENTER_X', value: 0.68 },
				{ name: 'CENTER_Y', value: 0.5 },
				{ name: 'SCALE', value: 0.45 }
			]
		}
	},
	{
		id: 'silk-groove',
		file: 'silk-groove.html',
		title: 'シルクグルーヴ',
		desc: 'スペキュラーハイライトと布のような波のアニメーションで流れるシルクリボン。',
		inspiration: 'Bruno Mars',
		tags: ['fill', 'organic'],
		technique: 'webgl',
		params: [
			{ name: 'FLOW_SPEED', label: '流速', min: 0.2, max: 2.0, step: 0.05, default: 0.8 },
			{ name: 'WAVE_AMPLITUDE', label: '波の振幅', min: 0.3, max: 2.0, step: 0.1, default: 1.0 }
		]
	},
	{
		id: 'gilt-thread',
		file: 'gilt-thread.html',
		title: 'ギルトスレッド',
		desc: '金色の糸が複雑なパラメトリック曲線を描き、金属光沢と煌めく先端が輝きます。',
		inspiration: 'Bruno Mars',
		tags: ['object', 'geometric'],
		technique: 'webgl',
		params: [
			{ name: 'SHAPE', label: '形状', min: 1, max: 4, step: 1, default: 1 },
			{ name: 'DRAW_SPEED', label: '描画速度', min: 0.3, max: 3.0, step: 0.1, default: 1.0 },
			{ name: 'THREAD_COUNT', label: '糸の数', min: 2, max: 8, step: 1, default: 5 }
		]
	},
	{
		id: 'event-horizon',
		file: 'event-horizon.html',
		title: 'イベントホライズン',
		desc: 'レイトレースによる重力レンズ効果、ボリュメトリック降着円盤、ドップラービーミングを備えた物理ベースのブラックホール。',
		inspiration: 'The Weeknd',
		tags: ['object', 'physics'],
		technique: 'webgl',
		params: [
			{ name: 'ROTATION_SPEED', label: '回転速度', min: 0.05, max: 1.0, step: 0.05, default: 0.3 },
			{ name: 'DISK_INTENSITY', label: 'ディスク強度', min: 0.3, max: 2.0, step: 0.1, default: 1.0 },
			{ name: 'TILT', label: '傾き', min: -1.5, max: 1.5, step: 0.05, default: 0.0 },
			{ name: 'ROTATE', label: '回転', min: -3.14, max: 3.14, step: 0.05, default: 0.0 },
			{ name: 'CHROMATIC', label: '色収差', min: 0.0, max: 1.0, step: 0.05, default: 0.0 }
		],
		heroConfig: {
			params: [
				{ name: 'BH_CENTER_X', value: 0.68 },
				{ name: 'BH_CENTER_Y', value: 0.45 },
				{ name: 'BH_SCALE', value: 2.4 }
			]
		}
	},
	{
		id: 'burning-film',
		file: 'burning-film.html',
		title: 'バーニングフィルム',
		desc: 'セルロイドフィルムが燃え上がり、琥珀色の焼け穴が広がり、縁が発光し、火の粉が舞います。',
		inspiration: 'The Weeknd',
		tags: ['fill', 'noise'],
		technique: 'webgl',
		params: [
			{ name: 'BURN_SPEED', label: '燃焼速度', min: 0.1, max: 1.5, step: 0.05, default: 0.5 },
			{ name: 'EMBER_GLOW', label: '残り火の輝き', min: 0.3, max: 2.0, step: 0.1, default: 1.0 }
		]
	},
	{
		id: 'vertigo',
		file: 'vertigo.html',
		title: 'ヴァーティゴ',
		desc: '深紅のリングセグメント、波ベースの照明、暗い虚空の中心を持つ、ゆっくりと催眠的なトンネル。',
		inspiration: 'The Weeknd',
		tags: ['fill', 'geometric'],
		technique: 'webgl',
		params: [
			{ name: 'TUNNEL_SPEED', label: 'トンネル速度', min: 0.1, max: 1.5, step: 0.05, default: 0.5 },
			{ name: 'SPIRAL_INTENSITY', label: '螺旋', min: 0.3, max: 2.0, step: 0.1, default: 1.0 }
		]
	},
	{
		id: 'stardust-veil',
		file: 'stardust-veil.html',
		title: 'スターダストヴェール',
		desc: 'パララックス深度レイヤー、オーロラリボン、星座の糸、明るさの波を持つ高密度の宇宙塵。',
		inspiration: 'Ariana Grande',
		tags: ['fill', 'particles', 'noise'],
		technique: 'webgl',
		params: [
			{ name: 'DRIFT_SPEED', label: '漂流速度', min: 0.1, max: 1.5, step: 0.05, default: 0.4 },
			{ name: 'STAR_DENSITY', label: '星の密度', min: 0.3, max: 2.0, step: 0.1, default: 1.0 }
		]
	},
	{
		id: 'silk-cascade',
		file: 'silk-cascade.html',
		title: 'シルクカスケード',
		desc: '異方性スペキュラーハイライト、パララックス深度、暖かい半透明の重なりを持つ流れるシルク生地の層。',
		inspiration: 'Ariana Grande',
		tags: ['fill', 'organic', 'noise'],
		technique: 'webgl',
		params: [
			{ name: 'FLOW_SPEED', label: '流速', min: 0.1, max: 1.5, step: 0.05, default: 0.4 },
			{ name: 'SHEEN_INTENSITY', label: '光沢強度', min: 0.3, max: 2.0, step: 0.1, default: 1.0 }
		]
	},
	{
		id: 'smolder',
		file: 'smolder.html',
		title: 'スモルダー',
		desc: 'アニメーションされた乱流を通して放射状に広がる温もり。陽炎、火の粉、冷たい青い縁が特徴です。',
		inspiration: 'Pedro Pascal',
		tags: ['fill', 'noise'],
		technique: 'webgl',
		params: [
			{ name: 'HEAT_INTENSITY', label: '熱強度', min: 0.3, max: 2.0, step: 0.1, default: 1.0 },
			{ name: 'TURBULENCE', label: '乱流', min: 0.3, max: 2.0, step: 0.1, default: 1.0 }
		],
		heroConfig: {
			params: [
				{ name: 'CENTER_X', value: 0.68 },
				{ name: 'CENTER_Y', value: 0.45 },
				{ name: 'SCALE', value: 0.5 }
			]
		}
	},
	{
		id: 'signal-decay',
		file: 'signal-decay.html',
		title: 'シグナルディケイ',
		desc: 'クリーンな琥珀色の波形が徐々に美しい暖かなノイズへと劣化していく — 秩序が美しいカオスへと溶けていきます。',
		inspiration: 'Billie Eilish',
		tags: ['fill', 'geometric'],
		technique: 'webgl',
		params: [
			{ name: 'SIGNAL_SPEED', label: '信号速度', min: 0.2, max: 1.5, step: 0.05, default: 0.5 },
			{ name: 'DECAY_INTENSITY', label: '減衰', min: 0.3, max: 2.0, step: 0.1, default: 1.0 }
		]
	},
	{
		id: 'neon-revival',
		file: 'neon-revival.html',
		title: 'ネオンリバイバル',
		desc: '電気的なバズ音と共に瞬くネオンサイン。滴る光の粒子と壁への反射が映えます。',
		inspiration: 'Chappell Roan',
		tags: ['object', 'particles'],
		technique: 'webgl',
		params: [
			{ name: 'SHAPE', label: '形状', min: 1, max: 4, step: 1, default: 1 },
			{ name: 'FLICKER_RATE', label: '点滅速度', min: 0.1, max: 1.0, step: 0.05, default: 0.5 },
			{ name: 'GLOW_SPREAD', label: '発光範囲', min: 0.3, max: 2.0, step: 0.1, default: 1.0 }
		],
		heroConfig: {
			params: [
				{ name: 'CENTER_X', value: 0.68 },
				{ name: 'CENTER_Y', value: 0.5 },
				{ name: 'SCALE', value: 0.55 }
			]
		}
	},
	{
		id: 'lipstick-smear',
		file: 'lipstick-smear.html',
		title: 'リップスティックスメア',
		desc: 'ホットピンクと深紅の粘性流体シミュレーション — 大胆な顔料が金属光沢と共に筋を引き混ざり合います。',
		inspiration: 'Chappell Roan',
		tags: ['fill', 'physics', 'organic'],
		technique: 'webgl',
		params: [
			{ name: 'VISCOSITY', label: '粘度', min: 0.1, max: 2.0, step: 0.05, default: 0.8 },
			{ name: 'COLOR_INTENSITY', label: '色の強度', min: 0.3, max: 2.0, step: 0.1, default: 1.0 }
		]
	},
	{
		id: 'glitter-storm',
		file: 'glitter-storm.html',
		title: 'グリッターストーム',
		desc: '回転するスポットライトに照らされ、スペキュラーフラッシュ物理で煌めく、高密度の金属グリッターフレーク群。',
		inspiration: 'Chappell Roan',
		tags: ['fill', 'particles', 'physics'],
		technique: 'canvas-2d',
		params: [
			{ name: 'SPARKLE_RATE', label: '煌めき速度', min: 0.3, max: 2.0, step: 0.1, default: 1.0 },
			{ name: 'DENSITY', label: '密度', min: 0.3, max: 4.0, step: 0.1, default: 1.0 }
		]
	},
	{
		id: 'rubber-reality',
		file: 'rubber-reality.html',
		title: 'ラバーリアリティ',
		desc: '移動するアトラクターによって変形する弾性グリッドメッシュ。バネ物理とスナップバック効果付き。',
		inspiration: 'Jim Carrey',
		tags: ['fill', 'physics', 'geometric'],
		technique: 'canvas-2d',
		params: [
			{ name: 'ELASTICITY', label: '弾性', min: 0.3, max: 2.5, step: 0.1, default: 1.0 },
			{ name: 'DISTORTION_POINTS', label: '歪曲ポイント数', min: 1, max: 6, step: 1, default: 3 }
		]
	},
	{
		id: 'magma-core',
		file: 'magma-core.html',
		title: 'マグマコア',
		desc: '熱溶岩パーティクル、冷却物理、マグマプールを備えた火山噴火。',
		inspiration: 'Jack Black',
		tags: ['object', 'particles', 'physics'],
		technique: 'webgl',
		params: [
			{ name: 'ERUPTION_FORCE', label: '噴火力', min: 0.3, max: 2.5, step: 0.1, default: 1.0 },
			{ name: 'ERUPTION_INTERVAL', label: '噴火間隔', min: 2, max: 15, step: 1, default: 6 }
		]
	},
	{
		id: 'clockwork-mind',
		file: 'clockwork-mind.html',
		title: 'クロックワークマインド',
		desc: '金属レンダリングと数学的に正確な噛み合わせを持つ精密歯車の連動。',
		inspiration: 'Robert Downey Jr.',
		tags: ['object', 'geometric'],
		technique: 'canvas-2d',
		params: [
			{ name: 'ROTATION_SPEED', label: '回転速度', min: 0.1, max: 2.0, step: 0.05, default: 0.5 },
			{ name: 'GEAR_DETAIL', label: '歯車ディテール', min: 0.3, max: 2.0, step: 0.1, default: 1.0 }
		],
		heroConfig: {
			params: [
				{ name: 'CENTER_X', value: 0.68 },
				{ name: 'CENTER_Y', value: 0.5 },
				{ name: 'SCALE', value: 0.7 }
			]
		}
	},
	{
		id: 'edge-of-chaos',
		file: 'edge-of-chaos.html',
		title: 'カオスの縁',
		desc: '金色の縁の発光と有機的な弾けて再成長するサイクルを持つ反応拡散迷路。',
		inspiration: 'Robert Downey Jr.',
		tags: ['fill', 'organic'],
		technique: 'webgl',
		params: [
			{ name: 'PATTERN_SPEED', label: '進化速度', min: 0.2, max: 3.0, step: 0.1, default: 1.0 },
			{ name: 'POP_RATE', label: '弾ける頻度', min: 0.2, max: 3.0, step: 0.1, default: 1.0 }
		]
	},
	{
		id: 'spark-chamber',
		file: 'spark-chamber.html',
		title: 'スパークチェンバー',
		desc: '荷電粒子が磁場の中を螺旋状に進み、霧箱写真のような曲線の軌跡を残します。',
		inspiration: 'Robert Downey Jr.',
		tags: ['fill', 'particles', 'physics'],
		technique: 'canvas-2d',
		params: [
			{ name: 'EMISSION_RATE', label: '放出速度', min: 0.2, max: 3.0, step: 0.1, default: 1.0 },
			{ name: 'FIELD_STRENGTH', label: '磁場強度', min: 0.3, max: 2.0, step: 0.1, default: 1.0 }
		]
	},
	{
		id: 'shifting-veils',
		file: 'shifting-veils.html',
		title: 'シフティングヴェール',
		desc: '形を変えながら下のパターンを透かして見せる、半透明のノイズカーテンの層。',
		inspiration: 'Meryl Streep',
		tags: ['fill', 'noise', 'organic'],
		technique: 'webgl',
		params: [
			{ name: 'LAYER_SPEED', label: 'レイヤー速度', min: 0.1, max: 1.5, step: 0.05, default: 0.5 },
			{ name: 'LAYER_COUNT', label: 'レイヤー数', min: 3, max: 7, step: 1, default: 5 }
		]
	},
	{
		id: 'crystal-lattice',
		file: 'crystal-lattice.html',
		title: 'クリスタルラティス',
		desc: 'ファセット3Dライティングとプリズムの煌めきで成長するプロシージャル結晶構造。',
		inspiration: 'Anne Hathaway',
		tags: ['object', 'geometric'],
		technique: 'webgl',
		params: [
			{ name: 'GROWTH_SPEED', label: '結晶数', min: 0.3, max: 2.0, step: 0.1, default: 1.0 },
			{ name: 'REFRACTION', label: 'プリズム', min: 0.0, max: 2.0, step: 0.1, default: 1.0 },
			{ name: 'TILT_X', label: '傾きX', min: -1.5, max: 1.5, step: 0.1, default: 0.0 },
			{ name: 'TILT_Y', label: '傾きY', min: -0.5, max: 0.5, step: 0.1, default: 0.0 }
		],
		heroConfig: {
			params: [
				{ name: 'CENTER_X', value: 0.68 },
				{ name: 'CENTER_Y', value: 0.45 },
				{ name: 'SCALE', value: 0.55 }
			]
		}
	},
	{
		id: 'kaleidoscope-runway',
		file: 'kaleidoscope-runway.html',
		title: 'カレイドスコープランウェイ',
		desc: 'ファッションにインスパイアされた万華鏡のテッセレーション。対称的なミラーセグメント付き。',
		inspiration: 'Zendaya',
		tags: ['fill', 'geometric'],
		technique: 'webgl',
		params: [
			{ name: 'SYMMETRY', label: '対称性', min: 4, max: 16, step: 2, default: 8 },
			{ name: 'PATTERN_SPEED', label: 'パターン速度', min: 0.1, max: 1.5, step: 0.05, default: 0.5 }
		]
	},
	{
		id: 'digital-rain',
		file: 'digital-rain.html',
		title: 'デジタルレイン',
		desc: '暖かい琥珀色の文字列が水面で禅の波紋へと溶けていきます。',
		inspiration: 'Keanu Reeves',
		tags: ['fill', 'particles'],
		technique: 'canvas-2d',
		params: [
			{ name: 'FALL_SPEED', label: '落下速度', min: 0.3, max: 3.0, step: 0.1, default: 1.0 },
			{ name: 'COLUMN_DENSITY', label: '列の密度', min: 0.3, max: 1.0, step: 0.05, default: 0.7 }
		]
	},
	{
		id: 'neon-drive',
		file: 'neon-drive.html',
		title: 'ネオンドライブ',
		desc: '雨に濡れたネオンの道が消失点まで伸び、近づくヘッドライトが輝きます。',
		inspiration: 'Ryan Gosling',
		tags: ['fill', 'particles'],
		technique: 'webgl',
		params: [
			{ name: 'DRIVE_SPEED', label: '走行速度', min: 0.3, max: 3.0, step: 0.1, default: 1.0 },
			{ name: 'RAIN_INTENSITY', label: '雨の強度', min: 0.1, max: 1.0, step: 0.05, default: 0.7 }
		]
	},
	{
		id: 'liquid-gold',
		file: 'liquid-gold.html',
		title: 'リキッドゴールド',
		desc: '表面張力、金属PBRシェーディング、金色の反射を持つ溶融金属の流れ。',
		inspiration: 'Margot Robbie',
		tags: ['fill', 'noise', 'organic'],
		technique: 'webgl',
		params: [
			{ name: 'FLOW_SPEED', label: '流速', min: 0.1, max: 1.5, step: 0.05, default: 0.4 },
			{ name: 'VISCOSITY', label: '粘度', min: 0.2, max: 1.0, step: 0.05, default: 0.6 }
		]
	},
	{
		id: 'aurora-veil',
		file: 'aurora-veil.html',
		title: 'オーロラヴェール',
		desc: '六角形の氷結晶の上を流れるオーロラのリボン。',
		inspiration: 'Cate Blanchett',
		tags: ['fill', 'noise', 'organic'],
		technique: 'webgl',
		params: [
			{ name: 'AURORA_SPEED', label: 'オーロラ速度', min: 0.1, max: 1.5, step: 0.05, default: 0.5 },
			{ name: 'AURORA_INTENSITY', label: '強度', min: 0.3, max: 2.0, step: 0.1, default: 1.0 }
		]
	},
	{
		id: 'bioluminescence',
		file: 'bioluminescence.html',
		title: 'バイオルミネッセンス',
		desc: '生物発光で脈動する深海クラゲと漂うプランクトン。',
		inspiration: 'Zendaya',
		tags: ['fill', 'organic', 'particles'],
		technique: 'webgl',
		defaultScheme: 'blue',
		params: [
			{ name: 'GLOW_INTENSITY', label: '発光強度', min: 0.3, max: 2.0, step: 0.1, default: 1.0 },
			{ name: 'WAVE_SPEED', label: '波の速度', min: 0.2, max: 2.0, step: 0.1, default: 1.0 }
		]
	},
	{
		id: 'gothic-filigree',
		file: 'gothic-filigree.html',
		title: 'ゴシックフィリグリー',
		desc: '隅から成長する装飾的なフラクタルレースの渦巻き模様。暗い金属レンダリング付き。',
		inspiration: 'Jenna Ortega',
		tags: ['fill', 'organic', 'geometric'],
		technique: 'webgl',
		params: [
			{ name: 'GROWTH_SPEED', label: '成長速度', min: 0.3, max: 3.0, step: 0.1, default: 1.0 },
			{ name: 'CURL_TIGHTNESS', label: '巻きの強さ', min: 0.3, max: 1.0, step: 0.05, default: 0.7 }
		]
	},
	{
		id: 'laser-precision',
		file: 'laser-precision.html',
		title: 'レーザープレシジョン',
		desc: 'レーザービームが幾何学模様を描き、スパークパーティクルと交差フレアが輝きます。',
		inspiration: 'Ana de Armas',
		tags: ['fill', 'geometric'],
		technique: 'canvas-2d',
		params: [
			{ name: 'DRAW_SPEED', label: '描画速度', min: 0.3, max: 3.0, step: 0.1, default: 1.0 },
			{ name: 'LINE_BRIGHTNESS', label: '明るさ', min: 0.3, max: 2.0, step: 0.1, default: 1.0 },
			{ name: 'SHAPE', label: '形状', min: 1, max: 7, step: 1, default: 1 }
		],
		heroConfig: {
			params: [
				{ name: 'CENTER_X', value: 0.68 },
				{ name: 'CENTER_Y', value: 0.5 },
				{ name: 'SCALE', value: 0.65 }
			]
		}
	},
	{
		id: 'magnetic-sand',
		file: 'magnetic-sand.html',
		title: '磁性の砂',
		desc: '数千のパーティクルが暖かい金色の光と共に目に見えない磁力線に沿って整列します。',
		inspiration: 'Ana de Armas',
		tags: ['fill', 'particles', 'physics'],
		technique: 'canvas-2d',
		params: [
			{ name: 'FIELD_STRENGTH', label: '磁場強度', min: 0.3, max: 2.0, step: 0.1, default: 1.0 },
			{ name: 'PARTICLE_COUNT', label: 'パーティクル数', min: 1000, max: 5000, step: 500, default: 3000 }
		]
	},
	{
		id: 'woven-radiance',
		file: 'woven-radiance.html',
		title: 'ウーブンレイディアンス',
		desc: 'アフリカンテキスタイルにインスパイアされた織りパターン。鮮やかなケンテ布の幾何学模様。',
		inspiration: 'Lupita Nyong\'o',
		tags: ['fill', 'geometric'],
		technique: 'canvas-2d',
		params: [
			{ name: 'WEAVE_SPEED', label: '織り速度', min: 0.1, max: 1.5, step: 0.05, default: 0.5 },
			{ name: 'COLOR_RICHNESS', label: '色の豊かさ', min: 0.3, max: 1.0, step: 0.05, default: 0.8 }
		]
	},
	{
		id: 'jazz-chaos',
		file: 'jazz-chaos.html',
		title: 'ジャズカオス',
		desc: 'シンコペーションされたパーティクル群がスウィングのタイミングとソロに合わせてリズミカルに動きます。',
		inspiration: 'Jeff Goldblum',
		tags: ['fill', 'particles'],
		technique: 'canvas-2d',
		params: [
			{ name: 'TEMPO', label: 'テンポ', min: 60, max: 200, step: 5, default: 120 },
			{ name: 'SWING', label: 'スウィング', min: 0.0, max: 1.0, step: 0.05, default: 0.6 }
		]
	},
	{
		id: 'thunder-sermon',
		file: 'thunder-sermon.html',
		title: 'サンダーサーモン',
		desc: 'リヒテンベルク分岐と雷の衝撃波を持つフラクタル稲妻。',
		inspiration: 'The Weeknd',
		tags: ['fill', 'physics'],
		technique: 'webgl',
		params: [
			{ name: 'STRIKE_INTERVAL', label: '落雷間隔', min: 1, max: 8, step: 0.5, default: 3 },
			{ name: 'BRANCH_COMPLEXITY', label: '分岐', min: 0.2, max: 0.9, step: 0.05, default: 0.6 }
		]
	},
	{
		id: 'vinyl-grooves',
		file: 'vinyl-grooves.html',
		title: 'ヴァイナルグルーヴ',
		desc: '溝が見えるレコード盤が回転し、トーンアームと針のスパークが輝きます。',
		inspiration: 'Laufey',
		tags: ['object', 'geometric'],
		technique: 'webgl',
		params: [
			{ name: 'RPM', label: '回転数', min: 16, max: 78, step: 1, default: 33 },
			{ name: 'GROOVE_DETAIL', label: '溝のディテール', min: 0.3, max: 2.0, step: 0.1, default: 1.0 }
		]
	},
	{
		id: 'vintage-static',
		file: 'vintage-static.html',
		title: 'ヴィンテージスタティック',
		desc: 'VHSグリッチとCRTスキャンラインで溶けるレトロTVのカラーバー。',
		inspiration: 'Harry Styles',
		tags: ['fill', 'geometric'],
		technique: 'canvas-2d',
		params: [
			{ name: 'GLITCH_INTENSITY', label: 'グリッチ強度', min: 0.1, max: 1.0, step: 0.05, default: 0.5 },
			{ name: 'MELT_SPEED', label: '溶解速度', min: 0.1, max: 1.5, step: 0.05, default: 0.5 }
		]
	},
	{
		id: 'torn-paper',
		file: 'torn-paper.html',
		title: '引き裂かれた紙',
		desc: '紙の表面が繊維状の縁で引き裂かれ、下から暖かいボリュメトリックライトが覗き、再び元に戻ります。',
		inspiration: 'Olivia Rodrigo',
		tags: ['fill', 'noise', 'organic'],
		technique: 'webgl',
		params: [
			{ name: 'TEAR_SPEED', label: '引き裂き速度', min: 0.3, max: 3.0, step: 0.1, default: 1.0 },
			{ name: 'GLOW_INTENSITY', label: '発光強度', min: 0.3, max: 2.0, step: 0.1, default: 1.0 }
		]
	},
	{
		id: 'polaroid-burn',
		file: 'polaroid-burn.html',
		title: 'ポラロイドバーン',
		desc: '散らばったポラロイド写真が暖かい抽象的な記憶を現像し、露出過多になり、火の粉の縁で燃え尽きます。',
		inspiration: 'Olivia Rodrigo',
		tags: ['fill', 'noise'],
		technique: 'webgl',
		params: [
			{ name: 'BURN_SPEED', label: '燃焼速度', min: 0.2, max: 2.0, step: 0.05, default: 0.6 },
			{ name: 'PHOTO_COUNT', label: '写真の枚数', min: 3, max: 8, step: 1, default: 5 }
		]
	},
	{
		id: 'scream-wave',
		file: 'scream-wave.html',
		title: 'スクリームウェーブ',
		desc: '穏やかな正弦波から歪んだ叫びへと高まる発光波形。色収差と崩壊を伴います。',
		inspiration: 'Olivia Rodrigo',
		tags: ['object', 'physics'],
		technique: 'webgl',
		params: [
			{ name: 'INTENSITY', label: '強度', min: 0.3, max: 2.0, step: 0.1, default: 1.0 },
			{ name: 'WAVE_SPEED', label: '波の速度', min: 0.3, max: 2.0, step: 0.1, default: 0.8 }
		]
	},
	{
		id: 'ink-calligraphy',
		file: 'ink-calligraphy.html',
		title: '墨の書',
		desc: 'テクスチャのある紙の上での有機的な拡散と輝く金箔のハイライトを持つ抽象的な筆遣いの墨ストローク。',
		inspiration: 'Anne Hathaway',
		tags: ['fill', 'organic'],
		technique: 'canvas-2d',
		params: [
			{ name: 'STROKE_SPEED', label: '筆の速度', min: 0.3, max: 2.0, step: 0.1, default: 1.0 },
			{ name: 'INK_DENSITY', label: '墨の濃さ', min: 0.3, max: 2.0, step: 0.1, default: 1.0 },
			{ name: 'GOLD_AMOUNT', label: '金箔', min: 0.0, max: 2.0, step: 0.1, default: 1.0 },
			{ name: 'PALETTE', label: 'ダークモード', min: 0.0, max: 1.0, step: 1.0, default: 0.0 }
		]
	},
	{
		id: 'velvet-spotlight',
		file: 'velvet-spotlight.html',
		title: 'ベルベットスポットライト',
		desc: 'ボリュメトリックレイと暖かい散乱ヘイズを伴う、掃引するスポットライトの円錐に捕らえられた劇場の塵粒子。',
		inspiration: 'Anne Hathaway',
		tags: ['fill', 'particles'],
		technique: 'canvas-2d',
		params: [
			{ name: 'DUST_DENSITY', label: '塵の密度', min: 0.3, max: 2.0, step: 0.1, default: 1.0 },
			{ name: 'SWEEP_SPEED', label: '掃引速度', min: 0.1, max: 1.5, step: 0.05, default: 0.5 }
		]
	},
	{
		id: 'murmuration',
		file: 'murmuration.html',
		title: 'ムクドリの群舞',
		desc: '暖かい夕暮れの空を背景に、群れをなすパーティクルが流れるリボンと創発的な密度波を形成します。',
		inspiration: 'Anne Hathaway',
		tags: ['fill', 'particles', 'physics'],
		technique: 'canvas-2d',
		params: [
			{ name: 'FLOCK_SIZE', label: '群れのサイズ', min: 0.3, max: 2.0, step: 0.1, default: 1.0 },
			{ name: 'COHESION', label: '結合力', min: 0.3, max: 2.0, step: 0.1, default: 1.0 },
			{ name: 'PALETTE', label: '夕暮れ', min: 0.0, max: 1.0, step: 1.0, default: 1.0 }
		]
	},
	{
		id: 'tesseract-shadow',
		file: 'tesseract-shadow.html',
		title: 'テッセラクトシャドウ',
		desc: '深度フェードワイヤーフレーム、軸マップカラー、回転トレイルを持つ2Dに投影された4D超立方体。',
		inspiration: 'Benedict Cumberbatch',
		tags: ['object', 'geometric'],
		technique: 'canvas-2d',
		params: [
			{ name: 'ROTATION_SPEED', label: '回転速度', min: 0.05, max: 1.0, step: 0.05, default: 0.3 },
			{ name: 'PROJECTION_DEPTH', label: '投影深度', min: 0.3, max: 2.0, step: 0.1, default: 1.0 }
		],
		heroConfig: {
			params: [
				{ name: 'CENTER_X', value: 0.68 },
				{ name: 'CENTER_Y', value: 0.5 },
				{ name: 'SCALE', value: 0.7 }
			]
		}
	},
	{
		id: 'moire-interference',
		file: 'moire-interference.html',
		title: 'モアレ干渉',
		desc: '重なり合う同心円パターンが青紫とティールで催眠的なモアレ干渉を生み出します。',
		inspiration: 'Benedict Cumberbatch',
		tags: ['fill', 'geometric'],
		technique: 'webgl',
		params: [
			{ name: 'RING_DENSITY', label: 'リング密度', min: 0.3, max: 2.0, step: 0.1, default: 1.0 },
			{ name: 'DRIFT_SPEED', label: '漂流速度', min: 0.1, max: 1.5, step: 0.05, default: 0.5 }
		]
	},
	{
		id: 'phase-transition',
		file: 'phase-transition.html',
		title: '相転移',
		desc: '結晶格子の秩序とカオスな乱流の間を振動するパーティクル。移動する相波面を伴います。',
		inspiration: 'Benedict Cumberbatch',
		tags: ['fill', 'particles', 'physics'],
		technique: 'canvas-2d',
		params: [
			{ name: 'WAVE_SPEED', label: '波の速度', min: 0.1, max: 1.5, step: 0.05, default: 0.5 },
			{ name: 'PARTICLE_DENSITY', label: 'パーティクル密度', min: 0.3, max: 2.0, step: 0.1, default: 1.0 }
		]
	},
	{
		id: 'magnetic-field',
		file: 'magnetic-field.html',
		title: '磁場',
		desc: 'ゆっくり回転する極の間を曲がる双極子磁力線。シルク糸のような発光レンダリング。',
		inspiration: 'Cate Blanchett',
		tags: ['fill', 'geometric', 'physics'],
		technique: 'webgl',
		params: [
			{ name: 'WAVE_SPEED', label: 'アニメーション速度', min: 0.2, max: 3.0, step: 0.1, default: 1.0 },
			{ name: 'LINE_COUNT', label: '磁力線の数', min: 3, max: 12, step: 1, default: 8 }
		]
	},
	{
		id: 'aurora-curtain',
		file: 'aurora-curtain.html',
		title: 'オーロラカーテン',
		desc: '暖色から寒色へのグラデーションを持つ、オーロラのカーテンのように揺れる垂直の発光糸。',
		inspiration: 'Meryl Streep',
		tags: ['fill', 'organic'],
		technique: 'webgl',
		params: [
			{ name: 'WAVE_SPEED', label: '波の速度', min: 0.2, max: 3.0, step: 0.1, default: 1.0 },
			{ name: 'LINE_COUNT', label: 'カーテン数', min: 3, max: 12, step: 1, default: 6 },
			{ name: 'AMPLITUDE', label: '振幅', min: 0.2, max: 2.0, step: 0.05, default: 1.0 },
			{ name: 'ROTATION', label: '回転', min: -1.57, max: 1.57, step: 0.05, default: 0.0 }
		]
	},
	{
		id: 'vortex',
		file: 'vortex.html',
		title: 'ヴォルテックス',
		desc: '対数螺旋の腕が漂う中心に収束し、シルク糸の発光と波打つ摂動を伴います。',
		inspiration: 'Lupita Nyong\'o',
		tags: ['fill', 'geometric'],
		technique: 'webgl',
		params: [
			{ name: 'WAVE_SPEED', label: 'アニメーション速度', min: 0.2, max: 3.0, step: 0.1, default: 1.0 },
			{ name: 'LINE_COUNT', label: '螺旋の腕', min: 3, max: 10, step: 1, default: 6 }
		]
	},
	{
		id: 'chromatic-bloom',
		file: 'chromatic-bloom.html',
		title: 'クロマティックブルーム',
		desc: '純黒の上を漂う発光カラーオーブ。ガウシアングロー、加算ブレンディング、フィルムグレイン、シネマティックビネット付き。',
		inspiration: 'Lady Gaga',
		tags: ['fill', 'noise'],
		technique: 'webgl',
		params: [
			{ name: 'DRIFT_SPEED', label: '漂流速度', min: 0.1, max: 2.0, step: 0.05, default: 0.5 },
			{ name: 'GRAIN_AMOUNT', label: 'フィルムグレイン', min: 0.0, max: 1.0, step: 0.05, default: 0.5 }
		]
	},
	{
		id: 'lens-whisper',
		file: 'lens-whisper.html',
		title: 'レンズウィスパー',
		desc: 'アナモルフィックレンズフレアと色収差、水平ストリーク、ボケハロー、純黒上のシネマティックフィルムグレイン。',
		inspiration: 'Ryan Gosling',
		tags: ['fill', 'noise'],
		technique: 'webgl',
		params: [
			{ name: 'FLARE_SPREAD', label: 'フレア範囲', min: 0.3, max: 3.0, step: 0.1, default: 1.0 },
			{ name: 'DRIFT_SPEED', label: '漂流速度', min: 0.1, max: 2.0, step: 0.05, default: 0.5 }
		]
	},
	{
		id: 'luminous-silt',
		file: 'luminous-silt.html',
		title: 'ルミナスシルト',
		desc: 'ノイズ駆動フローフィールド上で18Kパーティクルがアルファ蓄積により柔らかな色の雲を生み出す高密度フィールド。',
		inspiration: 'Lupita Nyong\'o',
		tags: ['fill', 'particles', 'noise'],
		technique: 'canvas-2d',
		params: [
			{ name: 'DRIFT_SPEED', label: '漂流速度', min: 0.1, max: 2.0, step: 0.05, default: 0.6 },
			{ name: 'DENSITY', label: '密度', min: 0.3, max: 2.0, step: 0.05, default: 1.0 }
		]
	},
	{
		id: 'synth-ribbon',
		file: 'synth-ribbon.html',
		title: 'シンセリボン',
		desc: 'ホットピンクとシアンのクローム反射を持つ、3D空間を捻じれながら流れる金属リボン。',
		inspiration: 'Chappell Roan',
		tags: ['fill', 'geometric'],
		technique: 'canvas-2d',
		params: [
			{ name: 'RIBBON_COUNT', label: 'リボン数', min: 0.5, max: 2.0, step: 0.1, default: 1.0 },
			{ name: 'TWIST_SPEED', label: 'ねじり速度', min: 0.1, max: 2.0, step: 0.05, default: 1.0 }
		]
	},
	{
		id: 'hologram-glitch',
		file: 'hologram-glitch.html',
		title: 'ホログラムグリッチ',
		desc: '色収差、スキャンライン、制御されたグリッチバーストを持つ抽象的なホログラフィックテクスチャ。',
		inspiration: 'Daft Punk',
		tags: ['fill', 'noise'],
		technique: 'webgl',
		params: [
			{ name: 'GLITCH_INTENSITY', label: 'グリッチ強度', min: 0.0, max: 2.0, step: 0.1, default: 1.0 },
			{ name: 'SCAN_SPEED', label: 'スキャン速度', min: 0.1, max: 2.0, step: 0.05, default: 1.0 }
		]
	},
	{
		id: 'shattered-plains',
		file: 'shattered-plains.html',
		title: '砕けた平原',
		desc: '古代の砂岩台地を分岐しながら刻む嵐の峡谷。深さで露出した地層が見えます。',
		inspiration: 'Brandon Sanderson',
		tags: ['fill', 'noise', 'organic'],
		technique: 'webgl',
		params: [
			{ name: 'CHANNEL_SPEED', label: '溝の速度', min: 0.1, max: 2.0, step: 0.05, default: 0.5 },
			{ name: 'CHANNEL_DEPTH', label: '溝の深さ', min: 0.3, max: 2.0, step: 0.1, default: 1.0 },
			{ name: 'GRAIN', label: '粒状テクスチャ', min: 0.0, max: 2.0, step: 0.1, default: 1.0 }
		]
	},
	{
		id: 'painted-strata',
		file: 'painted-strata.html',
		title: '彩色地層',
		desc: '和紙のテクスチャを持つ流れる層状の帯、ゆっくりとした地殻変動の褶曲、繊維質の粒 — 手作りの風景巻物のように。',
		inspiration: 'Laufey',
		tags: ['fill', 'noise', 'organic'],
		technique: 'webgl',
		params: [
			{ name: 'FOLD_SPEED', label: '褶曲速度', min: 0.1, max: 2.0, step: 0.05, default: 0.5 },
			{ name: 'LAYER_COUNT', label: 'レイヤー数', min: 8, max: 24, step: 1, default: 16 }
		]
	},
	{
		id: 'feedback-loop',
		file: 'feedback-loop.html',
		title: 'フィードバックループ',
		desc: 'ホログラフィックカラーサイクリング、幾何学的シード形状、無限フラクタル深度を持つ再帰的ビデオフィードバックトンネル。',
		inspiration: 'Daft Punk',
		tags: ['fill', 'geometric'],
		technique: 'webgl',
		params: [
			{ name: 'ZOOM_SPEED', label: 'ズーム速度', min: 0.5, max: 3.0, step: 0.1, default: 1.0 },
			{ name: 'ROTATION_SPEED', label: '回転速度', min: 0.1, max: 2.0, step: 0.05, default: 0.5 }
		]
	},
	{
		id: 'dither-gradient',
		file: 'dither-gradient.html',
		title: 'ディザグラデーション',
		desc: '滑らかなグラデーションが移動する秩序化ディザリングパターンに分解され、色分離とビット深度の波を伴います。',
		inspiration: 'Daft Punk',
		tags: ['fill', 'geometric'],
		technique: 'webgl',
		params: [
			{ name: 'DITHER_SCALE', label: 'ディザスケール', min: 0.5, max: 3.0, step: 0.1, default: 1.0 },
			{ name: 'BIT_DEPTH', label: 'ビット深度', min: 0.3, max: 2.0, step: 0.05, default: 1.0 }
		]
	},
	{
		id: 'analog-drift',
		file: 'analog-drift.html',
		title: 'アナログドリフト',
		desc: '蛍光体の残像トレイル、倍音、オシロスコープグリッドを持つ変形リサージュ図形。',
		inspiration: 'Daft Punk',
		tags: ['object', 'geometric'],
		technique: 'canvas-2d',
		params: [
			{ name: 'DRIFT_SPEED', label: '漂流速度', min: 0.1, max: 2.0, step: 0.05, default: 0.5 },
			{ name: 'TRAIL_LENGTH', label: '軌跡の長さ', min: 0.3, max: 2.0, step: 0.05, default: 1.0 }
		]
	},
];

export function getShaderById(id: string): Shader | undefined {
	return shaders.find((s) => s.id === id);
}

export function getShaderNumber(shader: Shader): string {
	const idx = shaders.indexOf(shader);
	return String(idx + 1).padStart(2, '0');
}
