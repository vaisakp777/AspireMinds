// Add future events to this list. The newest upcoming event is featured
// on the home page and at the top of the Events page.
export const EVENTS = [
  {
    slug: 'womens-emotional-wellness-workshop',
    title: "Women's Emotional Wellness Workshop",
    tagline: 'Take a moment for yourself',
    summary:
      'A guided, small-group online workshop to help you understand your emotions, build confidence and find inner calm. Let\u2019s make this New Year a new beginning.',
    poster: '/images/events/womens-wellness-workshop.jpg',
    date: '2026-12-27',
    dateLabel: 'Saturday, 27 December 2026',
    time: '11:00 AM to 12:00 noon (IST)',
    start: '2026-12-27T11:00:00+05:30',
    platform: 'Google Meet (online)',
    fee: 299,
    originalFee: 1499,
    seats: 20,
    host: 'Smitha Gopan',
    hostTitle: 'Cognitive Hypnotic Coach',
    outcomes: ['Understand your emotions', 'Build confidence', 'Find inner calm'],
    feelings: ['Calm', 'Relaxed', 'Confident'],
    explore: [
      'Managing stress, anxiety and overthinking',
      'Finding your emotional triggers',
      'Building self-confidence and self-worth',
      'Balancing personal needs with family responsibilities',
      'Developing inner calm, positive thinking and emotional strength',
    ],
  },
];

export const getUpcomingEvents = (now = new Date()) =>
  EVENTS.filter((e) => new Date(e.start).getTime() + 2 * 3600e3 > now.getTime()).sort(
    (a, b) => new Date(a.start) - new Date(b.start),
  );

export const formatINR = (n) => `\u20B9${n.toLocaleString('en-IN')}`;
