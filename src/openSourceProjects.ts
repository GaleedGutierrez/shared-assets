import type { OpenSourceProject } from './models/openSource.model.js';
import { technologies } from './technologies.js';

export const openSourceProjects: OpenSourceProject[] = [
	{
		id: 0,
		title: 'Web oficial de La Velada del Año',
		description:
			'La Velada del Año V es una competición de boxeo que enfrenta a streamers, creadores de contenido y otras celebridades.',
		repository: {
			owner: 'midudev',
			name: 'la-velada-web-oficial',
			url: 'https://github.com/midudev/la-velada-web-oficial',
			language: 'TypeScript',
		},
		myRole: 'contributor',
		startDate: new Date('2024-03-19'),
		technologies: [technologies.tailwindcss],
		contributions: [
			{
				number: 1004,
				title: 'Se agregó una fuente de respaldo para reducir el parpadeo de texto sin estilo (FOUT)',
				summary:
					'Fuente de respaldo ajustada para que el texto no salte mientras carga la tipografía.',
				url: 'https://github.com/midudev/la-velada-web-oficial/pull/1004',
				status: 'merged',
				mergeDate: new Date('2024-03-20'),
				description:
					'Se agregó la variable --font-fallback en @theme con “Adjusted Arial Fallback”, una versión de Arial ajustada con size-adjust y ascent-override. Así, la fuente de respaldo mantiene proporciones más parecidas a las de Anisette y se reduce el parpadeo de texto sin estilo (FOUT).',
				type: {
					type: 'performance',
					impact: 'minor',
				},
				reviewers: ['midudev'],
			},
		],
		stats: {
			commits: 1,
			pullRequests: 1,
			issuesOpened: 0,
			issuesClosed: 0,
			linesAdded: 14,
			linesRemoved: 1,
			filesChanged: 1,
		},
		impact: [
			'Mejora en la experiencia del usuario al reducir el parpadeo de texto sin estilo (FOUT)',
			'Optimización de la carga de fuentes',
		],
		skills: [
			'Optimización de rendimiento web',
			'Mejora de la experiencia del usuario',
			'Contribución a proyectos de código abierto',
		],
		challenges: [
			'Entender el impacto del parpadeo de texto sin estilo (FOUT) en la experiencia del usuario',
			'Identificar la mejor forma de implementar una fuente de respaldo efectiva',
		],
		solutions: [
			'Implementación de una fuente de respaldo ajustada para reducir el parpadeo de texto sin estilo (FOUT)',
			'Pruebas de rendimiento para asegurar una mejora en la carga de fuentes',
		],
		lessons: [
			'La importancia de las fuentes de respaldo en la experiencia del usuario',
			'Cómo las pequeñas optimizaciones pueden tener un gran impacto en el rendimiento web',
		],
		isActive: false,
		isMaintainer: false,
		isHighlighted: false,
		tags: ['performance', 'user-experience', 'open-source'],
		screenshot: import(
			'./assets/images/screenshot-open-source/0-la-velada-del-ano-v.png'
		),
	},
];
