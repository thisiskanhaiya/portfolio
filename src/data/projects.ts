export type ProjectStatus = 'Professional' | 'Personal' | 'Exploring'

export interface Project {
  title: string
  summary: string
  tech: string[]
  status: ProjectStatus
  githubUrl: string
  demoUrl: string
}

export const projects: Project[] = [
  {
    title: 'QA Agent Hub',
    summary:
      'Published AI agents built to automate and support QA workflows. Hire a ready-made agent for testing, analysis or project assistance.',
    tech: ['AI Agents', 'Automation', 'QA', 'LLM'],
    status: 'Personal',
    githubUrl: 'https://github.com/thisiskanhaiya/qa-agent-hub',
    demoUrl: 'https://qa-agent-hub.vercel.app/',
  },
  {
    title: 'Finacle Clone',
    summary:
      'A clone of the Finacle banking application with automated banking flows, recreated for hands-on practice and quality engineering.',
    tech: ['Banking', 'Automation', 'UI flows', 'BFSI'],
    status: 'Personal',
    githubUrl: 'https://github.com/thisiskanhaiya/FinacleClone',
    demoUrl: 'https://finacleclone-vert.vercel.app/',
  },
  {
    title: 'GasTrack Pro',
    summary:
      'An open-source enterprise testing and development project covering a manager dashboard and end-to-end application flows.',
    tech: ['Enterprise', 'Testing', 'Development', 'Dashboard'],
    status: 'Personal',
    githubUrl: '',
    demoUrl: 'https://gas-track-pro-flax.vercel.app/manager/dashboard',
  },
  {
    title: 'Premium Finance Automation',
    summary:
      'Quality engineering across loan creation, applicant onboarding and premium finance workflows.',
    tech: ['Selenium', 'Java', 'Playwright API', 'BFSI'],
    status: 'Professional',
    githubUrl: '',
    demoUrl: '',
  },
  {
    title: 'Enterprise Tosca Automation',
    summary:
      'Enterprise automation pack preparation, execution and maintenance with Tricentis Tosca.',
    tech: ['Tricentis Tosca', 'Test automation'],
    status: 'Professional',
    githubUrl: '',
    demoUrl: '',
  },
  {
    title: 'Selenium Framework',
    summary: 'A personal framework project exploring maintainable UI automation patterns.',
    tech: ['Selenium', 'Java', 'TestNG', 'Page Object Model'],
    status: 'Personal',
    githubUrl: '',
    demoUrl: '',
  },
  {
    title: 'Playwright API Framework',
    summary: 'Exploring API automation and validation with Playwright.',
    tech: ['Playwright API', 'TypeScript'],
    status: 'Exploring',
    githubUrl: '',
    demoUrl: '',
  },
  {
    title: 'Selenium to Playwright',
    summary: 'Exploring modern automation architecture and a path from Selenium to Playwright.',
    tech: ['Selenium', 'Playwright', 'Java', 'TypeScript'],
    status: 'Exploring',
    githubUrl: '',
    demoUrl: '',
  },
]
