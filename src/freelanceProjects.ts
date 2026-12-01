import type { FreelanceProject } from './models/freelanceProject.model.js';
import { technologies } from './technologies.js';

export const freelanceProjects: FreelanceProject[] = [
	{
		id: 0,
		title: 'YouTube Downloader',
		description:
			'Aplicación web con la que un DJ descarga el video o el audio de YouTube, sin publicidad y con el título del video como nombre de archivo.',
		client: {
			industry: 'Música y entretenimiento',
			companySize: 'entrepreneur',
			location: 'Jujuy, Argentina',
			projectType: 'new-build',
		},
		scope: {
			type: 'web-development',
			teamSize: 1,
			myRole: 'Full-stack Developer',
			complexity: 'medium',
		},
		budget: {
			range: 'under-1k',
			currency: 'USD',
			paymentType: 'fixed-price',
		},
		technologies: [
			technologies.react,
			technologies.nodejs,
			technologies.express,
			technologies.typescript,
			technologies.css,
			technologies.ytdlp,
			technologies.playwright,
			technologies.vite,
		],
		screenshot: import(
			'./assets/images/screenshot-freelance-projects/0-youtube-downloader.png'
		),
		startDate: new Date('2024-02-24'),
		endDate: new Date('2024-09-06'),
		status: 'completed',
		results: {
			metrics: [],
			businessImpact: [
				'El cliente descarga su música sin publicidad y sin pasar por sitios de terceros.',
				'Cada archivo llega con el título del video y ya no hay que renombrarlo.',
			],
			technicalAchievements: [
				'Pruebas E2E con Playwright sobre el flujo de descarga.',
			],
		},
		challenges: [
			'Los descargadores gratuitos que usaba el cliente, un DJ, llenaban la pantalla de publicidad.',
			'Los archivos llegaban con el nombre del sitio de descarga en lugar del título del video.',
			'Algunas descargas traían virus.',
		],
		solutions: [
			'Una aplicación propia en React, sin publicidad, donde el cliente elige video o solo audio y la calidad.',
			'Un servidor en Node y Express que descarga con yt-dlp directo desde YouTube y nombra el archivo con el título del video.',
		],
		lessons: ['La importancia de las pruebas E2E'],
		isPrivate: true,
		isHighlighted: false,
		tags: ['Downloader', 'YouTube'],
	},
];
