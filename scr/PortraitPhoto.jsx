import { useRef, useState } from "react";

const BADGE_STATES = [
  { top: "Builder & Maker", bottom: "Robotics & Code" },
  { top: "Creative Tech", bottom: "Problem Solver" },
  { top: "Let's Build!", bottom: "Aleana Beato" },
];

export default function PortraitPhoto({ gsap, calm, src = "/aleana-portrait.png" }) {
  const cardRef = useRef(null);
  const imgRef = useRef(null);
  const [badgeIndex, setBadgeIndex] = useState(0);

  const handlePointerMove = (e) => {
    if (!gsap || calm() || e.pointerType !== "mouse" || !cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const relY = (e.clientY - rect.top) / rect.height - 0.5;

    // Update CSS custom properties for the dynamic spotlight glare
    cardRef.current.style.setProperty("--glare-x", `${(relX + 0.5) * 100}%`);
    cardRef.current.style.setProperty("--glare-y", `${(relY + 0.5) * 100}%`);

    // 3D tilt on the card container
    gsap.to(cardRef.current, {
      rotateY: relX * 22,
      rotateX: -relY * 22,
      duration: 0.35,
      ease: "power2.out",
    });

    // Subtle parallax shift on the cutout portrait
    gsap.to(imgRef.current, {
      xPercent: -50 + relX * 8,
      y: relY * 8,
      scale: 1.04,
      duration: 0.35,
      ease: "power2.out",
    });
  };

  const handlePointerLeave = () => {
    if (!gsap || calm() || !cardRef.current) return;

    gsap.to(cardRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: "elastic.out(1, 0.5)",
    });

    gsap.to(imgRef.current, {
      xPercent: -50,
      y: 0,
      scale: 1,
      duration: 0.6,
      ease: "elastic.out(1, 0.5)",
    });
  };

  const handleInteract = () => {
    setBadgeIndex((prev) => (prev + 1) % BADGE_STATES.length);

    if (!gsap || calm() || !cardRef.current) return;

    // Tactile pop animation on click/tap
    gsap.fromTo(
      cardRef.current,
      { scale: 0.94 },
      { scale: 1, duration: 0.5, ease: "elastic.out(1.2, 0.4)" }
    );

    gsap.fromTo(
      cardRef.current.querySelectorAll(".portrait-badge"),
      { scale: 0.7, rotation: -8 },
      { scale: 1, rotation: 0, duration: 0.45, stagger: 0.06, ease: "back.out(2)" }
    );
  };

  const currentBadge = BADGE_STATES[badgeIndex];

  return (
    <div className="portrait-stage in">
      <div
        ref={cardRef}
        className="portrait-card"
        role="button"
        tabIndex={0}
        aria-label="Interactive portrait of Aleana Beato holding a robotics project. Click to cycle tags."
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={handleInteract}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleInteract();
          }
        }}
      >
        <div className="portrait-backdrop">
          <div className="portrait-glare" />
        </div>

        <img
          ref={imgRef}
          className="portrait-img"
          src={src}
          alt="Aleana Beato smiling while holding a custom robotics build"
        />

        <span className="portrait-badge badge-top" aria-hidden="true">
          {currentBadge.top}
        </span>
        <span className="portrait-badge badge-bottom" aria-hidden="true">
          {currentBadge.bottom}
        </span>
      </div>
    </div>
  );
}