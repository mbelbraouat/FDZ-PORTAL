
import { Tournament, ProEvent, PlayerStats, SponsorLead, BannerConfig, RoadmapItem, DZPLMetric, SiteConfig } from './types';

export const SITE_CONFIG: SiteConfig = {
  mainLogo: 'https://cdn-icons-png.flaticon.com/512/8002/8002137.png',
  brandName: 'FDZ',
  cs2Metrics: [
    { id: 'cs1', label: 'Platform', value: 'FACEIT (Invite Only)', icon: 'fa-lock' },
    { id: 'cs2', label: 'Lobby Type', value: '5v5 Tactical Hub', icon: 'fa-users' },
    { id: 'cs3', label: 'MMR Cap', value: '3000+ Premium ELO', icon: 'fa-chart-line' },
    { id: 'cs4', label: 'Scouting', value: 'Pro Organization Seed', icon: 'fa-eye' }
  ],
  valorantMetrics: [
    { id: 'val1', label: 'Lobby Mode', value: '5v5 Private Custom', icon: 'fa-crosshairs' },
    { id: 'val2', label: 'Min. Rank', value: 'IMMORTAL+', icon: 'fa-crown' },
    { id: 'val3', label: 'Scouting', value: 'Regional Talent Pool', icon: 'fa-user-secret' },
    { id: 'val4', label: 'Entry', value: 'Dossier Submission', icon: 'fa-id-card' }
  ]
};

export const PARTNERS = [
  { name: 'Faceit', logo: 'https://upload.wikimedia.org/wikipedia/commons/e/e9/Faceit_logo.png' },
  { name: 'Leetify', logo: 'https://leetify.com/assets/images/logo/logo-white.svg' },
  { name: 'Mouloudia', logo: 'https://upload.wikimedia.org/wikipedia/en/3/36/MC_Alger_logo.png' }
];

export const MOCK_HUB_PLAYERS: PlayerStats[] = [
  {
    id: 'cs-p1',
    nickname: 'Xynon',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Xynon',
    elo: 3420,
    kd: 1.55,
    winRate: '72%',
    headshotRate: '58%',
    adr: 98.4,
    impactRating: 1.42,
    matchesPlayed: 850,
    avgKills: 24.2,
    rank: 1,
    role: 'IGL',
    game: 'CS2',
    faceitLevel: 10,
    tripleKills: 145,
    quadKills: 42,
    pentaKills: 8,
    achievements: ['FDZ Major MVP', 'S1 Pro Champion'],
    history: [
      { id: 'm1', date: 'Today', opponent: 'Team Liquid', score: '13-9', result: 'Win', map: 'Ancient', kills: 22, deaths: 14 },
      { id: 'm2', date: 'Yesterday', opponent: 'FaZe Clan', score: '11-13', result: 'Loss', map: 'Mirage', kills: 19, deaths: 20 },
    ]
  },
  {
    id: 'val-p1',
    nickname: 'Spectral',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Spectral',
    elo: 980,
    kd: 1.25,
    winRate: '65%',
    headshotRate: '28%',
    adr: 165.4,
    impactRating: 1.35,
    acs: 285,
    matchesPlayed: 420,
    avgKills: 21.5,
    rank: 1,
    role: 'Duelist',
    game: 'Valorant',
    favoriteAgents: ['Jett', 'Reyna'],
    achievements: ['Immortal Top 50', 'MENA Open Finalist'],
    history: [
      { id: 'v1', date: 'Today', opponent: 'Team Heretics', score: '13-11', result: 'Win', map: 'Ascent', kills: 28, deaths: 18 },
    ]
  }
];

export const MOCK_RECENT_TOURNAMENTS: Tournament[] = [
  {
    id: 'rec1',
    title: 'Gamesphere USTHB',
    game: 'CS2',
    prizePool: '150,000 DZD',
    date: 'OCT 2024',
    status: 'Finished',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=1000',
    organizer: 'FDZ x USTHB'
  }
];

export const MOCK_SPONSOR_LEADS: SponsorLead[] = [
  { id: 'sl1', company: 'Ooredoo', email: 'partnerships@ooredoo.dz', interest: 'Main League Sponsor', status: 'New' }
];

export const DEFAULT_BANNER: BannerConfig = {
  heroTitle: "WE ARE THE FDZ.",
  heroSubtitle: "Algeria's premiere digital powerhouse. Architecting elite careers through data and invite-only competition.",
  portalEntryText: "Access Portal"
};

export const ROADMAP: RoadmapItem[] = [
  { 
    id: 'r1', 
    year: '2023-24', 
    phase: 'GENESIS', 
    title: 'THE BIRTH OF FDZ', 
    desc: 'Unifying the Algerian competitive scene through high-MMR digital hubs.', 
    status: 'completed',
    intelligenceRecords: [{ id: 'ir1', label: 'TOTAL_SIGNAL', value: '15,000+' }]
  }
];
