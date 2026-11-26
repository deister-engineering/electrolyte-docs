// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	integrations: [
		starlight({
			title: 'Electrolyte Docs',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/ejDeister' }],
			sidebar: [
				{
					label: 'Core',
					items: [{ autogenerate: { directory: 'core' } }],
				},
			],
		}),
	],
});
