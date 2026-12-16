export interface SkillItem {
  id: string;
  index: string;
  title: string;
  category: 'technical' | 'seo';
  categoryLabel: string;
  summary: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  metadata: string[];
  summary: string;
  highlights: string[];
  imageSrc?: string;
  imageAlt: string;
  visualType: 'photo' | 'handwash-ui';
}

export interface ContactChannel {
  id: string;
  label: string;
  value: string;
  isPlaceholder: boolean;
  actionLabel: string;
}

export const PERSONAL_INFO = {
  name: 'Sahal Kareem',
  profession: 'AI Student and SEO Specialist',
  field: 'Artificial Intelligence',
  university: 'Abasyn University',
  degree: 'Bachelor of Science in Artificial Intelligence (BS AI)',
  shortDegree: 'BS Artificial Intelligence',
  semester: '5th Semester',
  expectedGraduation: '2028',
  submittedTo: 'Sir Ehsan Ullah',
} as const;

export const ABOUT_ME = {
  lead: 'I am an Artificial Intelligence student at Abasyn University with a strong interest in AI technologies, practical academic projects, and Search Engine Optimization (SEO).',
  body: 'Currently in the 5th semester of my Bachelor of Science in Artificial Intelligence, I focus on bridging foundational classroom concepts with hands-on technical work and digital visibility strategies. Through academic coursework, sensor-based prototyping, and inter-university project presentations, I am continuously strengthening my technical capability and structured problem-solving skills.',
} as const;

export const SKILLS: SkillItem[] = [
  {
    id: 'ai',
    index: '01.',
    title: 'Artificial Intelligence',
    category: 'technical',
    categoryLabel: 'Core Discipline',
    summary: 'Academic study of intelligent systems, foundational algorithms, and real-world AI concepts.',
  },
  {
    id: 'seo',
    index: '02.',
    title: 'Search Engine Optimization (SEO)',
    category: 'seo',
    categoryLabel: 'Digital Practice',
    summary: 'Structuring web content, technical clarity, and search visibility practices for digital platforms.',
  },
  {
    id: 'python',
    index: '03.',
    title: 'Python Programming',
    category: 'technical',
    categoryLabel: 'Programming',
    summary: 'Writing clean, logical Python code for academic exercises, scripting, and AI coursework.',
  },
  {
    id: 'ai-tools',
    index: '04.',
    title: 'AI Tools and Applications',
    category: 'technical',
    categoryLabel: 'Applied Workflows',
    summary: 'Exploring modern AI software and practical applications to support research and productivity.',
  },
  {
    id: 'problem-solving',
    index: '05.',
    title: 'Problem Solving',
    category: 'technical',
    categoryLabel: 'Analytical Skill',
    summary: 'Breaking down technical and practical challenges into clear, testable engineering steps.',
  },
  {
    id: 'digital-marketing',
    index: '06.',
    title: 'Digital Marketing',
    category: 'seo',
    categoryLabel: 'Digital Growth',
    summary: 'Understanding audience reach, organic visibility, and effective online communication.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'train-detection',
    index: '01.',
    title: 'Train Detection and Railway Safety Model',
    metadata: ['Arduino', 'Sensors', 'Automation'],
    summary:
      'An Arduino-based railway safety prototype designed to detect an approaching train using sensors and trigger an automated warning alarm.',
    highlights: [
      'Developed an Arduino-based train detection model.',
      'Used sensors to detect an approaching train reliably.',
      'Triggered an audible and visual alarm when a train was detected.',
      'Demonstrated the practical application of sensors and automation in safety systems.',
    ],
    imageSrc: '/src/assets/images/project_train_safety_arduino_1797402254791.jpg',
    imageAlt: 'Arduino microcontroller connected to ultrasonic sensor and model railway warning signal',
    visualType: 'photo',
  },
  {
    id: 'handwash-reminder',
    index: '02.',
    title: 'Handwash Reminder Application',
    metadata: ['Application', '12 Universities', '2nd Position'],
    summary:
      'A practical hygiene-focused reminder application presented at a 12-university competition, earning 2nd position.',
    highlights: [
      'Participated in an inter-university competition involving 12 universities.',
      'Presented the Handwash Reminder Application concept and workflow.',
      'Achieved 2nd position in the competition.',
    ],
    imageAlt: 'Handwash Reminder Application interface preview showing scheduled hygiene prompts',
    visualType: 'handwash-ui',
  },
];

export const ACHIEVEMENT = {
  position: '2nd Position',
  title: 'Inter-University Competition Award',
  project: 'Handwash Reminder Application',
  participants: '12 Universities',
  description:
    'Participated in a competitive showcase alongside teams from 12 universities, presenting the Handwash Reminder Application and securing 2nd position.',
} as const;

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'email',
    label: 'Email Address (Placeholder)',
    value: 'your.email@example.com',
    isPlaceholder: true,
    actionLabel: 'Copy Placeholder',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn Profile (Placeholder)',
    value: 'linkedin.com/in/your-profile',
    isPlaceholder: true,
    actionLabel: 'Copy Placeholder',
  },
  {
    id: 'github',
    label: 'GitHub Profile (Placeholder)',
    value: 'github.com/your-username',
    isPlaceholder: true,
    actionLabel: 'Copy Placeholder',
  },
  {
    id: 'portfolio-link',
    label: 'Additional Social Link (Placeholder)',
    value: 'x.com/your-handle',
    isPlaceholder: true,
    actionLabel: 'Copy Placeholder',
  },
];
