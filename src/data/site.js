// All site content lives here. Sources: résumé PDF, GitHub READMEs (SamyySwift).
// `note` marks places where the owner should add detail (listed in the hand-off message).

export const site = {
  name: 'Samuel Okon',
  handle: 'SamSwift',
  role: 'AI and automation engineer',
  city: 'Abuja, Nigeria',
  tz: 'Africa/Lagos',
  email: 'samueludofia94@gmail.com',
  url: 'https://samswift-portfolio.vercel.app',
  status: 'Open to AI engineer roles',
  heroLine: 'AI engineer building agents, retrieval systems and vision models that hold up in production.',
  summary:
    'I design agentic systems that connect language models to real data and real APIs, then ship them as services other people depend on. My work spans LangGraph agents with human approval gates, retrieval pipelines that grade their own answers, computer vision models in production, and the automation that keeps a business moving.',
}

export const socials = [
  { name: 'GitHub', handle: '/SamyySwift', href: 'https://github.com/SamyySwift' },
  { name: 'LinkedIn', handle: 'in/SamyySwift', href: 'https://www.linkedin.com/in/SamyySwift' },
]

export const metrics = [
  { value: 40, suffix: '%', label: 'lower response latency across Sartor APIs and inference pipelines' },
  { value: 92, suffix: '%', label: 'accuracy of a YOLOv5 model that redacts names, signatures, emails and phone numbers' },
  { value: 50, suffix: '%', label: 'shorter model deployment time after adopting MLOps practices at Zimmerman' },
  { value: 85, suffix: '', label: 'public repositories on GitHub' },
]

// Architecture graphs use a 1000 x 420 canvas. kind: start | node | gate | end.
// edge: [from, to, label?, bend?]. run: the path the scroll-driven pulse follows.
export const projects = [
  {
    slug: 'swift-agent',
    title: 'Swift Agent',
    year: '2026',
    role: 'Design and build',
    kicker: 'An AI data analyst that asks before it acts',
    summary:
      'Upload a spreadsheet, ask questions in chat, get SQL and interactive charts. Anything destructive pauses for human approval.',
    stack: ['LangGraph', 'MCP', 'LangChain', 'LangSmith', 'Postgres', 'Plotly', 'Next.js'],
    problem:
      'Data work bounces between spreadsheets, SQL clients and charting tools. An agent with database access speeds that up, but handing it to a chat box without a safety layer is a risk.',
    approach: [
      'CSV and Excel files uploaded in chat are parsed with Pandas, loaded into a provisioned Postgres table and opened up for full SQL.',
      'The agent writes and runs Python to produce Plotly charts, rendered interactively in the Next.js frontend.',
      'Protected tools, such as migrations and project deletion, stop at a human-in-the-loop gate. The user can approve, edit the arguments, send feedback or reject.',
      'LangChain fallbacks switch to a second model, with tool calling intact, if the first one times out. LangSmith traces every run.',
    ],
    outcome:
      'Live and usable today. Every sensitive action passes through an approval step before it runs, and a whole conversation, charts included, exports to PDF.',
    links: [
      { label: 'Live demo', href: 'https://swift-agent-five.vercel.app/' },
      { label: 'Source', href: 'https://github.com/SamyySwift/swift-agent' },
    ],
    seed: 11,
    image: '/work/swift-agent.jpg',
    arch: {
      nodes: [
        { id: 'user', x: 80, y: 210, label: 'Chat + file upload', kind: 'start' },
        { id: 'agent', x: 270, y: 210, label: 'LangGraph agent', kind: 'node' },
        { id: 'parse', x: 500, y: 330, label: 'Pandas + Postgres', kind: 'node' },
        { id: 'plot', x: 730, y: 330, label: 'Plotly charts', kind: 'node' },
        { id: 'gate', x: 500, y: 90, label: 'Human approval', kind: 'gate' },
        { id: 'tools', x: 730, y: 90, label: 'Protected MCP tools', kind: 'node' },
        { id: 'ui', x: 910, y: 210, label: 'Next.js UI', kind: 'end' },
      ],
      edges: [
        ['user', 'agent'],
        ['agent', 'parse'],
        ['parse', 'plot'],
        ['plot', 'ui'],
        ['agent', 'gate'],
        ['gate', 'tools', 'approve'],
        ['tools', 'ui'],
        ['gate', 'agent', 'reject', 40],
      ],
      run: ['user', 'agent', 'gate', 'tools', 'ui'],
    },
  },
  {
    slug: 'covert-label-generator',
    title: 'Covert Label Generator',
    year: '2025',
    role: 'AI/ML lead, Sartor Limited (contract)',
    kicker: 'Counterfeit detection with deep learning and a blockchain record',
    summary:
      'An AI system for authenticating products, built as an MVP in under a quarter and wired into the rest of the Sartor platform.',
    stack: ['Python', 'Deep learning', 'Blockchain', 'FastAPI', 'AWS'],
    problem: 'Counterfeit goods are hard to catch at the point of sale, and a printed mark proves little without a record you can trust.',
    approach: [
      'Designed the system and led the MVP: a deep learning model for the covert label, paired with blockchain integration for secure product authentication.',
      'Trained and deployed ML models across the CRM, LMS, Chain and corporate website, so the same intelligence serves every Sartor surface.',
      'Built the APIs and inference pipelines behind it, working daily with product designers and front-end engineers.',
    ],
    outcome:
      'The first complete MVP, with working blockchain integration, shipped in Q3 2025, ahead of the contract milestone. API and inference latency dropped by 40%.',
    links: [],
    seed: 23,
    note: 'Résumé facts only. Add screenshots and an architecture diagram once Sartor clears them.',
    arch: null,
  },
  {
    slug: 'agentic-rag',
    title: 'Agentic RAG',
    year: '2026',
    role: 'Design and build',
    kicker: 'Retrieval that grades itself before it answers',
    summary: 'A LangGraph workflow that routes each question, checks every document it retrieves, and checks its own answer for hallucination.',
    stack: ['LangGraph', 'LangChain', 'Chroma', 'Groq', 'Python'],
    problem: 'Plain RAG answers with confidence from whatever it retrieved, relevant or not.',
    approach: [
      'A question router picks the local vector store or a direct web search.',
      'Retrieved documents are graded one by one. If any is irrelevant, the graph falls back to web search.',
      'The generated answer goes through a hallucination grader, then an answer grader. Ungrounded answers regenerate, and unhelpful ones go back to search.',
    ],
    outcome: 'A stateful graph that verifies its own retrieval and its own output before it replies. Open source.',
    links: [{ label: 'Source', href: 'https://github.com/SamyySwift/langgraph-agentic-rag' }],
    seed: 37,
    arch: {
      nodes: [
        { id: 'q', x: 70, y: 210, label: 'Question', kind: 'start' },
        { id: 'route', x: 235, y: 210, label: 'Router', kind: 'gate' },
        { id: 'ret', x: 420, y: 90, label: 'Retrieve', kind: 'node' },
        { id: 'web', x: 420, y: 335, label: 'Web search', kind: 'node' },
        { id: 'grade', x: 600, y: 90, label: 'Grade docs', kind: 'gate' },
        { id: 'gen', x: 640, y: 210, label: 'Generate', kind: 'node' },
        { id: 'hal', x: 840, y: 100, label: 'Grounded?', kind: 'gate' },
        { id: 'ans', x: 880, y: 320, label: 'Useful?', kind: 'end' },
      ],
      edges: [
        ['q', 'route'],
        ['route', 'ret', 'vector store'],
        ['route', 'web', 'web'],
        ['ret', 'grade'],
        ['grade', 'gen', 'relevant'],
        ['grade', 'web', 'irrelevant', 30],
        ['web', 'gen'],
        ['gen', 'hal'],
        ['hal', 'gen', 'retry', 40],
        ['hal', 'ans', 'grounded'],
        ['ans', 'web', 'not useful', 60],
      ],
      run: ['q', 'route', 'ret', 'grade', 'gen', 'hal', 'ans'],
    },
  },
  {
    slug: 'reflexion-agent',
    title: 'Reflexion Agent',
    year: '2026',
    role: 'Design and build',
    kicker: 'A research loop that critiques its own draft',
    summary: 'Draft, search, revise. The agent finds what its first answer missed and returns a cited response.',
    stack: ['LangGraph', 'LangChain', 'LangSmith', 'Tavily', 'Pydantic', 'OpenRouter'],
    problem: 'A single LLM pass hallucinates or skips detail, and it never notices.',
    approach: [
      'A draft node answers from internal knowledge, critiques itself and writes search queries for what it does not know.',
      'An execute-tools node runs those queries on Tavily for fresh information.',
      'A revise node rewrites the answer with the new evidence and citations. Pydantic schemas keep queries and critiques structured.',
    ],
    outcome: 'Cited, self-corrected answers to complex questions, with the whole run traced in LangSmith.',
    links: [{ label: 'Source', href: 'https://github.com/SamyySwift/Reflexion-Agent-Langgraph' }],
    seed: 41,
    arch: {
      nodes: [
        { id: 'q', x: 80, y: 210, label: 'Question', kind: 'start' },
        { id: 'draft', x: 300, y: 210, label: 'Draft + critique', kind: 'node' },
        { id: 'tools', x: 540, y: 100, label: 'Tavily search', kind: 'node' },
        { id: 'rev', x: 700, y: 290, label: 'Revise', kind: 'gate' },
        { id: 'out', x: 900, y: 210, label: 'Cited answer', kind: 'end' },
      ],
      edges: [
        ['q', 'draft'],
        ['draft', 'tools'],
        ['tools', 'rev'],
        ['rev', 'tools', 'search again', 50],
        ['rev', 'out'],
      ],
      run: ['q', 'draft', 'tools', 'rev', 'out'],
    },
  },
  {
    slug: 'gatekeeper',
    title: 'Gatekeeper',
    year: '2026',
    role: 'Design and build',
    kicker: 'Door access that checks the face behind the badge',
    summary: 'Face recognition and liveness checks at the door, with background alarms for unknown people and tailgating.',
    stack: ['Python', 'InsightFace', 'MiniFASNet', 'SQLite', 'OpenCV'],
    problem: 'A badge proves someone holds a card. It does not prove the holder is the person at the door.',
    approach: [
      'When someone badges in, the face is matched to the badge holder, checked for liveness so a photo or screen fails, and checked against the zones that person may enter.',
      'The system answers the door controller with grant or deny.',
      'In the background it watches for unknown people, uncleared zones, tailgating and cameras that go offline or are tampered with.',
      'Every decision and alarm is stored with a snapshot for review.',
    ],
    outcome:
      'A reference implementation with an automated test suite, run end to end on sample clips. The README is plain that thresholds are uncalibrated and the default model is research licensed, so it is not a certified product.',
    links: [{ label: 'Source', href: 'https://github.com/SamyySwift/surveilance' }],
    seed: 53,
    arch: {
      nodes: [
        { id: 'badge', x: 70, y: 210, label: 'Badge swipe', kind: 'start' },
        { id: 'face', x: 290, y: 100, label: 'Face match', kind: 'node' },
        { id: 'live', x: 290, y: 320, label: 'Liveness', kind: 'node' },
        { id: 'zone', x: 510, y: 210, label: 'Zone check', kind: 'gate' },
        { id: 'dec', x: 720, y: 210, label: 'Grant or deny', kind: 'node' },
        { id: 'log', x: 910, y: 210, label: 'Snapshot log', kind: 'end' },
        { id: 'alarm', x: 720, y: 360, label: 'Background alarms', kind: 'node' },
      ],
      edges: [
        ['badge', 'face'],
        ['badge', 'live'],
        ['face', 'zone'],
        ['live', 'zone'],
        ['zone', 'dec'],
        ['dec', 'log'],
        ['alarm', 'log'],
      ],
      run: ['badge', 'face', 'zone', 'dec', 'log'],
    },
  },
  {
    slug: 'engineering-team-crew',
    title: 'Engineering Team Crew',
    year: '2026',
    role: 'Design and build',
    kicker: 'Four agents that turn a requirement into tested code',
    summary: 'A CrewAI team: a lead, a backend engineer, a frontend engineer and a tester working in sequence.',
    stack: ['CrewAI', 'Python', 'Gradio', 'YAML configs'],
    problem: 'Going from a one-line requirement to a design, a module, a UI and tests takes several roles.',
    approach: [
      'The engineering lead writes a design document covering classes and methods.',
      'The backend engineer implements the Python module from that design.',
      'The frontend engineer builds a Gradio app to demonstrate it, and the test engineer writes the unit tests.',
      'Agents and tasks are defined in YAML, so a new role is a config change.',
    ],
    outcome: 'One prompt in, a design doc, a working module, a demo UI and unit tests out.',
    links: [{ label: 'Source', href: 'https://github.com/SamyySwift/engineering-team-crew' }],
    seed: 67,
    arch: {
      nodes: [
        { id: 'lead', x: 90, y: 210, label: 'Design', kind: 'start' },
        { id: 'be', x: 300, y: 210, label: 'Backend code', kind: 'node' },
        { id: 'fe', x: 520, y: 210, label: 'Gradio UI', kind: 'node' },
        { id: 'test', x: 720, y: 210, label: 'Unit tests', kind: 'node' },
        { id: 'out', x: 910, y: 210, label: 'Output', kind: 'end' },
      ],
      edges: [
        ['lead', 'be'],
        ['be', 'fe'],
        ['fe', 'test'],
        ['test', 'out'],
      ],
      run: ['lead', 'be', 'fe', 'test', 'out'],
    },
  },
  {
    slug: 'ai-automations',
    title: 'AI Automations',
    year: '2025',
    role: 'Design and build',
    kicker: 'n8n workflows for hiring, lead capture and knowledge retrieval',
    summary: 'End-to-end automations that move real business data between Gmail, Drive, Sheets, webhooks and a RAG layer.',
    stack: ['n8n', 'Gmail', 'Google Drive', 'Google Sheets', 'Webhooks'],
    problem: 'Hiring inboxes, social leads and internal knowledge pile up faster than people can sort them.',
    approach: [
      'HR hiring: resumes arrive by Gmail, are filed in Google Drive and analyzed for candidate information.',
      'Lead capture: an Instagram bot collects leads and hands them on for follow-up.',
      'RAG: a knowledge workflow that retrieves before it generates.',
    ],
    outcome: 'Three documented workflows, each with its node graph in the repository.',
    links: [{ label: 'Source', href: 'https://github.com/SamyySwift/AI-Automations' }],
    seed: 71,
    arch: {
      nodes: [
        { id: 'mail', x: 90, y: 210, label: 'Gmail trigger', kind: 'start' },
        { id: 'drive', x: 330, y: 210, label: 'Save to Drive', kind: 'node' },
        { id: 'an', x: 580, y: 210, label: 'Analyze candidate', kind: 'gate' },
        { id: 'sheet', x: 860, y: 210, label: 'Record in Sheets', kind: 'end' },
      ],
      edges: [
        ['mail', 'drive'],
        ['drive', 'an'],
        ['an', 'sheet'],
      ],
      run: ['mail', 'drive', 'an', 'sheet'],
    },
  },
  {
    slug: 'ar-face-filters',
    title: 'AR face filters',
    year: '2022',
    role: 'Design and build',
    kicker: 'Face filters served from a FastAPI app',
    summary: 'MediaPipe finds the face, OpenCV overlays the filter, FastAPI serves it to the browser.',
    stack: ['MediaPipe', 'OpenCV', 'FastAPI', 'Uvicorn'],
    problem: 'Face filters usually live inside closed apps. This one runs as a small web service anyone can call.',
    approach: [
      'MediaPipe tracks facial landmarks in each frame.',
      'OpenCV places and blends the filter over the face.',
      'FastAPI and Uvicorn serve it as a local web app.',
    ],
    outcome: 'A working web app and the most starred repository on my profile.',
    links: [{ label: 'Source', href: 'https://github.com/SamyySwift/AR-Filters-using-Mediapipe-deployed-with-fastapi' }],
    seed: 83,
    arch: {
      nodes: [
        { id: 'cam', x: 100, y: 210, label: 'Camera frame', kind: 'start' },
        { id: 'mp', x: 350, y: 210, label: 'MediaPipe landmarks', kind: 'node' },
        { id: 'cv', x: 620, y: 210, label: 'OpenCV overlay', kind: 'node' },
        { id: 'api', x: 880, y: 210, label: 'FastAPI response', kind: 'end' },
      ],
      edges: [
        ['cam', 'mp'],
        ['mp', 'cv'],
        ['cv', 'api'],
      ],
      run: ['cam', 'mp', 'cv', 'api'],
    },
  },
]

export const shipped = [
  { name: 'Full Speed', what: 'Vehicle transport across Nigeria: client and driver apps, admin dashboard, live GPS tracking', stack: 'Flutter, Node, React', href: 'https://consult-app-zeta.vercel.app', shot: '/work/consult-app.jpg' },
  { name: 'iSwift Audio', what: 'Drum Debleeder, a drum gate plugin with cymbal de-bleed, and its product site', stack: 'C++, JUCE', href: 'https://www.iswiftaudio.com', shot: '/work/iswiftaudio.jpg' },
  { name: 'GreenRev', what: 'Automotive marketplace joining buyers with dealers, parts vendors and mechanics', stack: 'Next.js', href: 'https://www.greenrevs.com', shot: '/work/greenrevs.jpg' },
  { name: 'BT Motors', what: 'Car dealership site with inventory, services and repairs', stack: 'React, TypeScript', href: 'https://bt-motors.vercel.app', shot: '/work/bt-motors.jpg' },
]

export const experience = [
  {
    period: 'Jun 2025 to now',
    start: 2025,
    company: 'Sartor Limited',
    role: 'Python developer, AI/ML and CLG lead',
    place: 'Remote contract, Abuja',
    points: [
      'Led design and MVP of the Covert Label Generator, a counterfeit detection system that joins deep learning and blockchain.',
      'Trained and deployed ML models across the CRM, LMS, Chain and corporate website.',
      'Cut API and inference latency by 40%.',
    ],
  },
  {
    period: 'Sep 2024 to Nov 2025',
    start: 2024,
    company: 'GoMyCode',
    role: 'Data science instructor',
    place: 'Abuja',
    points: [
      'Taught Python, data manipulation, visualization and machine learning, and mentored students through portfolio projects.',
      'Named Best Instructor.',
    ],
  },
  {
    period: 'Aug to Nov 2023',
    start: 2023,
    company: 'Kaggle',
    role: 'KaggleX mentee',
    place: 'Remote',
    points: [
      'Built a plant disease detection system as the final project and won a KaggleX Project Spotlight.',
      'Competed on Kaggle and joined workshops led by industry experts.',
    ],
  },
  {
    period: 'Sep 2022 to Jan 2023',
    start: 2022,
    company: 'Zimmerman B.V.',
    role: 'Machine learning engineer intern',
    place: 'Remote',
    points: [
      'Built a YOLOv5, TensorFlow and OpenCV model that redacts signatures, names, emails and phone numbers at 92% accuracy.',
      'Deployed models on Kubernetes with Docker and cut deployment time by 50% with MLOps practices.',
      'Raised the accuracy of a Global Fund model by 30%.',
    ],
  },
  {
    period: 'Dec 2021 to Jul 2022',
    start: 2021,
    company: 'Zummit Africa',
    role: 'Junior data scientist',
    place: 'Lagos',
    points: [
      'Added version control and unit testing, which cut bugs by 40%.',
      'Processed datasets of over 1M rows and halved processing time.',
      'Shipped end-to-end solutions with Keras, TensorFlow and PyTorch alongside cross-functional teams.',
    ],
  },
  {
    period: 'Feb to Jul 2020',
    start: 2020,
    company: 'Hamoye AI Labs',
    role: 'Data science intern',
    place: 'Lagos',
    points: [
      'Built a hotel recommender from reviews with 95% accuracy.',
      'Trained a k-means model for population segmentation.',
    ],
  },
]

export const tools = [
  { group: 'Languages', items: ['Python', 'JavaScript', 'TypeScript'] },
  { group: 'Agents', items: ['LangGraph', 'LangChain', 'CrewAI', 'Microsoft AutoGen', 'OpenAI Agents SDK', 'MCP', 'LangSmith', 'n8n'] },
  { group: 'ML and vision', items: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'HuggingFace', 'YOLOv5', 'OpenCV', 'MediaPipe', 'NLP'] },
  { group: 'Cloud and MLOps', items: ['AWS ECR', 'App Runner', 'Lambda', 'API Gateway', 'Google Cloud', 'Docker', 'Kubernetes', 'MLflow', 'Prefect'] },
  { group: 'Data', items: ['PostgreSQL', 'MongoDB', 'Supabase', 'Pinecone', 'Chroma'] },
  { group: 'Web', items: ['FastAPI', 'Flask', 'Node.js', 'Express', 'React', 'Next.js'] },
]

export const credentials = {
  education: {
    school: 'Federal University of Technology Owerri',
    degree: 'B.Eng, Electrical and Electronic Engineering',
    year: '2023',
    detail: 'CGPA 4.41 of 5.0. IEEE member.',
  },
  certs: [
    { issuer: 'DataCamp', name: 'AI Engineer for Developers Associate', href: 'https://www.datacamp.com/certificate/AIEDA0010120062362' },
    { issuer: 'Google Cloud', name: 'Generative AI Fundamentals', href: 'https://www.cloudskillsboost.google/public_profiles/c318db42-49ad-4795-ada4-bbccf15b5a08/badges/4786326' },
    { issuer: 'DeepLearning.AI', name: 'Generative AI with Large Language Models' },
    { issuer: 'DeepLearning.AI', name: 'Machine Learning Specialization' },
    { issuer: 'DeepLearning.AI', name: 'Neural Networks and Deep Learning' },
    { issuer: 'DeepLearning.AI', name: 'Improving Deep Neural Networks' },
  ],
  awards: [
    { name: 'KaggleX Scholarship', by: 'Kaggle' },
    {
      name: 'KaggleX Project Spotlight',
      by: 'Kaggle',
      href: 'https://www.linkedin.com/posts/kaggle_kagglex-project-spotlight-samuel-okon-activity-7181768332969177088-f200',
    },
    { name: 'Best Instructor', by: 'GoMyCode' },
  ],
}

export const getProject = (slug) => projects.find((p) => p.slug === slug)
export const nextProject = (slug) => {
  const i = projects.findIndex((p) => p.slug === slug)
  return projects[(i + 1) % projects.length]
}
