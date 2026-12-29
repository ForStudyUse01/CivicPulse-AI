// Every word, link and screenshot on the site lives here. Edit this file, not the components.

/**
 * 'built' = implemented. 'demo' = everything described works in this site with sample data.
 * 'partial' = only some of it does. 'concept' = planned. Never mark higher than what really works.
 */
export type Status = 'built' | 'demo' | 'partial' | 'concept'

export const links = {
  // Leave empty until you have the real address. An empty link renders as "to be added".
  live: 'https://forstudyuse01.github.io/CivicPulse-AI/',
  github: 'https://github.com/ForStudyUse01/CivicPulse-AI',
  video: '/CivicPulse-AI/demo.mp4',
}

export const hero = {
  eyebrow: 'A hackathon project on AI and cities',
  headline: ["Cities don't", 'just grow.', 'They evolve.'],
  intro: 'Introducing CivicPulse AI — exploring a smarter, more connected future for urban communities.',
  cta: { label: 'Explore the city', href: '#challenge' },
  secondary: { label: 'See how it works', href: '#how' },
  sceneNote: 'Illustrative city model, not live data',
  above: {
    title: 'Seen from above, a city is one circuit.',
    text: 'Streets, pipes, power and people affect each other all day. CivicPulse AI explores how to listen to all of it together.',
  },
  labels: ['Transit', 'Water', 'Energy', 'Street safety'],
}

export const sections = [
  { id: 'challenge', label: 'The challenge' },
  { id: 'vision', label: 'Our vision' },
  { id: 'how', label: 'How it works' },
  { id: 'features', label: 'Features' },
  { id: 'stack', label: 'Technology' },
  { id: 'impact', label: 'Impact' },
  { id: 'showcase', label: 'Showcase' },
  { id: 'journey', label: 'Journey' },
  { id: 'links', label: 'Links' },
] as const

export const challenge = {
  title: 'A city sends signals all day. Many are missed.',
  intro: 'Four everyday problems shape this project.',
  problems: [
    { word: 'Safety', title: 'Hazards are noticed late.', text: 'A dead streetlight, an open drain or a flooded underpass can sit for days. People walking past assume someone else has reported it.' },
    { word: 'Coordination', title: 'City systems work apart.', text: 'Roads, water, power and transit are often run by separate teams with separate records. The same street gets dug up twice.' },
    { word: 'Waste', title: 'Losses hide in plain sight.', text: 'Leaking pipes, idling traffic and lights left on add up quietly. They rarely show on one map.' },
    { word: 'Access', title: 'Not everyone can be heard.', text: "Long forms, a single language and pages that don't work with a screen reader shut residents out, both from reporting and from the answer." },
  ],
}

export const vision = {
  statement: 'We picture a city that notices what is wrong, explains it in plain words, and helps people fix it together.',
  note: 'This is where we want to go, not what the project does today.',
  pillars: [
    { name: 'Smarter', text: 'Decisions start from what is happening on the street.' },
    { name: 'Safer', text: 'Hazards surface early and reach the right team.' },
    { name: 'Sustainable', text: 'Leaks and waste become visible, so they can be stopped.' },
    { name: 'Accessible', text: 'Every resident can report, follow and understand.' },
  ],
}

export const workflow = {
  title: 'From one report to a response.',
  intro: 'Pick a step to follow a signal through the design.',
  stages: [
    { status: 'partial' as Status, href: '#/report', link: 'Send a report with a photo and location', name: 'Sense', title: 'Collect signals', input: 'Resident reports, photos, locations and open city data', process: 'Gathers everything in one place with a time and a location attached.', output: 'One stream of signals' },
    { status: 'partial' as Status, href: '#/issue/CP-1003', link: 'See keyword rules sort a sample report', name: 'Understand', title: 'Read and group', input: 'The signal stream', process: 'An AI model sorts each item by type, merges duplicates and writes a short plain-language summary.', output: 'Issues instead of inboxes' },
    { status: 'demo' as Status, href: '#/admin', link: 'See the ranked queue and its reasons', name: 'Prioritise', title: 'Rank what matters', input: 'Grouped issues', process: 'Scores urgency from severity, the number of people affected and who is most exposed. A person can overrule it.', output: 'A ranked queue with reasons' },
    { status: 'partial' as Status, href: '#/issue/CP-1003', link: 'Follow a sample report’s status', name: 'Act', title: 'Route and follow up', input: 'The ranked queue', process: 'Sends each issue to the team responsible and shows residents where it stands.', output: 'A closed loop' },
  ],
}

export const features = {
  title: 'What we are designing.',
  intro: 'Each sketch below works in your browser with sample data. Nothing is sent anywhere.',
  items: [
    { status: 'demo' as Status, href: '#/report', link: 'Report an issue', demo: 'report' as const, title: 'Report in seconds', text: 'Tap the spot, pick a type, done. No account wall and no long form.' },
    { status: 'demo' as Status, href: '#/admin', link: 'Open the review queue', demo: 'triage' as const, title: 'Triage that shows its working', text: 'Every position in the queue comes with the reasons behind it, so a person can disagree.' },
    { status: 'partial' as Status, href: '#/map', link: 'Filter issues on the map', demo: 'layers' as const, title: 'One map, many systems', text: 'Switch city layers on and off and see where problems sit on top of each other.' },
    { status: 'concept' as Status, href: '', link: '', demo: 'access' as const, title: 'Readable by everyone', text: 'One alert that adapts: larger text, stronger contrast, plainer words.' },
  ],
}

export const stack = {
  title: 'Built in layers, like a city.',
  intro: 'Solid floors run this website today. Outlined floors belong to the CivicPulse app and will be listed once they are confirmed.',
  // Add your app's tools to the two empty floors and set them to 'built'.
  floors: [
    { status: 'built' as Status, name: 'Interface', tools: ['React', 'TypeScript', 'Tailwind CSS'] },
    { status: 'built' as Status, name: '3D and motion', tools: ['WebGL2 shaders', 'CSS', 'SVG', 'Lenis'] },
    { status: 'built' as Status, name: 'Delivery', tools: ['Vite', 'GitHub Actions', 'GitHub Pages'] },
    { status: 'concept' as Status, name: 'Intelligence', tools: [] as string[] },
    { status: 'concept' as Status, name: 'City data', tools: [] as string[] },
  ],
}

export const impact = {
  title: 'What we want to change.',
  goals: [
    { word: 'Safer', goal: 'Dangerous faults get attention while they are still small.', measure: 'Time from a hazard report to its acknowledgement' },
    { word: 'Smarter', goal: 'Teams see one issue, not forty copies of it.', measure: 'Share of duplicate reports merged correctly' },
    { word: 'Sustainable', goal: 'Water and energy losses stop hiding.', measure: 'Days a reported leak or fault stays open' },
    { word: 'Accessible', goal: 'Reporting works for people who are usually left out.', measure: 'Reporting tasks completed with a screen reader in user tests' },
  ],
  note: 'These are goals. Nothing here has been measured yet. The intent follows UN Sustainable Development Goal 11: sustainable cities and communities.',
}

export const showcase = {
  title: 'A look at the product we are designing.',
  // To show a real screenshot, put a .webp file in public/screens/ and set e.g. screenshot: 'screens/overview.webp'
  screens: [
    { id: 'overview' as const, href: '#/map', link: 'Open the map', title: 'City overview', text: 'Open issues on one map, with the most urgent called out.', screenshot: '' },
    { id: 'report' as const, href: '#/report', link: 'Open the report page', title: 'Resident report', text: 'A three-step report made for one hand on a phone.', screenshot: '' },
    { id: 'queue' as const, href: '#/admin', link: 'Open the review queue', title: 'Priority queue', text: 'A ranked list that says why each item is where it is.', screenshot: '' },
  ],
  highlights: {
    title: 'Real in this page',
    items: [
      'The city is drawn by hand-written WebGL2 shaders, with no 3D library.',
      'Text is prerendered, so it appears before JavaScript loads.',
      'Animation pauses off screen and stops if you ask for reduced motion.',
      'The whole site is static files on GitHub Pages.',
    ],
  },
}

export const demo = {
  title: 'Watch it work.',
  intro: 'A walk through the demo, from a resident’s report to the review queue.',
  poster: '/CivicPulse-AI/demo-poster.jpg',
  text: 'A synthetic voice narrates the video, with captions under the picture. It shows the landing page, a new report with a map pin, the keyword rules reading it, the dashboard, the map, and a reviewer overruling an urgency level. All records are made up.',
}

export const journey = {
  title: 'How we got here.',
  // These are drafts written from the project brief. Replace them with your team's real story,
  // then set draft: false.
  chapters: [
    { draft: true, name: 'What inspired us', text: 'Cities already give off signals: complaints, delays, outages. We wanted to know what appears when they are read together.' },
    { draft: true, name: 'The problem', text: 'Reports scatter across departments and channels. People rarely learn what happened to theirs.' },
    { draft: true, name: 'The approach', text: 'Treat it as one loop of four steps: sense, understand, prioritise, act. Keep a person able to overrule the machine.' },
    { draft: true, name: 'Hard questions', text: 'How far can a noisy report be trusted? How do we protect residents’ privacy? How do we avoid favouring the neighbourhoods that report the most?' },
    { draft: true, name: 'What we learned', text: 'To be written by the team after the build.' },
    { draft: true, name: 'What comes next', text: 'A working report-to-response prototype, tests with real residents, then more languages.' },
  ],
}

export const finale = {
  title: 'Help your city hear itself.',
  links: [
    { key: 'live' as const, label: 'Live project', hint: 'Open the app' },
    { key: 'github' as const, label: 'GitHub repository', hint: 'Read the code' },
    { key: 'video' as const, label: 'Video demonstration', hint: 'Watch the walkthrough' },
  ],
  footer: 'CivicPulse AI is a hackathon project. Features marked Concept are not built yet.',
}

export const about = {
  title: 'A city should notice.',
  mission: 'Our mission is to help a city hear what its residents already know, rank it fairly, and tell them what happened next.',
  solution: 'One place to report, one way to read each report, and one queue that shows why each item sits where it does.',
  loop: [
    { name: 'Report', now: 'A resident describes the problem, drops a pin and can attach a photo.', later: 'Reports by phone, messaging apps and in more languages.' },
    { name: 'Read', now: 'Plain keyword rules suggest a category and an urgency, and say which words they matched.', later: 'A trained model, with its confidence shown and checked against real reports.' },
    { name: 'Rank', now: 'A short formula weighs severity, residents affected, age and nearby schools or hospitals.', later: 'Weights agreed with the people who run the services, with duplicates merged.' },
    { name: 'Respond', now: 'A demo administrator changes the status and the timeline records it.', later: 'Signed-in staff, routing to the right team and updates sent to the reporter.' },
  ],
  techNote: 'No AI model is connected. The table keeps what runs today apart from what we intend to build.',
  tech: [
    { part: 'Classification', now: 'Keyword rules in the browser', planned: 'A language model behind an API' },
    { part: 'Storage', now: 'Your browser’s local storage', planned: 'A shared database with access rules' },
    { part: 'Accounts', now: 'None. The admin page is open', planned: 'Sign-in and roles, checked on the server' },
    { part: 'Maps', now: 'Leaflet with OpenStreetMap tiles, demo points', planned: 'City boundaries, wards and asset layers' },
    { part: 'Website', now: 'React, TypeScript and Vite on GitHub Pages', planned: 'The same front end, pointed at the backend' },
  ],
  // Drafts based on building this demo. Confirm or replace them with your team's own.
  lessons: [
    { challenge: 'Being honest without a model', learned: 'Rules that name the words they matched are easier to trust, and to correct, than a score with no reason.' },
    { challenge: 'Static hosting', learned: 'GitHub Pages serves files only, so page addresses live after the # and data stays in the browser.' },
    { challenge: 'Fair ranking', learned: 'Counting reports alone favours loud streets. Severity and who is exposed have to weigh in too.' },
  ],
  future: ['A connected AI service', 'Duplicate detection', 'Sign-in for city staff', 'Updates to reporters', 'More languages', 'Voice reporting', 'Open data for researchers'],
}
