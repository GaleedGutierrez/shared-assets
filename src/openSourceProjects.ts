import type { OpenSourceProject } from './models/openSource.model.js';
import { technologies } from './technologies.js';

export const openSourceProjects: OpenSourceProject[] = [
	{
		id: 0,
		title: 'Web oficial de La Velada del Año',
		description:
			'Aporte a la web oficial de La Velada del Año V, el evento de boxeo entre streamers. Agregué una fuente de respaldo ajustada para que el texto no salte mientras carga la tipografía.',
		repository: {
			owner: 'midudev',
			name: 'la-velada-web-oficial',
			url: 'https://github.com/midudev/la-velada-web-oficial',
			language: 'TypeScript',
		},
		myRole: 'contributor',
		startDate: new Date('2025-03-19'),
		technologies: [technologies.tailwindcss],
		contributions: [
			{
				number: 1004,
				title: 'Se agregó una fuente de respaldo para reducir el parpadeo de texto sin estilo (FOUT)',
				summary:
					'Mi primer aporte a un proyecto open source. Ajusté la fuente de respaldo para que el texto no salte mientras carga la tipografía.',
				url: 'https://github.com/midudev/la-velada-web-oficial/pull/1004',
				status: 'merged',
				mergeDate: new Date('2025-03-20'),
				description:
					'Agregué la variable --font-fallback en @theme con “Adjusted Arial Fallback”, una versión de Arial ajustada con size-adjust y ascent-override. Así, la fuente de respaldo mantiene proporciones más parecidas a las de Anisette y se reduce el parpadeo de texto sin estilo (FOUT).',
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
			'Mientras carga Anisette, el texto usa una Arial ajustada a sus proporciones, así que salta menos cuando llega la tipografía.',
			'midudev revisó el cambio y lo aceptó al día siguiente.',
		],
		skills: [
			'Optimización de rendimiento web',
			'Mejora de la experiencia del usuario',
			'Contribución a proyectos de código abierto',
		],
		challenges: [
			'Mientras cargaba Anisette, la tipografía del sitio, el texto aparecía en la fuente del sistema y saltaba al cambiar de fuente (FOUT), algo que molesta a la vista.',
		],
		solutions: [
			'Una variable --font-fallback en @theme con “Adjusted Arial Fallback”: Arial ajustada con size-adjust y ascent-override para acercarse a las proporciones de Anisette.',
			'Grabé la carga del sitio antes y después del cambio, y sumé los dos videos al PR para mostrar la diferencia.',
		],
		lessons: [
			'Cómo ajustar una fuente de respaldo con size-adjust y ascent-override para que encaje con la fuente principal y el texto no salte al cambiar.',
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
