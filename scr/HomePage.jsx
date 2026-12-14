import { useEffect, useRef, useState } from "react";
import PortraitPhoto from "./PortraitPhoto";
import "./HomePage.css";

const GSAP_URL = "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js";
const DEFAULT_ROLES = ["Leader", "Creator", "Problem solver"];

function useGsap() {
  const [gsap, setGsap] = useState(() => window.gsap || null);

  useEffect(() => {
    if (window.gsap) {
      setGsap(() => window.gsap);
      return;
    }
    let script = document.querySelector(`script[src="${GSAP_URL}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = GSAP_URL;
      document.head.appendChild(script);
    }
    const ready = () => setGsap(() => window.gsap);
    script.addEventListener("load", ready);
    return () => script.removeEventListener("load", ready);
  }, []);

  return gsap;
}

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function TypedRole({ roles }) {
  const [text, setText] = useState(roles[0]);

  useEffect(() => {
    let i = 0;
    let n = roles[0].length;
    let deleting = true;
    let timer;

    setText(roles[0]);

    const tick = () => {
      if (calm()) {
        i = (i + 1) % roles.length;
        setText(roles[i]);
        timer = setTimeout(tick, 3000);
        return;
      }
      n += deleting ? -1 : 1;
      setText(roles[i].slice(0, n));
      let wait = deleting ? 40 : 75;

      if (deleting && n <= 0) {
        deleting = false;
        i = (i + 1) % roles.length;
      } else if (!deleting && n >= roles[i].length) {
        deleting = true;
        wait = 1800;
      }
      timer = setTimeout(tick, wait);
    };

    timer = setTimeout(tick, 1800);
    return () => clearTimeout(timer);
  }, [roles]);

  return (
    <div className="role in">
      <span aria-hidden="true">{text}</span>
      <i className="caret" aria-hidden="true" />
      <span className="sr">{roles.join(", ")}</span>
    </div>
  );
}

export default function HomePage({ roles = DEFAULT_ROLES, photoSrc }) {
  const [view, setView] = useState("home");
  const root = useRef(null);
  const gsap = useGsap();
  const list = roles.length ? roles : DEFAULT_ROLES;

  useEffect(() => {
    if (!gsap || calm()) return;

    const ctx = gsap.context(() => {
      gsap.from(".in", {
        opacity: 0,
        y: 18,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      if (view !== "home") return;

      gsap.from(".letter", {
        yPercent: 110,
        duration: 0.7,
        stagger: 0.035,
        ease: "power4.out",
      });
    }, root);

    return () => ctx.revert();
  }, [gsap, view]);

  return (
    <div className="page" ref={root}>
      <main>
        {view === "home" ? (
          <section className="hero">
            <div>
              <h1 aria-label="Aleana Beato">
                {["Aleana", "Beato"].map((word) => (
                  <span className="line" key={word} aria-hidden="true">
                    {[...word].map((c, i) => (
                      <span className="letter" key={i}>
                        {c}
                      </span>
                    ))}
                  </span>
                ))}
              </h1>

              <TypedRole roles={list} />

              <nav className="in">
                <button className="btn primary" onClick={() => setView("portfolio")}>
                  Portfolio
                </button>
                <button className="btn" onClick={() => setView("about")}>
                  About me
                </button>
              </nav>
            </div>

            <PortraitPhoto gsap={gsap} calm={calm} src={photoSrc} />
          </section>
        ) : (
          <section key={view}>
            <h2 className="in">{view === "portfolio" ? "Portfolio" : "About me"}</h2>
            <p className="card in">
              {view === "portfolio" ? "Projects are on the way." : "My story is on the way."}
            </p>
            <button className="btn in" onClick={() => setView("home")}>
              Back home
            </button>
          </section>
        )}
      </main>
    </div>
  );
}