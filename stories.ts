// Data for the 3 December 2026 world news newspaper.
// Every fact, figure, source and date comes from
// ~/workspace/makefun/news-image-20261203-research.md.
// Visible text contains no dash character anywhere.

export type Status = "OFFICIAL" | "CONFIRMED" | "REPORTED" | "CLAIM";

export interface Story {
  n: number;
  region: string;
  field: string;
  status: Status;
  source: string;
  time: string;
  headline: string;
  body: string;
  why: string;
  scene: string;
}

export const DATE_LINE = "Thursday 3 December 2026";
export const SUBHEAD =
  "A tanker burns in Hormuz, Kyiv mourns its dead, and Nvidia faces the Senate";
export const PROOF_LINE =
  "35 DATED STORIES \u00b7 9 REGIONS \u00b7 14 FIELDS \u00b7 ALL FROM THURSDAY 3 DECEMBER 2026";

export const LEADS: Story[] = [
  {
    n: 1,
    region: "Middle East",
    field: "Energy",
    status: "REPORTED",
    source: "Reuters",
    time: "before 11:05 UTC",
    headline: "Tanker hit by mine in the Strait of Hormuz",
    body: "Iran's Revolutionary Guards navy said an oil tanker exploded and caught fire after hitting a sea mine while leaving the Strait of Hormuz by a southern route Iran calls unauthorised. The Guards said the tanker left covertly under United States military air cover and did not name the vessel. Iranian state media also said the army downed a United States drone west of the strait.",
    why: "The strait carries a fifth of the world's oil, so a mine strike threatens global energy flows.",
    scene: "tanker",
  },
  {
    n: 2,
    region: "Europe",
    field: "War",
    status: "CONFIRMED",
    source: "AP, Reuters",
    time: "about 06:45 UTC",
    headline: "Russian strike on Kyiv shopping mall kills four",
    body: "A Russian strike hit the roof of the Oasis shopping mall in Kyiv's Obolon district, killing four people and hospitalising 20 more, Mayor Klitschko said. A fifth person was killed elsewhere in the capital in the same attacks. It was the third straight day of daytime attacks, after Wednesday strikes killed 24 civilians, and AP reports 33 civilians killed in three days.",
    why: "Moscow is hitting civilian areas in daylight as winter sets in and the power grid is under attack.",
    scene: "mall",
  },
  {
    n: 3,
    region: "North America",
    field: "Technology",
    status: "CONFIRMED",
    source: "Reuters, BBC",
    time: "15:00 UTC",
    headline: "Nvidia chief grilled in public Senate hearing",
    body: "Nvidia chief Jensen Huang testified before the Senate on restricted Nvidia chips reaching China and on his affair with Alice Huang, a former executive called a suspected Chinese spy. Huang said Nvidia sold no restricted chips to customers diverting them. The BBC reports he said the chips were smuggled into China, and shares fell 1.3 percent to $149.68.",
    why: "The hearing puts the world's most valuable chip maker at the centre of the United States China technology fight.",
    scene: "senate",
  },
];

export const ILLUSTRATED: Story[] = [
  {
    n: 4,
    region: "Middle East",
    field: "War",
    status: "CONFIRMED",
    source: "AP, BBC, Al Jazeera",
    time: "13:53 UTC",
    headline: "Syrian navy chief killed at Saudi base, cause disputed",
    body: "Four Syrian soldiers, including navy chief Mohammed al Saud, killed at a Saudi base.",
    why: "Rival accounts: Houthi strike or exercise error.",
    scene: "navalbase",
  },
  {
    n: 5,
    region: "Middle East",
    field: "Diplomacy",
    status: "CONFIRMED",
    source: "AP, Reuters",
    time: "17:25 UTC",
    headline: "Gaza force can deploy 500 troops within 60 days",
    body: "Gaza force commander says 500 troops can deploy within 60 days from a base in Rafah.",
    why: "First firm timetable, from paper plans to troops.",
    scene: "rafah",
  },
  {
    n: 6,
    region: "South Asia",
    field: "Disaster",
    status: "OFFICIAL",
    source: "AP, Al Jazeera",
    time: "10:20 UTC",
    headline: "Nepal declares 3,915 flood missing legally dead",
    body: "Nepal declared 3,915 people missing since the August floods legally dead.",
    why: "Families can claim certificates and inheritance.",
    scene: "nepal",
  },
  {
    n: 7,
    region: "Africa",
    field: "Politics",
    status: "CONFIRMED",
    source: "Al Jazeera, BBC",
    time: "19:04 UTC",
    headline: "Ethiopia backs Abiy move from prime minister to president",
    body: "Ethiopia's parliament backed Abiy Ahmed becoming president in a 2027 switch.",
    why: "Power concentrates in the presidency by 2027.",
    scene: "parliament",
  },
  {
    n: 8,
    region: "South Asia",
    field: "Politics",
    status: "OFFICIAL",
    source: "BBC, Al Jazeera",
    time: "3 December",
    headline: "India clears bills to expand parliament to 850 seats",
    body: "India's parliament cleared bills to expand the lower house to as many as 850 seats.",
    why: "Biggest redrawing of India's map in decades.",
    scene: "india",
  },
  {
    n: 9,
    region: "Global",
    field: "Climate",
    status: "OFFICIAL",
    source: "WMO via BBC",
    time: "09:49 UTC",
    headline: "Record El Ni\u00f1o is strongest since 1950",
    body: "The World Meteorological Organization says this El Ni\u00f1o is the strongest since 1950.",
    why: "More floods, droughts and heat worldwide.",
    scene: "elnino",
  },
  {
    n: 10,
    region: "Global",
    field: "Economy",
    status: "CONFIRMED",
    source: "Reuters, CoinMarketCap",
    time: "3 December",
    headline: "Bitcoin falls nearly 14 percent, crypto below $2 trillion",
    body: "Bitcoin fell nearly 14 percent, dragging crypto market value below $2 trillion.",
    why: "AI fears wiped value off a market built on trust.",
    scene: "bitcoin",
  },
  {
    n: 11,
    region: "North America",
    field: "Technology",
    status: "CONFIRMED",
    source: "Reuters",
    time: "3 December",
    headline: "Big Tech warns world to adopt advanced encryption",
    body: "Major technology firms urged organisations to adopt advanced encryption now.",
    why: "Banking and secrets all depend on these codes.",
    scene: "encryption",
  },
  {
    n: 12,
    region: "East Asia",
    field: "Diplomacy",
    status: "CONFIRMED",
    source: "Reuters, AP",
    time: "3 December",
    headline: "Kim Jong Un ends state visit to China",
    body: "Kim Jong Un ended his state visit to China after talks and tea with Xi Jinping.",
    why: "Beijing Pyongyang axis cements before the G20.",
    scene: "tianjin",
  },
  {
    n: 13,
    region: "Southeast Asia",
    field: "Politics",
    status: "CONFIRMED",
    source: "Amnesty International, Reuters",
    time: "22:35 UTC",
    headline: "Papua unrest death toll reaches at least 38",
    body: "At least 38 people died in the Papua unrest, the government told Amnesty International.",
    why: "Toll kept rising; early and late figures differ.",
    scene: "papua",
  },
];

export interface Brief {
  n: number;
  text: string;
}

export const BRIEFS: Brief[] = [
  { n: 14, text: "Germany summons Russian envoy over Kyiv embassy damage. Reuters" },
  { n: 15, text: "Denmark and France sign nuclear deterrence deal. Just Security" },
  { n: 16, text: "Moscow summons UK and French envoys over fake transcript. Reuters" },
  { n: 17, text: "Nobel Peace Prize chair ousted after 125 years. Al Jazeera" },
  { n: 18, text: "US Senate passes Epstein files bill unanimously. Reuters" },
  { n: 19, text: "Supreme Court divided over assault rifle bans. BBC" },
  { n: 20, text: "US jobless claims fall to lowest in 57 and a half years. Reuters" },
  { n: 21, text: "US issues first definition of ultra processed foods. Reuters" },
  { n: 22, text: "Radio 1 names Rein Me In song of the year. BBC" },
  { n: 23, text: "Los Tiguerones leader Joel captured in Colombia. News Ecuador" },
  { n: 24, text: "Bolivian ex army chief guilty over 2024 uprising. BBC" },
  { n: 25, text: "Sudan welcomes UAE exit from Quad mediators. Al Jazeera" },
  { n: 26, text: "Botswana probes deaths of more than 40 elephants. BBC" },
  { n: 27, text: "Judd Trump beats Joe O'Connor 6 to 2 in snooker. BBC" },
  { n: 28, text: "Ukraine hits Taneco refinery in Tatarstan. Ukrainian General Staff" },
  { n: 29, text: "Boy aged five drowns as Gaza storms flood 20,000 tents. Al Jazeera" },
  { n: 30, text: "Houthi missile debris hits Riyadh office tower. Al Jazeera" },
  { n: 31, text: "Israeli talks hit by Bennett ultimatum. Al Jazeera, Reuters" },
  { n: 32, text: "Manila fire injures five, displaces hundreds of families. Al Jazeera" },
  { n: 33, text: "China proposes rules for human robot relationships. BBC" },
  { n: 34, text: "Europa Clipper swings past Earth toward Jupiter. NASA" },
  { n: 35, text: "Musk pledges two SpaceX shares for every US child. Reuters" },
];

export interface TimeEvent {
  time: string;
  text: string;
}

export const TIMELINE: TimeEvent[] = [
  { time: "03:18", text: "Reuters reports the Papua riot death toll has risen to 10." },
  { time: "06:45", text: "Russian strike hits the Oasis shopping mall in Kyiv." },
  { time: "09:49", text: "World Meteorological Organization reports the strongest El Ni\u00f1o since 1950." },
  { time: "10:20", text: "Nepal declares 3,915 people missing after the August floods legally dead." },
  { time: "15:00", text: "Jensen Huang begins testifying before the Senate Banking Committee." },
  { time: "17:25", text: "Gaza stabilisation force can deploy 500 troops within 60 days." },
  { time: "20:14", text: "NASA Europa Clipper makes its closest approach to Earth." },
];

export const EXCLUDED: string[] = [
  "Pentagon China space weapon test (1 Dec)",
  "Bennu asteroid phosphoesters (2 Dec)",
  "Gaia Data Release 4, black hole BH15 (2 Dec)",
  "Senegal migrant boat tragedy (1 Dec)",
  "Spotify Wrapped 2026 (2 Dec)",
  "Gulf oil exports fall 61 percent (2 Dec)",
  "China microdrama crackdown (1 Dec)",
  "Maldives manta ray nursery (26 Nov)",
  "US Treasury cuts United Bank Limited UAE (2 Dec)",
  "NATO rejects missile intercept proposal (2 Dec)",
];

export const NOTYET: string[] = [
  "Israeli coalition, no government formed",
  "Epstein files bill, Trump signature uncertain",
  "Saudi base deaths, cause not yet determined",
  "India interest rate decision, due 4 Dec",
  "US November jobs report, due 4 Dec",
  "Gaza force deployment, none deployed yet",
  "Chiefs against Rams, kicks off after cutoff",
];

export interface BigNumber {
  value: string;
  label: string;
}

export const NUMBERS: BigNumber[] = [
  { value: "5", label: "killed in Kyiv, 4 at the mall" },
  { value: "3,915", label: "declared legally dead in Nepal" },
  { value: "500", label: "Gaza force troops within 60 days" },
  { value: "14%", label: "Bitcoin fall on 3 December" },
  { value: "850", label: "seats in India's lower house" },
  { value: "3.6\u00b0C", label: "El Ni\u00f1o sea temperature anomaly" },
];

export interface RegionCount {
  name: string;
  count: number;
  color: string;
}

export const REGIONS: RegionCount[] = [
  { name: "Europe", count: 8, color: "#1e40af" },
  { name: "North America", count: 7, color: "#b91c1c" },
  { name: "Middle East", count: 6, color: "#92400e" },
  { name: "Africa", count: 3, color: "#166534" },
  { name: "Global", count: 3, color: "#6b7280" },
  { name: "South Asia", count: 2, color: "#7c3aed" },
  { name: "East Asia", count: 2, color: "#0e7490" },
  { name: "Southeast Asia", count: 2, color: "#a16207" },
  { name: "Latin America", count: 2, color: "#be185d" },
];

export interface Pin {
  n: number;
  label: string;
  lat: number;
  lon: number;
}

export const PINS: Pin[] = [
  { n: 1, label: "Tanker mine, Hormuz", lat: 26.5, lon: 56.3 },
  { n: 2, label: "Kyiv mall strike", lat: 50.45, lon: 30.52 },
  { n: 3, label: "Senate hearing, Washington", lat: 38.9, lon: -77.0 },
  { n: 4, label: "Saudi base deaths", lat: 21.49, lon: 39.19 },
  { n: 5, label: "Gaza force, Rafah", lat: 31.29, lon: 34.25 },
  { n: 6, label: "Nepal flood dead", lat: 28.4, lon: 84.1 },
  { n: 7, label: "Ethiopia vote, Addis Ababa", lat: 9.0, lon: 38.7 },
  { n: 8, label: "India seats, New Delhi", lat: 28.6, lon: 77.2 },
  { n: 9, label: "El Ni\u00f1o, Pacific", lat: 0, lon: -150 },
  { n: 10, label: "Bitcoin fall, New York", lat: 40.7, lon: -74.0 },
  { n: 11, label: "Encryption warning, California", lat: 37.8, lon: -122.4 },
  { n: 12, label: "Kim visit ends, Tianjin", lat: 39.1, lon: 117.2 },
  { n: 13, label: "Papua unrest", lat: -2.53, lon: 140.7 },
];

export const STATUS_COLORS: Record<Status, string> = {
  OFFICIAL: "#166534",
  CONFIRMED: "#1e40af",
  REPORTED: "#92400e",
  CLAIM: "#991b1b",
};

export const FOOTER_SOURCES =
  "Sources: Reuters, AP, Al Jazeera, BBC, World Meteorological Organization, NASA, Amnesty International, CoinMarketCap, Just Security, News Ecuador, Ukrainian General Staff";
