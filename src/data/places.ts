// Approximate coordinates for map markers (decimal degrees). Shown as orientation, not navigation.
export const markers = [
  { name: 'Sinhagad', sub: 'fort · 1,312 m', lon: 73.7556, lat: 18.3664, kind: 'fort' },
  { name: 'Torna', sub: 'fort · 1,403 m', lon: 73.6226, lat: 18.2763, kind: 'fort' },
  { name: 'Rajgad', sub: 'fort · 1,376 m', lon: 73.682, lat: 18.2459, kind: 'fort' },
  { name: 'Panshet', sub: 'lake', lon: 73.585, lat: 18.39, kind: 'lake' },
  { name: 'Khadakwasla', sub: 'lake', lon: 73.77, lat: 18.443, kind: 'lake' },
  { name: 'Mulshi', sub: 'lake', lon: 73.46, lat: 18.505, kind: 'lake' },
  { name: 'Tamhini ghat', sub: 'the edge of the plateau', lon: 73.425, lat: 18.455, kind: 'pass' },
  { name: 'Basecamp area', sub: 'to be scouted, 2028–29', lon: 73.49, lat: 18.47, kind: 'area' },
  { name: 'Pune', sub: '', lon: 73.855, lat: 18.52, kind: 'city' },
  { name: 'To the Konkan', sub: 'and the sea', lon: 73.395, lat: 18.31, kind: 'edge' }
];
// indicative ridge walk, Rajgad to Torna
export const route: [number, number][] = [[73.682, 18.2459], [73.668, 18.252], [73.652, 18.262], [73.638, 18.27], [73.6226, 18.2763]];
