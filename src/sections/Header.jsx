import { Link } from "react-router-dom";
import SiteMenu from "../components/redesign/SiteMenu";
import logo from "../assets/redesign/logo.png";

export default function Header() {
  return (
    <header>
      <Link to="/" className="logo" aria-label="Home">
        <img alt="" width="34" height="28" src={logo} />
      </Link>
      <div className="menu-wrap">
        <SiteMenu />
      </div>
    </header>
  );
}
