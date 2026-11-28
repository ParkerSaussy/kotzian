export interface SkillGroup {
	label: string;
	icon: 'handshake' | 'glass' | 'compass' | 'heart';
	items: string[];
}

export const skillGroups: SkillGroup[] = [
	{
		label: 'Sales & Client Relations',
		icon: 'handshake',
		items: [
			'Consultative Selling',
			'Relationship Building',
			'Upselling & Cross-Selling',
			'Closing Techniques',
			'Lead Follow-Up',
			'Repeat & Referral Business',
		],
	},
	{
		label: 'Guest Service & Hospitality',
		icon: 'glass',
		items: [
			'Fine Dining Service',
			'Bartending & Beverage Pairing',
			'Reservations & Seating Flow',
			'Conflict Resolution',
			'VIP & Private Events',
			'Reading the Room',
		],
	},
	{
		label: 'Leadership & Operations',
		icon: 'compass',
		items: [
			'Staff Training & Onboarding',
			'Shift Scheduling',
			'Inventory & Vendor Management',
			'Cost Control',
			'POS Systems',
			'Team Motivation',
		],
	},
	{
		label: 'Personal Strengths',
		icon: 'heart',
		items: [
			'Active Listening',
			'Adaptability Under Pressure',
			'Multitasking',
			'Positive Attitude',
			'Problem Solving',
			'Reliability',
		],
	},
];
