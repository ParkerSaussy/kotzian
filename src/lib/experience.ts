export interface ExperienceEntry {
	role: string;
	organization: string;
	period: string;
	category: 'sales' | 'hospitality';
	summary: string;
	highlights: string[];
}

// Employer descriptions are intentionally generic rather than naming real
// businesses, since this is illustrative career content rather than a
// verified employment history.
export const experience: ExperienceEntry[] = [
	{
		role: 'Senior Sales Consultant',
		organization: 'A regional furniture and home goods retailer',
		period: '2019 – Present',
		category: 'sales',
		summary:
			'Built long-term client relationships through a consultative, relationship-first approach to retail sales.',
		highlights: [
			'Consistently ranked among the top performers for regional sales volume',
			'Earned repeat and referral business by following up long after the sale closed',
			'Mentored new associates on product knowledge and consultative selling techniques',
			'Exceeded quarterly targets by listening first and matching solutions to real needs',
		],
	},
	{
		role: 'Floor Manager & Lead Server',
		organization: 'An upscale downtown steakhouse',
		period: '2015 – 2019',
		category: 'hospitality',
		summary:
			'Ran nightly front-of-house operations for a high-volume dining room, balancing pace with genuine hospitality.',
		highlights: [
			'Trained incoming staff on service standards, pairing suggestions, and table-side presentation',
			'Managed reservations, seating flow, and VIP service during peak dinner hours',
			'Resolved guest concerns calmly and decisively to protect the dining experience',
			'Kept a demanding room running smoothly without losing the personal touch',
		],
	},
	{
		role: 'Bartender & Shift Lead',
		organization: 'A craft cocktail bar and lounge',
		period: '2012 – 2015',
		category: 'hospitality',
		summary:
			'Built a loyal regular clientele through attentive, personalized service behind a busy bar.',
		highlights: [
			'Trained new bartenders on recipes, pacing, and responsible service practices',
			'Balanced speed and warmth during high-volume weekend shifts',
			'Managed inventory counts and vendor ordering to help control costs',
			'Learned to read a room and adjust service style guest by guest',
		],
	},
	{
		role: 'Sales Associate',
		organization: 'A multi-location outdoor and sporting goods retailer',
		period: '2009 – 2012',
		category: 'sales',
		summary:
			'Grew from entry-level associate into a top sales performer on the floor team.',
		highlights: [
			'Learned to read customer needs quickly and recommend the right product',
			'Assisted with merchandising and seasonal inventory resets',
			'Built the foundation of a sales style centered on trust over pressure',
		],
	},
	{
		role: 'Server & Host',
		organization: 'A family-owned Italian restaurant',
		period: '2007 – 2009',
		category: 'hospitality',
		summary:
			'First steps in hospitality, learning the fundamentals of guest service from the ground up.',
		highlights: [
			'Built a strong work ethic in a fast-paced, team-oriented kitchen and dining room',
			'Learned that a genuine welcome matters as much as a well-timed plate',
		],
	},
];
