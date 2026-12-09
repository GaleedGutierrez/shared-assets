import type { FreelanceProject } from './models/freelanceProject.model.js';
import { technologies } from './technologies.js';

export const freelanceProjects: FreelanceProject[] = [
	{
		id: 0,
		title: 'YouTube Downloader',
		description:
			'App web que hice para Enrique, un DJ, para bajar el audio o el video de YouTube sin pasar por sitios de descarga llenos de publicidad. Cada archivo llega con el título del video.',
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
				'Enrique descarga su música sin pasar por sitios de terceros, así que ya no ve publicidad ni corre el riesgo de bajar un virus.',
				'Cada archivo llega con el título del video y ya no hay que renombrarlo.',
			],
			technicalAchievements: [
				'Pruebas E2E con Playwright sobre el flujo de descarga y pruebas del servidor con Vitest.',
			],
		},
		challenges: [
			'Los sitios de descarga gratis que usaba Enrique estaban llenos de publicidad.',
			'Cuando uno de esos sitios dejaba de andar, perdía tiempo buscando otro que funcionara.',
			'Los archivos llegaban con el nombre del sitio de descarga en lugar del título del video.',
			'Cada sitio nuevo era un riesgo de bajarse un virus.',
		],
		solutions: [
			'Una aplicación propia en React, sin publicidad, donde el cliente elige video o solo audio y la calidad.',
			'Un historial de descargas que le muestra qué bajó.',
			'Un servidor en Node y Express que descarga con yt-dlp directo desde YouTube, procesa el audio y el video con FFmpeg y nombra el archivo con el título del video.',
		],
		lessons: [
			'yt-dlp cambia seguido y a veces rompe la descarga. Con las pruebas E2E encuentro qué se rompió y lo arreglo más rápido.',
		],
		testimonials: [
			{
				author: 'Enrique',
				role: 'DJ, Enrique Producciones',
				text: 'Desde que tengo este programa ya no pierdo tiempo cambiando de nombre la música que descargo y ya no tengo miedo de descargar algún virus. El programa es muy intuitivo y fácil de usar.',
			},
		],
		caseStudyUrl:
			'https://galeedgutierrez.com/blog/freelance-projects/0/youtube-downloader/',
		isPrivate: true,
		isHighlighted: false,
		tags: ['Downloader', 'YouTube'],
	},
];
