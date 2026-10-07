export type Activity = { title: string; description: string; icon: string; category: string };

export const activities: Activity[] = [
  { title: 'Music room practice', description: 'Reserve an available room slot to plan personal or group practice time.', icon: '◷', category: 'Practice' },
  { title: 'Performance registration', description: 'Put forward a solo or group performance when registration is opened by the club.', icon: '♪', category: 'Performance' },
  { title: 'Volunteer participation', description: 'Apply to help support the club’s activities and community.', icon: '◎', category: 'Community' },
];
