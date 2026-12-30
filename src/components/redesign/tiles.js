import reverbVideo from "../../assets/redesign/reverb.mp4";
import reverbPoster from "../../assets/redesign/reverb-poster.jpg";
import image0 from "../../assets/redesign/home-hub.webp";
import image2 from "../../assets/redesign/signal.webp";
import image3 from "../../assets/redesign/italy.webp";
import image4 from "../../assets/redesign/new-mexico-badlands-balloon-fiesta.webp";
import image5 from "../../assets/redesign/spotify-stats.webp";
import image7 from "../../assets/redesign/london-edinburgh.webp";
import image10 from "../../assets/redesign/san-francisco.webp";
import image11 from "../../assets/redesign/los-angeles.webp";
import image12 from "../../assets/redesign/day-n-vegas.webp";
import image13 from "../../assets/redesign/japan.webp";

export const toSlug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

// Newest first. `project: true` tiles also make up the Projects page.
export const tiles = [
  {
    name: "Home Hub",
    date: "2026",
    kind: "project",
    project: true,
    image: image0,
    alt: "Home Hub running on an iPad: train times and light switches",
  },
  {
    name: "Reverb",
    date: "2026",
    kind: "project",
    project: true,
    video: reverbVideo,
    poster: reverbPoster,
    alt: "Screen recording of the Reverb app",
  },
  {
    name: "Signal",
    date: "2025",
    kind: "project",
    project: true,
    image: image2,
    alt: "Signal dashboard with a WHOOP recovery grid",
  },
  {
    name: "Italy",
    date: "01.2025",
    kind: "photos",
    project: false,
    image: image3,
    alt: "Italy",
  },
  {
    name: "New Mexico Badlands & Balloon Fiesta",
    date: "10.2024",
    kind: "photos",
    project: false,
    image: image4,
    alt: "New Mexico balloon fiesta",
  },
  {
    name: "Spotify Stats",
    date: "2023",
    kind: "project",
    project: true,
    image: image5,
    alt: "Spotify top artists screen",
  },
  {
    name: "Pivot",
    date: "2021",
    kind: "coursework",
    project: true,
    demo: "pivot",
  },
  {
    name: "London & Edinburgh",
    date: "03.2020",
    kind: "photos",
    project: false,
    image: image7,
    alt: "London and Edinburgh",
  },
  {
    name: "Next-Word Prediction",
    date: "2020",
    kind: "coursework",
    project: true,
    demo: "gpt",
  },
  {
    name: "San Francisco",
    date: "01.2020",
    kind: "photos",
    project: false,
    image: image10,
    alt: "San Francisco",
  },
  {
    name: "Los Angeles",
    date: "01.2020",
    kind: "photos",
    project: false,
    image: image11,
    alt: "Los Angeles",
  },
  {
    name: "NFA Simulator",
    date: "2019",
    kind: "coursework",
    project: true,
    demo: "nfa",
  },
  {
    name: "Day N Vegas",
    date: "11.2019",
    kind: "photos",
    project: false,
    image: image12,
    alt: "Day N Vegas",
  },
  {
    name: "Japan",
    date: "05.2019",
    kind: "photos",
    project: false,
    image: image13,
    alt: "Japan",
  },
];
