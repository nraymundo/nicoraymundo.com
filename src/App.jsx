import { useLayoutEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./sections/Header";
import CatLoader from "./components/redesign/CatLoader";
import SpinningCat from "./components/redesign/SpinningCat";

function App() {
  const location = useLocation();
  // The cat greets visitors who arrive on the home page; links to other pages skip it.
  const [locked] = useState(() => location.pathname === "/");
  const [unlocked, setUnlocked] = useState(!locked);

  useLayoutEffect(() => {
    requestAnimationFrame(() => {
      window.scrollTo(0, 0);
    });
  }, [location.pathname]);

  return (
    <div className="page">
      {locked && <CatLoader unlocked={unlocked} onUnlock={() => setUnlocked(true)} />}
      <div className={unlocked ? "site" : "site locked"}>
        <Header />
        <main>
          <Outlet context={{ unlocked }} />
          <SpinningCat />
        </main>
      </div>
    </div>
  );
}

export default App;
