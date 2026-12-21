export const INITIAL_POST = {
  title: "Why choose CU Uttar Pradesh for B.Tech CSE (IoT & AI)",
  slug: "why-choose-cu-up-for-btech-cse-iot-and-ai",
  excerpt:
    "Labs built with industry, a curriculum that moves with the field, and placements that start in the second year. What the programme looks like from the inside.",
  category: "Engineering",
  cover: "/img/btech-iot.webp",
  coverAlt: "Students working on an IoT board in the engineering lab",
  programmes: ["B.Tech CSE (IoT & AI)", "B.Tech CSE"],
  schools: ["Engineering"],
  form: "default" as "default" | "phd" | "none",
  author: "Neha Verma",
  date: "2026-12-22",
};

export type Post = typeof INITIAL_POST;

export const INITIAL_HTML = `
<p>Most engineering programmes teach the internet of things as a single elective. At Chandigarh University, Uttar Pradesh, it is the spine of the degree: <mark>every semester adds a layer, from sensors and circuits to cloud platforms and the models that run on them.</mark></p>
<h2>A curriculum that moves with the field</h2>
<p>The syllabus is reviewed each year with the programme's industry partners. When edge computing became the default for connected devices, it moved from a final-year option into the third semester.</p>
<ul>
<li>Embedded systems and sensor networks from year one</li>
<li>Machine learning on devices with limited power</li>
<li>Security for connected systems, taught with live hardware</li>
</ul>
<h2>Labs that look like the industry</h2>
<p>Students build on the same boards and platforms that companies ship with. The IoT and robotics labs stay open late, and most projects start as a problem a partner company brings in.</p>
<blockquote>The best project I did here started as a broken sensor on a factory floor.</blockquote>
<h2>Placements from the second year</h2>
<p>Internships open from the fourth semester. By the final year, students have at least two industry projects on their record, which is what recruiters ask about first.</p>
<p>Applications for the 2027 session are open. <a href="https://www.culko.in/admisions">See how to apply</a>.</p>
`;

export const PROGRAMME_OPTIONS = [
  "B.Tech CSE (IoT & AI)",
  "B.Tech CSE",
  "B.Tech CSE (Cyber Security) with Quick Heal",
  "B.Sc. Data Science (Hons.)",
  "MCA (AI & ML) with SAS",
  "MBA (Data Science & AI) with SAS",
];

export const SCHOOL_OPTIONS = ["Engineering", "Computing", "Sciences", "Business", "Law", "Design"];

export type Thread = {
  id: string;
  who: "neha" | "rohit" | "varun";
  quote: string;
  text: string;
  when: string;
  replies?: { who: "neha" | "rohit" | "varun"; text: string; when: string }[];
  resolved?: boolean;
};

export const THREADS: Thread[] = [
  {
    id: "t1",
    who: "rohit",
    quote: "every semester adds a layer, from sensors and circuits to cloud platforms…",
    text: "Can we name the semester where cloud platforms start? Admissions keeps getting asked.",
    when: "18 min",
    replies: [{ who: "neha", text: "Semester 4. Adding it.", when: "9 min" }],
  },
];

export type Version = {
  id: string;
  who: "neha" | "rohit" | "varun" | "agent";
  when: string;
  day: string;
  what: string;
  fields: string[];
  published?: boolean;
  current?: boolean;
};

export const VERSIONS: Version[] = [
  { id: "v6", who: "neha", when: "Now", day: "Today", what: "Draft", fields: ["Excerpt", "Programmes"], current: true },
  { id: "v5", who: "agent", when: "16:40", day: "Today", what: "Draft by agent, approved by Neha", fields: ["Body · 2 links fixed"] },
  { id: "v4", who: "rohit", when: "11:12", day: "Today", what: "Draft", fields: ["Body · 3 paragraphs", "Cover image"] },
  { id: "v3", who: "varun", when: "17:05", day: "12 Dec", what: "Published", fields: ["Title", "Slug"], published: true },
  { id: "v2", who: "neha", when: "15:30", day: "12 Dec", what: "Draft", fields: ["Body"] },
  { id: "v1", who: "neha", when: "10:02", day: "11 Dec", what: "Created", fields: [] },
];

/* The published version, for the side-by-side comparison. */
export const PUBLISHED = {
  title: "Why choose CU UP for B.Tech CSE IoT and AI",
  excerpt: "Industry labs, a curriculum that changes with the field, and placements from year two.",
  paragraphs: [
    "Most engineering programmes teach the internet of things as a single elective. At Chandigarh University, Uttar Pradesh, it runs through the whole degree.",
    "The syllabus is reviewed every year with industry partners.",
    "Internships open from the fourth semester.",
  ],
};
