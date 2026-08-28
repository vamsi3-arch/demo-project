
---

## `data/courses.js`

```javascript
/**
 * Course Data for the Online Learning Platform
 * 
 * Each course contains:
 * - id, title, instructor, category, rating, duration, difficulty, image, description
 * - whatYouLearn: array of learning outcomes
 * - lessons: array of { id, title, youtubeId, resources: [{name, type, url}] }
 * - quiz: array of { id, question, options: [], correctIndex }
 * 
 * YouTube IDs are real public educational video IDs that can be replaced.
 */

const COURSE_DATA = [
    {
        id: 1,
        title: "HTML & CSS Complete Course",
        instructor: "Alex Johnson",
        instructorId: "instructor_demo",
        category: "Web Development",
        rating: 4.8,
        reviews: 1240,
        duration: "8 Hours",
        totalLessons: 8,
        difficulty: "Beginner",
        image: "https://picsum.photos/seed/htmlcss/600/340",
        description: "Master HTML and CSS from scratch. Build beautiful, responsive websites with modern techniques including Flexbox, Grid, and CSS animations. Perfect for absolute beginners.",
        whatYouLearn: [
            "Build responsive websites from scratch",
            "Master HTML5 semantic elements",
            "Use CSS Flexbox and Grid layouts",
            "Create stunning animations and transitions",
            "Understand mobile-first design principles",
            "Deploy websites to the web"
        ],
        lessons: [
            {
                id: 1,
                title: "Introduction to Web Development",
                youtubeId: "qz0aGYrrlhU",
                resources: [
                    { name: "Course Outline", type: "pdf", url: "assets/resources/html-css-outline.txt" }
                ]
            },
            {
                id: 2,
                title: "HTML Basics - Elements & Tags",
                youtubeId: "HD13eq_Pmp8",
                resources: [
                    { name: "HTML Cheat Sheet", type: "pdf", url: "assets/resources/html-cheatsheet.txt" }
                ]
            },
            {
                id: 3,
                title: "HTML Forms & Inputs",
                youtubeId: "6mbwJ2xhgzM",
                resources: [
                    { name: "Form Examples", type: "pdf", url: "assets/resources/html-forms.txt" }
                ]
            },
            {
                id: 4,
                title: "Semantic HTML",
                youtubeId: "kUMe1FH4CHE",
                resources: []
            },
            {
                id: 5,
                title: "CSS Fundamentals",
                youtubeId: "1PnVor36_40",
                resources: [
                    { name: "CSS Basics Notes", type: "pdf", url: "assets/resources/css-basics.txt" }
                ]
            },
            {
                id: 6,
                title: "CSS Flexbox Layout",
                youtubeId: "fYq5PXgSsbE",
                resources: [
                    { name: "Flexbox Cheat Sheet", type: "pdf", url: "assets/resources/flexbox-cheatsheet.txt" }
                ]
            },
            {
                id: 7,
                title: "CSS Grid Layout",
                youtubeId: "EiNiSFIPIQE",
                resources: []
            },
            {
                id: 8,
                title: "Responsive Design & Media Queries",
                youtubeId: "srvUrASNj0s",
                resources: [
                    { name: "Responsive Design Guide", type: "pdf", url: "assets/resources/responsive-guide.txt" }
                ]
            }
        ],
        quiz: [
            { id: 1, question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Transfer Markup Language", "Home Tool Markup Language"], correctIndex: 0 },
            { id: 2, question: "Which tag is used for the largest heading?", options: ["<heading>", "<h6>", "<h1>", "<head>"], correctIndex: 2 },
            { id: 3, question: "Which CSS property changes the text color?", options: ["font-color", "text-color", "color", "foreground-color"], correctIndex: 2 },
            { id: 4, question: "What does CSS stand for?", options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"], correctIndex: 1 },
            { id: 5, question: "Which HTML attribute specifies an alternate text for an image?", options: ["title", "alt", "src", "longdesc"], correctIndex: 1 },
            { id: 6, question: "Which CSS property controls the text size?", options: ["text-size", "font-style", "font-size", "text-style"], correctIndex: 2 },
            { id: 7, question: "Which element is used to create an unordered list?", options: ["<ol>", "<li>", "<list>", "<ul>"], correctIndex: 3 },
            { id: 8, question: "What is the correct CSS syntax to make all <p> elements bold?", options: ["p {text-size: bold;}", "p {font-weight: bold;}", "<p style='text-size:bold'>", "p {font: bold;}"], correctIndex: 1 },
            { id: 9, question: "Which property is used to change the background color?", options: ["bgcolor", "background-color", "color-background", "bg-color"], correctIndex: 1 },
            { id: 10, question: "Inside which HTML element do we put the JavaScript?", options: ["<js>", "<javascript>", "<scripting>", "<script>"], correctIndex: 3 }
        ]
    },
    {
        id: 2,
        title: "JavaScript Fundamentals",
        instructor: "Alex Johnson",
        instructorId: "instructor_demo",
        category: "Web Development",
        rating: 4.7,
        reviews: 980,
        duration: "10 Hours",
        totalLessons: 8,
        difficulty: "Beginner",
        image: "https://picsum.photos/seed/javascript/600/340",
        description: "Learn JavaScript from the ground up. Understand variables, functions, DOM manipulation, events, and asynchronous programming. Build interactive web applications.",
        whatYouLearn: [
            "Understand JavaScript fundamentals",
            "Work with variables, data types, and operators",
            "Create and use functions",
            "Manipulate the DOM",
            "Handle events and user interactions",
            "Understand async programming with Promises"
        ],
        lessons: [
            {
                id: 1,
                title: "JavaScript Introduction",
                youtubeId: "W6NZfCO5SIk",
                resources: [
                    { name: "JS Setup Guide", type: "pdf", url: "assets/resources/js-setup.txt" }
                ]
            },
            {
                id: 2,
                title: "Variables and Data Types",
                youtubeId: "qoSdS8yYTyU",
                resources: [
                    { name: "Variables Notes", type: "pdf", url: "assets/resources/js-variables.txt" }
                ]
            },
            {
                id: 3,
                title: "Functions and Scope",
                youtubeId: "HJS0qH7sRlw",
                resources: []
            },
            {
                id: 4,
                title: "Arrays and Objects",
                youtubeId: "2ZphE5H8aGw",
                resources: [
                    { name: "Array Methods Cheat Sheet", type: "pdf", url: "assets/resources/js-arrays.txt" }
                ]
            },
            {
                id: 5,
                title: "DOM Manipulation",
                youtubeId: "G0jO8kUrg-I",
                resources: []
            },
            {
                id: 6,
                title: "Event Handling",
                youtubeId: "XsF7E4TQytk",
                resources: [
                    { name: "Events Reference", type: "pdf", url: "assets/resources/js-events.txt" }
                ]
            },
            {
                id: 7,
                title: "ES6 Features",
                youtubeId: "NCwa_xi0Uuc",
                resources: []
            },
            {
                id: 8,
                title: "Async JavaScript - Promises",
                youtubeId: "PoRJizFvM7s",
                resources: [
                    { name: "Async JS Notes", type: "pdf", url: "assets/resources/js-async.txt" }
                ]
            }
        ],
        quiz: [
            { id: 1, question: "Which keyword declares a block-scoped variable?", options: ["var", "let", "both let and const", "function"], correctIndex: 1 },
            { id: 2, question: "What is the output of typeof null?", options: ["'null'", "'undefined'", "'object'", "'boolean'"], correctIndex: 2 },
            { id: 3, question: "Which method adds an element to the end of an array?", options: ["push()", "pop()", "shift()", "unshift()"], correctIndex: 0 },
            { id: 4, question: "What does DOM stand for?", options: ["Document Object Model", "Data Object Management", "Digital Ordinance Map", "Display Object Manipulation"], correctIndex: 0 },
            { id: 5, question: "Which is NOT a JavaScript data type?", options: ["String", "Boolean", "Float", "Undefined"], correctIndex: 2 },
            { id: 6, question: "What does the === operator do?", options: ["Assigns a value", "Compares value only", "Compares value and type", "Logical AND"], correctIndex: 2 },
            { id: 7, question: "Which method selects an element by its ID?", options: ["querySelector()", "getElement()", "getElementById()", "getById()"], correctIndex: 2 },
            { id: 8, question: "What is a callback function?", options: ["A function that returns a value", "A function passed as an argument", "A recursive function", "A function with no parameters"], correctIndex: 1 },
            { id: 9, question: "What does Promise.all() do?", options: ["Resolves the first promise", "Resolves when all promises resolve", "Rejects all promises", "Waits for one promise"], correctIndex: 1 },
            { id: 10, question: "Which symbol is used for template literals?", options: ["Single quotes", "Double quotes", "Backticks", "Parentheses"], correctIndex: 2 }
        ]
    },
    {
        id: 3,
        title: "Python Programming Masterclass",
        instructor: "Sarah Williams",
        instructorId: "instructor_demo",
        category: "Programming",
        rating: 4.9,
        reviews: 2100,
        duration: "12 Hours",
        totalLessons: 8,
        difficulty: "Beginner",
        image: "https://picsum.photos/seed/python/600/340",
        description: "Learn Python programming from zero to hero. Cover everything from basics to advanced topics including OOP, file handling, and working with libraries.",
        whatYouLearn: [
            "Write Python programs from scratch",
            "Understand variables, loops, and functions",
            "Work with lists, dictionaries, and sets",
            "Master Object-Oriented Programming",
            "Handle files and exceptions",
            "Work with popular Python libraries"
        ],
        lessons: [
            {
                id: 1,
                title: "Python Setup and First Program",
                youtubeId: "rfscVS0vtbw",
                resources: [
                    { name: "Python Installation Guide", type: "pdf", url: "assets/resources/python-setup.txt" }
                ]
            },
            {
                id: 2,
                title: "Variables and Data Types",
                youtubeId: "gfDE2a7MKjA",
                resources: [
                    { name: "Python Data Types Notes", type: "pdf", url: "assets/resources/python-types.txt" }
                ]
            },
            {
                id: 3,
                title: "Control Flow - If, For, While",
                youtubeId: "1QkxMqTmu7U",
                resources: []
            },
            {
                id: 4,
                title: "Functions and Modules",
                youtubeId: "BVfNJlcsOp8",
                resources: [
                    { name: "Functions Cheat Sheet", type: "pdf", url: "assets/resources/python-functions.txt" }
                ]
            },
            {
                id: 5,
                title: "Lists, Tuples, and Dictionaries",
                youtubeId: "daefaLgPkwE",
                resources: []
            },
            {
                id: 6,
                title: "Object-Oriented Programming",
                youtubeId: "ZDa-Z5JzLYM",
                resources: [
                    { name: "OOP in Python Notes", type: "pdf", url: "assets/resources/python-oop.txt" }
                ]
            },
            {
                id: 7,
                title: "File Handling and Exceptions",
                youtubeId: "AE5_nY4MJkI",
                resources: []
            },
            {
                id: 8,
                title: "Working with Libraries",
                youtubeId: "NI9NJoPjKj4",
                resources: [
                    { name: "Popular Libraries Guide", type: "pdf", url: "assets/resources/python-libs.txt" }
                ]
            }
        ],
        quiz: [
            { id: 1, question: "Which function is used to get input from the user?", options: ["scanf()", "input()", "read()", "get()"], correctIndex: 1 },
            { id: 2, question: "What is the output of print(type(3.14))?", options: ["<class 'int'>", "<class 'float'>", "<class 'number'>", "<class 'double'>"], correctIndex: 1 },
            { id: 3, question: "Which keyword is used to define a function?", options: ["function", "func", "def", "define"], correctIndex: 2 },
            { id: 4, question: "How do you create a list in Python?", options: ["list = {}", "list = []", "list = ()", "list = <>"], correctIndex: 1 },
            { id: 5, question: "Which method adds an item to the end of a list?", options: ["add()", "insert()", "append()", "push()"], correctIndex: 2 },
            { id: 6, question: "What does 'self' refer to in a Python class?", options: ["The class itself", "The current instance", "The parent class", "The module"], correctIndex: 1 },
            { id: 7, question: "Which statement handles exceptions?", options: ["catch", "except", "handle", "error"], correctIndex: 1 },
            { id: 8, question: "What is the output of len('Python')?", options: ["5", "6", "7", "Error"], correctIndex: 1 },
            { id: 9, question: "Which loop is used to iterate over a sequence?", options: ["while", "do-while", "for", "foreach"], correctIndex: 2 },
            { id: 10, question: "How do you import a module?", options: ["include module", "import module", "require module", "use module"], correctIndex: 1 }
        ]
    },
    {
        id: 4,
        title: "React.js - The Complete Guide",
        instructor: "Michael Chen",
        instructorId: "instructor_demo",
        category: "Web Development",
        rating: 4.6,
        reviews: 860,
        duration: "14 Hours",
        totalLessons: 8,
        difficulty: "Intermediate",
        image: "https://picsum.photos/seed/reactjs/600/340",
        description: "Build powerful web applications with React.js. Learn components, hooks, state management, routing, and more. Includes hands-on projects.",
        whatYouLearn: [
            "Build React applications from scratch",
            "Understand JSX and component architecture",
            "Use React Hooks effectively",
            "Manage state with Context API",
            "Implement routing with React Router",
            "Build real-world projects"
        ],
        lessons: [
            {
                id: 1,
                title: "React Introduction and Setup",
                youtubeId: "w7ejDZ8SWv8",
                resources: [
                    { name: "React Setup Guide", type: "pdf", url: "assets/resources/react-setup.txt" }
                ]
            },
            {
                id: 2,
                title: "JSX and Components",
                youtubeId: "Tn6-PIqc4UM",
                resources: [
                    { name: "JSX Notes", type: "pdf", url: "assets/resources/react-jsx.txt" }
                ]
            },
            {
                id: 3,
                title: "Props and State",
                youtubeId: "G0jO8kUrg-I",
                resources: []
            },
            {
                id: 4,
                title: "React Hooks - useState and useEffect",
                youtubeId: "dpw9NFHDJJ0",
                resources: [
                    { name: "Hooks Cheat Sheet", type: "pdf", url: "assets/resources/react-hooks.txt" }
                ]
            },
            {
                id: 5,
                title: "Handling Events and Forms",
                youtubeId: "LuGsp9KeiJI",
                resources: []
            },
            {
                id: 6,
                title: "Context API for State Management",
                youtubeId: "5r2cHqBGJMg",
                resources: [
                    { name: "Context API Guide", type: "pdf", url: "assets/resources/react-context.txt" }
                ]
            },
            {
                id: 7,
                title: "React Router",
                youtubeId: "lawJ_9DQbGs",
                resources: []
            },
            {
                id: 8,
                title: "Building a Complete Project",
                youtubeId: "I7EDAR2GRVo",
                resources: [
                    { name: "Project Source Code", type: "zip", url: "assets/resources/react-project.txt" }
                ]
            }
        ],
        quiz: [
            { id: 1, question: "What is JSX?", options: ["A database query language", "A JavaScript syntax extension", "A CSS preprocessor", "A Python framework"], correctIndex: 1 },
            { id: 2, question: "Which hook manages local component state?", options: ["useEffect", "useRef", "useState", "useMemo"], correctIndex: 2 },
            { id: 3, question: "How do you pass data from parent to child?", options: ["State", "Context", "Props", "Refs"], correctIndex: 2 },
            { id: 4, question: "What does useEffect do by default?", options: ["Runs once", "Runs after every render", "Runs before render", "Runs on error"], correctIndex: 1 },
            { id: 5, question: "Which is NOT a React hook?", options: ["useState", "useEffect", "useClass", "useRef"], correctIndex: 2 },
            { id: 6, question: "How do you conditionally render in React?", options: ["if-else in JSX", "Ternary operator", "Logical AND", "All of the above"], correctIndex: 3 },
            { id: 7, question: "What is the virtual DOM?", options: ["A copy of the real DOM in memory", "A browser API", "A CSS feature", "A server technology"], correctIndex: 0 },
            { id: 8, question: "Which method renders a React element?", options: ["React.show()", "ReactDOM.render()", "React.display()", "DOM.render()"], correctIndex: 1 },
            { id: 9, question: "What is React Router used for?", options: ["State management", "Database access", "Navigation between pages", "API calls"], correctIndex: 2 },
            { id: 10, question: "How do you handle side effects in React?", options: ["useState", "useEffect", "useMemo", "useCallback"], correctIndex: 1 }
        ]
    },
    {
        id: 5,
        title: "UI/UX Design Fundamentals",
        instructor: "Emily Davis",
        instructorId: "instructor_demo",
        category: "Design",
        rating: 4.5,
        reviews: 620,
        duration: "6 Hours",
        totalLessons: 6,
        difficulty: "Beginner",
        image: "https://picsum.photos/seed/uiux/600/340",
        description: "Learn the principles of User Interface and User Experience design. Create beautiful, user-friendly designs using modern tools and methodologies.",
        whatYouLearn: [
            "Understand UI and UX principles",
            "Learn color theory and typography",
            "Create wireframes and prototypes",
            "Use Figma for design projects",
            "Conduct user research",
            "Build a design portfolio"
        ],
        lessons: [
            {
                id: 1,
                title: "What is UI/UX Design?",
                youtubeId: "8eOHtgA_eX4",
                resources: [
                    { name: "UI/UX Overview", type: "pdf", url: "assets/resources/uiux-overview.txt" }
                ]
            },
            {
                id: 2,
                title: "Design Principles and Elements",
                youtubeId: "cSrS0epo1NY",
                resources: [
                    { name: "Design Principles Notes", type: "pdf", url: "assets/resources/design-principles.txt" }
                ]
            },
            {
                id: 3,
                title: "Color Theory and Typography",
                youtubeId: "D3zVBuJzT1s",
                resources: []
            },
            {
                id: 4,
                title: "Wireframing and Prototyping",
                youtubeId: "yI6Y8M0EYtU",
                resources: [
                    { name: "Wireframing Templates", type: "pdf", url: "assets/resources/wireframe-templates.txt" }
                ]
            },
            {
                id: 5,
                title: "User Research Methods",
                youtubeId: "bJ3RNqSfGbQ",
                resources: []
            },
            {
                id: 6,
                title: "Designing in Figma",
                youtubeId: "FTFaQWZBqQ8",
                resources: [
                    { name: "Figma Shortcuts", type: "pdf", url: "assets/resources/figma-shortcuts.txt" }
                ]
            }
        ],
        quiz: [
            { id: 1, question: "What does UI stand for?", options: ["User Integration", "User Interface", "Universal Interaction", "Unified Input"], correctIndex: 1 },
            { id: 2, question: "What does UX stand for?", options: ["User Experience", "Universal Exchange", "Unified Extension", "User Execution"], correctIndex: 0 },
            { id: 3, question: "What is a wireframe?", options: ["A final design", "A low-fidelity layout sketch", "A color palette", "A typography sample"], correctIndex: 1 },
            { id: 4, question: "Which tool is commonly used for UI design?", options: ["Visual Studio", "Figma", "Terminal", "MySQL"], correctIndex: 1 },
            { id: 5, question: "What is the 60-30-10 rule in design?", options: ["Typography ratio", "Color distribution rule", "Spacing rule", "Image ratio"], correctIndex: 1 },
            { id: 6, question: "What is a persona in UX?", options: ["A real user", "A fictional user representation", "A design tool", "A color scheme"], correctIndex: 1 },
            { id: 7, question: "Which is an example of good accessibility?", options: ["Small text sizes", "Low contrast colors", "Alt text for images", "Auto-playing videos"], correctIndex: 2 },
            { id: 8, question: "What is a prototype?", options: ["Final product", "Interactive mockup", "Static image", "Code snippet"], correctIndex: 1 }
        ]
    },
    {
        id: 6,
        title: "Full Stack Web Development",
        instructor: "Alex Johnson",
        instructorId: "instructor_demo",
        category: "Web Development",
        rating: 4.7,
        reviews: 1500,
        duration: "20 Hours",
        totalLessons: 8,
        difficulty: "Advanced",
        image: "https://picsum.photos/seed/fullstack/600/340",
        description: "Become a full stack web developer. Learn frontend, backend, databases, and deployment. Build complete web applications from start to finish.",
        whatYouLearn: [
            "Build complete web applications",
            "Set up a Node.js backend",
            "Work with REST APIs",
            "Use MongoDB for data storage",
            "Implement authentication",
            "Deploy applications to production"
        ],
        lessons: [
            {
                id: 1,
                title: "Full Stack Overview",
                youtubeId: "nu_pCVPKzTk",
                resources: [
                    { name: "Full Stack Roadmap", type: "pdf", url: "assets/resources/fullstack-roadmap.txt" }
                ]
            },
            {
                id: 2,
                title: "Setting Up the Development Environment",
                youtubeId: "SccSCuHhOw0",
                resources: [
                    { name: "Dev Setup Guide", type: "pdf", url: "assets/resources/dev-setup.txt" }
                ]
            },
            {
                id: 3,
                title: "Building the Frontend",
                youtubeId: "Tn6-PIqc4UM",
                resources: []
            },
            {
                id: 4,
                title: "Node.js and Express Backend",
                youtubeId: "Oe421EPjeBE",
                resources: [
                    { name: "Express Notes", type: "pdf", url: "assets/resources/express-notes.txt" }
                ]
            },
            {
                id: 5,
                title: "REST API Design",
                youtubeId: "fgTGADljAMg",
                resources: []
            },
            {
                id: 6,
                title: "MongoDB and Database Design",
                youtubeId: "VOFjIPmVUHE",
                resources: [
                    { name: "MongoDB Cheat Sheet", type: "pdf", url: "assets/resources/mongodb-cheatsheet.txt" }
                ]
            },
            {
                id: 7,
                title: "Authentication and Authorization",
                youtubeId: "bM7fI0GdIpM",
                resources: []
            },
            {
                id: 8,
                title: "Deployment and DevOps",
                youtubeId: "3_9ro-9okPY",
                resources: [
                    { name: "Deployment Checklist", type: "pdf", url: "assets/resources/deployment-checklist.txt" }
                ]
            }
        ],
        quiz: [
            { id: 1, question: "What does 'full stack' mean?", options: ["Only frontend", "Only backend", "Both frontend and backend", "Database only"], correctIndex: 2 },
            { id: 2, question: "Which is a backend framework?", options: ["React", "Angular", "Express", "Bootstrap"], correctIndex: 2 },
            { id: 3, question: "What is a REST API?", options: ["A database", "An architectural style for web services", "A CSS framework", "A programming language"], correctIndex: 1 },
            { id: 4, question: "Which database is NoSQL?", options: ["MySQL", "PostgreSQL", "MongoDB", "SQLite"], correctIndex: 2 },
            { id: 5, question: "What does CRUD stand for?", options: ["Create, Read, Update, Delete", "Connect, Run, Use, Deploy", "Create, Render, Upload, Download", "Code, Run, Unit-test, Debug"], correctIndex: 0 },
            { id: 6, question: "Which HTTP method is used to update a resource?", options: ["GET", "POST", "PUT", "DELETE"], correctIndex: 2 },
            { id: 7, question: "What is JWT used for?", options: ["Database queries", "Authentication tokens", "CSS styling", "File storage"], correctIndex: 1 },
            { id: 8, question: "Which port is commonly used for local development servers?", options: ["80", "443", "3000", "8080"], correctIndex: 2 },
            { id: 9, question: "What is middleware in Express?", options: ["A database connector", "Functions that execute during the request-response cycle", "A frontend library", "A deployment tool"], correctIndex: 1 },
            { id: 10, question: "Which command initializes a Node.js project?", options: ["npm start", "node init", "npm init", "node start"], correctIndex: 2 }
        ]
    }
];

/**
 * Categories derived from course data
 */
const COURSE_CATEGORIES = [...new Set(COURSE_DATA.map(c => c.category))];

/**
 * Difficulty levels
 */
const DIFFICULTY_LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

/**
 * Passing score for quizzes (percentage)
 */
const QUIZ_PASSING_SCORE = 70;