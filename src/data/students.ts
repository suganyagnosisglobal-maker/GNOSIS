import { SITE_CONFIG } from "@/data/gnosis";

// shortcut: points to the contact page until the Google Form URL is available; replace with the Google Form link.
export const STUDENT_FORM_URL = "/contact?type=student";
export const COLLEGE_CONTACT_URL = "/contact?type=student-programme";

export const STUDENT_META = {
  title: "On-Campus Student Services for Colleges | Gnosis Global",
  description:
    "Idea mentoring, entrepreneurship cohorts, funding opportunities and career guidance for college students, on your campus. Join at any stage.",
};

export const STUDENT_SERVICES = [
  {
    key: "idea",
    num: "01",
    title: "Idea to Impact mentoring",
    short: "One-to-one guidance to find a real problem and shape an idea.",
    join: "You are exploring, or have a problem or an idea.",
    cta: "Find my starting point",
    href: "#stage-1",
  },
  {
    key: "cohort",
    num: "02",
    title: "Entrepreneurship cohort",
    short: "Spark, Build and Launch: teamwork from an idea to a tested prototype and a pilot.",
    join: "Your idea is ready, or you have an early prototype.",
    cta: "Join a cohort",
    href: "#stage-2",
  },
  {
    key: "funding",
    num: "03",
    title: "Funding opportunities",
    short: "Help to find the right scheme, apply and pitch.",
    join: "You have a prototype or a startup.",
    cta: "Check my funding options",
    href: "#stage-3",
  },
  {
    key: "career",
    num: "04",
    title: "Career guidance",
    short: "Help to choose between a job, a startup and further study.",
    join: "You want direction for your career.",
    cta: "Plan my next step",
    href: "#stage-4",
  },
] as const;

const STAGE_ART: Record<string, { art: string; artAlt: string }> = {
  idea: {
    art: "/images/students/stage-idea.png",
    artAlt: "A student pointing at a glowing light bulb and a small plant",
  },
  cohort: {
    art: "/images/students/stage-cohort.png",
    artAlt: "Three students working together to launch a rocket",
  },
  funding: {
    art: "/images/students/stage-funding.png",
    artAlt: "A rising chart with coins and a rupee coin",
  },
  career: {
    art: "/images/students/stage-career.png",
    artAlt: "A student beside a large compass",
  },
};

export const STUDENT_JOURNEY = {
  intro:
    "Every student registers and speaks with the mentor first. The mentor finds out where the student is now, and support begins from that stage.",
  start: [
    {
      title: "Student registration",
      detail: "The student fills in the short registration form.",
      art: "/images/students/journey-registration.png",
      artAlt: "A student filling in a registration form on a clipboard",
    },
    {
      title: "First conversation with mentor",
      detail: "The mentor finds out where the student is now.",
      art: "/images/students/journey-conversation.png",
      artAlt: "A mentor and a student talking across a table",
    },
  ],
  stages: STUDENT_SERVICES.map((s) => ({ title: s.title, href: s.href, ...STAGE_ART[s.key] })),
};

export type StudentStage = {
  id: string;
  key: string;
  num: string;
  title: string;
  heading: string;
  description: string;
  join: string;
  whatYouDo: { label?: string; text: string }[];
  process: string[];
  leaveWith: string[];
  cta: string;
  tone: "ivory" | "gold" | "navy" | "white";
};

export const STUDENT_STAGES: StudentStage[] = [
  {
    id: "stage-1",
    key: "idea",
    num: "01",
    title: "Idea to Impact mentoring",
    heading: "Start with a problem that matters",
    description:
      "Every student starts with a conversation, not a business plan. Your mentor helps you find a problem worth solving, test whether it is real and shape an idea around it. Seminars, workshops and ideathons on campus give you more ways to begin.",
    join: "You want to explore, or you have a problem or an idea.",
    whatYouDo: [
      { text: "Talk through your interests, your idea or a problem you have noticed" },
      { text: "Speak to the people who face the problem" },
      { text: "Shape the idea with your mentor and decide what to do next" },
    ],
    process: ["Register", "First conversation", "Problem and idea work", "Ready for a cohort"],
    leaveWith: [
      "A real problem, and an idea worth testing",
      "Your mentor's advice on which cohort suits you",
    ],
    cta: "Find my starting point",
    tone: "ivory",
  },
  {
    id: "stage-2",
    key: "cohort",
    num: "02",
    title: "Entrepreneurship cohort",
    heading: "Build it with a team beside you",
    description:
      "When the idea is ready, your mentor moves you into a cohort. You join a team with students from other departments and work through three linked steps, with mentoring along the way.",
    join: "You have an idea your mentor feels is ready, or an early prototype.",
    whatYouDo: [
      { label: "Spark", text: "prove the problem through interviews and pitch what you learned." },
      { label: "Build", text: "make a prototype, test it with users, work out the cost and check what can be protected." },
      { label: "Launch", text: "run a pilot, look for the first customers and decide whether to register a company." },
    ],
    process: ["Join a team", "Spark", "Build", "Launch"],
    leaveWith: [
      "A prototype that people have tried, with a costing",
      "An intellectual property check before you show the idea in public",
      "A pilot or first customers, for teams that reach Launch",
    ],
    cta: "Join a cohort",
    tone: "gold",
  },
  {
    id: "stage-3",
    key: "funding",
    num: "03",
    title: "Funding opportunities",
    heading: "Be ready when the opportunity opens",
    description:
      "Good projects can miss funding because the team applies late or to the wrong scheme. We help you find schemes that suit your stage, such as innovation vouchers, seed funds, grants and CSR support, and prepare a strong application.",
    join: "You have a prototype or a startup and need funds to go further.",
    whatYouDo: [
      { text: "Check which schemes you are eligible for" },
      { text: "Prepare a budget, a project note and a pitch" },
      { text: "Practise with your mentor, then apply" },
    ],
    process: ["Eligibility check", "Scheme matched", "Application and pitch", "Follow-through"],
    leaveWith: [
      "A funding application ready to submit",
      "A pitch you can use again with incubators and investors",
    ],
    cta: "Check my funding options",
    tone: "navy",
  },
  {
    id: "stage-4",
    key: "career",
    num: "04",
    title: "Career guidance",
    heading: "See clearly what comes next",
    description:
      "Not every student will start a company, and every student needs a direction. We help you compare a job, a startup and further study, and use what you learned on the way to choose your next step.",
    join: "You want direction for your career, with or without a startup idea.",
    whatYouDo: [
      { text: "Explore career routes linked to your department" },
      { text: "Hear from people who have built companies and careers" },
      { text: "Set your own next step" },
    ],
    process: ["Your goals", "Routes compared", "Talk with a mentor", "Next step chosen"],
    leaveWith: [
      "A clearer view of the routes open to you",
      "One practical next step to act on",
    ],
    cta: "Plan my next step",
    tone: "white",
  },
];

export const COHORT_SUBSTAGES = [
  { key: "spark", label: "Spark", text: "Prove the problem through interviews and pitch what you learned." },
  { key: "build", label: "Build", text: "Make a prototype, test it with users, work out the cost and check what can be protected." },
  { key: "launch", label: "Launch", text: "Run a pilot, look for the first customers and decide whether to register a company." },
];

export const MENTOR = {
  name: "Suganya Gladies",
  role: "Founder, Gnosis Global",
  heading: "You bring the idea. You do not have to work it out alone.",
  bio: "Register with us and connect with Suganya Gladies, Founder of Gnosis Global, as your mentor. Suganya has spent more than 13 years in education, incubation and innovation, and has guided thousands of college students across India.",
  process: [
    { icon: "career", title: "Choose a stage", detail: "Choose a stage, or say you are not sure." },
    { icon: "register", title: "Fill in the registration form", detail: "Tell us where you are now in two or three lines." },
    { icon: "book", title: "Suganya reads your details", detail: "Suganya reads your details before the call." },
    { icon: "chat", title: "First conversation", detail: "Support begins from your stage." },
  ],
  questions: [
    "Is my problem or idea worth working on?",
    "What should I build or test first?",
    "Which funding scheme or career route could suit me?",
  ],
  formNote:
    "The form takes about three minutes. We use your details only to contact you about mentoring and our student services.",
};

export const COLLEGE_STEPS = [
  { icon: "discovery", title: "Discovery meeting", detail: "We meet leadership and departments to understand goals, student numbers and budgets." },
  { icon: "proposal", title: "Tailored proposal", detail: "We share a written proposal with programme design, costs per participant and timelines." },
  { icon: "campus", title: "Campus preparation", detail: "We plan the schedule, rooms, faculty coordinators and student communication with your team." },
  { icon: "delivery", title: "Delivery", detail: "We run the programme on campus with our mentors and partners." },
  { icon: "follow", title: "Follow-through", detail: "We close with feedback, outcome reports and evidence, then plan the next academic cycle." },
];

export const COLLEGE_GAINS = [
  { icon: "team", title: "Year-round innovation", text: "Student innovation activity that runs through the year, not only on event days." },
  { icon: "book", title: "IIC reporting", text: "Activities your Institution's Innovation Council (IIC) can report." },
  { icon: "ipr", title: "NAAC and NIRF evidence", text: "Attendance, photographs, feedback and outcomes organised as evidence for NAAC and NIRF work." },
  { icon: "mentor", title: "Faculty experience", text: "Faculty who gain experience of guiding student teams." },
];

export const STUDENT_STATS = [
  { value: 13, suffix: "+", label: "Years in education, incubation and innovation" },
  { value: 15000, suffix: "+", label: "College students mentored across India" },
  { value: 4, suffix: "×", label: "National jury member, Smart India Hackathon" },
  { value: 24, suffix: "", label: "Student startup ideas funded through EDII-TN Innovation Voucher Programme (₹1.2 crore raised)" },
];

export const STUDENT_FAQ = [
  {
    q: "Which students can take part?",
    a: "Students from every department. Mixed teams often work better, because each student brings a different skill.",
  },
  {
    q: "Does a student need an idea to join?",
    a: "No. Idea to Impact mentoring begins with finding a problem, so students can start with curiosity alone.",
  },
  {
    q: "Must a student go through all four stages?",
    a: "No. A student can join at any stage, and we give support to match. Someone with a prototype can go straight to funding support, for example.",
  },
  {
    q: "How does a student connect with a mentor?",
    a: "Press the button beside any stage and fill in the short registration form. Suganya reads the details and contacts the student.",
  },
  {
    q: "Can a college start with one stage?",
    a: "Yes. Each stage works on its own, and you can add others later.",
  },
  {
    q: "What else can you run on our campus?",
    a: "Seminars, workshops, ideathons and hackathons, a pre-incubation set-up, and research and intellectual property (IPR) cells. Ask us to add them to your plan.",
  },
  {
    q: "Do you promise funding, a patent or a rank?",
    a: "No. Funding bodies, patent offices and ranking agencies make those decisions. We help your students prepare well and keep the evidence in order.",
  },
  {
    q: "What does the college provide?",
    a: "A coordinator, faculty mentors, a room with internet, access to labs where needed, and time in the calendar.",
  },
];

export const STUDENT_CONTACT = {
  phone: SITE_CONFIG.phone,
  phoneHref: `tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`,
  whatsappHref: `https://wa.me/${SITE_CONFIG.whatsapp}`,
  email: SITE_CONFIG.email,
  location: SITE_CONFIG.location,
};
