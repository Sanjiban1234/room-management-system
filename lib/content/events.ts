export type ClubEvent = { title: string; description: string; date?: string; location?: string; href?: string };

// Static placeholder collections. Replace these with published Firestore content in a later phase.
export const upcomingEvents: ClubEvent[] = [];
export const pastEvents: ClubEvent[] = [];
