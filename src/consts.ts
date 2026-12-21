// 사이트 전역 데이터. 어디서든 import 해서 사용.

export const SITE_TITLE = '문진혁 | Jinhyeok Moon';
export const SITE_DESCRIPTION =
	'인프라 / SRE 문진혁. 교내 실서비스 운영, 부하 테스트, 장애 진단 기록.';

// 브라우저 탭 제목: "{페이지 이름} - Moon"
export const tabTitle = (name: string) => `${name} - Moon`;

export const PROFILE = {
	name: '문진혁',
	nameEn: 'Jinhyeok Moon',
	role: 'Infrastructure / SRE',
	tagline:
		'교내 서비스 5개 개발, 운영',
	email: 'jk2742000@gmail.com',
	github: 'https://github.com/wlsgur11',
	githubHandle: 'wlsgur11',
	linkedin: 'https://www.linkedin.com/in/wlsgur11/',
	linkedinHandle: 'wlsgur11',
	instagram: 'https://www.instagram.com/wlsgur_11/',
	instagramHandle: 'wlsgur_11',
};

// 블로그 글이 속한 프로젝트 표시명 (frontmatter project slug → 라벨)
export const PROJECT_LABELS: Record<string, string> = {
	'code-place': 'Code Place',
	'pnu-modu': 'PNU-Modu',
	pnuaicms: 'PNUAICMS',
	pickle: 'Pickle',
	simlog: 'SimLog',
};

export const NAV = [
	{ href: '/', label: 'Home' },
	{ href: '/projects', label: 'Projects' },
	{ href: '/blog', label: 'Blog' },
];
