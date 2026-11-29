import { site } from './site';

export const shop = {
  tees: {
    headline: 'Wear the Message',
    copy: 'Every shirt carries a small reminder of what we teach: that safety, connection, and kindness change lives. Wear one to a training, a classroom, or the grocery store, and watch the conversations start.',
  },
  downloads: {
    headline: 'Take-Home Tools',
    copy: 'Practical, creative resources for educators, youth workers, and helping professionals. Download them today and use them with your group tomorrow.',
  },
  products: [
    { line: 'tees', title: 'Regulate And Listen T-shirt', line1: 'A lightweight crewneck with a playful nod to early ’90s hip-hop.', image: 'regulate.jpg', url: new URL('product/25375906', site.printify).href },
    { line: 'tees', title: 'Connect Before You Correct', line1: 'A breathable tee with a bright green brushstroke graphic.', image: 'connect.jpg', url: new URL('product/25375449', site.printify).href },
    { line: 'tees', title: 'Regulated Adults Regulate Children', line1: 'A design by Autumn, with proceeds supporting her future.', image: 'adults.jpg', url: new URL('product/25372200', site.printify).href },
    { line: 'downloads', title: 'Creative Arts Facilitator Kit', line1: 'Three ready-to-lead art activities and a best practices guide for making art in groups.', image: 'facilitator-kit.jpg', url: 'https://www.etsy.com/listing/4615876585/creative-arts-facilitator-kit-trauma' },
    { line: 'downloads', title: 'Mental Health Support Plan', line1: 'A printable worksheet for teens and adults to identify warning signs, coping strategies, and people to reach out to.', image: 'support-plan.jpg', url: 'https://www.etsy.com/listing/4619477990/mental-health-support-plan-printable' },
  ],
  licenseLine: 'Using this with a whole team or organization? Contact Jessica about an organization license.',
};
