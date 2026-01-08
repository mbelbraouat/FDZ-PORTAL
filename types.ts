
export interface Tournament {
  id: string;
  title: string;
  game: 'CS2' | 'Valorant';
  prizePool: string;
  date: string;
  status: 'Upcoming' | 'Live' | 'Finished';
  image: string;
  organizer?: string;
}

export interface ProEvent {
  id: string;
  title: string;
  game: 'CS2' | 'Valorant';
  teams: string[];
  time: string;
  tier: string;
}

export interface DZPLMetric {
  id: string;
  label: string;
  value: string;
  icon: string;
}

export interface Partner {
  id: string;
  name: string;
  logo: string;
}

export interface IntelligenceRecord {
  id: string;
  label: string;
  value: string;
}

export interface RoadmapItem {
  id: string;
  year: string;
  phase: string;
  title: string;
  desc: string;
  status: 'completed' | 'active' | 'future';
  intelligenceRecords: IntelligenceRecord[];
}

export interface MatchHistory {
  id: string;
  date: string;
  opponent: string;
  score: string;
  result: 'Win' | 'Loss';
  map: string;
  kills?: number;
  deaths?: number;
}

export interface PlayerStats {
  id: string;
  nickname: string;
  avatar: string;
  elo: number;
  kd: number;
  winRate: string;
  headshotRate: string;
  adr: number;
  impactRating: number;
  matchesPlayed: number;
  avgKills: number;
  rank: number;
  role: string;
  game: 'CS2' | 'Valorant';
  history: MatchHistory[];
  achievements: string[];
  // Valorant Specific
  acs?: number;
  favoriteAgents?: string[];
  // CS2 Specific
  faceitLevel?: number;
  tripleKills?: number;
  quadKills?: number;
  pentaKills?: number;
}

export interface SponsorLead {
  id: string;
  company: string;
  email: string;
  interest: string;
  status: 'New' | 'Contacted' | 'Partnered';
}

export interface BannerConfig {
  heroTitle: string;
  heroSubtitle: string;
  portalEntryText: string;
}

export interface SiteConfig {
  mainLogo: string;
  brandName: string;
  valorantMetrics: DZPLMetric[];
  cs2Metrics: DZPLMetric[];
}
