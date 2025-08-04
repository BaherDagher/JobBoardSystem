export const mockJobs = [
    {
        id: '1',
        title: 'Frontend Developer',
        company: 'TechCorp Inc.',
        location: 'New York, NY',
        type: 'Full-time',
        salary: '$80,000 - $120,000',
        description:
            'We are looking for a skilled Frontend Developer to join our dynamic team. You will be responsible for building user-facing features using modern web technologies.',
        requirements: [
            '3+ years of React experience',
            'Strong knowledge of TypeScript',
            'Experience with modern CSS frameworks',
            'Understanding of responsive design principles'
        ],
        benefits: [
            'Health insurance',
            'Remote work options',
            'Professional development budget',
            '401k matching'
        ],
        postedDate: '2024-01-15',
        deadline: '2024-02-15',
        status: 'active'
    },
    {
        id: '2',
        title: 'Full Stack Engineer',
        company: 'StartupXYZ',
        location: 'San Francisco, CA',
        type: 'Full-time',
        salary: '$90,000 - $140,000',
        description:
            'Join our fast-growing startup as a Full Stack Engineer. You will work on both frontend and backend systems to deliver amazing user experiences.',
        requirements: [
            '5+ years of full-stack development',
            'Experience with Node.js and React',
            'Database design knowledge',
            'API development experience'
        ],
        benefits: ['Equity package', 'Flexible hours', 'Unlimited PTO', 'Office snacks'],
        postedDate: '2024-01-20',
        deadline: '2024-02-20',
        status: 'active'
    },
    {
        id: '3',
        title: 'UX Designer',
        company: 'Design Studio',
        location: 'Remote',
        type: 'Contract',
        salary: '$60 - $80/hour',
        description:
            'We need a talented UX Designer to help us create intuitive and beautiful user experiences for our client projects.',
        requirements: [
            'Strong portfolio in UX/UI design',
            'Proficiency in Figma and Adobe Creative Suite',
            'User research experience',
            'Prototyping skills'
        ],
        benefits: ['Flexible schedule', 'Remote work', 'Project bonuses', 'Creative freedom'],
        postedDate: '2024-01-10',
        deadline: '2024-02-10',
        status: 'active'
    },
    {
        id: '4',
        title: 'Backend Developer',
        company: 'DataFlow Systems',
        location: 'Austin, TX',
        type: 'Full-time',
        salary: '$75,000 - $110,000',
        description:
            'Looking for a Backend Developer to build scalable server-side applications and APIs for our data processing platform.',
        requirements: [
            'Strong Python or Java skills',
            'Database optimization experience',
            'API design expertise',
            'Cloud platform knowledge (AWS/Azure)'
        ],
        benefits: [
            'Health & dental insurance',
            'Retirement plan',
            'Learning stipend',
            'Gym membership'
        ],
        postedDate: '2024-01-05',
        deadline: '2024-02-05',
        status: 'active'
    }
];

export const mockApplications = [
    {
        id: 'app1',
        jobId: '1',
        jobTitle: 'Frontend Developer',
        company: 'TechCorp Inc.',
        applicantName: 'John Smith',
        applicantEmail: 'john.smith@email.com',
        resume:
            'Experienced Frontend Developer with 4 years of React development. Led multiple projects using TypeScript and modern CSS frameworks...',
        coverLetter:
            'I am excited to apply for the Frontend Developer position at TechCorp Inc. My experience with React and TypeScript makes me a perfect fit...',
        appliedDate: '2024-01-16',
        status: 'pending'
    },
    {
        id: 'app2',
        jobId: '1',
        jobTitle: 'Frontend Developer',
        company: 'TechCorp Inc.',
        applicantName: 'Sarah Johnson',
        applicantEmail: 'sarah.j@email.com',
        resume:
            'Frontend Developer with strong background in React, Vue.js, and responsive design. 5 years of experience in web development...',
        coverLetter:
            'Dear Hiring Manager, I would love to contribute to TechCorp Inc. as a Frontend Developer. My skills in React and TypeScript...',
        appliedDate: '2024-01-18',
        status: 'reviewed'
    },
    {
        id: 'app3',
        jobId: '2',
        jobTitle: 'Full Stack Engineer',
        company: 'StartupXYZ',
        applicantName: 'Michael Brown',
        applicantEmail: 'mike.brown@email.com',
        resume:
            'Full Stack Engineer with 6 years of experience in Node.js, React, and database design. Built scalable applications for various startups...',
        coverLetter:
            'I am thrilled about the opportunity to join StartupXYZ as a Full Stack Engineer. My experience with startup environments...',
        appliedDate: '2024-01-22',
        status: 'accepted'
    }
];

export const mockJobSeekers = [
    {
        id: 'user1',
        name: 'John Smith',
        email: 'john.smith@email.com',
        phone: '+1 (555) 123-4567',
        location: 'New York, NY',
        skills: ['React', 'TypeScript', 'CSS', 'HTML', 'JavaScript'],
        experience: '4 years',
        joinedDate: '2024-01-01'
    },
    {
        id: 'user2',
        name: 'Sarah Johnson',
        email: 'sarah.j@email.com',
        phone: '+1 (555) 234-5678',
        location: 'Los Angeles, CA',
        skills: ['React', 'Vue.js', 'SCSS', 'Responsive Design', 'Git'],
        experience: '5 years',
        joinedDate: '2024-01-05'
    },
    {
        id: 'user3',
        name: 'Michael Brown',
        email: 'mike.brown@email.com',
        phone: '+1 (555) 345-6789',
        location: 'Chicago, IL',
        skills: ['Node.js', 'React', 'MongoDB', 'PostgreSQL', 'Docker'],
        experience: '6 years',
        joinedDate: '2024-01-03'
    }
];

export const mockDashboardStats = {
    totalJobs: 4,
    activeJobs: 4,
    totalApplications: 3,
    pendingApplications: 1,
    totalJobSeekers: 3
};