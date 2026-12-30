import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useColorMode } from "@chakra-ui/react";
import { MdDarkMode, MdLightMode } from "react-icons/md";
import Resume from "../../assets/resume.pdf";

const WIPE = 650;

const pages = [
  { name: "Info", to: "/info" },
  { name: "Projects", to: "/projects" },
  { name: "Photo", to: "/photo" },
];

// "Menu" wipes away as the pills wipe in, and the reverse on close.
export default function SiteMenu() {
  const [state, setState] = useState("closed"); // closed | opening | open | closing
  const [swapped, setSwapped] = useState(false);
  const timer = useRef(0);
  const { colorMode, toggleColorMode } = useColorMode();
  const dark = colorMode === "dark";

  useEffect(() => () => clearTimeout(timer.current), []);

  const open = () => {
    clearTimeout(timer.current);
    setSwapped(false);
    setState("opening");
    timer.current = setTimeout(() => setState("open"), WIPE);
  };

  const close = () => {
    if (state === "closing" || state === "closed") return;
    clearTimeout(timer.current);
    const wait = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 0
      : WIPE;
    setState("closing");
    timer.current = setTimeout(() => {
      setSwapped(true);
      setState("closed");
    }, wait);
  };

  // a click anywhere outside the pills closes the menu
  useEffect(() => {
    const outside = (e) => {
      if (!e.target.closest(".menu .item")) close();
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  });

  const className = [
    "menu",
    state === "closed" ? "closed" : "open",
    state === "opening" && "opening",
    state === "closing" && "closing",
    state === "closed" && swapped && "swapped",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <nav className={className} aria-label="Pages">
      <button
        type="button"
        className="pill item theme"
        aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
        onClick={toggleColorMode}
      >
        {dark ? (
          <MdLightMode aria-hidden="true" />
        ) : (
          <MdDarkMode aria-hidden="true" />
        )}
      </button>
      {pages.map((page) => (
        <Link key={page.to} className="pill item" to={page.to} onClick={close}>
          {page.name}
        </Link>
      ))}
      <a
        className="pill item"
        href={Resume}
        target="_blank"
        rel="noopener noreferrer"
        onClick={close}
      >
        Resumé
      </a>
      <button
        type="button"
        className="pill item close"
        aria-label="Close menu"
        onClick={close}
      >
        ✕
      </button>
      <button type="button" className="pill toggle" onClick={open}>
        Menu
      </button>
    </nav>
  );
}
