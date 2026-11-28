// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';
import starlightImageZoom from 'starlight-image-zoom';

// https://astro.build/config
export default defineConfig({
    site: 'https://docs.gvstash.org',
	integrations: [
		starlight({
			title: 'GVStash Docs',
            favicon: '/favicon.svg',
            credits: false,
            lastUpdated: true,
            tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
            plugins: [
                starlightLinksValidator(),
                starlightImageZoom(),
            ],
            customCss: ['./src/styles/custom.css'],
            components: {
                ThemeSelect: './src/components/ThemeSelect.astro',
            },
            defaultLocale: 'root',
            locales: {
                root: {
                    label: 'English',
                    lang: 'en', // root 必须显式指定 lang
                },
                'zh-cn': {
                    label: '简体中文',
                    lang: 'zh-CN',
                },
                'zh-tw': {
                    label: '繁體中文',
                    lang: 'zh-TW',
                },
                ja: {
                    label: '日本語',
                    lang: 'ja',
                },
            },
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/GVStash' },
				{ icon: 'discord', label: 'Discord', href: 'https://discord.gg/XsTMFpMWH' },
			],
            sidebar: [
				{
					label: 'Overview',
					translations: { 'zh-CN': '总览', 'zh-TW': '總覽', ja: '概要' },
					items: [{ autogenerate: { directory: 'overview' } }],
				},
				{
					label: 'Getting Started',
					translations: { 'zh-CN': '快速开始', 'zh-TW': '快速開始', ja: 'はじめに' },
					items: [{ autogenerate: { directory: 'getting-started' } }],
				},
				{
					label: 'Guidelines',
					translations: { 'zh-CN': '编辑规范', 'zh-TW': '編輯規範', ja: 'ガイドライン' },
					items: [{ autogenerate: { directory: 'guidelines' } }],
				},
				{
					label: 'Community & Policies',
					translations: { 'zh-CN': '社区与政策', 'zh-TW': '社群與政策', ja: 'コミュニティとポリシー' },
					items: [{ autogenerate: { directory: 'policies' } }],
				},
			],
		}),
	],
});
