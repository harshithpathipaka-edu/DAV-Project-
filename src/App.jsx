import { useEffect, useState } from "react";
import Hub from "./Hub.jsx";
import Explorer from "./Explorer.jsx";

function viewFromLocation() {
  return window.location.hash === "#lab" ? "lab" : "hub";
}

export default function App() {
  const [view, setView] = useState(viewFromLocation);

  useEffect(() => {
    const syncView = () => setView(viewFromLocation());
    window.addEventListener("popstate", syncView);
    window.addEventListener("hashchange", syncView);
    return () => {
      window.removeEventListener("popstate", syncView);
      window.removeEventListener("hashchange", syncView);
    };
  }, []);

  function openLab() {
    window.history.pushState(null, "", "#lab");
    setView("lab");
    window.scrollTo(0, 0);
  }

  function closeLab() {
    window.history.pushState(null, "", `${window.location.pathname}${window.location.search}`);
    setView("hub");
    window.scrollTo(0, 0);
  }

  return view === "lab" ? <Explorer onExit={closeLab} /> : <Hub onOpenLab={openLab} />;
}
