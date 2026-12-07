export const APPLY_FORM_URL = "https://forms.gle/ppKW2itgVMz1yd4H6";

export type Role = {
  slug: string;
  title: string;
  kind: "Officer" | "Lead" | "Team";
  summary: string;
  responsibilities: string[];
  lookingFor: string[];
};

export const ROLES: Role[] = [
  {
    slug: "chair",
    title: "Chair",
    kind: "Officer",
    summary:
      "Leads the chapter for the year. Sets direction, runs the committee, and represents IEEE Computer Society Pulchowk to the campus, IEEE Nepal Section, and partners.",
    responsibilities: [
      "Set the chapter's goals and event calendar for the tenure",
      "Run committee meetings and keep every team accountable",
      "Represent the chapter to the campus administration, IEEE Pulchowk Student Branch, and IEEE Nepal Section",
      "Approve major decisions, budgets, and partnerships with the Treasurer and Vice-chair",
      "Mentor the incoming committee and hand over at the end of the tenure",
    ],
    lookingFor: [
      "Prior experience in a student club or leading a team",
      "Calm decision-making under deadlines",
      "Clear communication with both students and faculty",
      "Commitment for the full year",
    ],
  },
  {
    slug: "vice-chair",
    title: "Vice-chair",
    kind: "Officer",
    summary:
      "The Chair's partner in running the chapter. Coordinates the teams day to day and steps in for the Chair when needed.",
    responsibilities: [
      "Coordinate the work of the teams so events stay on schedule",
      "Act as Chair when the Chair is unavailable",
      "Follow up on action items from committee meetings",
      "Support the planning and execution of flagship events",
    ],
    lookingFor: [
      "Strong organisation and follow-through",
      "Ability to work with many people at once",
      "Experience planning or running events",
    ],
  },
  {
    slug: "treasurer",
    title: "Treasurer",
    kind: "Officer",
    summary:
      "Manages the chapter's money. Plans budgets, tracks spending, and keeps clear records for every event.",
    responsibilities: [
      "Prepare budgets for events and the full tenure",
      "Track income, sponsorship funds, and expenses",
      "Keep receipts and financial records up to date",
      "Report the chapter's finances to the committee and IEEE as required",
    ],
    lookingFor: [
      "Attention to detail and honesty",
      "Comfort with spreadsheets and numbers",
      "Ability to say no to spending that doesn't fit the budget",
    ],
  },
  {
    slug: "secretary",
    title: "Secretary",
    kind: "Officer",
    summary:
      "Keeps the chapter's records and official communication in order: minutes, letters, reports, and documentation.",
    responsibilities: [
      "Take minutes at committee meetings and share action items",
      "Draft official letters, notices, and event reports",
      "Maintain member records and chapter documentation",
      "Submit activity reports to IEEE (e.g. vTools) after each event",
    ],
    lookingFor: [
      "Clear, professional writing",
      "Organised and reliable with deadlines",
      "Familiarity with Google Docs/Sheets",
    ],
  },
  {
    slug: "vice-secretary",
    title: "Vice-secretary",
    kind: "Officer",
    summary:
      "Works alongside the Secretary on records and communication, and takes over when the Secretary is unavailable.",
    responsibilities: [
      "Assist with minutes, letters, and event reports",
      "Help keep member records and documentation current",
      "Cover the Secretary's duties when needed",
      "Coordinate attendance and registration records at events",
    ],
    lookingFor: [
      "Good writing and organisation",
      "Willingness to learn the chapter's processes",
      "Reliability",
    ],
  },
  {
    slug: "web-master",
    title: "Web-master",
    kind: "Officer",
    summary:
      "Owns this website and the chapter's digital tools. Keeps events, blogs, team pages, and certificates up to date.",
    responsibilities: [
      "Maintain and improve the chapter website (Next.js, Tailwind CSS)",
      "Publish events, blogs, gallery photos, and team updates",
      "Issue and maintain verifiable certificates for events",
      "Look after domains, hosting, and other digital accounts",
    ],
    lookingFor: [
      "Working knowledge of HTML/CSS/JavaScript; React or Next.js is a plus",
      "Comfort with Git and GitHub",
      "Care for detail and accessibility",
    ],
  },
  {
    slug: "activity-and-logistics-team",
    title: "Activity and Logistics Team",
    kind: "Team",
    summary:
      "Makes events happen on the ground: venues, equipment, schedules, and everything participants need on the day.",
    responsibilities: [
      "Book venues and arrange equipment, refreshments, and materials",
      "Plan event schedules and run-of-show",
      "Manage registration desks, volunteers, and crowd flow during events",
      "Handle setup and cleanup",
    ],
    lookingFor: [
      "Energy and willingness to be hands-on",
      "Quick problem-solving when things change last minute",
      "Teamwork",
    ],
  },
  {
    slug: "graphics-and-social-media-lead",
    title: "Graphics and Social Media Lead",
    kind: "Lead",
    summary:
      "Leads the chapter's visual identity and social media presence, and guides the Graphics and Social Media Team.",
    responsibilities: [
      "Plan the content calendar for Instagram, Facebook, and LinkedIn",
      "Set and keep a consistent visual style for posters and posts",
      "Assign and review design work from the team",
      "Track reach and engagement and adjust the approach",
    ],
    lookingFor: [
      "A portfolio of design work (posters, social posts, etc.)",
      "Experience with Figma, Canva, Photoshop, or Illustrator",
      "Ability to lead and give feedback",
    ],
  },
  {
    slug: "graphics-and-social-media-team",
    title: "Graphics and Social Media Team",
    kind: "Team",
    summary:
      "Designs posters, posts, and event visuals, and helps run the chapter's social media accounts.",
    responsibilities: [
      "Design posters, banners, and social media graphics",
      "Write captions and post updates during events",
      "Capture photos and short videos at events",
      "Follow the chapter's brand guidelines",
    ],
    lookingFor: [
      "Interest in design, photography, or video",
      "Familiarity with any design tool (Canva, Figma, Photoshop, etc.)",
      "Willingness to meet deadlines before events",
    ],
  },
  {
    slug: "technical-team",
    title: "Technical Team",
    kind: "Team",
    summary:
      "Runs the technical side of the chapter: workshops, coding contests, and hands-on sessions for students.",
    responsibilities: [
      "Prepare and deliver workshops and technical sessions",
      "Set problems and handle platforms for coding competitions",
      "Support participants during hands-on events",
      "Help the Web-master with the website when needed",
    ],
    lookingFor: [
      "Solid programming or technical skills in any area",
      "Willingness to teach and explain",
      "Curiosity about new technology",
    ],
  },
  {
    slug: "external-relations-lead",
    title: "External Relations Lead",
    kind: "Lead",
    summary:
      "Builds the chapter's relationships outside the campus: sponsors, companies, speakers, and other clubs.",
    responsibilities: [
      "Find and approach sponsors and industry partners",
      "Invite speakers and mentors for events",
      "Coordinate with other IEEE branches and student clubs",
      "Keep partners updated and maintain long-term relationships",
    ],
    lookingFor: [
      "Confident, professional communication (email and in person)",
      "Persistence when following up",
      "Experience with outreach or sponsorship is a plus",
    ],
  },
  {
    slug: "research-and-development-team",
    title: "Research and Development Team",
    kind: "Team",
    summary:
      "Explores research and project work in computing, and helps students get started with papers, projects, and competitions.",
    responsibilities: [
      "Run research reading groups and project sessions",
      "Guide students toward IEEE papers, conferences, and competitions",
      "Build small projects and share the results through blogs or talks",
      "Collaborate with faculty on research-oriented events",
    ],
    lookingFor: [
      "Interest in research, AI/ML, systems, or any area of computing",
      "Ability to read and summarise technical material",
      "Self-motivation",
    ],
  },
];
