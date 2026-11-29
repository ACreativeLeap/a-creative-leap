export const shop = {
  tees: {
    headline: 'Wear the Message',
    copy: 'Every shirt carries a small reminder of what we teach: that safety, connection, and kindness change lives. Wear one to a training, a classroom, or the grocery store, and watch the conversations start.',
  },
  downloads: {
    headline: 'Take-Home Tools',
    copy: 'Practical, creative resources for educators, youth workers, and helping professionals. Download them today and use them with your group tomorrow.',
  },
  // Curated in Task 7.
  products: [] as { line: 'tees' | 'downloads'; title: string; line1: string; image: string; url: string }[],
  licenseLine: 'Using this with a whole team or organization? Contact Jessica about an organization license.',
};
