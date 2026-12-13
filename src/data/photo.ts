// Helpers for the Wikimedia Commons photographs (src/data/photos.json, made by scripts/fetch-commons.mjs).
export interface Photo { title: string; src: string; width: number; height: number; alt: string; focus?: string; author: string; licence: string; licenceUrl: string; source: string; attributionRequired?: boolean; lqip: string; place?: string }
const short = (a: string) => (a || 'Unknown').replace(/\s*\(talk\)\s*/i, '').replace(/^User:/, '').slice(0, 60);
export const credit = (p: Photo) => `Photo: ${short(p.author)} · ${p.licence}`;
