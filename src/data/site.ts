export const SITE = {
  brandName: 'MARTTI AHTOLA',
  companyShortName: 'Ahtola',
  legalName: 'Ahtola Consulting',
  creatorName: 'Martti Ahtola',
  foundedYear: 2016,
  tagline: 'Academic writing, science communication, and independent technical projects from Finland.',
  description:
    'Personal website of Martti Ahtola in Finland. Published medical research summaries, technical build logs, and multimedia explainers across Medium, YouTube, Spotify, LinkedIn, and GitHub.',
  domain: 'marttiahtola.com', // TODO: Update once custom domain is registered
  email: 'martti.ahtola@gmail.com', // TODO: Switch to martti@<yourdomain> once email routing is live
  phone: '+358 402 204 698',
  phoneHref: 'tel:+358402204698',
  location: 'Finland',
  businessId: '2772375-1',
};

export interface ChannelLink {
  id: string;
  name: string;
  handle: string;
  href: string;
  pillar: 'academic' | 'creator' | 'lab';
  role: string;
  status: 'Active' | 'Launching' | 'Planned';
}

export const CHANNELS: ChannelLink[] = [
  {
    id: 'linkedin-personal',
    name: 'LinkedIn',
    handle: 'Martti Ahtola',
    href: 'https://www.linkedin.com/company/ahtola-consulting', // TODO: Replace with personal LinkedIn profile URL
    pillar: 'academic',
    role: 'Primary network for published medical journal work, research takeaways, and cross-disciplinary notes.',
    status: 'Active',
  },
  {
    id: 'medium',
    name: 'Medium',
    handle: '@marttiahtola',
    href: 'https://marttiahtola.medium.com',
    pillar: 'academic',
    role: 'Long-form essays and syndicated summaries imported with canonical links back to this site.',
    status: 'Active',
  },
  {
    id: 'orcid',
    name: 'ORCID',
    handle: 'Academic Record',
    href: 'https://orcid.org', // TODO: Replace with your ORCID iD URL
    pillar: 'academic',
    role: 'Verified publication index for peer-reviewed medical journal articles and scholarly output.',
    status: 'Active',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    handle: '@MarttiAhtola',
    href: 'https://www.youtube.com/@MarttiAhtola',
    pillar: 'creator',
    role: 'Visual explainer videos narrated with my AI-cloned voice, covering published papers and technical builds.',
    status: 'Active',
  },
  {
    id: 'spotify',
    name: 'Spotify',
    handle: 'Martti Ahtola',
    href: 'https://creators.spotify.com', // TODO: Update with show URL once created
    pillar: 'creator',
    role: 'Audio and video explainer episodes on research, science communication, and personal systems.',
    status: 'Launching',
  },
  {
    id: 'github',
    name: 'GitHub',
    handle: '@marttiah',
    href: 'https://github.com/marttiah',
    pillar: 'lab',
    role: 'Open-source scripts, photo de-duplication and migration tools, and website source code.',
    status: 'Active',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: '@marttiahtola',
    href: 'https://www.tiktok.com', // TODO: Update with profile URL once created
    pillar: 'creator',
    role: 'Short 30 to 60 second research takeaways and photo-migration build-in-public status clips.',
    status: 'Planned',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@marttiahtola', // TODO: Update if keeping or renaming @ahtolaconsulting
    href: 'https://www.instagram.com/ahtolaconsulting/',
    pillar: 'creator',
    role: 'Visual snapshots from Finland and cross-posted vertical explainer clips.',
    status: 'Active',
  },
];
