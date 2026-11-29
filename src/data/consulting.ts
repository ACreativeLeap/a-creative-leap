export const consulting = {
  intro: "Every project starts with listening. We learn what's already working, bring the right people to the table, and build solutions together.",
  services: [
    { name: 'Program Development', description: 'From first idea to launch: goals, structure, staffing, and the details that make a program run.' },
    { name: 'Curriculum Design', description: 'Engaging, creative lessons and activities your facilitators can actually use, built around how people learn.' },
    { name: 'Data & Evaluation Systems', description: 'Simple, useful ways to track your impact, so you can tell your story to funders, boards, and your community.' },
    { name: 'Creative Facilitation', description: 'Retreats, planning sessions, and community conversations that use art, movement, and play to get people talking and thinking.' },
    { name: 'Trauma-Informed Training', description: 'Practical, regulation-centered training for staff and volunteers. See example trainings below.' },
    { name: 'Design Your Own', description: "Tell us what your team needs, and we'll shape a project with you.", href: '/lets-talk' },
  ],
  trainingsIntro: 'Our trainings give staff and volunteers practical, creative tools for stress, regulation, and connection. Every session is hands-on, and each one can be shaped to fit your team, setting, and schedule.',
  trainings: [
    { name: 'Rooted & Reaching', who: 'Teams supporting children, youth, and families', leaveWith: 'A clear picture of how stress affects the brain and body, plus creative regulation tools for themselves and the people they serve' },
    { name: 'Beyond the Behavior', who: 'Educators, youth workers, and caregivers', leaveWith: 'Ways to look past challenging behavior to the need underneath, and respond with regulation first' },
    { name: 'Trauma-Informed Basics', who: 'Staff, volunteers, and boards new to trauma-informed care', leaveWith: 'A shared foundation: what trauma and ACEs are, how they shape behavior, and simple everyday ways to build safety, trust, and connection' },
  ],
  formats: 'In person or live virtual.',
  customLine: "Don't see what you need? We also build custom trainings around your goals.",
  projects: [
    {
      org: "Paws for Youth (formerly Gabriel's Angels)",
      summary: 'Three years refining programs: a needs assessment, curriculum, theory of change, and evaluation system.',
      story: [
        "We partnered with Paws for Youth (formerly Gabriel's Angels) for three years to refine their programs. The organization was at a pivot point: they knew their work was transformational and needed a way to articulate and demonstrate it. They needed a clear picture of what their community needed, confidence that their programs were meeting those needs, and a way to measure their intended outcomes. Working alongside staff, board, and volunteers, we created:",
        '1. a needs assessment\n2. program curriculum\n3. a theory of change\n4. an overhauled program evaluation system',
        'The result is a clear program model that meets community needs, well-articulated outcomes, and practical tools for measuring them.',
      ].join('\n\n'),
      photo: 'Paws for Youth facilitation.jpg',
    },
    {
      org: 'Desert Foothills Library',
      photo: 'dfl-logo.webp', // TODO: swap for Jessica's DFL slide image when it arrives (see CONTENT-TODO.md)
      summary: 'Turning program and community data into clear findings the library can share with funders and the board.',
      story: [
        'Desert Foothills Library wanted to know more about the community programs it offered. Its questions included: Which programs are the most consistently attended? Which rooms are used the most? Which rentals bring in the most income? The library was already collecting information about its programs and community, but it needed a way to understand what that information was saying and share it with confidence. We worked with library leadership to:',
        '1. define the questions the library most wanted answered\n2. analyze its program and community data against those questions\n3. deliver clear findings and recommendations the team can share with funders and the board',
        'The result is a clear picture of which programs, rooms, and rentals serve the community best, and a stronger foundation for planning and funding conversations.',
      ].join('\n\n'),
    },
    {
      org: 'Arizona Center for Afterschool Excellence (AZCASE)',
      summary: 'The first out-of-school time state accreditation in the country, now held by more than 100 sites.',
      story: [
        'Out-of-school time (OST) providers across Arizona were offering quality programs for youth and asking: How can we be recognized for our outstanding work? As the statewide organization for afterschool programs, AZCASE responded by creating the first OST state accreditation in the country. We conducted national research and partnered with stakeholders across the state to design the Pathway to Accreditation, a supportive accreditation system for Arizona OST programs. It is now held by more than 100 sites statewide.',
        'Several years later, we partnered with a new group of OST practitioners to build the AZ School-Age Credential, a validated process for recognizing the skills, knowledge, and competencies of Arizona OST educators.',
      ].join('\n\n'),
      photo: 'AZCASE convening.jpg',
    },
    {
      org: 'AZ ACEs Consortium',
      summary: 'A youth curriculum on stress and resilience, built with students and used to train more than 1,000 young people.',
      story: 'The AZ ACEs Consortium wanted young people to have a way to understand stress and build resilience. As part of the Resilience Empowerment Project, we partnered with a group of students from Shadow Mountain High School to create a curriculum for youth. It uses creative, hands-on activities to build understanding of stress, regulation, and resilience in age-appropriate ways. The curriculum has been used to train more than 1,000 students ages 12–18, and more than 25 adults have been trained to facilitate it.',
      photo: 'AZ ACES Resilience Empowerment Project.jpg',
    },
  ] as { org: string; summary: string; story: string; photo?: string }[],
};
