import { photos } from "../../utils/photos";

// What each tile's page shows. `ratio` is width / height, so the space is held
// while a picture loads. Screenshots live in public/app_screenshots.
const shot = (name, ratio, alt, phone) => ({
  src: `/app_screenshots/${name}-full.webp`,
  ratio,
  alt,
  phone,
});

const phone = (name, ratio, alt) => shot(name, ratio, alt, true);

const set = (list, name) =>
  list.map((photo, i) => ({ ...photo, alt: `${name}, photo ${i + 1}` }));

// keyed by the tile's slug
export const media = {
  reverb: [
    phone("reverb-home-screen-framed", 674 / 1352, "Reverb home screen"),
    phone("reverb-stats-screen-framed", 674 / 1349, "Reverb stats screen"),
    phone("reverb-recent-screen-framed", 674 / 1348, "Reverb recent plays"),
    phone("reverb-login-screen-framed", 674 / 1351, "Reverb log in screen"),
  ],
  signal: [
    shot("whoop-grid", 2278 / 1600, "Signal grid"),
    shot("whoop-grid-insights", 2278 / 1600, "Signal insights"),
    shot("whoop-grid-streaks", 2278 / 1600, "Signal streaks"),
    shot("whoop-grid-card", 2278 / 1600, "Signal share card"),
    shot("whoop-grid-review", 2278 / 1600, "Signal year in review"),
  ],
  "spotify-stats": [
    phone("toptracks-home-screen", 1018 / 1618, "Spotify Stats home screen"),
    phone("toptracks-artists-screen", 1018 / 1617, "Spotify Stats top artists"),
    phone("toptracks-tracks-screen", 1018 / 1620, "Spotify Stats top tracks"),
  ],
  italy: set(photos.italy, "Italy"),
  "new-mexico-badlands-balloon-fiesta": set(photos.new_mexico, "New Mexico"),
  "london-edinburgh": set(photos.lon_edi, "London and Edinburgh"),
  "san-francisco": set(photos.sf, "San Francisco"),
  "los-angeles": set(photos.la, "Los Angeles"),
  "day-n-vegas": set(photos.vegas, "Day N Vegas"),
  japan: set(photos.japan, "Japan"),
};
