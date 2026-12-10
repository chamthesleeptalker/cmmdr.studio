// Data stories shown on /data-stories.
// To publish one, fill in { src, title, desc, date, page } like the work
// entries in data/portfolio.js. Keep { comingSoon: true } for empty slots.
export const dataStories = [
  {
    src: "/images/work/montreal-heat-islands/montreal-2023.jpg",
    title: "What does heat look like when mapped across a city?",
    desc: "Satellite-derived surface temperature maps of Montréal reveal persistent heat islands and enduring cool refuges between 2016 and 2023.",
    date: "December 2026",
    page: "/montreal-heat-islands",
  },
  {
    src: "/images/work/ev-charging/paris.jpg",
    title: "What does the EV charging landscape look like?",
    desc: "OpenStreetMap EV charging stations mapped across Paris, London, Brussels and Berlin show four very different paths to cleaner mobility.",
    date: "December 2026",
    page: "/ev-charging-landscape",
  },
  { comingSoon: true },
];

export default { dataStories };
