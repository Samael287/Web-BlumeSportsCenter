export type SiteId = 'bsc' | 'club' | 'top';
export type TeamSite = 'bsc' | 'top';
export type ActivityCategory = 'sala' | 'clase' | 'combat';
export interface Activity {
  name: string;
  category: ActivityCategory;
  tag: string;
  desc: string;
  detail: string;
  image: number;
  main?: boolean;
}
export interface Coach {
  name: string;
  role: string;
  desc: string;
  initials: string;
  photo: string;
  sites: TeamSite[];
  type: 'fitness' | 'combat';
}
export interface Session {
  time: string;
  activity: string;
  coach: string;
  level: string;
  days: number[];
}
export interface SelectedSession extends Session {
  day: number;
  site: SiteId;
}
export interface Faq {
  question: string;
  answer: string;
}
export interface Site {
  id: SiteId;
  name: string;
  shortAddress: string;
  fullAddress: string;
  locality: string;
  address: string;
  context: string;
  logo: 'bsc' | 'nak';
  mapQuery: string;
}
export interface DetailRequest {
  activity: Activity;
  session?: SelectedSession;
}
export interface ContactRequest {
  site: SiteId;
  activity?: string;
}
export interface ScheduleRequest {
  site: SiteId;
  activity: Activity;
}
