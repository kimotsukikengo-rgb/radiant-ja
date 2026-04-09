export interface ColorScheme {
	id: string;
	name: string;
	swatch: string;
	filter: string;
}

export const colorSchemes: ColorScheme[] = [
	{
		id: 'amber',
		name: 'アンバー',
		swatch: '#c8956c',
		filter: 'none'
	},
	{
		id: 'monochrome',
		name: 'モノクロ',
		swatch: '#999',
		filter: 'grayscale(1)'
	},
	{
		id: 'blue',
		name: 'ブルー',
		swatch: '#6c8ec8',
		filter: 'hue-rotate(175deg)'
	},
	{
		id: 'rose',
		name: 'ローズ',
		swatch: '#c86c8e',
		filter: 'hue-rotate(300deg) saturate(1.1)'
	},
	{
		id: 'emerald',
		name: 'エメラルド',
		swatch: '#6cc889',
		filter: 'hue-rotate(90deg) saturate(1.2)'
	},
	{
		id: 'arctic',
		name: 'アークティック',
		swatch: '#b8ccd8',
		filter: 'hue-rotate(180deg) saturate(0.5) brightness(1.1)'
	}
];
