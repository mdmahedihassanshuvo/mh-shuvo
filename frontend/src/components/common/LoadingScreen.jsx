import { useEffect, useState } from "react";
import { Monogram } from "./Logo";

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    let alive = true;
    let minimumTimer;
    const started = performance.now();
    const finish = () => {
      minimumTimer = setTimeout(
        () => {
          if (alive) setVisible(false);
        },
        Math.max(0, 850 - (performance.now() - started)),
      );
    };
    const safetyTimer = setTimeout(() => {
      if (alive) setVisible(false);
    }, 2200);
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    return () => {
      alive = false;
      clearTimeout(minimumTimer);
      clearTimeout(safetyTimer);
      window.removeEventListener("load", finish);
    };
  }, []);
  if (!visible) return null;
  return (
    <div
      className="loading-screen"
      role="status"
      aria-label="Loading MH Shuvo portfolio"
    >
      <div className="loading-coordinate" aria-hidden="true">
        MH SHUVO / JR. SOFTWARE ENGINEER
      </div>
      <div className="loading-orbit">
        <span className="orbit-ring" />
        <span className="orbit-ring orbit-ring-two" />
        <span className="orbit-node" />
        <Monogram className="loading-monogram" />
      </div>
      <div className="loading-wordmark">
        MH SHUVO<span>.</span>
      </div>
      <p>Opening the portfolio</p>
      <div className="loading-track">
        <span />
      </div>
      <span className="loading-footer">BACKEND · WEB · MOBILE</span>
    </div>
  );
}
