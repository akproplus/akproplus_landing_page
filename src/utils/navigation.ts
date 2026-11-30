export type PageRoute =
  | 'beranda'
  | 'keunggulan'
  | 'katalog'
  | 'alur-kerja'
  | 'harga'
  | 'kontak';

export interface RouteMeta {
  id: PageRoute;
  path: string;
  navLabel: string;
  pageTitle: string;
}

export const ROUTES: RouteMeta[] = [
  {
    id: 'beranda',
    path: '/',
    navLabel: 'Beranda',
    pageTitle: 'AKPRO+ — Sistem Operasional & Akuntansi Terpadu untuk Koperasi',
  },
  {
    id: 'keunggulan',
    path: '/keunggulan',
    navLabel: 'Keunggulan',
    pageTitle: 'Keunggulan — AKPRO+ untuk Koperasi Indonesia',
  },
  {
    id: 'katalog',
    path: '/katalog',
    navLabel: 'Katalog',
    pageTitle: 'Katalog 14 Modul Operasional — AKPRO+',
  },
  {
    id: 'alur-kerja',
    path: '/alur-kerja',
    navLabel: 'Alur Kerja',
    pageTitle: 'Alur Kerja Terhubung — AKPRO+',
  },
  {
    id: 'harga',
    path: '/harga',
    navLabel: 'Harga',
    pageTitle: 'Harga & Paket Langganan — AKPRO+',
  },
  {
    id: 'kontak',
    path: '/kontak',
    navLabel: 'Kontak',
    pageTitle: 'Kontak & Konsultasi Demo — AKPRO+',
  },
];

export const TOP_NAV_ROUTES: RouteMeta[] = ROUTES.filter(
  (route) => route.id !== 'beranda'
);

export function resolveRouteFromPathname(pathname: string): PageRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  const match = ROUTES.find((route) => route.path === normalized);
  return match ? match.id : 'beranda';
}

export function getRouteMeta(routeId: PageRoute): RouteMeta {
  return ROUTES.find((route) => route.id === routeId) ?? ROUTES[0];
}
