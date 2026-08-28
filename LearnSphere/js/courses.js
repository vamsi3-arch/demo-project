/* ============================================
   COURSES DATA & CATALOG MODULE
   ============================================ */

// 课程数据集
const CoursesData = [
  {
    id: 1,
    title: 'Complete Web Development Bootcamp',
    instructor: 'Sarah Chen',
    instructorAvatar: 'https://picsum.photos/seed/inst1/100/100.jpg',
    category: 'Web Development',
    difficulty: 'Beginner',
    price: 49.99,
    originalPrice: 89.99,
    rating: 4.8,
    reviewCount: 2450,
    students: 12500,
    duration: '42h 30m',
    lessonsCount: 285,
    image: 'https://picsum.photos/seed/webdev/400/250.jpg',
    description: 'Master HTML, CSS, JavaScript, React, Node.js, and more. Build 20+ real-world projects from scratch and become a full-stack web developer.',
    requirements: ['Basic computer literacy', 'A text editor (VS Code recommended)', 'Modern web browser'],
    whatYouLearn: ['Build 20+ real-world web projects', 'Master HTML5, CSS3, and modern JavaScript', 'Build responsive websites with Flexbox & Grid', 'Create dynamic web apps with React', 'Build REST APIs with Node.js & Express', 'Work with databases (MongoDB, PostgreSQL)'],
    lessons: [
      { title: 'Introduction to Web Development', duration: '12:30', type: 'video' },
      { title: 'Setting Up Your Development Environment', duration: '18:45', type: 'video' },
      { title: 'HTML5 Fundamentals', duration: '35:20', type: 'video' },
      { title: 'HTML Forms and Validation', duration: '28:15', type: 'video' },
      { title: 'CSS3 Basics and Selectors', duration: '32:10', type: 'video' },
      { title: 'Flexbox Layout Masterclass', duration: '42:00', type: 'video' },
      { title: 'CSS Grid Deep Dive', duration: '38:30', type: 'video' },
      { title: 'JavaScript Fundamentals', duration: '45:00', type: 'video' },
      { title: 'DOM Manipulation', duration: '33:20', type: 'video' },
      { title: 'Async JavaScript & Promises', duration: '40:15', type: 'video' },
      { title: 'React.js Introduction', duration: '38:00', type: 'video' },
      { title: 'Building Your First React App', duration: '55:30', type: 'video' }
    ],
    reviews: [
      { name: 'Mike Torres', avatar: 'https://picsum.photos/seed/rev1/100/100.jpg', rating: 5, date: '2024-11-15', text: 'Absolutely incredible course. Sarah explains everything so clearly and the projects are genuinely useful. I went from zero to landing a junior dev job in 6 months.' },
      { name: 'Lisa Wang', avatar: 'https://picsum.photos/seed/rev2/100/100.jpg', rating: 5, date: '2024-10-22', text: 'Best web dev course I have taken. The curriculum is well-structured and builds on each concept perfectly.' },
      { name: 'James Park', avatar: 'https://picsum.photos/seed/rev3/100/100.jpg', rating: 4, date: '2024-09-18', text: 'Great content overall. Some sections could be more detailed but the project-based approach really helps solidify learning.' }
    ]
  },
  {
    id: 2,
    title: 'Data Science with Python: Zero to Hero',
    instructor: 'Dr. Michael Roberts',
    instructorAvatar: 'https://picsum.photos/seed/inst2/100/100.jpg',
    category: 'Data Science',
    difficulty: 'Intermediate',
    price: 59.99,
    originalPrice: 109.99,
    rating: 4.9,
    reviewCount: 1820,
    students: 9800,
    duration: '38h 15m',
    lessonsCount: 220,
    image: 'https://picsum.photos/seed/datascience/400/250.jpg',
    description: 'Learn data analysis, visualization, machine learning, and deep learning with Python. Master pandas, NumPy, matplotlib, scikit-learn, and TensorFlow.',
    requirements: ['Basic Python knowledge', 'High school math', 'Familiarity with basic statistics'],
    whatYouLearn: ['Analyze data using pandas and NumPy', 'Create stunning visualizations with matplotlib', 'Build machine learning models with scikit-learn', 'Implement neural networks with TensorFlow', 'Work with real-world datasets', 'Deploy ML models to production'],
    lessons: [
      { title: 'Course Overview & Setup', duration: '15:00', type: 'video' },
      { title: 'Python Refresher', duration: '30:00', type: 'video' },
      { title: 'NumPy Fundamentals', duration: '42:00', type: 'video' },
      { title: 'Pandas for Data Analysis', duration: '55:00', type: 'video' },
      { title: 'Data Cleaning Techniques', duration: '38:00', type: 'video' },
      { title: 'Matplotlib & Seaborn', duration: '45:00', type: 'video' },
      { title: 'Introduction to Machine Learning', duration: '25:00', type: 'video' },
      { title: 'Regression Models', duration: '50:00', type: 'video' },
      { title: 'Classification Algorithms', duration: '48:00', type: 'video' },
      { title: 'Neural Networks with TensorFlow', duration: '60:00', type: 'video' }
    ],
    reviews: [
      { name: 'Emily Zhang', avatar: 'https://picsum.photos/seed/rev4/100/100.jpg', rating: 5, date: '2024-11-01', text: 'Dr. Roberts makes complex topics accessible. The ML section alone is worth the price.' },
      { name: 'David Kim', avatar: 'https://picsum.photos/seed/rev5/100/100.jpg', rating: 5, date: '2024-10-15', text: 'Transitioned from analytics to data science using this course. Practical, thorough, and well-paced.' }
    ]
  },
  {
    id: 3,
    title: 'UI/UX Design Masterclass',
    instructor: 'Elena Vasquez',
    instructorAvatar: 'https://picsum.photos/seed/inst3/100/100.jpg',
    category: 'Design',
    difficulty: 'Beginner',
    price: 44.99,
    originalPrice: 79.99,
    rating: 4.7,
    reviewCount: 1350,
    students: 7200,
    duration: '28h 45m',
    lessonsCount: 180,
    image: 'https://picsum.photos/seed/uiux/400/250.jpg',
    description: 'Learn user interface and user experience design from scratch. Master Figma, design systems, prototyping, and user research methodologies.',
    requirements: ['No prior design experience needed', 'Figma account (free)', 'A computer with internet'],
    whatYouLearn: ['Master Figma from zero to advanced', 'Understand design principles and psychology', 'Create responsive design systems', 'Build interactive prototypes', 'Conduct user research and testing', 'Build a professional design portfolio'],
    lessons: [
      { title: 'What is UI/UX Design?', duration: '18:00', type: 'video' },
      { title: 'Design Thinking Framework', duration: '25:00', type: 'video' },
      { title: 'Figma Interface Tour', duration: '22:00', type: 'video' },
      { title: 'Typography & Color Theory', duration: '40:00', type: 'video' },
      { title: 'Layout & Composition', duration: '35:00', type: 'video' },
      { title: 'Building a Design System', duration: '55:00', type: 'video' },
      { title: 'Prototyping in Figma', duration: '42:00', type: 'video' },
      { title: 'User Research Methods', duration: '38:00', type: 'video' },
      { title: 'Usability Testing', duration: '30:00', type: 'video' }
    ],
    reviews: [
      { name: 'Anna Petrov', avatar: 'https://picsum.photos/seed/rev6/100/100.jpg', rating: 5, date: '2024-10-28', text: 'Elena is a phenomenal teacher. This course completely changed how I approach design problems.' },
      { name: 'Tom Bradley', avatar: 'https://picsum.photos/seed/rev7/100/100.jpg', rating: 4, date: '2024-09-15', text: 'Solid foundation in UI/UX. The Figma sections are especially well done.' }
    ]
  },
  {
    id: 4,
    title: 'iOS App Development with Swift',
    instructor: 'Kevin O\'Brien',
    instructorAvatar: 'https://picsum.photos/seed/inst4/100/100.jpg',
    category: 'Mobile Development',
    difficulty: 'Intermediate',
    price: 54.99,
    originalPrice: 99.99,
    rating: 4.6,
    reviewCount: 980,
    students: 5400,
    duration: '35h 20m',
    lessonsCount: 200,
    image: 'https://picsum.photos/seed/iosdev/400/250.jpg',
    description: 'Build beautiful, performant iOS apps with Swift and SwiftUI. From basics to advanced topics including Core Data, networking, and App Store submission.',
    requirements: ['Mac computer with Xcode', 'Basic programming knowledge', 'iOS 15+ device or simulator'],
    whatYouLearn: ['Master Swift programming language', 'Build apps with SwiftUI', 'Implement Core Data persistence', 'Handle networking and APIs', 'Create custom animations', 'Submit apps to the App Store'],
    lessons: [
      { title: 'Swift Language Basics', duration: '35:00', type: 'video' },
      { title: 'SwiftUI Fundamentals', duration: '40:00', type: 'video' },
      { title: 'Navigation & Views', duration: '32:00', type: 'video' },
      { title: 'State Management', duration: '28:00', type: 'video' },
      { title: 'Networking with URLSession', duration: '38:00', type: 'video' },
      { title: 'Core Data Integration', duration: '45:00', type: 'video' }
    ],
    reviews: [
      { name: 'Chris Lee', avatar: 'https://picsum.photos/seed/rev8/100/100.jpg', rating: 5, date: '2024-11-05', text: 'Built and published my first app after completing this course. Kevin is an excellent instructor.' },
      { name: 'Rachel Green', avatar: 'https://picsum.photos/seed/rev9/100/100.jpg', rating: 4, date: '2024-10-10', text: 'Comprehensive iOS course. Would love to see more advanced topics in a follow-up course.' }
    ]
  },
  {
    id: 5,
    title: 'Advanced JavaScript Patterns',
    instructor: 'Sarah Chen',
    instructorAvatar: 'https://picsum.photos/seed/inst1/100/100.jpg',
    category: 'Web Development',
    difficulty: 'Advanced',
    price: 69.99,
    originalPrice: 129.99,
    rating: 4.8,
    reviewCount: 760,
    students: 3200,
    duration: '25h 10m',
    lessonsCount: 150,
    image: 'https://picsum.photos/seed/advjs/400/250.jpg',
    description: 'Deep dive into advanced JavaScript concepts: closures, prototypes, async patterns, design patterns, performance optimization, and modern ES2024 features.',
    requirements: ['Strong JavaScript fundamentals', 'Experience with web development', 'Familiarity with ES6+'],
    whatYouLearn: ['Master closures and the event loop', 'Understand prototypes and inheritance', 'Implement design patterns in JS', 'Optimize application performance', 'Work with proxies and Reflect', 'Master async/await patterns'],
    lessons: [
      { title: 'Execution Context & Call Stack', duration: '30:00', type: 'video' },
      { title: 'Closures Deep Dive', duration: '42:00', type: 'video' },
      { title: 'Prototypes & Inheritance', duration: '38:00', type: 'video' },
      { title: 'The Event Loop', duration: '35:00', type: 'video' },
      { title: 'Design Patterns in JS', duration: '50:00', type: 'video' },
      { title: 'Performance Optimization', duration: '45:00', type: 'video' },
      { title: 'ES2024 New Features', duration: '28:00', type: 'video' },
      { title: 'Memory Management', duration: '32:00', type: 'video' }
    ],
    reviews: [
      { name: 'Alex Rivera', avatar: 'https://picsum.photos/seed/rev10/100/100.jpg', rating: 5, date: '2024-11-12', text: 'This course filled all the gaps in my JavaScript knowledge. Sarah is brilliant at explaining complex concepts.' }
    ]
  },
  {
    id: 6,
    title: 'Machine Learning Engineering',
    instructor: 'Dr. Michael Roberts',
    instructorAvatar: 'https://picsum.photos/seed/inst2/100/100.jpg',
    category: 'Data Science',
    difficulty: 'Advanced',
    price: 79.99,
    originalPrice: 149.99,
    rating: 4.9,
    reviewCount: 640,
    students: 2800,
    duration: '45h 00m',
    lessonsCount: 260,
    image: 'https://picsum.photos/seed/mleng/400/250.jpg',
    description: 'Go beyond notebooks. Learn to deploy, monitor, and scale machine learning systems in production. Covers MLOps, model serving, feature stores, and more.',
    requirements: ['Python proficiency', 'ML fundamentals', 'Docker basics', 'Linux command line'],
    whatYouLearn: ['Build production ML pipelines', 'Implement MLOps best practices', 'Deploy models with FastAPI', 'Set up model monitoring', 'Feature engineering at scale', 'A/B testing for ML models'],
    lessons: [
      { title: 'ML Systems Design', duration: '25:00', type: 'video' },
      { title: 'Data Pipeline Architecture', duration: '40:00', type: 'video' },
      { title: 'Feature Engineering at Scale', duration: '45:00', type: 'video' },
      { title: 'Model Training Pipeline', duration: '50:00', type: 'video' },
      { title: 'Model Serving with FastAPI', duration: '42:00', type: 'video' },
      { title: 'Docker for ML', duration: '35:00', type: 'video' },
      { title: 'Kubernetes Orchestration', duration: '55:00', type: 'video' },
      { title: 'Model Monitoring & Drift Detection', duration: '38:00', type: 'video' },
      { title: 'A/B Testing Frameworks', duration: '30:00', type: 'video' },
      { title: 'Capstone: End-to-End ML System', duration: '90:00', type: 'video' }
    ],
    reviews: [
      { name: 'Priya Sharma', avatar: 'https://picsum.photos/seed/rev11/100/100.jpg', rating: 5, date: '2024-11-08', text: 'Finally a course that bridges the gap between ML research and production. Incredibly valuable.' },
      { name: 'Marcus Johnson', avatar: 'https://picsum.photos/seed/rev12/100/100.jpg', rating: 5, date: '2024-10-20', text: 'The MLOps content is gold. Applied these concepts directly at work and saw immediate improvements.' }
    ]
  },
  {
    id: 7,
    title: 'Digital Marketing Strategy',
    instructor: 'Jessica Taylor',
    instructorAvatar: 'https://picsum.photos/seed/inst5/100/100.jpg',
    category: 'Marketing',
    difficulty: 'Beginner',
    price: 39.99,
    originalPrice: 69.99,
    rating: 4.5,
    reviewCount: 1100,
    students: 8500,
    duration: '20h 30m',
    lessonsCount: 140,
    image: 'https://picsum.photos/seed/digmark/400/250.jpg',
    description: 'Learn comprehensive digital marketing: SEO, content marketing, social media, email marketing, PPC advertising, and analytics to grow any business online.',
    requirements: ['No prior marketing experience', 'A website or blog (recommended)', 'Google Analytics account'],
    whatYouLearn: ['Develop a complete marketing strategy', 'Master SEO from technical to content', 'Run effective PPC campaigns', 'Build and grow social media presence', 'Email marketing automation', 'Analytics and data-driven decisions'],
    lessons: [
      { title: 'Digital Marketing Landscape', duration: '20:00', type: 'video' },
      { title: 'Building Your Strategy', duration: '30:00', type: 'video' },
      { title: 'SEO Fundamentals', duration: '45:00', type: 'video' },
      { title: 'Content Marketing Blueprint', duration: '38:00', type: 'video' },
      { title: 'Social Media Marketing', duration: '42:00', type: 'video' },
      { title: 'Email Marketing Mastery', duration: '35:00', type: 'video' },
      { title: 'PPC & Google Ads', duration: '50:00', type: 'video' },
      { title: 'Analytics & Reporting', duration: '28:00', type: 'video' }
    ],
    reviews: [
      { name: 'Nina Patel', avatar: 'https://picsum.photos/seed/rev13/100/100.jpg', rating: 5, date: '2024-10-30', text: 'Jessica breaks down digital marketing into actionable steps. My organic traffic tripled in 3 months.' },
      { name: 'Robert Chen', avatar: 'https://picsum.photos/seed/rev14/100/100.jpg', rating: 4, date: '2024-09-25', text: 'Great overview of all digital marketing channels. Good starting point for beginners.' }
    ]
  },
  {
    id: 8,
    title: '3D Animation with Blender',
    instructor: 'Marco Rossi',
    instructorAvatar: 'https://picsum.photos/seed/inst6/100/100.jpg',
    category: 'Design',
    difficulty: 'Beginner',
    price: 42.99,
    originalPrice: 74.99,
    rating: 4.7,
    reviewCount: 890,
    students: 4600,
    duration: '32h 00m',
    lessonsCount: 190,
    image: 'https://picsum.photos/seed/blender3d/400/250.jpg',
    description: 'Create stunning 3D animations, models, and visual effects with Blender. From interface basics to advanced rendering techniques and character animation.',
    requirements: ['Blender 3.x (free download)', 'A computer with a decent GPU', '3-button mouse recommended'],
    whatYouLearn: ['Navigate Blender interface confidently', 'Model organic and hard-surface objects', 'Apply materials and textures', 'Light scenes like a professional', 'Animate characters and objects', 'Render photorealistic images'],
    lessons: [
      { title: 'Blender Interface Overview', duration: '22:00', type: 'video' },
      { title: '3D Modeling Basics', duration: '40:00', type: 'video' },
      { title: 'Sculpting Techniques', duration: '38:00', type: 'video' },
      { title: 'Materials & Shading', duration: '45:00', type: 'video' },
      { title: 'Lighting Fundamentals', duration: '35:00', type: 'video' },
      { title: 'Animation Principles', duration: '42:00', type: 'video' },
      { title: 'Character Rigging', duration: '55:00', type: 'video' },
      { title: 'Rendering with Cycles', duration: '38:00', type: 'video' },
      { title: 'Compositing & Post-Processing', duration: '30:00', type: 'video' }
    ],
    reviews: [
      { name: 'Sophie Martin', avatar: 'https://picsum.photos/seed/rev15/100/100.jpg', rating: 5, date: '2024-11-02', text: 'Marco is an amazing teacher. I went from never opening Blender to creating my first short animation.' }
    ]
  },
  {
    id: 9,
    title: 'Cybersecurity Fundamentals',
    instructor: 'Alex Volkov',
    instructorAvatar: 'https://picsum.photos/seed/inst7/100/100.jpg',
    category: 'Cybersecurity',
    difficulty: 'Beginner',
    price: 54.99,
    originalPrice: 94.99,
    rating: 4.6,
    reviewCount: 720,
    students: 3800,
    duration: '30h 15m',
    lessonsCount: 170,
    image: 'https://picsum.photos/seed/cybersec/400/250.jpg',
    description: 'Learn cybersecurity from the ground up. Cover network security, ethical hacking, cryptography, threat analysis, and security operations.',
    requirements: ['Basic networking knowledge', 'VirtualBox installed', 'Kali Linux ISO'],
    whatYouLearn: ['Understand cybersecurity threats', 'Perform ethical hacking', 'Implement network security', 'Master cryptography basics', 'Conduct vulnerability assessments', 'Build a security toolkit'],
    lessons: [
      { title: 'Cybersecurity Landscape', duration: '20:00', type: 'video' },
      { title: 'Network Security Basics', duration: '38:00', type: 'video' },
      { title: 'Linux for Security', duration: '35:00', type: 'video' },
      { title: 'Cryptography Fundamentals', duration: '42:00', type: 'video' },
      { title: 'Ethical Hacking Methodology', duration: '30:00', type: 'video' },
      { title: 'Vulnerability Assessment', duration: '45:00', type: 'video' },
      { title: 'Incident Response', duration: '38:00', type: 'video' }
    ],
    reviews: [
      { name: 'Daniel Wright', avatar: 'https://picsum.photos/seed/rev16/100/100.jpg', rating: 5, date: '2024-10-25', text: 'Comprehensive introduction to cybersecurity. Alex explains complex topics in an approachable way.' }
    ]
  },
  {
    id: 10,
    title: 'Blockchain & Web3 Development',
    instructor: 'Kevin O\'Brien',
    instructorAvatar: 'https://picsum.photos/seed/inst4/100/100.jpg',
    category: 'Web Development',
    difficulty: 'Advanced',
    price: 74.99,
    originalPrice: 139.99,
    rating: 4.5,
    reviewCount: 520,
    students: 2100,
    duration: '28h 45m',
    lessonsCount: 165,
    image: 'https://picsum.photos/seed/blockchain/400/250.jpg',
    description: 'Build decentralized applications with Solidity, Ethereum, and modern Web3 tools. Smart contracts, NFTs, DeFi protocols, and dApp development.',
    requirements: ['JavaScript proficiency', 'Basic blockchain understanding', 'Node.js installed', 'MetaMask wallet'],
    whatYouLearn: ['Understand blockchain architecture', 'Write smart contracts in Solidity', 'Build and deploy dApps', 'Create NFT collections', 'Implement DeFi protocols', 'Security audit smart contracts'],
    lessons: [
      { title: 'Blockchain Fundamentals', duration: '25:00', type: 'video' },
      { title: 'Ethereum Deep Dive', duration: '35:00', type: 'video' },
      { title: 'Solidity Basics', duration: '45:00', type: 'video' },
      { title: 'Advanced Solidity Patterns', duration: '50:00', type: 'video' },
      { title: 'Smart Contract Security', duration: '42:00', type: 'video' },
      { title: 'Building dApps with Ethers.js', duration: '48:00', type: 'video' },
      { title: 'NFT Marketplace Project', duration: '65:00', type: 'video' },
      { title: 'DeFi Protocol Development', duration: '55:00', type: 'video' }
    ],
    reviews: [
      { name: 'Yuki Tanaka', avatar: 'https://picsum.photos/seed/rev17/100/100.jpg', rating: 4, date: '2024-11-10', text: 'Solid course on Web3 development. The NFT marketplace project was particularly well-structured.' }
    ]
  },
  {
    id: 11,
    title: 'Product Management Essentials',
    instructor: 'Jessica Taylor',
    instructorAvatar: 'https://picsum.photos/seed/inst5/100/100.jpg',
    category: 'Business',
    difficulty: 'Intermediate',
    price: 47.99,
    originalPrice: 84.99,
    rating: 4.4,
    reviewCount: 680,
    students: 4100,
    duration: '18h 30m',
    lessonsCount: 120,
    image: 'https://picsum.photos/seed/prodmgmt/400/250.jpg',
    description: 'Learn to lead product teams, define strategy, prioritize features, and ship products that customers love. Real-world case studies from top tech companies.',
    requirements: ['Interest in product management', 'Basic business acumen', 'Experience in any professional role'],
    whatYouLearn: ['Product discovery & strategy', 'User research & persona development', 'Roadmap planning & prioritization', 'Agile & Scrum methodologies', 'Stakeholder management', 'Metrics that matter'],
    lessons: [
      { title: 'What is Product Management?', duration: '18:00', type: 'video' },
      { title: 'Product Discovery Framework', duration: '32:00', type: 'video' },
      { title: 'User Research Methods', duration: '38:00', type: 'video' },
      { title: 'Product Strategy & Vision', duration: '35:00', type: 'video' },
      { title: 'Roadmap Planning', duration: '30:00', type: 'video' },
      { title: 'Prioritization Frameworks', duration: '28:00', type: 'video' }
    ],
    reviews: [
      { name: 'Sarah Kim', avatar: 'https://picsum.photos/seed/rev18/100/100.jpg', rating: 5, date: '2024-10-18', text: 'Jessica shares real frameworks used at top companies. Immediately applicable to my PM role.' }
    ]
  },
  {
    id: 12,
    title: 'Cloud Architecture with AWS',
    instructor: 'Alex Volkov',
    instructorAvatar: 'https://picsum.photos/seed/inst7/100/100.jpg',
    category: 'Cloud Computing',
    difficulty: 'Intermediate',
    price: 64.99,
    originalPrice: 119.99,
    rating: 4.7,
    reviewCount: 580,
    students: 3400,
    duration: '36h 20m',
    lessonsCount: 210,
    image: 'https://picsum.photos/seed/awscloud/400/250.jpg',
    description: 'Design and build scalable, resilient cloud architectures on AWS. Prepare for the Solutions Architect Associate certification with hands-on labs.',
    requirements: ['Basic networking knowledge', 'AWS free tier account', 'Familiarity with Linux CLI'],
    whatYouLearn: ['Design fault-tolerant architectures', 'Master core AWS services', 'Implement security best practices', 'Optimize costs on AWS', 'Design for high availability', 'Prepare for AWS certification'],
    lessons: [
      { title: 'Cloud Computing Concepts', duration: '20:00', type: 'video' },
      { title: 'AWS Global Infrastructure', duration: '25:00', type: 'video' },
      { title: 'IAM & Security', duration: '40:00', type: 'video' },
      { title: 'EC2 & Networking', duration: '50:00', type: 'video' },
      { title: 'S3 & Storage Solutions', duration: '38:00', type: 'video' },
      { title: 'RDS & Databases', duration: '42:00', type: 'video' },
      { title: 'Serverless with Lambda', duration: '45:00', type: 'video' },
      { title: 'Architecture Patterns', duration: '55:00', type: 'video' }
    ],
    reviews: [
      { name: 'Jason Liu', avatar: 'https://picsum.photos/seed/rev19/100/100.jpg', rating: 5, date: '2024-11-01', text: 'Passed my AWS Solutions Architect exam on the first try thanks to this course. The hands-on labs are invaluable.' }
    ]
  }
];

// 分类数据
const CategoriesData = [
  { name: 'Web Development', icon: '&#60;/&#62;', color: '#2563eb', bg: '#eff6ff', count: 3 },
  { name: 'Data Science', icon: '&#9670;', color: '#7c3aed', bg: '#f5f3ff', count: 2 },
  { name: 'Design', icon: '&#9674;', color: '#ec4899', bg: '#fdf2f8', count: 2 },
  { name: 'Mobile Development', icon: '&#9743;', color: '#10b981', bg: '#d1fae5', count: 1 },
  { name: 'Marketing', icon: '&#9733;', color: '#f59e0b', bg: '#fef3c7', count: 1 },
  { name: 'Cybersecurity', icon: '&#9888;', color: '#ef4444', bg: '#fee2e2', count: 1 },
  { name: 'Business', icon: '&#9830;', color: '#06b6d4', bg: '#cffafe', count: 1 },
  { name: 'Cloud Computing', icon: '&#9729;', color: '#8b5cf6', bg: '#ede9fe', count: 1 }
];

// 讲师数据
const InstructorsData = [
  { name: 'Sarah Chen', avatar: 'https://picsum.photos/seed/inst1/200/200.jpg', role: 'Senior Web Developer', bio: '10+ years building web applications at top tech companies. Passionate about teaching.', courses: 2, students: 15700, rating: 4.8 },
  { name: 'Dr. Michael Roberts', avatar: 'https://picsum.photos/seed/inst2/200/200.jpg', role: 'Data Science Lead', bio: 'PhD in Machine Learning from Stanford. Former Google research scientist.', courses: 2, students: 12600, rating: 4.9 },
  { name: 'Elena Vasquez', avatar: 'https://picsum.photos/seed/inst3/200/200.jpg', role: 'UX Director', bio: 'Led design teams at Airbnb and Spotify. Speaker at design conferences worldwide.', courses: 1, students: 7200, rating: 4.7 },
  { name: 'Kevin O\'Brien', avatar: 'https://picsum.photos/seed/inst4/200/200.jpg', role: 'iOS & Web3 Developer', bio: 'Published 15+ apps on the App Store. Blockchain enthusiast and early adopter.', courses: 2, students: 7500, rating: 4.55 },
  { name: 'Jessica Taylor', avatar: 'https://picsum.photos/seed/inst5/200/200.jpg', role: 'Marketing Strategist', bio: 'Helped 200+ businesses scale their online presence. Former HubSpot senior strategist.', courses: 2, students: 12600, rating: 4.45 },
  { name: 'Marco Rossi', avatar: 'https://picsum.photos/seed/inst6/200/200.jpg', role: '3D Artist & Animator', bio: 'Award-winning 3D artist with work featured in films and games. Blender Foundation contributor.', courses: 1, students: 4600, rating: 4.7 },
  { name: 'Alex Volkov', avatar: 'https://picsum.photos/seed/inst7/200/200.jpg', role: 'Security & Cloud Architect', bio: 'CISSP certified. 15 years in cybersecurity and cloud architecture at Fortune 500 companies.', courses: 2, students: 7200, rating: 4.65 }
];

// 生成课程卡片 HTML
function renderCourseCard(course) {
  const inWishlist = Storage.isInWishlist(course.id);
  const progress = Storage.getCourseProgress(course.id);
  const difficultyClass = course.difficulty.toLowerCase();
  const stars = '&#9733;'.repeat(Math.floor(course.rating)) + (course.rating % 1 >= 0.5 ? '&#9734;' : '');

  return `
    <div class="course-card glass-card" data-id="${course.id}" data-category="${course.category}" data-difficulty="${course.difficulty}" data-price="${course.price}">
      <div class="course-card-image">
        <img src="${course.image}" alt="${course.title}" loading="lazy">
        <span class="badge-difficulty badge-${difficultyClass}">${course.difficulty}</span>
        <button class="wishlist-btn ${inWishlist ? 'active' : ''}" onclick="event.stopPropagation(); toggleWishlist(${course.id}, this)" aria-label="Add to wishlist">
          ${inWishlist ? '&#9829;' : '&#9825;'}
        </button>
      </div>
      <div class="course-card-body">
        <div class="course-card-category">${course.category}</div>
        <h3>${course.title}</h3>
        <div class="course-card-instructor">
          <img class="avatar" src="${course.instructorAvatar}" alt="${course.instructor}" loading="lazy">
          <span>${course.instructor}</span>
        </div>
        <div class="course-card-meta">
          <span class="rating">
            <span class="stars">${stars}</span>
            ${course.rating}
          </span>
          <span>${course.reviewCount.toLocaleString()} reviews</span>
          <span>${course.students.toLocaleString()} students</span>
        </div>
        <div class="course-card-footer">
          <div class="course-price">
            $${course.price}
            <span class="original-price">$${course.originalPrice}</span>
          </div>
          ${progress > 0
            ? `<div style="flex:1; max-width:80px;"><div class="progress-bar progress-bar-sm"><div class="progress-fill" style="width:${progress}%"></div></div></div>`
            : `<button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); enrollCourse(${course.id})">Enroll</button>`
          }
        </div>
      </div>
    </div>
  `;
}

// 切换愿望清单
function toggleWishlist(courseId, btn) {
  const added = Storage.toggleWishlist(courseId);
  if (btn) {
    btn.classList.toggle('active', added);
    btn.innerHTML = added ? '&#9829;' : '&#9825;';
  }
  Toast.show(
    added ? 'Added to Wishlist' : 'Removed from Wishlist',
    added ? 'Course saved to your wishlist.' : 'Course removed from wishlist.',
    added ? 'success' : 'info'
  );
}

// 注册课程
function enrollCourse(courseId) {
  const user = Storage.getUser();
  if (!user.enrolledCourses.includes(courseId)) {
    user.enrolledCourses.push(courseId);
    user.completedLessons[courseId] = [];
    Storage.saveUser(user);
  }
  Storage.addRecentCourse(courseId);
  Toast.show('Enrolled Successfully', 'You can now start learning!', 'success');
  setTimeout(() => {
    window.location.href = `learn.html?id=${courseId}`;
  }, 800);
}

// 课程目录页逻辑
const CourseCatalog = {
  currentPage: 1,
  perPage: 6,
  filteredCourses: [],
  currentCategory: 'All',
  currentDifficulty: 'All',
  currentSort: 'popular',

  init() {
    this.filteredCourses = [...CoursesData];
    this.bindFilters();
    this.render();
  },

  bindFilters() {
    // 分类筛选
    document.querySelectorAll('[data-filter-category]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-filter-category]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.currentCategory = btn.dataset.filterCategory;
        this.currentPage = 1;
        this.applyFilters();
      });
    });

    // 难度筛选
    const diffSelect = document.querySelector('[data-filter-difficulty]');
    if (diffSelect) {
      diffSelect.addEventListener('change', () => {
        this.currentDifficulty = diffSelect.value;
        this.currentPage = 1;
        this.applyFilters();
      });
    }

    // 排序
    const sortSelect = document.querySelector('[data-filter-sort]');
    if (sortSelect) {
      sortSelect.addEventListener('change', () => {
        this.currentSort = sortSelect.value;
        this.applyFilters();
      });
    }

    // 搜索过滤
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        this.currentPage = 1;
        this.applyFilters();
      });
    }
  },

  applyFilters() {
    const searchQuery = (document.querySelector('.search-input')?.value || '').toLowerCase();

    this.filteredCourses = CoursesData.filter(course => {
      const matchCategory = this.currentCategory === 'All' || course.category === this.currentCategory;
      const matchDifficulty = this.currentDifficulty === 'All' || course.difficulty === this.currentDifficulty;
      const matchSearch = !searchQuery ||
        course.title.toLowerCase().includes(searchQuery) ||
        course.instructor.toLowerCase().includes(searchQuery) ||
        course.category.toLowerCase().includes(searchQuery);
      return matchCategory && matchDifficulty && matchSearch;
    });

    // 排序
    switch (this.currentSort) {
      case 'popular': this.filteredCourses.sort((a, b) => b.students - a.students); break;
      case 'rating': this.filteredCourses.sort((a, b) => b.rating - a.rating); break;
      case 'newest': this.filteredCourses.sort((a, b) => b.id - a.id); break;
      case 'price-low': this.filteredCourses.sort((a, b) => a.price - b.price); break;
      case 'price-high': this.filteredCourses.sort((a, b) => b.price - a.price); break;
    }

    this.render();
  },

  render() {
    const grid = document.querySelector('.courses-grid');
    const pagination = document.querySelector('.pagination');
    if (!grid) return;

    const totalPages = Math.ceil(this.filteredCourses.length / this.perPage);
    const start = (this.currentPage - 1) * this.perPage;
    const pageCourses = this.filteredCourses.slice(start, start + this.perPage);

    if (pageCourses.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
          <div style="font-size: 3rem; margin-bottom: 16px; opacity: 0.3;">&#128269;</div>
          <h3 style="margin-bottom: 8px;">No courses found</h3>
          <p>Try adjusting your filters or search terms.</p>
        </div>`;
      if (pagination) pagination.innerHTML = '';
      return;
    }

    grid.innerHTML = pageCourses.map(renderCourseCard).join('');

    // 绑定卡片点击
    grid.querySelectorAll('.course-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = card.dataset.id;
        window.location.href = `course-details.html?id=${id}`;
      });
    });

    // 分页
    if (pagination) {
      if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
      }

      let html = `<button ${this.currentPage === 1 ? 'disabled' : ''} onclick="CourseCatalog.goToPage(${this.currentPage - 1})">&#8249;</button>`;

      for (let i = 1; i <= totalPages; i++) {
        html += `<button class="${i === this.currentPage ? 'active' : ''}" onclick="CourseCatalog.goToPage(${i})">${i}</button>`;
      }

      html += `<button ${this.currentPage === totalPages ? 'disabled' : ''} onclick="CourseCatalog.goToPage(${this.currentPage + 1})">&#8250;</button>`;
      pagination.innerHTML = html;
    }

    // 更新结果计数
    const countEl = document.querySelector('.results-count');
    if (countEl) {
      countEl.textContent = `${this.filteredCourses.length} course${this.filteredCourses.length !== 1 ? 's' : ''} found`;
    }
  },

  goToPage(page) {
    this.currentPage = page;
    this.render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
};

document.addEventListener('DOMContentLoaded', () => {
  if (document.querySelector('.courses-grid')) {
    CourseCatalog.init();
  }
});