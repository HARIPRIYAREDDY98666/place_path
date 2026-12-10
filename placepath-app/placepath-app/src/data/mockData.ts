import type { 
  Company, 
  ResourceItem, 
  QuizQuestion, 
  JobOpportunity, 
  Achievement, 
  NotificationItem, 
  CourseItem, 
  CodingProblem, 
  InterviewQuestionItem 
} from '../types';

export const INITIAL_COMPANIES: Company[] = [
  {
    "id": "infosys",
    "name": "Infosys",
    "logo": "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=150&auto=format&fit=crop&q=80",
    "industry": "IT Services & Consulting",
    "packageRange": "₹3.6 LPA - ₹9.5 LPA",
    "location": "Bangalore, Mysore, Pune, Hyderabad",
    "eligibility": "60% or 6.0 CGPA in 10th, 12th & B.Tech / BE (CSE/IT/ECE/EEE/ME)",
    "skills": [
      "Python",
      "Java",
      "SQL",
      "Aptitude",
      "Pseudocode"
    ],
    "description": "Infosys is a global leader in next-generation digital services and consulting operating in over 56 countries.",
    "companyOverview": "Founded in 1981, Infosys is an Indian multinational information technology pioneer providing business consulting, software engineering, cloud architecture, and business process management to Fortune 500 enterprises.",
    "mainFocus": "Infosys is currently focused on enterprise Generative AI via \"Infosys Topaz\", cloud-native migration and hybrid cloud via \"Infosys Cobalt\", digital core banking automation with Finacle, and sustainable ESG digital solutions.",
    "domain": "Enterprise Generative AI, Cloud-Native Architecture, Digital Banking (Finacle) & IT Consulting",
    "qualifications": {
      "minCgpa": "6.0 CGPA (or 60% aggregate in 10th, 12th, and Degree)",
      "allowedBacklogs": "No active backlogs allowed at the time of joining; max 1 backlog during assessment",
      "eligibleBranches": [
        "Computer Science",
        "Information Technology",
        "ECE",
        "EEE",
        "Data Science",
        "AI/ML",
        "Mechanical",
        "Civil"
      ],
      "degreesAccepted": [
        "B.E.",
        "B.Tech",
        "M.E.",
        "M.Tech",
        "MCA"
      ],
      "graduationYears": [
        "2025",
        "2026",
        "2027"
      ],
      "requiredSkills": [
        "Core Java or Python",
        "SQL & Relational Databases",
        "Pseudocode Logic",
        "Analytical & Quantitative Aptitude",
        "Object-Oriented Programming"
      ],
      "certifications": [
        "Infosys Springboard Certification in Java/Python",
        "NPTEL Database Management Systems"
      ]
    },
    "recruitmentProcess": [
      "Round 1: Online Assessment (Aptitude, Reasoning, Verbal, Pseudocode, Puzzle)",
      "Round 2: Technical Interview (Core CS, DBMS, DSA Basics, Project Discussion)",
      "Round 3: HR Interview (Communication, Willingness to Relocate, Behavioral)"
    ],
    "aptitudePattern": "Quantitative (10 Qs, 25 mins) + Logical (15 Qs, 35 mins) + Verbal (20 Qs, 20 mins) + Pseudocode (5 Qs, 10 mins)",
    "codingPattern": "3 Coding Questions (Easy to Medium) for Specialist Programmer / Digital Specialist Engineer roles.",
    "technicalPattern": "Object-Oriented Programming (Java/Python), SQL Queries, Data Structures (Arrays/Linked Lists), Project Deep Dive.",
    "hrPattern": "Standard HR questions: Relocation, Night shifts, Bond agreement, Strengths & Weaknesses.",
    "previousQuestions": [
      "Write a program to reverse a linked list in-place.",
      "Explain the difference between WHERE and HAVING clause in SQL with an example.",
      "What is Method Overloading vs Method Overriding in Java?",
      "How do garbage collectors work in Python / Java memory management?"
    ],
    "syllabus": [
      "Aptitude",
      "Logical Reasoning",
      "Pseudocode",
      "Java/Python",
      "SQL",
      "DBMS"
    ],
    "officialCareerUrl": "https://www.infosys.com/careers/",
    "roadmap": [
      {
        "step": 1,
        "title": "Phase 1: Aptitude & Pseudocode Logic Foundations",
        "duration": "Weeks 1 - 2",
        "description": "Master quantitative math, deductive logical reasoning, and tracing pseudocode with bitwise operators and nested loops.",
        "keyTopics": [
          "Percentages & Profit/Loss",
          "Time, Speed & Work",
          "Syllogisms & Seating Arrangements",
          "Bitwise Operators & Pseudocode Tracing"
        ],
        "recommendedAction": "Practice 20 Infosys mock aptitude tests and solve 50 pseudocode problems."
      },
      {
        "step": 2,
        "title": "Phase 2: Core Programming Language & OOP Mastery",
        "duration": "Weeks 3 - 4",
        "description": "Gain deep proficiency in either Java or Python, with solid command over OOP concepts, exception handling, and collections.",
        "keyTopics": [
          "Java Collections / Python Lists & Dictionaries",
          "Inheritance, Polymorphism & Abstraction",
          "Exception Handling & File I/O",
          "Memory Stack vs Heap"
        ],
        "recommendedAction": "Implement mini-projects demonstrating clean class hierarchies and interfaces."
      },
      {
        "step": 3,
        "title": "Phase 3: Relational Database & SQL Queries",
        "duration": "Weeks 5 - 6",
        "description": "Master writing robust SQL queries, subqueries, grouping functions, and table schema design.",
        "keyTopics": [
          "INNER, LEFT, RIGHT, FULL OUTER JOINs",
          "GROUP BY, HAVING, Aggregate Functions",
          "Primary vs Foreign Keys",
          "Subqueries & Indexing"
        ],
        "recommendedAction": "Solve 30 intermediate SQL queries on LeetCode and HackerRank."
      },
      {
        "step": 4,
        "title": "Phase 4: Data Structures & Live Code Defense",
        "duration": "Weeks 7 - 8",
        "description": "Strengthen fundamental DSA algorithms required for Infosys Specialist Programmer and DSE assessment tracks.",
        "keyTopics": [
          "Array Transformations & Sliding Window",
          "String Parsing & Palindromes",
          "Linked List Reversals",
          "Binary Search & Sorting"
        ],
        "recommendedAction": "Solve 60+ Easy-to-Medium problems on LeetCode."
      },
      {
        "step": 5,
        "title": "Phase 5: Technical Defense & Behavioral HR Round",
        "duration": "Weeks 9 - 10",
        "description": "Rehearse academic project deep-dive explanations, architecture choices, and behavioral responses for Infosys panel interviews.",
        "keyTopics": [
          "Project Architecture & Schema Walkthrough",
          "Handling Conflicts in Team Projects",
          "Adaptability & Shift Readiness",
          "Why Infosys & Long-term Goals"
        ],
        "recommendedAction": "Conduct 2 mock interviews simulating technical and HR panel rounds."
      }
    ]
  },
  {
    "id": "tcs",
    "name": "TCS (Tata Consultancy Services)",
    "logo": "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=150&auto=format&fit=crop&q=80",
    "industry": "IT & Consulting Services",
    "packageRange": "₹3.36 LPA (Ninja) - ₹7.0 LPA (Digital) - ₹11.5 LPA (Prime)",
    "location": "Pan India (Mumbai, Pune, Chennai, Delhi, Hyderabad)",
    "eligibility": "60% throughout academics, max 1 active backlog allowed at NQT test time.",
    "skills": [
      "C++",
      "C",
      "Java",
      "Python",
      "Aptitude",
      "Data Interpretation"
    ],
    "description": "TCS is India's largest IT services exporter providing tech solutions to Fortune 500 companies.",
    "companyOverview": "Established in 1968, Tata Consultancy Services is a flagship company of the Tata Group and a global leader in IT consulting and digital solutions with over 600,000 employees globally.",
    "mainFocus": "TCS's current focus is anchored on Generative AI solutions for banking, cloud-native modernization across Azure/AWS, TCS BaNCS core banking systems, intelligent IoT factory automation, and cybersecurity defense.",
    "domain": "Cognitive Business Operations, Cloud Transformation, Core Banking (TCS BaNCS) & Industry 4.0",
    "qualifications": {
      "minCgpa": "6.0 CGPA or 60% across 10th, 12th, and B.Tech / BE degree",
      "allowedBacklogs": "Maximum 1 active backlog allowed at the time of appearing for TCS NQT; must clear before joining",
      "eligibleBranches": [
        "CSE",
        "IT",
        "ECE",
        "EEE",
        "Data Science",
        "AI/ML",
        "Mechanical",
        "Instrumentation",
        "All Engineering Branches"
      ],
      "degreesAccepted": [
        "B.Tech",
        "B.E.",
        "M.Tech",
        "MCA",
        "M.Sc (CS/IT)"
      ],
      "graduationYears": [
        "2025",
        "2026",
        "2027"
      ],
      "requiredSkills": [
        "C / C++ / Java / Python",
        "Cognitive Ability (Numerical, Verbal, Reasoning)",
        "Data Structures (Arrays, Strings)",
        "SQL Joins & Normalization"
      ],
      "certifications": [
        "TCS iON NQT Cognitive Score (>75% recommended)",
        "NPTEL Programming in C/C++"
      ]
    },
    "recruitmentProcess": [
      "Round 1: TCS NQT Cognitive Test (Numerical, Verbal, Reasoning)",
      "Round 2: TCS NQT Hands-on Coding Round (2 Problems in C/C++/Java/Python)",
      "Round 3: Combined Technical + Managerial + HR Interview"
    ],
    "aptitudePattern": "Part A: Foundation (Numerical 20 Qs, Verbal 25 Qs, Reasoning 20 Qs, Total 75 mins). Part B: Advanced (Quantitative 15 Qs, Reasoning 15 Qs, Total 40 mins).",
    "codingPattern": "2 Hands-on Coding Questions (Problem 1: 15 mins Easy, Problem 2: 30 mins Medium).",
    "technicalPattern": "C Language pointers, Pointers vs Reference, OS Concepts (Paging, Deadlocks), SQL Joins.",
    "hrPattern": "Teamwork experience, handling pressure, why TCS over other IT firms?",
    "previousQuestions": [
      "Write C code to check whether an integer is an Armstrong Number.",
      "Explain ACID properties of Database Management Systems.",
      "Find the second largest element in an array without sorting.",
      "Differentiate between Process and Thread in OS."
    ],
    "syllabus": [
      "Cognitive Ability",
      "Advanced Quantitative",
      "Hands-on Coding",
      "C/C++",
      "SQL"
    ],
    "officialCareerUrl": "https://www.tcs.com/careers",
    "roadmap": [
      {
        "step": 1,
        "title": "Phase 1: TCS NQT Foundation Cognitive Section",
        "duration": "Weeks 1 - 2",
        "description": "Excel in numerical ability, reading comprehension, error spotting, and data interpretation.",
        "keyTopics": [
          "Number Systems & Geometry",
          "Data Interpretation & Graphs",
          "Verbal Reading Passages",
          "Logical Syllogisms & Blood Relations"
        ],
        "recommendedAction": "Solve 15 previous TCS NQT foundation papers under strict time limits."
      },
      {
        "step": 2,
        "title": "Phase 2: TCS NQT Advanced Quantitative & Reasoning",
        "duration": "Weeks 3 - 4",
        "description": "Qualify for the high-paying TCS Digital (₹7.0 LPA) and Prime (₹11.5 LPA) cadences with advanced problem-solving.",
        "keyTopics": [
          "Permutations & Combinations",
          "Probability & Statistics",
          "Cryptarithmetic Puzzles",
          "Complex Puzzles & Flowcharts"
        ],
        "recommendedAction": "Practice TCS Advanced Cognitive sections and time management drills."
      },
      {
        "step": 3,
        "title": "Phase 3: TCS NQT Hands-on Coding Round",
        "duration": "Weeks 5 - 6",
        "description": "Master writing robust code in C, C++, Java, or Python with 100% test case passing (both public and hidden test cases).",
        "keyTopics": [
          "Array Frequency & Subarray Sums",
          "String Anagrams & Palindromes",
          "Matrix Operations",
          "Math & Number Manipulation"
        ],
        "recommendedAction": "Solve 50 TCS NQT past coding problems on LeetCode and CodeChef."
      },
      {
        "step": 4,
        "title": "Phase 4: Core Computer Science Theory & SQL",
        "duration": "Weeks 7 - 8",
        "description": "Prepare for technical interview questions on C pointers, operating systems, DBMS normalization, and networking.",
        "keyTopics": [
          "Pointers & Dynamic Memory in C/C++",
          "Process vs Thread & CPU Scheduling",
          "ACID Properties & SQL Joins",
          "TCP/IP vs OSI Layers"
        ],
        "recommendedAction": "Review GeeksforGeeks core CS interview archives."
      },
      {
        "step": 5,
        "title": "Phase 5: Managerial & HR Interview Preparation",
        "duration": "Weeks 9 - 10",
        "description": "Prepare answers for situational questions, Tata values, willingness to learn new technologies, and flexible relocation.",
        "keyTopics": [
          "Tata Group Legacy & Values",
          "STAR Method for Leadership Questions",
          "Handling Work Pressure & Deadlines",
          "Willingness to Relocate Pan-India"
        ],
        "recommendedAction": "Participate in peer mock interviews with behavioral feedback."
      }
    ]
  },
  {
    "id": "wipro",
    "name": "Wipro",
    "logo": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=150&auto=format&fit=crop&q=80",
    "industry": "IT Services & Business Process",
    "packageRange": "₹3.5 LPA - ₹6.5 LPA (Elite / Turbo)",
    "location": "Bangalore, Hyderabad, Pune, Chennai, Noida",
    "eligibility": "60% in 10th, 12th and Graduation. All CS/IT and allied engineering streams.",
    "skills": [
      "C++",
      "Java",
      "Aptitude",
      "Communication",
      "Data Structures"
    ],
    "description": "Wipro Limited is a leading technology services and consulting company focused on building innovative solutions.",
    "companyOverview": "Headquartered in Bangalore, Wipro is a global information technology consulting and business process services company with over 240,000 employees serving clients across 66 countries.",
    "mainFocus": "Wipro's strategic growth is driven by 'Wipro ai360'—investing $1 billion into AI integration across enterprise operations, Wipro FullStride Cloud hybrid services, and zero-carbon sustainability initiatives.",
    "domain": "Wipro ai360 Cognitive Systems, FullStride Cloud, Enterprise Cybersecurity & Business Process",
    "qualifications": {
      "minCgpa": "6.0 CGPA (or 60% marks) in 10th, 12th, and Graduation",
      "allowedBacklogs": "Max 1 active backlog permitted during assessment; must clear prior to onboarding",
      "eligibleBranches": [
        "Computer Science",
        "Information Technology",
        "Circuital Branches",
        "Mechanical",
        "Electrical",
        "Automobile"
      ],
      "degreesAccepted": [
        "B.E.",
        "B.Tech",
        "MCA",
        "M.Tech"
      ],
      "graduationYears": [
        "2025",
        "2026",
        "2027"
      ],
      "requiredSkills": [
        "C++ / Java / Python",
        "Foundational Data Structures",
        "Written Business Communication",
        "SQL Queries & Relational Databases"
      ],
      "certifications": [
        "Wipro TalentNext Certified",
        "NPTEL Programming in Java"
      ]
    },
    "recruitmentProcess": [
      "Round 1: NLTH Online Test (Aptitude, Logical, Verbal, Essay Writing)",
      "Round 2: Online Coding Test (2 Coding Questions)",
      "Round 3: Technical Interview",
      "Round 4: HR Interview"
    ],
    "aptitudePattern": "Quantitative (16 Qs, 16 mins), Logical (14 Qs, 14 mins), Verbal (18 Qs, 18 mins), Written Communication (1 Question, 20 mins).",
    "codingPattern": "2 Coding questions testing array processing, string manipulation, and dynamic loops.",
    "technicalPattern": "Object Oriented Programming, Data Structures, Basic DBMS queries, C/C++ memory management.",
    "hrPattern": "Essay evaluation discussion, willingness to work in rotational shifts, relocation readiness.",
    "previousQuestions": [
      "Write a program to remove duplicate characters from a string.",
      "Explain static keyword in C++ and Java with code example.",
      "What is deadlock in OS and what are its four necessary conditions?",
      "Write an SQL query to count total employees in each department."
    ],
    "syllabus": [
      "Quantitative Aptitude",
      "Logical Reasoning",
      "Essay Writing",
      "Coding",
      "OOP"
    ],
    "officialCareerUrl": "https://careers.wipro.com/",
    "roadmap": [
      {
        "step": 1,
        "title": "Phase 1: Wipro NLTH Aptitude & Essay Writing",
        "duration": "Weeks 1 - 2",
        "description": "Excel in speed-based quantitative aptitude, logical reasoning, and automated AI essay evaluation.",
        "keyTopics": [
          "Speed Math & Arithmetic",
          "Logical Statements & Conclusions",
          "Grammar, Punctuation & Essay Structure",
          "Coherent Paragraph Writing"
        ],
        "recommendedAction": "Write 10 essays on contemporary tech topics with AI grammar checkers."
      },
      {
        "step": 2,
        "title": "Phase 2: Core Coding Logic & Array Problems",
        "duration": "Weeks 3 - 4",
        "description": "Master Wipro online coding patterns focused on array manipulation and string processing.",
        "keyTopics": [
          "Two-pointer Approach",
          "String Pattern Matching",
          "Loop Boundary Conditions",
          "Basic Recursion"
        ],
        "recommendedAction": "Solve 40 Wipro NLTH previous coding challenges."
      },
      {
        "step": 3,
        "title": "Phase 3: Object-Oriented Programming & SQL",
        "duration": "Weeks 5 - 6",
        "description": "Build confidence in Java/C++ OOP principles, constructors, inheritance, and SQL joins.",
        "keyTopics": [
          "Encapsulation & Abstraction",
          "Method Overloading & Overriding",
          "SQL Grouping & Filtering",
          "DBMS Normalization Forms"
        ],
        "recommendedAction": "Implement real-world class diagrams and SQL schemas."
      },
      {
        "step": 4,
        "title": "Phase 4: Technical Interview Preparation",
        "duration": "Weeks 7 - 8",
        "description": "Prepare to explain academic projects, code logic, and core CS fundamentals to the interviewer.",
        "keyTopics": [
          "Project Architecture Walkthrough",
          "Handling Edge Cases in Live Coding",
          "Operating Systems & Memory Basics",
          "Bug Fixing & Code Optimization"
        ],
        "recommendedAction": "Practice explaining your project in 3 minutes with clear technical depth."
      },
      {
        "step": 5,
        "title": "Phase 5: Wipro HR & Culture Alignment",
        "duration": "Weeks 9 - 10",
        "description": "Prepare for Wipro values, Spirit of Wipro, relocation flexibility, and continuous learning mindset.",
        "keyTopics": [
          "The Spirit of Wipro (Integrity, Respect, Excellence)",
          "Situational Teamwork Questions",
          "Shift Flexibility & Location Preferences",
          "Long-term Career Aspirations"
        ],
        "recommendedAction": "Review HR behavioral questions and practice clear spoken English."
      }
    ]
  },
  {
    "id": "accenture",
    "name": "Accenture",
    "logo": "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=150&auto=format&fit=crop&q=80",
    "industry": "Management Consulting & Tech",
    "packageRange": "₹4.5 LPA (ASE) - ₹6.5 LPA (FSE)",
    "location": "Bangalore, Hyderabad, Pune, Mumbai, Gurgaon",
    "eligibility": "65% or 6.5 CGPA in graduation without active backlogs at time of assessment.",
    "skills": [
      "Python",
      "SQL",
      "Pseudocode",
      "Aptitude",
      "Cloud Fundamentals"
    ],
    "description": "Accenture is a Fortune Global 500 company providing consulting, digital, cloud, and security services.",
    "companyOverview": "Accenture is an Irish-American professional services company with 740,000+ employees globally providing management consulting, digital transformation, cloud architecture, and cybersecurity services to Fortune 500 enterprises.",
    "mainFocus": "Accenture focuses on \"Cloud First\" enterprise migrations, generative AI deployment across business workflows, enterprise supply chain transformation, and Salesforce/SAP ecosystem modernization.",
    "domain": "Enterprise Management Consulting, Cloud-First Architecture, Applied Generative AI & Cyber Defense",
    "qualifications": {
      "minCgpa": "6.5 CGPA or 65% aggregate with no active backlogs at the time of assessment",
      "allowedBacklogs": "Zero active backlogs permitted",
      "eligibleBranches": [
        "CSE",
        "IT",
        "ECE",
        "EEE",
        "AI/DS",
        "Mechanical",
        "Civil",
        "All Engineering Streams"
      ],
      "degreesAccepted": [
        "B.Tech",
        "B.E.",
        "M.Tech",
        "MCA",
        "M.Sc"
      ],
      "graduationYears": [
        "2025",
        "2026",
        "2027"
      ],
      "requiredSkills": [
        "Pseudocode Tracing",
        "Cloud Basics (IaaS/PaaS/SaaS)",
        "Computer Networking Fundamentals",
        "Hands-on Coding (Python/Java/C++)",
        "Critical Reasoning"
      ],
      "certifications": [
        "AWS Certified Cloud Practitioner",
        "Accenture Innovation Challenge Participant"
      ]
    },
    "recruitmentProcess": [
      "Round 1: Cognitive & Technical Assessment (Critical Reasoning, Abstract Reasoning, Pseudocode, Networking)",
      "Round 2: Coding Assessment (2 Questions in C/C++/Java/Python/JS)",
      "Round 3: Communication Assessment (Pronunciation, Fluency, Listening)",
      "Round 4: Virtual Technical & HR Interview"
    ],
    "aptitudePattern": "Cognitive (50 Qs: English, Critical Thinking, Abstract Reasoning) + Technical (40 Qs: Common Application & MS Office, Pseudocode, Fundamentals of Networking & Cloud).",
    "codingPattern": "2 Coding problems focusing on array transformations, matrix math, and string parsing.",
    "technicalPattern": "Pseudocode dry runs, cloud concepts (IaaS/PaaS/SaaS), SQL JOINs, basic API concepts.",
    "hrPattern": "Behavioral scenarios, project leadership experience, adaptability to new technology stacks.",
    "previousQuestions": [
      "Find the count of pairs in an array whose sum equals a given target.",
      "Trace pseudocode logic involving nested loops and bitwise XOR operations.",
      "Explain the difference between PaaS and SaaS in Cloud Computing.",
      "How do you manage conflicting priorities when working in a team project?"
    ],
    "syllabus": [
      "Critical Reasoning",
      "Pseudocode",
      "Networking & Cloud",
      "Hands-on Coding",
      "English Fluency"
    ],
    "officialCareerUrl": "https://www.accenture.com/in-en/careers",
    "roadmap": [
      {
        "step": 1,
        "title": "Phase 1: Accenture Cognitive & Technical MCQ Mastery",
        "duration": "Weeks 1 - 2",
        "description": "Excel in abstract reasoning, critical thinking, MS Office tools, and pseudocode logic dry-runs.",
        "keyTopics": [
          "Bitwise Operators in Pseudocode",
          "Abstract Spatial Reasoning",
          "MS Office & Outlook Features",
          "Basic Cloud Models (IaaS, PaaS, SaaS)"
        ],
        "recommendedAction": "Practice 200+ Accenture specific pseudocode questions with timer."
      },
      {
        "step": 2,
        "title": "Phase 2: Hands-on Algorithmic Coding Challenge",
        "duration": "Weeks 3 - 4",
        "description": "Pass both coding assessment questions with optimal time and space complexity in Python, Java, or C++.",
        "keyTopics": [
          "Array Sums & Target Counts",
          "Matrix Traversals & Transformations",
          "String Frequency & Palindromes",
          "Math Operations & Divisibility"
        ],
        "recommendedAction": "Solve 40 past Accenture coding questions on HackerRank."
      },
      {
        "step": 3,
        "title": "Phase 3: AI-based Automated Communication Assessment",
        "duration": "Weeks 5 - 6",
        "description": "Ace the voice-based AI assessment evaluating pronunciation, sentence mastery, listening comprehension, and fluency.",
        "keyTopics": [
          "Sentence Repetition & Clarity",
          "Story Retelling with Logical Flow",
          "Vocabulary & Pronunciation",
          "Active Listening Comprehension"
        ],
        "recommendedAction": "Use voice recording tools to practice reading aloud and summary speaking."
      },
      {
        "step": 4,
        "title": "Phase 4: Networking & Cloud Fundamentals",
        "duration": "Weeks 7 - 8",
        "description": "Solidify understanding of cloud computing models, OSI layers, IP addressing, and client-server architecture.",
        "keyTopics": [
          "OSI 7 Layers & Protocols (HTTP/HTTPS, TCP/UDP)",
          "Public, Private & Hybrid Clouds",
          "REST API Architecture",
          "Database Normalization & SQL"
        ],
        "recommendedAction": "Review AWS Cloud Practitioner or Azure Fundamentals notes."
      },
      {
        "step": 5,
        "title": "Phase 5: Technical & Behavioral Interview Defense",
        "duration": "Weeks 9 - 10",
        "description": "Master discussing academic projects, teamwork conflict resolution, and client-oriented technology solutions.",
        "keyTopics": [
          "STAR Method for Leadership Questions",
          "Overcoming Project Hurdles",
          "Willingness to Upskill into New Tech",
          "Client Delivery Mindset"
        ],
        "recommendedAction": "Practice answering situational scenarios in front of a mirror or peer."
      }
    ]
  },
  {
    "id": "cognizant",
    "name": "Cognizant (CTS)",
    "logo": "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=150&auto=format&fit=crop&q=80",
    "industry": "IT Services & Digital Engineering",
    "packageRange": "₹4.0 LPA (GenC) - ₹6.75 LPA (GenC Next) - ₹12 LPA (GenC Elevate)",
    "location": "Chennai, Bangalore, Hyderabad, Pune, Kolkata",
    "eligibility": "60% throughout 10th, 12th, and UG degree. Max 2 years gap allowed.",
    "skills": [
      "Java",
      "SQL",
      "C++",
      "Aptitude",
      "Debugging"
    ],
    "description": "Cognizant is an American multinational information technology services and consulting company.",
    "companyOverview": "Cognizant is a Fortune 500 American multinational technology company with 350,000+ employees globally that transforms clients business, operating, and technology models for the digital era.",
    "mainFocus": "Cognizant is accelerating generative AI adoption across life sciences and financial services, microservices modernization on Google Cloud and AWS, automated quality engineering, and digital health platforms.",
    "domain": "Digital Engineering, Healthcare & Life Sciences IT, Cloud Modernization & Automation",
    "qualifications": {
      "minCgpa": "6.0 CGPA (or 60%) in 10th, 12th, and UG degree with no standing arrears",
      "allowedBacklogs": "Zero active backlogs at time of interview process",
      "eligibleBranches": [
        "CSE",
        "IT",
        "ECE",
        "EEE",
        "Mechanical",
        "Allied Disciplines"
      ],
      "degreesAccepted": [
        "B.E.",
        "B.Tech",
        "M.E.",
        "M.Tech",
        "MCA"
      ],
      "graduationYears": [
        "2025",
        "2026",
        "2027"
      ],
      "requiredSkills": [
        "Code Debugging (Automata Fix)",
        "Java / C++ / Python",
        "SQL Subqueries & Joins",
        "Object-Oriented Programming",
        "Data Structures Basics"
      ],
      "certifications": [
        "Oracle Certified Java Associate",
        "Cognizant Digital Nurture Certificate"
      ]
    },
    "recruitmentProcess": [
      "Round 1: GenC / GenC Next Aptitude Assessment (Quantitative, Logical, Automata Fix Debugging)",
      "Round 2: Technical Interview (Core CS, Data Structures, SQL, Code Debugging)",
      "Round 3: HR & Communication Assessment"
    ],
    "aptitudePattern": "Numerical Ability (16 Qs), Logical Ability (14 Qs), Verbal Ability (22 Qs), Automata Fix Code Debugging (7 Qs).",
    "codingPattern": "GenC Next includes 2-3 algorithmic problems (Recursion, Arrays, Sorting, Dynamic Programming).",
    "technicalPattern": "Code debugging, SQL subqueries, OOP inheritance types, memory stack vs heap.",
    "hrPattern": "Willingness to work in shifts, project role, learning agility.",
    "previousQuestions": [
      "Debug C++ code containing infinite loop and boundary condition pointer errors.",
      "Write an SQL query using subquery to find employees earning above average salary.",
      "Differentiate between Abstract Class and Interface in Java.",
      "Explain how garbage collection manages heap allocation."
    ],
    "syllabus": [
      "Automata Debugging",
      "Quantitative",
      "Logical Reasoning",
      "SQL Subqueries",
      "Java/C++"
    ],
    "officialCareerUrl": "https://www.cognizant.com/in/en/careers",
    "roadmap": [
      {
        "step": 1,
        "title": "Phase 1: Cognizant Automata Fix & Debugging Drills",
        "duration": "Weeks 1 - 2",
        "description": "Excel in Automata Fix debugging questions where you fix faulty syntax, logical loops, and pointer errors in C/C++/Java.",
        "keyTopics": [
          "Loop Boundary & Off-by-one Errors",
          "Pointer Null Checks & Dereferencing",
          "Data Type Overflow Bugs",
          "Operator Precedence Glitches"
        ],
        "recommendedAction": "Practice 40+ Automata Fix debugging problems on PrepInsta and GeeksforGeeks."
      },
      {
        "step": 2,
        "title": "Phase 2: Quantitative, Logical & Verbal Aptitude",
        "duration": "Weeks 3 - 4",
        "description": "Build high speed and accuracy in Cognizant GenC aptitude assessment modules.",
        "keyTopics": [
          "Time & Work, Pipes & Cisterns",
          "Blood Relations & Direction Sense",
          "Sentence Correction & Vocabulary",
          "Critical Reasoning Arguments"
        ],
        "recommendedAction": "Attempt 15 timed Cognizant mock tests on IndiaBIX."
      },
      {
        "step": 3,
        "title": "Phase 3: GenC Next Advanced Coding Challenges",
        "duration": "Weeks 5 - 6",
        "description": "Master advanced algorithms to unlock the premium GenC Next (₹6.75 LPA) and GenC Elevate (₹12 LPA) packages.",
        "keyTopics": [
          "Recursion & Backtracking",
          "Subsets & Combinations",
          "Dynamic Programming Basics",
          "Graph Traversals (BFS/DFS)"
        ],
        "recommendedAction": "Solve 50 Medium LeetCode algorithmic challenges."
      },
      {
        "step": 4,
        "title": "Phase 4: Advanced SQL Queries & Core CS Concepts",
        "duration": "Weeks 7 - 8",
        "description": "Prepare to write complex SQL subqueries, explain database ACID properties, and demonstrate Java OOP hierarchy.",
        "keyTopics": [
          "Correlated Subqueries in SQL",
          "Window Functions (ROW_NUMBER, DENSE_RANK)",
          "Java Interfaces vs Abstract Classes",
          "OS Paging & Virtual Memory"
        ],
        "recommendedAction": "Write complex SQL queries on HackerRank SQL challenge."
      },
      {
        "step": 5,
        "title": "Phase 5: Technical Defense & HR Communication Round",
        "duration": "Weeks 9 - 10",
        "description": "Confidently present your engineering projects and demonstrate workplace adaptability, agility, and communication.",
        "keyTopics": [
          "Project Architecture Explanation",
          "Handling Difficult Client Scenarios",
          "Why Cognizant & Career Trajectory",
          "Shift Readiness & Professional Ethics"
        ],
        "recommendedAction": "Conduct simulated panel interviews focusing on concise communication."
      }
    ]
  },
  {
    "id": "capgemini",
    "name": "Capgemini",
    "logo": "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=150&auto=format&fit=crop&q=80",
    "industry": "IT Consulting & Technology Services",
    "packageRange": "₹4.0 LPA - ₹7.5 LPA",
    "location": "Mumbai, Pune, Bangalore, Hyderabad, Kolkata",
    "eligibility": "60% in 10th, 12th & Graduation. Open to CS, IT, ECE, EEE, Mechanical, Civil.",
    "skills": [
      "Pseudocode",
      "Game-based Aptitude",
      "SQL",
      "Java",
      "English"
    ],
    "description": "Capgemini is a global leader in partnering with companies to transform and manage their business through tech.",
    "companyOverview": "Headquartered in Paris, Capgemini is a French multinational consulting, IT services, and digital transformation powerhouse with 360,000+ employees across 50 countries.",
    "mainFocus": "Capgemini focuses on \"Intelligent Industry\" (smart factories, software-defined automotive vehicles, 5G industrial networks), enterprise cloud migration, and sustainable digital engineering.",
    "domain": "Intelligent Industry (Industrial 5G, Smart Manufacturing, AutoTech), Enterprise Cloud & Digital Solutions",
    "qualifications": {
      "minCgpa": "6.0 CGPA or 60% aggregate in 10th, 12th, and Degree",
      "allowedBacklogs": "Zero active backlogs at the time of recruitment",
      "eligibleBranches": [
        "CSE",
        "IT",
        "ECE",
        "EEE",
        "Mechanical",
        "Automobile",
        "Civil"
      ],
      "degreesAccepted": [
        "B.Tech",
        "B.E.",
        "MCA",
        "M.Tech"
      ],
      "graduationYears": [
        "2025",
        "2026",
        "2027"
      ],
      "requiredSkills": [
        "Pseudocode Tracing & Logic",
        "Game-Based Cognitive Reasoning",
        "Spoken English Fluency",
        "SQL & Database Normalization",
        "Core Java or C++"
      ],
      "certifications": [
        "NPTEL Database Systems",
        "Capgemini Tech Challenge Recognized"
      ]
    },
    "recruitmentProcess": [
      "Round 1: Technical Test (Pseudocode 30 Qs, MCQ)",
      "Round 2: Game-based Aptitude Test (4-5 interactive cognitive games)",
      "Round 3: English Communication Test (Spoken English, Listening)",
      "Round 4: Technical & HR Interview"
    ],
    "aptitudePattern": "Pseudocode (30 Qs, 30 mins) + Game-based Aptitude (4 games: Grid challenge, Deductive logic, Motion challenge) + English test.",
    "codingPattern": "Pseudocode logic dry-run questions and algorithm trace evaluations.",
    "technicalPattern": "DBMS concepts, SQL Queries, OOP principles, Data Structures basics, project architecture.",
    "hrPattern": "Game-based behavior assessment, communication fluency, relocation preferences.",
    "previousQuestions": [
      "Predict the output of nested recursive pseudocode functions.",
      "Explain 1NF, 2NF, and 3NF normalization in database tables.",
      "How does method overriding work under dynamic polymorphism?",
      "Solve grid spatial memory challenge within 5 minutes."
    ],
    "syllabus": [
      "Pseudocode dry-runs",
      "Game Aptitude",
      "English Communication",
      "SQL",
      "DBMS"
    ],
    "officialCareerUrl": "https://www.capgemini.com/in-en/careers/",
    "roadmap": [
      {
        "step": 1,
        "title": "Phase 1: Capgemini Pseudocode Test Preparation",
        "duration": "Weeks 1 - 2",
        "description": "Excel in Capgemini round 1 pseudocode test covering nested loops, recursion output prediction, and bitwise operations.",
        "keyTopics": [
          "Bitwise AND/OR/XOR in Logic",
          "Recursive Function Output Tracing",
          "Array Indexing in Pseudocode",
          "Data Type Typecasting Rules"
        ],
        "recommendedAction": "Practice 150+ Capgemini pseudocode questions with time constraint."
      },
      {
        "step": 2,
        "title": "Phase 2: Game-Based Cognitive Assessment Training",
        "duration": "Weeks 3 - 4",
        "description": "Master the 4 interactive game-based aptitude modules evaluating spatial memory, motion planning, and deductive logic.",
        "keyTopics": [
          "Grid Spatial Memory Challenge",
          "Motion Planning & Ball Navigation",
          "Inductive & Deductive Rule Matching",
          "Reaction Time & Focus Control"
        ],
        "recommendedAction": "Play brain-training and spatial games to improve response speed."
      },
      {
        "step": 3,
        "title": "Phase 3: Spoken English & Communication Test",
        "duration": "Weeks 5 - 6",
        "description": "Prepare for automated AI evaluation of spoken sentence reading, short story retelling, and situational responses.",
        "keyTopics": [
          "Phonetics & Word Stress",
          "Clear Pronunciation & Pauses",
          "Sentence Structure & Grammar",
          "Active Listening Comprehension"
        ],
        "recommendedAction": "Practice 20 spoken English recording sessions."
      },
      {
        "step": 4,
        "title": "Phase 4: Core DBMS & OOP Technical Mastery",
        "duration": "Weeks 7 - 8",
        "description": "Prepare database design normalization, SQL joins, object-oriented principles, and basic data structures for the panel.",
        "keyTopics": [
          "1NF, 2NF, 3NF, BCNF Normalization",
          "SQL JOIN and GROUP BY Queries",
          "Polymorphism & Abstraction in Java",
          "Stack vs Queue & Linked Lists"
        ],
        "recommendedAction": "Revise core CS fundamentals on GeeksforGeeks."
      },
      {
        "step": 5,
        "title": "Phase 5: Technical Interview & Capgemini Values",
        "duration": "Weeks 9 - 10",
        "description": "Articulate your project accomplishments and align with Capgemini core values (Honesty, Boldness, Trust, Freedom, Team Spirit).",
        "keyTopics": [
          "Academic Project Architecture & Tech Stack",
          "Capgemini 7 Core Values",
          "Handling Ambiguity in Real Projects",
          "Long-term Growth in Digital Engineering"
        ],
        "recommendedAction": "Conduct simulated technical interviews with senior mentors."
      }
    ]
  },
  {
    "id": "deloitte",
    "name": "Deloitte",
    "logo": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=150&auto=format&fit=crop&q=80",
    "industry": "Financial Advisory & Tech Consulting",
    "packageRange": "₹4.5 LPA - ₹7.6 LPA",
    "location": "Hyderabad, Bangalore, Gurgaon, Mumbai",
    "eligibility": "60% throughout 10th, 12th, and Graduation. Good analytical and communication skills.",
    "skills": [
      "SQL",
      "Python",
      "Data Analytics",
      "Aptitude",
      "Communication"
    ],
    "description": "Deloitte is one of the \"Big Four\" accounting firms providing audit, consulting, and tax services globally.",
    "companyOverview": "Deloitte is the largest professional services network in the world by revenue and number of professionals, providing top-tier management consulting, risk advisory, enterprise tech consulting, and financial analysis to 90% of the Fortune Global 500.",
    "mainFocus": "Deloitte's tech consulting practice is focused on AI-driven Enterprise Strategy, Cloud Governance and FinOps, Cyber Risk Architecture, Salesforce/Workday enterprise implementations, and ESG Analytics.",
    "domain": "Enterprise Strategy Consulting, Cyber Risk Architecture, Cloud FinOps & Financial Advisory",
    "qualifications": {
      "minCgpa": "6.5 CGPA or 65% aggregate throughout academic career",
      "allowedBacklogs": "Zero active backlogs allowed; maximum 1 year education gap permitted with genuine reason",
      "eligibleBranches": [
        "CSE",
        "IT",
        "ECE",
        "Circuital Streams",
        "Mathematics & Computing",
        "Data Science"
      ],
      "degreesAccepted": [
        "B.Tech",
        "B.E.",
        "M.Tech",
        "MCA",
        "MBA (Tech)"
      ],
      "graduationYears": [
        "2025",
        "2026",
        "2027"
      ],
      "requiredSkills": [
        "SQL Queries & Database Indexing",
        "Python Data Analytics (Pandas/NumPy)",
        "Consulting Case Study Logic",
        "Business Communication & Presentation",
        "Agile SDLC"
      ],
      "certifications": [
        "Power BI / Tableau Data Analyst",
        "Microsoft Azure Fundamentals (AZ-900)"
      ]
    },
    "recruitmentProcess": [
      "Round 1: AMCAT / CoCubes Online Test (Quantitative, Logical, Verbal, Computer Programming)",
      "Round 2: Group Discussion (GD) / Just A Minute (JAM) Session",
      "Round 3: Combined Technical & Managerial Interview",
      "Round 4: Partner / HR Interview"
    ],
    "aptitudePattern": "Quantitative (16 Qs), Logical (14 Qs), Verbal (25 Qs), Computer Science Fundamentals (25 Qs).",
    "codingPattern": "Pseudocode logic output questions & basic SQL data manipulation queries.",
    "technicalPattern": "Database normalization (1NF to 3NF), SQL Join types, SDLC Agile vs Waterfall, Python data structures.",
    "hrPattern": "Case study discussion, client communication scenario, why consulting, willing to travel?",
    "previousQuestions": [
      "Explain the difference between INNER JOIN, LEFT JOIN, RIGHT JOIN, and FULL OUTER JOIN in SQL.",
      "What is an Index in SQL databases and how does it speed up retrieval?",
      "How do you handle ambiguous requirements from a client project stakeholder?",
      "Explain the SDLC stages and difference between Agile and Waterfall methodology."
    ],
    "syllabus": [
      "Aptitude",
      "Logical Reasoning",
      "SQL",
      "Database Systems",
      "Communication"
    ],
    "officialCareerUrl": "https://www2.deloitte.com/ui/en/careers/careers.html",
    "roadmap": [
      {
        "step": 1,
        "title": "Phase 1: AMCAT / CoCubes Aptitude & CS Foundations",
        "duration": "Weeks 1 - 2",
        "description": "Excel in high-percentile quantitative problem solving, data interpretation, verbal ability, and computer programming MCQs.",
        "keyTopics": [
          "Quantitative Math & Percentages",
          "Logical Deductions & Data Sufficiency",
          "Grammar & Critical Reading",
          "Computer Programming MCQs"
        ],
        "recommendedAction": "Practice AMCAT previous mock tests and target 90+ percentile."
      },
      {
        "step": 2,
        "title": "Phase 2: Advanced SQL & Data Analytics Proficiency",
        "duration": "Weeks 3 - 4",
        "description": "Master writing multi-table SQL joins, database index tuning, and analyzing datasets using Python or SQL.",
        "keyTopics": [
          "Complex SQL Joins (INNER, LEFT, FULL)",
          "Clustered vs Non-clustered Indexes",
          "Python Pandas Data Manipulation",
          "Data Cleaning & Summary Metrics"
        ],
        "recommendedAction": "Complete 30 intermediate SQL queries on LeetCode Database."
      },
      {
        "step": 3,
        "title": "Phase 3: Group Discussion & Case Study Articulation",
        "duration": "Weeks 5 - 6",
        "description": "Develop executive-level business communication, constructive debate techniques, and structured case synthesis.",
        "keyTopics": [
          "Structured Thinking (MECE Framework)",
          "Just-A-Minute (JAM) Spoken Drills",
          "Current Tech Trends (AI, Cloud, ESG)",
          "Active Listening & Group Consensus"
        ],
        "recommendedAction": "Participate in weekly mock group discussions with peer evaluation."
      },
      {
        "step": 4,
        "title": "Phase 4: Technical & Agile Methodology Defense",
        "duration": "Weeks 7 - 8",
        "description": "Prepare to discuss database normalization, Software Development Life Cycles (Agile/Scrum vs Waterfall), and system flows.",
        "keyTopics": [
          "Agile Ceremonies (Sprint, Standup, Retrospective)",
          "Database 1NF to BCNF Normalization",
          "API Integration & JSON Handling",
          "Project Architecture Explanation"
        ],
        "recommendedAction": "Prepare a one-page architecture summary of your major college project."
      },
      {
        "step": 5,
        "title": "Phase 5: Partner / Leadership Behavioral Interview",
        "duration": "Weeks 9 - 10",
        "description": "Prepare for consulting client scenarios, managing stakeholder expectations, and demonstrating cultural fit.",
        "keyTopics": [
          "Handling Difficult Stakeholder Requests",
          "Why Technology Consulting & Why Deloitte",
          "Ethics, Confidentiality & Compliance",
          "Long-term Professional Ambition"
        ],
        "recommendedAction": "Conduct mock interviews focusing on poise, clarity, and consulting presence."
      }
    ]
  },
  {
    "id": "amazon",
    "name": "Amazon",
    "logo": "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=150&auto=format&fit=crop&q=80",
    "industry": "E-Commerce & Cloud Computing (AWS)",
    "packageRange": "₹28 LPA - ₹44 LPA",
    "location": "Bangalore, Hyderabad, Chennai, Delhi NCR",
    "eligibility": "B.Tech / M.Tech in CS/IT or related STEM fields with strong CS fundamentals.",
    "skills": [
      "DSA",
      "Java",
      "C++",
      "Python",
      "System Design",
      "Leadership Principles"
    ],
    "description": "Amazon is a global technology company focused on e-commerce, cloud computing (AWS), digital streaming, and AI.",
    "companyOverview": "Amazon is a global technology titan and hyperscaler founded by Jeff Bezos in 1994. It leads the world in cloud computing through Amazon Web Services (AWS), global e-commerce logistics, digital streaming, and consumer hardware.",
    "mainFocus": "Amazon is heavily investing in Generative AI via AWS Bedrock and custom Trainium/Inferentia silicon, autonomous warehouse robotics, satellite broadband (Project Kuiper), and high-throughput low-latency microservices.",
    "domain": "Hyperscale Cloud Infrastructure (AWS), Distributed Systems, Autonomous Logistics & Multimodal AI",
    "qualifications": {
      "minCgpa": "7.0 CGPA or 70% in B.Tech / M.Tech (CSE, IT, ECE, Mathematics or STEM)",
      "allowedBacklogs": "Zero active backlogs permitted",
      "eligibleBranches": [
        "Computer Science",
        "Information Technology",
        "Circuital Branches",
        "Math & Computing",
        "STEM Disciplines"
      ],
      "degreesAccepted": [
        "B.Tech",
        "B.E.",
        "M.Tech",
        "Dual Degree"
      ],
      "graduationYears": [
        "2025",
        "2026",
        "2027"
      ],
      "requiredSkills": [
        "Advanced Data Structures (Trees, Heaps, Graphs, DP)",
        "Algorithmic Complexity Optimization (Time & Space)",
        "Object-Oriented Design (OOD)",
        "Amazon 16 Leadership Principles"
      ],
      "certifications": [
        "AWS Certified Solutions Architect Associate",
        "LeetCode 250+ Problems Solved"
      ]
    },
    "recruitmentProcess": [
      "Round 1: Online Assessment (OA1: Debugging + OA2: 2 Coding Qs + OA3: Work Simulation)",
      "Round 2-4: Virtual Onsite Technical Rounds (Data Structures, Algorithms, System Design)",
      "Round 5: Bar Raiser Interview (Deep Dive into Amazon 16 Leadership Principles)"
    ],
    "aptitudePattern": "No general aptitude; includes Work Simulation & Behavioral Judgment Test based on Amazon Leadership Principles.",
    "codingPattern": "2 DSA Coding Questions (Trees, Binary Search, Heaps, Graph BFS/DFS, DP).",
    "technicalPattern": "Code correctness, edge cases, time/space complexity analysis, object-oriented design patterns.",
    "hrPattern": "16 Leadership Principles: Customer Obsession, Ownership, Bias for Action, Invent and Simplify, Deliver Results.",
    "previousQuestions": [
      "Serialize and Deserialize a Binary Tree.",
      "Reorganize String such that no two adjacent characters are identical.",
      "Design a URL Shortener service (TinyURL system design).",
      "Tell me about a time when you took ownership of a project outside your responsibility."
    ],
    "syllabus": [
      "Data Structures",
      "Algorithms",
      "Object-Oriented Design",
      "Amazon Leadership Principles"
    ],
    "officialCareerUrl": "https://www.amazon.jobs/",
    "roadmap": [
      {
        "step": 1,
        "title": "Phase 1: Advanced Data Structures Foundations",
        "duration": "Weeks 1 - 3",
        "description": "Attain complete mastery over foundational and intermediate data structures with optimal time/space complexity.",
        "keyTopics": [
          "Arrays, Sliding Window & Hash Maps",
          "Two Pointers & Binary Search on Answer",
          "Linked Lists & Fast/Slow Pointers",
          "Stacks, Monotonic Queues & Heaps"
        ],
        "recommendedAction": "Solve 100 curated LeetCode Medium problems."
      },
      {
        "step": 2,
        "title": "Phase 2: Non-linear Data Structures & Dynamic Programming",
        "duration": "Weeks 4 - 6",
        "description": "Tackle complex tree traversals, graph algorithms, and 1D/2D dynamic programming problems frequent in Amazon assessments.",
        "keyTopics": [
          "Binary Trees (LCA, Serialization, Diameter)",
          "Graph BFS/DFS, Dijkstra, Topological Sort",
          "Tries & Disjoint Set Union (DSU)",
          "0/1 Knapsack & Longest Common Subsequence"
        ],
        "recommendedAction": "Solve 100 Medium/Hard problems on LeetCode Amazon tagged list."
      },
      {
        "step": 3,
        "title": "Phase 3: Amazon Online Assessment (OA) Simulation",
        "duration": "Weeks 7 - 8",
        "description": "Practice the exact format of Amazon OA2 (2 coding problems in 70 mins) and OA3 (Work Style Assessment).",
        "keyTopics": [
          "Optimal Time Complexity Constraints",
          "Handling Massive Test Cases (O(N) / O(N log N))",
          "Edge Cases (Nulls, Duplicates, Limits)",
          "Workplace Judgment & Situational Scenarios"
        ],
        "recommendedAction": "Complete 10 timed Amazon OA mock assessments on LeetCode."
      },
      {
        "step": 4,
        "title": "Phase 4: Object-Oriented Design & System Architecture",
        "duration": "Weeks 9 - 10",
        "description": "Master Low-Level Design (LLD) and High-Level Design (HLD) fundamentals expected in SDE interviews.",
        "keyTopics": [
          "SOLID Principles & Design Patterns (Factory, Strategy)",
          "Parking Lot / Elevator System / BookMyShow LLD",
          "Distributed Caching (Redis), Load Balancing & Sharding",
          "Database Scaling & CAP Theorem"
        ],
        "recommendedAction": "Implement complete runnable code for 3 classic LLD design problems."
      },
      {
        "step": 5,
        "title": "Phase 5: Amazon 16 Leadership Principles & Bar Raiser",
        "duration": "Weeks 11 - 12",
        "description": "Formulate 2-3 detailed stories for every Amazon Leadership Principle using the STAR framework (Situation, Task, Action, Result).",
        "keyTopics": [
          "Customer Obsession & Ownership Stories",
          "Bias for Action & Invent and Simplify",
          "Disagree and Commit & Have Backbone",
          "Deep Dive & Deliver Results Metrics"
        ],
        "recommendedAction": "Draft and refine 15 STAR stories with measurable impact metrics."
      }
    ]
  },
  {
    "id": "microsoft",
    "name": "Microsoft",
    "logo": "https://images.unsplash.com/photo-1633419461186-7d40a38105ec?w=150&auto=format&fit=crop&q=80",
    "industry": "Software, Cloud & Hardware",
    "packageRange": "₹26 LPA - ₹42 LPA",
    "location": "Hyderabad, Bangalore, Noida",
    "eligibility": "Strong problem solving, CS fundamentals (DSA, OS, DBMS). Open to 2025/2026 batches.",
    "skills": [
      "C++",
      "Java",
      "Python",
      "DSA",
      "System Design",
      "OS"
    ],
    "description": "Microsoft enables digital transformation for the era of an intelligent cloud and intelligent edge.",
    "companyOverview": "Founded by Bill Gates and Paul Allen in 1975, Microsoft is a global technology pioneer that develops, manufactures, licenses, and supports personal computing software, consumer electronics, and hyperscale enterprise cloud infrastructure.",
    "mainFocus": "Microsoft is championing the AI revolution through its deep partnership with OpenAI, deploying Copilot across Azure, Windows, Office 365, and GitHub, while expanding hyperscale data centers and zero-trust cybersecurity.",
    "domain": "Enterprise Cloud Infrastructure (Azure), Generative AI Copilots, Operating Systems & Developer Platforms",
    "qualifications": {
      "minCgpa": "7.0 CGPA or 70% in B.Tech / M.Tech with consistent academic record",
      "allowedBacklogs": "Zero active backlogs at time of interview",
      "eligibleBranches": [
        "Computer Science",
        "Information Technology",
        "ECE",
        "EE",
        "Mathematics & Computing"
      ],
      "degreesAccepted": [
        "B.Tech",
        "B.E.",
        "M.Tech",
        "MS by Research",
        "Dual Degree"
      ],
      "graduationYears": [
        "2025",
        "2026",
        "2027"
      ],
      "requiredSkills": [
        "C++ / Java / C# / Python",
        "Algorithms & Data Structures (O(N log N) / O(1) constraints)",
        "Operating Systems (Virtual Memory, Threads, Locks)",
        "System Architecture & LLD"
      ],
      "certifications": [
        "Microsoft Certified: Azure Fundamentals / Developer Associate",
        "Competitive Programming Profile"
      ]
    },
    "recruitmentProcess": [
      "Round 1: Codility Online Coding Assessment (3 Algorithmic Problems, 90 mins)",
      "Round 2: Technical Interview 1 (DSA & Coding on Whiteboard/CoderPad)",
      "Round 3: Technical Interview 2 (System Architecture & CS Fundamentals)",
      "Round 4: AA (As Appropriate) Director Round (Behavioral & Technical Deep Dive)"
    ],
    "aptitudePattern": "No separate aptitude test. Tested strictly on algorithmic speed, CS theory, and design principles.",
    "codingPattern": "3 Coding problems covering Arrays, Dynamic Programming, Graphs, and Tree Traversals.",
    "technicalPattern": "Memory management, Thread synchronization, Pointer manipulations, SQL Indexing, Distributed Caching.",
    "hrPattern": "Growth mindset, handling project failures, passion for technology innovation.",
    "previousQuestions": [
      "Find the median of two sorted arrays of different sizes in O(log(min(N,M))) time.",
      "Implement LRU Cache with O(1) time complexity for get and put.",
      "Design a scalable notification queue system.",
      "Explain virtual memory, paging, and page fault resolution in Windows OS."
    ],
    "syllabus": [
      "Data Structures & Algorithms",
      "Operating Systems",
      "System Design",
      "Growth Mindset"
    ],
    "officialCareerUrl": "https://careers.microsoft.com/",
    "roadmap": [
      {
        "step": 1,
        "title": "Phase 1: Algorithmic Precision & Clean Code",
        "duration": "Weeks 1 - 3",
        "description": "Focus on writing bug-free, production-grade clean code in C++, Java, or C# with strict attention to boundary conditions.",
        "keyTopics": [
          "Bit Manipulation & Twos Complement",
          "Array Intervals & Sorting Algorithms",
          "Binary Search on Value Spaces",
          "Linked List Cycle Detection & Merges"
        ],
        "recommendedAction": "Solve 80 LeetCode Medium problems with clean modular variable naming."
      },
      {
        "step": 2,
        "title": "Phase 2: Trees, Graphs & Dynamic Programming",
        "duration": "Weeks 4 - 6",
        "description": "Master binary search trees, graph shortest path algorithms, and recursive dynamic programming with memoization.",
        "keyTopics": [
          "BST Validation & Tree Recovery",
          "Topological Sort & Cycle Detection in DAG",
          "Dynamic Programming on Trees",
          "Dijkstra & Minimum Spanning Tree"
        ],
        "recommendedAction": "Solve 80 Medium/Hard problems on LeetCode Microsoft tagged list."
      },
      {
        "step": 3,
        "title": "Phase 3: Operating Systems & Low-Level Computing",
        "duration": "Weeks 7 - 8",
        "description": "Microsoft interviewers place heavy emphasis on OS internals, multithreading, and memory architectures.",
        "keyTopics": [
          "Virtual Memory, Page Tables & TLB",
          "Process Synchronization, Mutex vs Semaphore",
          "Deadlock Detection & Prevention",
          "Cache Locality (L1/L2/L3) & False Sharing"
        ],
        "recommendedAction": "Review Silberschatz Operating System Concepts and solve OS interview questions."
      },
      {
        "step": 4,
        "title": "Phase 4: Object-Oriented System Design",
        "duration": "Weeks 9 - 10",
        "description": "Prepare to design scalable, fault-tolerant low-level and high-level software architectures.",
        "keyTopics": [
          "Design Patterns (Singleton, Observer, Strategy, Decorator)",
          "Designing Thread-safe Data Structures (LRU Cache, Thread Pool)",
          "Database Indexing (B+ Trees) & Partitioning",
          "Microservices vs Monolith Trade-offs"
        ],
        "recommendedAction": "Practice designing 3 complete systems on whiteboard."
      },
      {
        "step": 5,
        "title": "Phase 5: Growth Mindset & AA Director Round",
        "duration": "Weeks 11 - 12",
        "description": "Demonstrate Microsoft core values: Growth Mindset, Customer Obsession, Diversity & Inclusion, and Passion for Innovation.",
        "keyTopics": [
          "Learning from Technical Failures",
          "Empathy for Users & Customers",
          "Collaborating Across Diverse Teams",
          "Why Microsoft & Future Tech Trends"
        ],
        "recommendedAction": "Prepare thoughtful behavioral examples showcasing continuous learning."
      }
    ]
  },
  {
    "id": "google",
    "name": "Google",
    "logo": "https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=150&auto=format&fit=crop&q=80",
    "industry": "Software & Technology",
    "packageRange": "₹30 LPA - ₹45 LPA (Base + Stocks)",
    "location": "Bangalore, Hyderabad, Gurgaon",
    "eligibility": "Strong problem solving, Data Structures & Algorithms expertise. Open to all branches.",
    "skills": [
      "DSA",
      "C++",
      "Java",
      "Python",
      "System Design",
      "Algorithms"
    ],
    "description": "Google is a global tech giant specializing in search, cloud, AI, consumer hardware, and software.",
    "companyOverview": "Founded in 1998 by Larry Page and Sergey Brin, Google (Alphabet) is a world leader in search, autonomous vehicles (Waymo), Android OS, YouTube, Google Cloud, and artificial general intelligence research through Google DeepMind.",
    "mainFocus": "Google is dedicated to advancing state-of-the-art multimodal AI through Gemini models, quantum computing, low-latency global distributed databases (Spanner, Bigtable), and sustainable zero-carbon cloud infrastructure.",
    "domain": "Multimodal Generative AI (Gemini/DeepMind), Hyperscale Search & Cloud (GCP), Distributed Systems & Android",
    "qualifications": {
      "minCgpa": "No strict minimum cutoff; strong academic record (>7.5 CGPA recommended) and exceptional algorithmic mastery",
      "allowedBacklogs": "Zero active backlogs at time of offer",
      "eligibleBranches": [
        "Open to ALL engineering streams with demonstrated competitive programming prowess"
      ],
      "degreesAccepted": [
        "B.Tech",
        "B.E.",
        "M.Tech",
        "Dual Degree",
        "PhD"
      ],
      "graduationYears": [
        "2025",
        "2026",
        "2027"
      ],
      "requiredSkills": [
        "Exceptional Data Structures & Algorithms (Trees, Graphs, DP, Tries)",
        "Ability to code bug-free on a Google Doc without IDE help",
        "Algorithmic Optimization & Rigorous Complexity Analysis",
        "Googleyness & Collaborative Mindset"
      ],
      "certifications": [
        "Google Cloud Certified Associate Cloud Engineer",
        "Google Kickstart / Code Jam / LeetCode Knight Rank"
      ]
    },
    "recruitmentProcess": [
      "Round 1: Online Coding Challenge (Google Online Challenge - 2 Hard DSA Problems)",
      "Round 2: Technical Phone Screen (45 mins DSA & Problem Solving)",
      "Round 3-6: Onsite Technical Rounds (4 DSA/System Design interviews + 1 Googleyness HR)"
    ],
    "aptitudePattern": "No Aptitude round. Purely evaluated on Data Structures, Algorithms, and System Architecture.",
    "codingPattern": "Complex algorithmic challenges covering Dynamic Programming, Graph Traversal, Tries, Segment Trees.",
    "technicalPattern": "Optimization techniques, space-time trade-offs, writing production-grade clean code on Google Docs / CoderPad.",
    "hrPattern": "Googleyness & Leadership: Conflict resolution, feedback reception, innovation mindset, inclusion.",
    "previousQuestions": [
      "Design a data structure that supports insert, delete, search, and getRandom in O(1) time.",
      "Find the shortest path in a weighted directed acyclic graph with negative edge weights.",
      "Given an array of strings, group anagrams together in O(N*K) time.",
      "Implement an LRU Cache with O(1) time complexity for get and put operations."
    ],
    "syllabus": [
      "Advanced DSA",
      "Graphs",
      "Dynamic Programming",
      "System Design",
      "Clean Code"
    ],
    "officialCareerUrl": "https://careers.google.com/",
    "roadmap": [
      {
        "step": 1,
        "title": "Phase 1: Algorithmic Foundations & Complexity Mastery",
        "duration": "Weeks 1 - 3",
        "description": "Achieve total fluency in mathematical algorithms, binary search variations, hash structures, and asymptotic bounds.",
        "keyTopics": [
          "Binary Search on Answer Range",
          "Prefix Sums, Difference Arrays & Two Pointers",
          "Sliding Window Invariants",
          "Amortized Time Complexity Analysis"
        ],
        "recommendedAction": "Solve 100 Medium problems on LeetCode with full code explanation."
      },
      {
        "step": 2,
        "title": "Phase 2: Complex Trees, Graphs & Tries",
        "duration": "Weeks 4 - 6",
        "description": "Tackle advanced graph traversals, shortest path algorithms, union-find, and prefix tree dictionary problems.",
        "keyTopics": [
          "Dijkstra, Bellman-Ford & Floyd-Warshall",
          "Disjoint Set Union (DSU) with Path Compression",
          "Topological Sorting & Strongly Connected Components",
          "Trie Implementations with Prefix Counting"
        ],
        "recommendedAction": "Solve 80 Graph and Tree challenges on LeetCode and Codeforces."
      },
      {
        "step": 3,
        "title": "Phase 3: Advanced Dynamic Programming & Range Queries",
        "duration": "Weeks 7 - 9",
        "description": "Master multi-dimensional dynamic programming, bitmask DP, digit DP, and Segment Trees / Fenwick Trees.",
        "keyTopics": [
          "Bitmask DP & Traveling Salesperson Formulations",
          "DP on Trees & Re-rooting Techniques",
          "Segment Trees with Lazy Propagation",
          "Fenwick Trees (Binary Indexed Trees)"
        ],
        "recommendedAction": "Solve 60 Hard Dynamic Programming challenges."
      },
      {
        "step": 4,
        "title": "Phase 4: Google Online Challenge & CoderPad Simulation",
        "duration": "Weeks 10 - 11",
        "description": "Practice coding solutions on a plain Google Doc without syntax highlighting, autocomplete, or debugger.",
        "keyTopics": [
          "Writing Production-Ready Clean Code by Hand",
          "Comprehensive Edge Case Brainstorming",
          "Speaking Aloud While Problem Solving",
          "Trading Off Space vs Time Constraints"
        ],
        "recommendedAction": "Conduct 10 mock interviews with peers on Google Docs."
      },
      {
        "step": 5,
        "title": "Phase 5: Googleyness & Collaborative Leadership",
        "duration": "Weeks 12 - 13",
        "description": "Prepare for Googleyness interviews assessing intellectual humility, navigating ambiguity, ethical judgment, and bias toward action.",
        "keyTopics": [
          "Doing the Right Thing (Ethics & Inclusivity)",
          "Intellectual Humility & Welcoming Feedback",
          "Navigating Ambiguity in Uncharted Territory",
          "Collaborating Without Ego in Global Teams"
        ],
        "recommendedAction": "Reflect on personal project stories illustrating genuine teamwork and learning."
      }
    ]
  }
];

export const INITIAL_RESOURCES: ResourceItem[] = [
  // CATEGORY 1: Jobs & Internships
  {
    id: 'naukri',
    title: 'Naukri.com Placement Portal',
    provider: 'Naukri.com',
    category: 'Jobs & Internships',
    difficulty: 'All Levels',
    description: "India's largest job search portal for campus freshers and experienced software engineers.",
    usefulFor: 'Finding off-campus freshers drives, entry-level developer openings, and industry job alerts.',
    logo: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=120&auto=format&fit=crop&q=80',
    officialUrl: 'https://www.naukri.com/',
    tags: ['Off-Campus', 'Freshers Jobs', 'IT Drives', 'Job Search']
  },
  {
    id: 'linkedin-jobs',
    title: 'LinkedIn Jobs & Networking',
    provider: 'LinkedIn',
    category: 'Jobs & Internships',
    difficulty: 'All Levels',
    description: 'Professional networking platform to connect with HR recruiters and apply for tech positions directly.',
    usefulFor: 'Connecting with alumni, obtaining employee referrals, and applying for tech internships.',
    logo: 'https://images.unsplash.com/photo-1616469829941-c7200edec809?w=120&auto=format&fit=crop&q=80',
    officialUrl: 'https://www.linkedin.com/jobs/',
    tags: ['Referrals', 'Networking', 'Internships', 'Global Jobs']
  },
  {
    id: 'internshala',
    title: 'Internshala Internship Portal',
    provider: 'Internshala',
    category: 'Jobs & Internships',
    difficulty: 'Beginner',
    description: 'Leading platform in India for students to secure paid summer internships and work-from-home roles.',
    usefulFor: 'First-year to final-year students looking for hands-on project internships with stipends.',
    logo: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=120&auto=format&fit=crop&q=80',
    officialUrl: 'https://internshala.com/',
    tags: ['Paid Internships', 'Summer Internships', 'Freshers', 'Work From Home']
  },
  {
    id: 'unstop-jobs',
    title: 'Unstop (Formerly Dare2Compete)',
    provider: 'Unstop',
    category: 'Jobs & Internships',
    difficulty: 'All Levels',
    description: 'Platform for national-level hackathons, coding competitions, case challenges, and campus hiring drives.',
    usefulFor: 'Participating in Flipkart GRiD, Tata Imagination Challenge, and company hackathons for direct hiring.',
    logo: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=120&auto=format&fit=crop&q=80',
    officialUrl: 'https://unstop.com/',
    tags: ['Hackathons', 'Case Competitions', 'Campus Hiring', 'Job Challenges']
  },

  // CATEGORY 2: Government / Competitive Exams
  {
    id: 'testbook',
    title: 'Testbook Govt Exam Prep',
    provider: 'Testbook',
    category: 'Government / Competitive Exams',
    difficulty: 'Intermediate',
    description: 'Comprehensive test series, mock exams, and daily current affairs for GATE, SSC CGL, Banking, and RRB.',
    usefulFor: 'Government job aspirants, GATE exam preparation, and public sector undertaking (PSU) recruitment.',
    logo: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=120&auto=format&fit=crop&q=80',
    officialUrl: 'https://testbook.com/',
    tags: ['GATE', 'Government Jobs', 'Mock Tests', 'Aptitude & Reasoning']
  },

  // CATEGORY 3: Courses & Certifications
  {
    id: 'nptel',
    title: 'NPTEL Online Certification (IIT/IISc)',
    provider: 'Ministry of Education / IITs',
    category: 'Courses & Certifications',
    difficulty: 'Intermediate to Advanced',
    description: 'Free online courses taught by premier IIT professors with government certification exams.',
    usefulFor: 'Earning academic credits, mastering core CS subjects (DSA, OS, DBMS), and resume certification credentials.',
    logo: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=120&auto=format&fit=crop&q=80',
    officialUrl: 'https://nptel.ac.in/',
    tags: ['IIT Courses', 'Free Certification', 'DSA', 'Core CS']
  },
  {
    id: 'swayam',
    title: 'SWAYAM Govt Portal',
    provider: 'Government of India',
    category: 'Courses & Certifications',
    difficulty: 'All Levels',
    description: 'National portal offering free interactive courses designed by top Indian university faculty.',
    usefulFor: 'UG & PG credit transfer, engineering fundamentals, AI & Data Science certifications.',
    logo: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=120&auto=format&fit=crop&q=80',
    officialUrl: 'https://swayam.gov.in/',
    tags: ['SWAYAM', 'Government Certifications', 'AI/ML', 'Engineering']
  },

  // CATEGORY 4: Coding
  {
    id: 'leetcode',
    title: 'LeetCode Problem Solving',
    provider: 'LeetCode',
    category: 'Coding',
    difficulty: 'Intermediate to Advanced',
    description: 'The premier online platform for practicing Data Structures & Algorithmic coding challenges.',
    usefulFor: 'Preparing for product company technical interviews (Google, Amazon, Microsoft, Meta).',
    logo: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=120&auto=format&fit=crop&q=80',
    officialUrl: 'https://leetcode.com/',
    tags: ['DSA', 'Product Companies', 'Coding Contests', 'Algorithm']
  },
  {
    id: 'geeksforgeeks',
    title: 'GeeksforGeeks CS Portal',
    provider: 'GeeksforGeeks',
    category: 'Coding',
    difficulty: 'All Levels',
    description: 'The ultimate computer science portal covering DSA explanations, company interview experiences, and tutorials.',
    usefulFor: 'Core CS subjects revision, SDE sheets, company-wise previous interview questions, and SQL tutorials.',
    logo: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=120&auto=format&fit=crop&q=80',
    officialUrl: 'https://www.geeksforgeeks.org/',
    tags: ['DSA Tutorials', 'Interview Experiences', 'SQL', 'C++/Java/Python']
  },

  // CATEGORY 5: Interview Preparation
  {
    id: 'indiabix',
    title: 'IndiaBIX Aptitude & Reasoning',
    provider: 'IndiaBIX',
    category: 'Interview Preparation',
    difficulty: 'Beginner to Intermediate',
    description: "India's most popular online library for quantitative aptitude, logical reasoning, verbal ability, and HR questions.",
    usefulFor: 'Clearing Round 1 Online Aptitude Assessments of IT companies (TCS, Infosys, Wipro, Accenture).',
    logo: 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=120&auto=format&fit=crop&q=80',
    officialUrl: 'https://www.indiabix.com/',
    tags: ['Aptitude', 'Logical Reasoning', 'Verbal Ability', 'Campus Drives']
  },
  {
    id: 'prepinsta',
    title: 'PrepInsta Placement Preparation',
    provider: 'PrepInsta',
    category: 'Interview Preparation',
    difficulty: 'All Levels',
    description: 'Targeted preparation materials, mock tests, and hiring pattern updates for 100+ Indian service & product companies.',
    usefulFor: 'Company-specific syllabus breakdowns (Infosys SP/DSE, TCS Prime/Digital, Cognizant GenC).',
    logo: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=120&auto=format&fit=crop&q=80',
    officialUrl: 'https://prepinsta.com/',
    tags: ['PrepInsta', 'Company Syllabus', 'Prime Mock Tests', 'Cognitive']
  }
];

export const INITIAL_QUIZ_QUESTIONS: QuizQuestion[] = [
  // 1. PYTHON
  {
    id: 'py_001',
    topic: 'Python',
    difficulty: 'Beginner',
    question: 'What is the output of `print(type([]) is list)` in Python 3?',
    options: ['True', 'False', 'TypeError', 'SyntaxError'],
    correctIndex: 0,
    explanation: 'In Python, `[]` constructs a list object. `type([])` returns `<class "list">`, which is identical (`is`) to `list`.',
    subtopic: 'Data Types',
    source: 'IndiaBIX'
  },
  {
    id: 'py_002',
    topic: 'Python',
    difficulty: 'Beginner',
    question: 'Which built-in Python function returns both index and value while iterating over a sequence?',
    options: ['enumerate()', 'zip()', 'map()', 'filter()'],
    correctIndex: 0,
    explanation: '`enumerate(iterable)` yields tuples of (index, item) during iteration.',
    subtopic: 'Built-in Functions',
    source: 'NPTEL'
  },
  {
    id: 'py_003',
    topic: 'Python',
    difficulty: 'Intermediate',
    question: 'What is the key difference between list `.append(x)` and list `.extend(x)` in Python?',
    options: [
      '.append adds x as a single element; .extend appends each item of iterable x individually',
      '.extend adds x as a single element; .append iterates through x',
      'Both methods behave identically for list inputs',
      '.extend works only on string inputs'
    ],
    correctIndex: 0,
    explanation: '`list.append([1,2])` appends `[1,2]` as a single nested list item, whereas `list.extend([1,2])` unpacks `1` and `2` into the list.',
    subtopic: 'Lists',
    source: 'GeeksforGeeks'
  },
  {
    id: 'py_004',
    topic: 'Python',
    difficulty: 'Intermediate',
    question: 'In Pandas, which method is used to drop rows containing missing (NaN) values?',
    options: ['df.dropna()', 'df.fillna()', 'df.remove_null()', 'df.clean()'],
    correctIndex: 0,
    explanation: '`df.dropna()` removes missing values from a DataFrame along a specified axis.',
    subtopic: 'Pandas',
    source: 'Testbook'
  },
  {
    id: 'py_005',
    topic: 'Python',
    difficulty: 'Advanced',
    question: 'What does a Python decorator (`@decorator`) do behind the scenes?',
    options: [
      'It takes a function as an argument and returns a modified wrapper function',
      'It compiles Python byte-code to C native memory',
      'It executes the function in a background thread',
      'It converts positional arguments into keyword arguments'
    ],
    correctIndex: 0,
    explanation: 'Decorators are higher-order functions that take a function object as input, wrap or modify its behavior, and return the new function.',
    subtopic: 'Decorators & Advanced Python',
    source: 'PlacePath Original'
  },

  // 2. C
  {
    id: 'c_001',
    topic: 'C',
    difficulty: 'Beginner',
    question: 'What is the size of `char` data type in C standard according to ISO C specification?',
    options: ['At least 1 byte (8 bits)', '4 bytes', '2 bytes', 'Depends on CPU clock speed'],
    correctIndex: 0,
    explanation: '`sizeof(char)` is defined to be exactly 1 byte in C language standard.',
    subtopic: 'Data Types',
    source: 'IndiaBIX'
  },
  {
    id: 'c_002',
    topic: 'C',
    difficulty: 'Intermediate',
    question: 'What does `malloc(sizeof(int) * 10)` return if memory allocation succeeds?',
    options: ['A pointer to the first allocated byte of memory (void*)', 'An integer array', 'The integer value 10', 'A NULL pointer'],
    correctIndex: 0,
    explanation: '`malloc` allocates requested bytes on the heap and returns a generic pointer `void*` pointing to the start of memory.',
    subtopic: 'Pointers & Dynamic Memory',
    source: 'GeeksforGeeks'
  },
  {
    id: 'c_003',
    topic: 'C',
    difficulty: 'Intermediate',
    question: 'Which header file in C must be included to use functions like `printf()` and `scanf()`?',
    options: ['<stdio.h>', '<stdlib.h>', '<conio.h>', '<math.h>'],
    correctIndex: 0,
    explanation: '`<stdio.h>` defines Standard Input / Output types, macros, and function prototypes.',
    subtopic: 'Header Files',
    source: 'PrepInsta'
  },

  // 3. C++
  {
    id: 'cpp_001',
    topic: 'C++',
    difficulty: 'Beginner',
    question: 'Which pillar of OOP allows a derived class to inherit properties from a base class in C++?',
    options: ['Inheritance', 'Polymorphism', 'Encapsulation', 'Abstraction'],
    correctIndex: 0,
    explanation: 'Inheritance allows a class to derive features and member variables from another class.',
    subtopic: 'OOP Concepts',
    source: 'IndiaBIX'
  },
  {
    id: 'cpp_002',
    topic: 'C++',
    difficulty: 'Intermediate',
    question: 'What is the main difference between a C++ `std::vector` and a traditional C-style array?',
    options: [
      'std::vector can resize dynamically at runtime, while static C-array has fixed size',
      'C-style array stores elements on heap, vector on stack',
      'vector cannot hold user-defined structures',
      'C-style array provides O(1) access while vector provides O(N)'
    ],
    correctIndex: 0,
    explanation: '`std::vector` is a dynamic array template in C++ STL that manages memory reallocation automatically.',
    subtopic: 'STL & Vectors',
    source: 'GeeksforGeeks'
  },

  // 4. JAVA
  {
    id: 'java_001',
    topic: 'Java',
    difficulty: 'Beginner',
    question: 'Which of the following is NOT a primitive data type in Java?',
    options: ['String', 'int', 'boolean', 'double'],
    correctIndex: 0,
    explanation: '`String` in Java is an immutable reference class, whereas `int`, `boolean`, and `double` are primitive types.',
    subtopic: 'Data Types',
    source: 'IndiaBIX'
  },
  {
    id: 'java_002',
    topic: 'Java',
    difficulty: 'Intermediate',
    question: 'What is the difference between `==` and `.equals()` when comparing two String objects in Java?',
    options: [
      '== compares memory reference addresses; .equals() compares string sequence content',
      '.equals() compares memory reference addresses; == compares content',
      'Both compare string content identically',
      '== is only used for integers in Java'
    ],
    correctIndex: 0,
    explanation: '`==` tests identity (whether two references point to exact same memory address), whereas `.equals()` tests value equivalence.',
    subtopic: 'Strings & Memory',
    source: 'GeeksforGeeks'
  },

  // 5. DSA
  {
    id: 'dsa_001',
    topic: 'DSA',
    difficulty: 'Beginner',
    question: 'What is the time complexity of searching an element in a balanced Binary Search Tree (BST)?',
    options: ['O(log N)', 'O(N)', 'O(1)', 'O(N log N)'],
    correctIndex: 0,
    explanation: 'Tree height in a balanced BST is `log2(N)`, so search eliminates half the remaining nodes at each step.',
    subtopic: 'Trees',
    source: 'LeetCode'
  },
  {
    id: 'dsa_002',
    topic: 'DSA',
    difficulty: 'Intermediate',
    question: 'Which data structure operates on a First-In, First-Out (FIFO) principle?',
    options: ['Queue', 'Stack', 'Tree', 'Graph'],
    correctIndex: 0,
    explanation: 'A Queue processes items in FIFO order (the first element enqueued is the first to be dequeued).',
    subtopic: 'Queues & Stacks',
    source: 'IndiaBIX'
  },
  {
    id: 'dsa_003',
    topic: 'DSA',
    difficulty: 'Advanced',
    question: 'Which algorithm is used to find the Single-Source Shortest Path in a weighted graph with non-negative edge weights?',
    options: ['Dijkstra Algorithm', 'Bellman-Ford Algorithm', 'Floyd-Warshall Algorithm', 'Kruskal Algorithm'],
    correctIndex: 0,
    explanation: 'Dijkstra uses a priority queue to greedily compute shortest paths from a single source in `O((V+E) log V)` time.',
    subtopic: 'Graphs',
    source: 'GeeksforGeeks'
  },

  // 6. DBMS & SQL
  {
    id: 'dbms_001',
    topic: 'DBMS',
    difficulty: 'Intermediate',
    question: 'What does the "I" stand for in ACID properties of Database Systems?',
    options: ['Isolation', 'Integrity', 'Indexing', 'Inheritance'],
    correctIndex: 0,
    explanation: 'ACID stands for Atomicity, Consistency, Isolation, and Durability. Isolation ensures concurrent transactions do not interfere with each other.',
    subtopic: 'Transactions & ACID',
    source: 'GeeksforGeeks'
  },
  {
    id: 'sql_001',
    topic: 'SQL',
    difficulty: 'Beginner',
    question: 'Which SQL clause is used to filter records aggregated by a `GROUP BY` statement?',
    options: ['HAVING', 'WHERE', 'ORDER BY', 'LIMIT'],
    correctIndex: 0,
    explanation: '`WHERE` filters individual rows before grouping; `HAVING` filters aggregated groups after `GROUP BY`.',
    subtopic: 'Aggregations',
    source: 'IndiaBIX'
  },
  {
    id: 'sql_002',
    topic: 'SQL',
    difficulty: 'Intermediate',
    question: 'Which JOIN returns all rows from the left table and matched rows from the right table?',
    options: ['LEFT JOIN', 'RIGHT JOIN', 'INNER JOIN', 'FULL JOIN'],
    correctIndex: 0,
    explanation: '`LEFT JOIN` returns all records from the left table regardless of matching records in the right table.',
    subtopic: 'Joins',
    source: 'PrepInsta'
  },

  // 7. OPERATING SYSTEMS
  {
    id: 'os_001',
    topic: 'Operating Systems',
    difficulty: 'Beginner',
    question: 'What is the main difference between a Process and a Thread in an OS?',
    options: [
      'A process has its own isolated memory address space; threads share the memory of their parent process',
      'Threads have dedicated heap memory while processes do not',
      'Processes run only in user mode while threads run in kernel mode',
      'There is no difference between them'
    ],
    correctIndex: 0,
    explanation: 'Processes provide independent memory isolation, while threads are lightweight units of execution sharing process memory space.',
    subtopic: 'Process & Threads',
    source: 'IndiaBIX'
  },

  // 8. COMPUTER NETWORKS
  {
    id: 'cn_001',
    topic: 'Computer Networks',
    difficulty: 'Beginner',
    question: 'How many layers are defined in the theoretical OSI (Open Systems Interconnection) reference model?',
    options: ['7 Layers', '4 Layers', '5 Layers', '3 Layers'],
    correctIndex: 0,
    explanation: 'The OSI model has 7 layers: Physical, Data Link, Network, Transport, Session, Presentation, and Application.',
    subtopic: 'OSI Model',
    source: 'IndiaBIX'
  },

  // 9. QUANTITATIVE & LOGICAL APTITUDE
  {
    id: 'apt_001',
    topic: 'Aptitude',
    difficulty: 'Beginner',
    question: 'If a train traveling at 72 km/h crosses a 200m long bridge in 20 seconds, what is the length of the train?',
    options: ['200 meters', '150 meters', '250 meters', '300 meters'],
    correctIndex: 0,
    explanation: 'Speed = 72 km/h = 72 * (5/18) = 20 m/s. Distance = 20 * 20 = 400m. Train length = 400 - 200 = 200m.',
    subtopic: 'Speed & Distance',
    source: 'IndiaBIX'
  },
  {
    id: 'apt_002',
    topic: 'Aptitude',
    difficulty: 'Intermediate',
    question: 'An item is sold at ₹480 with a loss of 20%. At what price should it be sold to gain a 20% profit?',
    options: ['₹720', '₹600', '₹640', '₹800'],
    correctIndex: 0,
    explanation: '80% of Cost Price = ₹480 -> Cost Price = ₹600. To gain 20% profit, Selling Price = 120% of ₹600 = ₹720.',
    subtopic: 'Profit & Loss',
    source: 'Testbook'
  },

  // 10. DATA ANALYTICS & BUSINESS ANALYTICS
  {
    id: 'da_001',
    topic: 'Data Analytics',
    difficulty: 'Beginner',
    question: 'Which chart type is best suited for showing parts of a whole percentage breakdown?',
    options: ['Pie Chart / Donut Chart', 'Scatter Plot', 'Line Graph', 'Box Plot'],
    correctIndex: 0,
    explanation: 'Pie charts display static proportions and percentage compositions of a single categorical total.',
    subtopic: 'Data Visualization',
    source: 'Testbook'
  },

  // 11. AI / ML
  {
    id: 'aiml_001',
    topic: 'AI/ML',
    difficulty: 'Intermediate',
    question: 'Which Machine Learning algorithm category uses labeled dataset pairs for training?',
    options: ['Supervised Learning', 'Unsupervised Learning', 'Reinforcement Learning', 'Clustering'],
    correctIndex: 0,
    explanation: 'Supervised Learning trains predictive models using labeled (input, correct output) training pairs.',
    subtopic: 'Machine Learning Basics',
    source: 'GeeksforGeeks'
  },

  // 12. CLOUD COMPUTING
  {
    id: 'cloud_001',
    topic: 'Cloud Computing',
    difficulty: 'Beginner',
    question: 'What cloud service model provides virtual machines and storage (e.g. AWS EC2, Google Compute Engine)?',
    options: ['IaaS (Infrastructure as a Service)', 'PaaS (Platform as a Service)', 'SaaS (Software as a Service)', 'FaaS'],
    correctIndex: 0,
    explanation: 'IaaS provides raw infrastructure such as VMs, networking, and storage blocks.',
    subtopic: 'Cloud Architecture',
    source: 'Testbook'
  },

  // 13. ENGLISH & COMMUNICATION
  {
    id: 'eng_001',
    topic: 'English',
    difficulty: 'Beginner',
    question: 'Select the synonym for the word "METICULOUS":',
    options: ['Painstaking / Precise', 'Careless', 'Hasty', 'Obsolete'],
    correctIndex: 0,
    explanation: '"Meticulous" means showing great attention to detail; very careful and precise.',
    subtopic: 'Vocabulary & Verbal',
    source: 'IndiaBIX'
  }
];

export const INITIAL_COURSES: CourseItem[] = [
  {
    id: 'course_py_ds',
    title: 'Python for Data Science & Machine Learning',
    provider: 'NPTEL / IIT Madras',
    category: 'Data Science & AI',
    difficulty: 'Beginner to Intermediate',
    duration: '8 Weeks',
    skillsGained: ['Python', 'SQL', 'Statistics', 'Power BI'],
    description: 'Master Python syntax, NumPy, Pandas, Data Cleaning, Exploratory Data Analysis (EDA), and Scikit-Learn ML algorithms.',
    logo: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=150&auto=format&fit=crop&q=80',
    officialUrl: 'https://nptel.ac.in/courses/106106212',
    progress: 75,
    completed: false
  },
  {
    id: 'course_dsa_java',
    title: 'Data Structures & Algorithms in Java',
    provider: 'SWAYAM / IIT Kharagpur',
    category: 'Software Development',
    difficulty: 'Intermediate',
    duration: '12 Weeks',
    skillsGained: ['Java', 'DSA', 'OOP', 'C++'],
    description: 'Comprehensive coverage of Arrays, Linked Lists, Trees, Graphs, Sorting algorithms, and Dynamic Programming.',
    logo: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=150&auto=format&fit=crop&q=80',
    officialUrl: 'https://swayam.gov.in/courses',
    progress: 40,
    completed: false
  },
  {
    id: 'course_sql_analytics',
    title: 'Advanced SQL & Data Analytics Bootcamp',
    provider: 'Infosys Springboard',
    category: 'Data Analytics',
    difficulty: 'Beginner',
    duration: '4 Weeks',
    skillsGained: ['SQL', 'DBMS', 'Excel', 'Power BI'],
    description: 'Learn Window Functions, Subqueries, CTEs, Indexing, and visual dashboard creation for enterprise decision making.',
    logo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=150&auto=format&fit=crop&q=80',
    officialUrl: 'https://infyspringboard.onwingspan.com/',
    progress: 100,
    completed: true,
    certificateUrl: 'https://infyspringboard.onwingspan.com/certificates/sample-sql-cert'
  },
  {
    id: 'course_cloud_aws',
    title: 'AWS Cloud Practitioner & DevOps Essentials',
    provider: 'Coursera / AWS',
    category: 'Cloud Computing',
    difficulty: 'Intermediate',
    duration: '6 Weeks',
    skillsGained: ['Cloud', 'DevOps'],
    description: 'Hands-on training in EC2, S3, IAM, Lambda serverless, Docker containers, and CI/CD pipelines.',
    logo: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=150&auto=format&fit=crop&q=80',
    officialUrl: 'https://www.coursera.org/learn/aws-cloud-practitioner',
    progress: 10,
    completed: false
  }
];

export const INITIAL_CODING_PROBLEMS: CodingProblem[] = [
  {
    id: 'cp_1',
    title: 'Two Sum - Target Index Lookup',
    category: 'Arrays',
    difficulty: 'Easy',
    platform: 'LeetCode',
    url: 'https://leetcode.com/problems/two-sum/',
    solved: true,
    tags: ['Array', 'Hash Table', 'Amazon', 'Google']
  },
  {
    id: 'cp_2',
    title: 'Reverse a Singly Linked List In-Place',
    category: 'Linked Lists',
    difficulty: 'Easy',
    platform: 'GeeksforGeeks',
    url: 'https://practice.geeksforgeeks.org/problems/reverse-a-linked-list/1',
    solved: true,
    tags: ['Linked List', 'Infosys', 'TCS']
  },
  {
    id: 'cp_3',
    title: 'Longest Substring Without Repeating Characters',
    category: 'Strings',
    difficulty: 'Medium',
    platform: 'LeetCode',
    url: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/',
    solved: false,
    tags: ['Sliding Window', 'String', 'Amazon']
  },
  {
    id: 'cp_4',
    title: 'Lowest Common Ancestor in Binary Tree',
    category: 'Trees',
    difficulty: 'Medium',
    platform: 'LeetCode',
    url: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/',
    solved: false,
    tags: ['Tree', 'DFS', 'Google']
  },
  {
    id: 'cp_5',
    title: 'SQL Query: N-th Highest Salary in Employees',
    category: 'SQL',
    difficulty: 'Medium',
    platform: 'LeetCode',
    url: 'https://leetcode.com/problems/nth-highest-salary/',
    solved: true,
    tags: ['SQL', 'Subquery', 'Window Function', 'Deloitte']
  }
];

export const INITIAL_INTERVIEW_QUESTIONS: InterviewQuestionItem[] = [
  {
    id: 'iq_hr_1',
    question: 'Tell me about yourself and why you want to join our company.',
    answer: 'Structure your answer in 3 parts: 1) Present academic background & key projects, 2) Technical skills & relevant achievements, 3) Future aspirations and why the company\'s mission matches your career goals.',
    type: 'HR',
    category: 'General HR',
    completed: true
  },
  {
    id: 'iq_hr_2',
    question: 'What are your greatest strengths and weaknesses?',
    answer: 'State a genuine technical/analytical strength with proof. For weaknesses, state a non-fatal area you are actively improving (e.g. "I used to struggle with public speaking, so I joined college seminar presentations").',
    type: 'HR',
    category: 'Behavioral HR',
    completed: false
  },
  {
    id: 'iq_tech_1',
    question: 'Explain the difference between Process and Thread in Operating Systems.',
    answer: 'A Process is an independent executing program with its own dedicated virtual memory space. A Thread is a lightweight subset of a process that shares memory and resources with sibling threads.',
    type: 'Technical',
    category: 'Operating Systems',
    companyTag: 'TCS',
    completed: true
  },
  {
    id: 'iq_tech_2',
    question: 'What is the difference between WHERE and HAVING clause in SQL?',
    answer: 'WHERE filters individual rows before aggregation takes place. HAVING filters aggregated groups after GROUP BY execution.',
    type: 'Technical',
    category: 'SQL & DBMS',
    companyTag: 'Infosys',
    completed: true
  }
];

export const INITIAL_JOBS: JobOpportunity[] = [
  {
    id: 'job_1',
    company: 'Infosys',
    logo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=150&auto=format&fit=crop&q=80',
    role: 'Specialist Programmer (SP) / Digital Specialist Engineer (DSE)',
    location: 'Pan India (Bangalore / Pune / Hyderabad)',
    eligibility: 'B.Tech / BE 2025/2026 Batch (CSE, IT, ECE, EEE)',
    salary: '₹6.25 LPA - ₹9.5 LPA',
    deadline: 'Aug 30, 2026',
    type: 'Drive',
    applyUrl: 'https://www.infosys.com/careers/',
    tags: ['Campus Drive', 'Coding Round', 'Full-time']
  },
  {
    id: 'job_2',
    company: 'TCS',
    logo: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=150&auto=format&fit=crop&q=80',
    role: 'System Engineer (NQT Ninja & Digital Roles)',
    location: 'Pan India',
    eligibility: '60% throughout academics, BE / B.Tech / MCA',
    salary: '₹3.36 LPA - ₹7.0 LPA',
    deadline: 'Sep 15, 2026',
    type: 'Drive',
    applyUrl: 'https://www.tcs.com/careers',
    tags: ['TCS NQT', 'Freshers', 'Off-Campus']
  },
  {
    id: 'job_3',
    company: 'Google',
    logo: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=150&auto=format&fit=crop&q=80',
    role: 'Software Engineering Intern (Summer 2026)',
    location: 'Bangalore / Hyderabad',
    eligibility: 'Currently pursuing 3rd Year B.Tech in CS or related technical field',
    salary: '₹1.1 Lakh / month Stipend',
    deadline: 'Oct 05, 2026',
    type: 'Internship',
    applyUrl: 'https://careers.google.com/',
    tags: ['Summer Internship', 'DSA', 'Top Tier']
  },
  {
    id: 'job_4',
    company: 'Amazon',
    logo: 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=150&auto=format&fit=crop&q=80',
    role: 'SDE-1 (Software Development Engineer)',
    location: 'Bangalore / Hyderabad / Delhi NCR',
    eligibility: '2025 / 2026 B.Tech Graduates with strong DSA',
    salary: '₹28 LPA - ₹32 LPA',
    deadline: 'Oct 20, 2026',
    type: 'Drive',
    applyUrl: 'https://www.amazon.jobs/',
    tags: ['Product Company', 'Full-time', 'SDE-1']
  },
  {
    id: 'job_5',
    company: 'Deloitte',
    logo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=150&auto=format&fit=crop&q=80',
    role: 'Analyst - Technology Consulting',
    location: 'Hyderabad / Bangalore / Gurgaon',
    eligibility: 'All Engineering Graduates with 60%+',
    salary: '₹6.5 LPA - ₹7.6 LPA',
    deadline: 'Nov 10, 2026',
    type: 'Drive',
    applyUrl: 'https://www2.deloitte.com/',
    tags: ['Consulting', 'Big 4', 'Freshers']
  }
];

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_quiz',
    title: 'First Step',
    description: 'Complete your first placement preparation quiz.',
    icon: 'BrainCircuit',
    unlocked: true,
    unlockedAt: '2026-08-10'
  },
  {
    id: 'streak_5',
    title: 'Preparation Sentinel',
    description: 'Maintain a 5-day continuous preparation streak.',
    icon: 'Flame',
    unlocked: true,
    unlockedAt: '2026-08-15'
  },
  {
    id: 'resume_80',
    title: 'ATS Champion',
    description: 'Achieve an ATS Resume score above 80%.',
    icon: 'FileCheck',
    unlocked: false
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif_1',
    title: 'Infosys Off-Campus Drive Announced',
    message: 'Infosys Specialist Programmer registration is now open for 2026 batch!',
    time: '2 hours ago',
    read: false,
    type: 'company'
  },
  {
    id: 'notif_2',
    title: 'Weak Topic Detected: SQL Joins',
    message: 'Your recent DBMS quiz accuracy was 50%. Take the recommended SQL practice set.',
    time: 'Yesterday',
    read: false,
    type: 'quiz'
  }
];
