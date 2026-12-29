import { Site, SiteId } from '../models/gym.models';

const BSC_ADDRESS = {
  shortAddress: 'C/ San Pablo, 64',
  fullAddress: 'Calle San Pablo, 64',
  locality: '03690 San Vicente del Raspeig, Alicante',
  address: 'C/ San Pablo, 64 · San Vicente del Raspeig',
  mapQuery: 'Calle San Pablo 64, San Vicente del Raspeig, Alicante',
} as const;

export const SITES: Site[] = [
  {
    id: 'bsc',
    name: 'Blume Sports Center',
    ...BSC_ADDRESS,
    context: 'Fitness y actividades dirigidas',
    logo: 'bsc',
  },
  {
    id: 'club',
    name: 'Nak Muay Club',
    ...BSC_ADDRESS,
    context: 'Dentro de Blume Sports Center',
    logo: 'nak',
  },
  {
    id: 'top',
    name: 'Nak Muay Top Team',
    shortAddress: 'Ctra. de Agost, 83',
    fullAddress: 'Carretera de Agost, 83',
    locality: '03690 San Vicente del Raspeig, Alicante',
    address:
      'Ctra. de Agost, 83 · Polígono Canastell · San Vicente del Raspeig',
    context: 'Polígono Canastell · Otra sede',
    logo: 'nak',
    mapQuery: 'Carretera de Agost 83, San Vicente del Raspeig, Alicante',
  },
];
export const SITE_BY_ID = Object.fromEntries(
  SITES.map((site) => [site.id, site]),
) as Record<SiteId, Site>;
export const CONTACT_CHOICES = {
  shared: 'Blume Sports Center / Nak Muay Club',
  top: 'Nak Muay Top Team',
  guidance: 'Necesito orientación',
} as const;
export type ContactChoice =
  (typeof CONTACT_CHOICES)[keyof typeof CONTACT_CHOICES];
export function contactChoice(site: SiteId): ContactChoice {
  return site === 'top' ? CONTACT_CHOICES.top : CONTACT_CHOICES.shared;
}
export function mapLink(site: SiteId): string {
  return (
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(SITE_BY_ID[site].mapQuery)
  );
}
