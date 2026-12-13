// Single source of truth for the facts shown on the site.
// Keep in sync with config.yaml and public/llms.txt.

export const SITE = {
  name: "Bionic Beef Robotics",
  team: "FRC Team 97",
  url: "https://www.frc-team-97.com",
  email: "bionicbeef97@gmail.com",
  instagram: "https://www.instagram.com/bionic_beef97/",
  instagramHandle: "@bionic_beef97",
  tba: "https://www.thebluealliance.com/team/97",
  firstEvents: "https://frc-events.firstinspires.org/team/97",
  school: "Cambridge Rindge and Latin School",
  address: ["459 Broadway", "Cambridge, MA 02138"],
};

export const NAV = [
  { id: "history", label: "History", href: "/history/" },
  { id: "awards", label: "Awards", href: "/awards/" },
  { id: "sponsors", label: "Sponsors", href: "/sponsors/" },
];

export const HERO_STATS = [
  { value: "31", label: "Seasons" },
  { value: "9", label: "FIRST awards" },
  { value: "7", label: "Championships" },
  { value: "1996", label: "Competing since" },
];

/** Landing-page "Supported by" strip, as chosen by the team. */
export const FEATURED_SPONSORS = [
  "MIT",
  "MIT Mechanical Engineering",
  "Draper Laboratory",
  "Biogen",
  "Bluefin Robotics",
];

export const CURRENT_SPONSORS = [
  { name: "Cambridge Public Schools", logo: "/assets/logos/cpsd-logo.png" },
  { name: "Grillo's Pickles", logo: "/assets/logos/grillos-logo.png" },
];

export const PAST_SPONSORS = [
  { name: "MIT", when: "Past seasons", note: "Hosted the team's shop (building E60) and website" },
  { name: "Draper Laboratory", when: "2012 · 2014", note: "Logo on the 2012 and 2014 robots" },
  { name: "Biogen Idec", when: "2014", note: "Logo on the 2014 robot" },
  { name: "Bluefin Robotics", when: "2008", note: "Thanked on the team's MIT page" },
  { name: "MIT Department of Mechanical Engineering", when: "2008", note: "Thanked on the team's MIT page" },
  { name: "The Edgerton Center at MIT", when: "2008", note: "Thanked on the team's MIT page" },
  { name: "Vecna", when: "2011 · 2012 · 2014", note: "On the 2011 team shirts and the 2012 and 2014 robots" },
  { name: "Friends of CRLS", when: "2012 · 2014", note: "Logo on the 2012 and 2014 robots" },
  { name: "RISE Robotics", when: "2014", note: "Logo on the 2014 robot" },
  { name: "Akamai", when: "2014", note: "Logo on the 2014 robot" },
];

export const AWARDS = [
  { year: 2026, award: "Rising All-Star Award", event: "NE District North Shore Event" },
  { year: 2025, award: "District Event Finalist", event: "NE District URI Event" },
  { year: 2018, award: "Judges' Award", event: "NE District Greater Boston Event" },
  { year: 2018, award: "Creativity Award", event: "NE District SE Mass Event" },
  { year: 2015, award: "District Event Finalist", event: "NE District UMass Dartmouth Event" },
  { year: 2008, award: "Regional Finalist", event: "Boston Regional" },
  { year: 2001, award: "Judges' Award", event: "UTC/New England Regional" },
  { year: 1999, award: "Regional Finalist", event: "Johnson & Johnson Mid-Atlantic Regional" },
  { year: 1999, award: "Best Play of the Day Award", event: "Johnson & Johnson Mid-Atlantic Regional" },
];

export const CHAMPIONSHIPS = [
  { year: 1996, where: "FIRST National Championship" },
  { year: 1998, where: "FIRST National Championship" },
  { year: 1999, where: "FIRST National Championship" },
  { year: 2000, where: "FIRST National Championship" },
  { year: 2003, where: "FIRST Championship, Archimedes Division" },
  { year: 2004, where: "FIRST Championship, Newton Division" },
  { year: 2007, where: "FIRST Championship, Curie Division" },
];

export const RECORD_STATS = [
  { value: "499", label: "Official matches" },
  { value: "211–271–17", label: "Win–loss–tie" },
  { value: "16", label: "Playoff alliances" },
  { value: "4", label: "Trips to the finals" },
];

export const TIMELINE = [
  { year: "1996", title: "Rookie year", text: "Team 97 joins the FIRST Robotics Competition for CRLS and plays at the FIRST National Championship in its first season." },
  { year: "1998", title: "National Championship", text: "New England Regional, then back to the National Championship." },
  { year: "1999", title: "First trophies", text: "Regional Finalist and the Best Play of the Day Award at the Johnson & Johnson Mid-Atlantic Regional, followed by a third trip to the National Championship." },
  { year: "2000", title: "National Championship", text: "A fourth trip to the National Championship, after the UTC New England Regional." },
  { year: "2001", title: "Judges' Award", text: "Judges' Award at the UTC/New England Regional." },
  { year: "2003", title: "Championship", text: "FIRST Championship, Archimedes Division." },
  { year: "2004", title: "Team Muscles", text: "The oldest team name in FIRST's records. That season we played the FIRST Championship in the Newton Division." },
  { year: "2006", title: "RoboRuminants", text: "Team Muscles becomes RoboRuminants. A ruminant is a cud-chewing animal, like a cow." },
  { year: "2007", title: "Championship", text: "FIRST Championship, Curie Division: seven Championship trips in our first twelve years." },
  { year: "2008", title: "Boston Regional", text: "Regional Finalist at the Boston Regional." },
  { year: "2011", title: "The Cow", text: "RoboRuminants becomes The Cow. Cow hats, cow plush and black THE COW shirts at the Boston Regional." },
  { year: "2012", title: "Bionic Beef", text: "The Cow becomes Bionic Beef, the name we still use today." },
  { year: "2015", title: "UMass Dartmouth", text: "District Event Finalist at the NE District UMass Dartmouth Event." },
  { year: "2018", title: "Two awards", text: "Judges' Award at Greater Boston and the Creativity Award at SE Mass." },
  { year: "2025", title: "Patrick Ewing", text: "Our robot was picked for Alliance 2 at the URI District Event and reached the finals: District Event Finalist." },
  { year: "2026", title: "Rising All-Star", text: "Rising All-Star Award at the NE District North Shore Event during the REBUILT season." },
];

export const ARCHIVE = [
  { src: "/assets/photos/archive/2011-the-cow-shirts.jpg", year: "2011", caption: "THE COW shirts in the pits", alt: "Two students in black THE COW shirts in the pits at the 2011 Boston Regional" },
  { src: "/assets/photos/archive/2011-drive-team.jpg", year: "2011", caption: "Drive team, cow hats on", alt: "The 2011 drive team in cow hats behind the driver station glass" },
  { src: "/assets/photos/archive/2011-boston-arena.jpg", year: "2011", caption: "Boston Regional", alt: "The Boston Regional arena packed with teams in 2011" },
  { src: "/assets/photos/archive/2012-stands.jpg", year: "2012", caption: "First year as Bionic Beef", alt: "Students in Bionic Beef shirts grinning in the stands in 2012" },
  { src: "/assets/photos/archive/2012-pits-ramp.jpg", year: "2012", caption: "Rebound Rumble, in the pits", alt: "The 2012 robot in the pits with the team gathered behind it" },
  { src: "/assets/photos/archive/2013-bumpers.jpg", year: "2013", caption: "Bumpers on", alt: "Students putting 97 bumpers on the 2013 robot" },
  { src: "/assets/photos/archive/2013-on-field.jpg", year: "2013", caption: "Ultimate Ascent", alt: "The 2013 robot on the Ultimate Ascent field in front of the climbing pyramid" },
  { src: "/assets/photos/archive/2014-blue-ball.jpg", year: "2014", caption: "Aerial Assist", alt: "Three students lining the robot up with a giant game ball in 2014" },
  { src: "/assets/photos/archive/2014-team-97-shirt.jpg", year: "2014", caption: "TEAM 97", alt: "A student in a TEAM 97 shirt cheering in the pits in 2014" },
];

export const SPONSOR_TIERS = [
  {
    name: "Community Builder",
    amount: "$250",
    covers: "Covers half of one student's season.",
    perks: ["Your name and logo on our website", "A thank-you photo from the team"],
  },
  {
    name: "Team Builder",
    amount: "$500",
    covers: "Covers one student's season.",
    perks: ["Everything above", "Your logo on our team shirts"],
  },
  {
    name: "Team Ambassador",
    amount: "$1,000",
    covers: "Covers two students.",
    perks: ["Everything above", "Your logo on the robot"],
  },
  {
    name: "Legacy Partner",
    amount: "$2,500",
    covers: "Covers five students.",
    perks: ["Everything above", "A large logo on the robot and on our shirts"],
  },
];
