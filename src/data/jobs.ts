export interface Job {
  id: string;
  title: string;
  type: string[];
  description: string;
  fullDescription: string;
  requirements: string[];
  pay: string;
  applyUrl: string;
  applyMethod?: 'url' | 'telegram';
  telegramHandle?: string;
  // New fields for detail pages
  tagline?: string;
  keyHighlights?: string[];
  responsibilities?: string[];
  dayInLife?: {
    title: string;
    activities: string[];
  }[];
  idealCandidate?: {
    traits: string[];
    notRightIf: string[];
  };
  compensation?: {
    base: string;
    perks: string[];
  };
}

export const jobs: Job[] = [
  {
    id: 'admission-mentor',
    title: 'Admission Mentor',
    type: ['Remote', 'Contract'],
    description: 'Guide groups of ~15 students through all aspects of university admissions — essays, strategy, interviews, scholarships.',
    fullDescription: 'Guide groups of ~15 students through all aspects of university admissions — essays, strategy, interviews, scholarships. Combines writing expertise with strategic planning. You\'ll help students craft compelling applications while providing strategic guidance on university selection and positioning.',
    requirements: [
      'Student at a top-20 university in the country of study',
      'Commit for 1 admission cycle or 1 year',
      'Strong writing skills and attention to detail',
      'Comfortable teaching and mentoring groups',
      'Excellent communication skills',
    ],
    pay: 'Discussed in interview',
    applyUrl: 'https://forms.clickup.com/9002212536/f/8c95q5r-19338/0QVR1TSV80N26UXV95',
    applyMethod: 'url',
    tagline: 'Guide the complete journey',
    keyHighlights: ['10+ hours/week', '~15 students per group', 'Fully remote'],
    responsibilities: [
      'Lead weekly group sessions with ~15 students, guiding them through the entire admission process',
      'Review and provide detailed feedback on personal statements and supplemental essays',
      'Help students develop compelling narratives that showcase their unique stories',
      'Conduct mock interviews and provide strategic advice on university selection',
      'Track student progress and ensure deadlines are met',
      'Collaborate with other mentors to share best practices',
    ],
    dayInLife: [
      {
        title: 'Group Sessions',
        activities: ['Host 2-3 video calls with student groups', 'Cover essay brainstorming, application strategy, or interview prep'],
      },
      {
        title: 'Essay Reviews',
        activities: ['Review 5-8 essay drafts with detailed feedback', 'Focus on narrative, structure, and authenticity'],
      },
      {
        title: 'Student Support',
        activities: ['Answer questions via chat', 'Provide quick feedback on revisions', 'Share resources and tips'],
      },
      {
        title: 'Team Collaboration',
        activities: ['Weekly sync with other mentors', 'Share insights on student progress', 'Discuss challenging cases'],
      },
    ],
    idealCandidate: {
      traits: [
        'You genuinely enjoy helping others succeed',
        'You\'re patient and encouraging, even through multiple revision rounds',
        'You can explain complex concepts in simple terms',
        'You\'re organized and can manage multiple students',
        'You remember your own application journey and want to pay it forward',
      ],
      notRightIf: [
        'You prefer working alone rather than in groups',
        'You find it frustrating to explain things multiple times',
        'You\'re not comfortable giving constructive criticism',
        'You can\'t commit to consistent weekly hours',
      ],
    },
    compensation: {
      base: 'Discussed in interview',
      perks: [
        'Flexible schedule — work when it suits you',
        'Performance bonuses for student success',
        'Free training and professional development',
        'Work with a team of peers from top universities',
        'Build your mentoring and leadership skills',
      ],
    },
  },
  {
    id: 'strategic-mentor',
    title: 'Strategic Mentor',
    type: ['Remote', 'Contract'],
    description: 'Help students build university shortlists, create application timelines, advise on test prep, and position extracurriculars effectively.',
    fullDescription: 'Help students build university shortlists, create application timelines, advise on test prep, research scholarships, and position extracurriculars effectively. You\'ll be the strategic brain behind students\' application journeys, ensuring they make informed decisions at every step.',
    requirements: [
      'Student at a top-20 university in the country of study',
      'Commit for 1 admission cycle or 1 year',
      'Deep knowledge of admission requirements across US, UK, EU, and Asia',
      'Strong analytical and organizational skills',
      'Experience with scholarship applications is a plus',
    ],
    pay: 'Hourly (discussed in interview)',
    applyUrl: 'https://forms.clickup.com/9002212536/f/8c95q5r-19338/0QVR1TSV80N26UXV95',
    applyMethod: 'url',
    tagline: 'The strategic mind behind every acceptance',
    keyHighlights: ['Flexible hours', 'Strategy focused', 'Fully remote'],
    responsibilities: [
      'Research and recommend universities based on student profiles, interests, and goals',
      'Create comprehensive application timelines with key deadlines',
      'Advise on standardized test preparation strategies (SAT, ACT, IELTS, TOEFL)',
      'Help students position their extracurriculars and achievements effectively',
      'Research scholarship opportunities and guide application strategies',
      'Provide data-driven insights on admission chances and competitive positioning',
    ],
    dayInLife: [
      {
        title: 'Research & Analysis',
        activities: ['Deep-dive into university requirements and trends', 'Analyze admission statistics and success factors'],
      },
      {
        title: 'Student Consultations',
        activities: ['One-on-one strategy sessions', 'Review student profiles and recommend improvements'],
      },
      {
        title: 'Planning',
        activities: ['Build personalized application timelines', 'Set milestones and track progress'],
      },
      {
        title: 'Scholarship Research',
        activities: ['Identify scholarship opportunities', 'Guide students through application requirements'],
      },
    ],
    idealCandidate: {
      traits: [
        'You love research and finding the perfect fit',
        'You\'re analytical and data-driven in your approach',
        'You stay updated on admission trends and requirements',
        'You can see the big picture while managing details',
        'You enjoy solving complex puzzles (like matching students to universities)',
      ],
      notRightIf: [
        'You prefer creative work over analytical tasks',
        'You\'re not interested in keeping up with changing admission policies',
        'You find spreadsheets and timelines boring',
        'You\'d rather focus on writing than strategy',
      ],
    },
    compensation: {
      base: 'Discussed in interview',
      perks: [
        'Flexible schedule — work when it suits you',
        'Access to premium research tools and databases',
        'Free training on admission trends and strategies',
        'Collaborate with a global team of experts',
        'Build expertise in international education consulting',
      ],
    },
  },
  {
    id: 'essay-mentor',
    title: 'Essay Mentor',
    type: ['Remote', 'Contract'],
    description: 'Guide students through personal statement and supplemental essay writing. Help them find their authentic voice and craft compelling narratives.',
    fullDescription: 'Guide students through personal statement and supplemental essay writing. Help them find their authentic voice and craft compelling narratives that stand out to admissions committees. You\'ll work closely with students through multiple revision rounds to polish their essays to perfection.',
    requirements: [
      'Student at a top-20 university in the country of study',
      'Commit for 1 admission cycle or 1 year',
      'Excellent writing skills with proven track record',
      'Patience for the revision process',
      'Ability to give constructive, encouraging feedback',
      'Experience with Common App, UCAS, or similar platforms',
    ],
    pay: 'Hourly (discussed in interview)',
    applyUrl: 'https://forms.clickup.com/9002212536/f/8c95q5r-19338/0QVR1TSV80N26UXV95',
    applyMethod: 'url',
    tagline: 'Help students find their voice',
    keyHighlights: ['Flexible hours', 'Writing focused', 'Fully remote'],
    responsibilities: [
      'Guide students through brainstorming to find compelling essay topics',
      'Provide detailed feedback on personal statements and supplemental essays',
      'Help students develop their authentic voice and narrative',
      'Work through multiple revision rounds until essays shine',
      'Advise on word choice, structure, and storytelling techniques',
      'Ensure essays are tailored to each university\'s values and prompts',
    ],
    dayInLife: [
      {
        title: 'Brainstorming Sessions',
        activities: ['Help students discover meaningful stories', 'Explore different angles and approaches'],
      },
      {
        title: 'Essay Reviews',
        activities: ['Read and annotate essay drafts', 'Provide detailed written feedback on structure, voice, and content'],
      },
      {
        title: 'Revision Calls',
        activities: ['Discuss feedback with students', 'Guide them through rewrites and improvements'],
      },
      {
        title: 'Final Polish',
        activities: ['Line-by-line editing for clarity and impact', 'Ensure essays meet word limits and requirements'],
      },
    ],
    idealCandidate: {
      traits: [
        'You\'re passionate about writing and storytelling',
        'You can identify what makes each student unique',
        'You give feedback that\'s honest yet encouraging',
        'You have patience for multiple revision rounds',
        'You remember the stress of essay writing and want to help others',
      ],
      notRightIf: [
        'You prefer strategy over writing',
        'You find it tedious to read the same essay multiple times',
        'You struggle to give constructive criticism kindly',
        'You want to write the essays yourself (we help students find their voice)',
      ],
    },
    compensation: {
      base: 'Discussed in interview',
      perks: [
        'Flexible schedule — work when it suits you',
        'Improve your own writing and editing skills',
        'Free training on essay coaching techniques',
        'Work with motivated, ambitious students',
        'See the direct impact of your work in acceptance letters',
      ],
    },
  },
  {
    id: 'academic-recruiter',
    title: 'Academic Recruiter',
    type: ['Remote', 'Contract'],
    description: 'Own full-cycle recruiting — source, screen, interview, hire, and train new mentors. Be the gatekeeper for quality.',
    fullDescription: 'Own full-cycle recruiting — source, screen, interview, hire, and train new mentors. Be the gatekeeper for quality at UNLOCK Admissions. You\'ll ensure we continue to attract and retain the best mentors from top universities worldwide.',
    requirements: [
      'Strong communication and organizational skills',
      'Comfortable conducting video interviews',
      'Available 8-10 hours per week',
      'Detail-oriented with good judgment',
      'Experience in recruiting or HR is a plus',
    ],
    pay: 'Hourly (discussed in interview)',
    applyUrl: 'https://t.me/jurat1',
    applyMethod: 'telegram',
    telegramHandle: '@jurat1',
  },
];

export function getJobById(id: string): Job | undefined {
  return jobs.find(job => job.id === id);
}

export function getMentorJobs(): Job[] {
  return jobs.filter(job => job.id.includes('mentor'));
}

export function getOtherJobs(currentJobId: string): Job[] {
  return jobs.filter(job => job.id !== currentJobId && job.id.includes('mentor'));
}

export const generateJobSchema = (job: Job) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: job.fullDescription,
    datePosted: new Date().toISOString().split('T')[0],
    employmentType: job.type.includes('Freelance') ? 'CONTRACTOR' : 'PART_TIME',
    hiringOrganization: {
      '@type': 'Organization',
      name: 'UNLOCK Admissions',
      sameAs: 'https://unlockadmissions.uz',
      logo: 'https://unlockadmissions.uz/logo.png',
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Tashkent',
        addressCountry: 'UZ',
      },
    },
    jobLocationType: 'TELECOMMUTE',
    applicantLocationRequirements: {
      '@type': 'Country',
      name: 'Worldwide',
    },
  };
};
