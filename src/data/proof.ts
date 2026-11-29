export const proof = {
  collaborators: [
    { name: 'Disney', logo: '/collaborators/disney.svg' },
    { name: 'Paws for Youth', logo: '/collaborators/paws.png' },
    { name: 'ICAN', logo: '/collaborators/ican.png' },
    { name: 'Desert Foothills Library', logo: '/collaborators/desert-foothills-library.webp' },
    { name: 'AZ ACEs Consortium', logo: '/collaborators/aces-consortium.png' },
    { name: 'AZ Center for Afterschool Excellence', logo: '/collaborators/azcase.png' },
  ] as { name: string; logo?: string }[],
  testimonials: [] as { quote: string; name: string; title: string; org: string }[],
  podcasts: [
    {
      show: 'The Unvarnished Edit',
      episode: 'Season 2, Episode 16',
      description: 'Jessica joins Angie and Jaelene to talk about childlike joy, creative practice, and finding small moments of delight.',
      summary: `In season two, episode sixteen of The Unvarnished Edit, Angie and Jaelene welcome their first guest, Jessica Flowers, for the second episode in their joy arc, focusing on capturing childlike joy through creativity and "microdosing" delight. They discuss how joy can feel difficult or unsafe after adversity, how messages about being serious or inconspicuous can dampen playfulness, and how adults may lack a "window of tolerance" for big joy. Jessica shares her background in musical theater, 15 years with Free Arts/Art Heals of Arizona, and her current work supporting youth-serving nonprofits, describing creativity as both coping tool and practice. The group explores priming for joy with small moments like scavenger-hunt walks, art projects, and playful puppets, and they reflect on discomfort with others' excitement and unintentionally tamping it down.`,
      url: 'https://youtu.be/J_JOy3sgH08',
      cover: 'the-unvarnished-edit-cover.jpg',
    },
  ],
};
