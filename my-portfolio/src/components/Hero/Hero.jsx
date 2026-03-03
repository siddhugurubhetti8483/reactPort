import { useState, useEffect, useRef } from "react";
import {
  personalInfo,
  typingTexts,
  sphereIcons,
} from "../../data/portfolioData";
import "./Hero.css";

const TOTAL_ICONS = 35;

const Hero = () => {
  const [typedText, setTypedText] = useState("");
  const sphereRef = useRef(null);
  const animFrameRef = useRef(null);
  const typingRef = useRef({ textIndex: 0, charIndex: 0, isDeleting: false });

  /* ---- Typing Effect ---- */
  useEffect(() => {
    let timeout;

    const animate = () => {
      const { textIndex, charIndex, isDeleting } = typingRef.current;
      const current = typingTexts[textIndex];

      if (isDeleting) {
        setTypedText(current.substring(0, charIndex - 1));
        typingRef.current.charIndex -= 1;
      } else {
        setTypedText(current.substring(0, charIndex + 1));
        typingRef.current.charIndex += 1;
      }

      const ref = typingRef.current;

      if (!isDeleting && ref.charIndex === current.length) {
        typingRef.current.isDeleting = true;
        timeout = setTimeout(animate, 1200);
      } else if (isDeleting && ref.charIndex === 0) {
        typingRef.current.isDeleting = false;
        typingRef.current.textIndex = (textIndex + 1) % typingTexts.length;
        timeout = setTimeout(animate, 500);
      } else {
        timeout = setTimeout(animate, isDeleting ? 50 : 100);
      }
    };

    timeout = setTimeout(animate, 1000);
    return () => clearTimeout(timeout);
  }, []);

  /* ---- 3D Sphere ---- */
  useEffect(() => {
    const sphere = sphereRef.current;
    if (!sphere) return;

    sphere.innerHTML = "";
    const iconEls = [];

    for (let i = 0; i < TOTAL_ICONS; i++) {
      const el = document.createElement("i");
      el.className = sphereIcons[i % sphereIcons.length] + " icon-3d";
      sphere.appendChild(el);
      iconEls.push(el);
    }

    const isMobile = window.innerWidth <= 768;
    const radius = isMobile ? 110 : 175;

    iconEls.forEach((icon, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / TOTAL_ICONS);
      const theta = Math.PI * (1 + Math.sqrt(5)) * (i + 0.5);
      icon.dataset.x = radius * Math.sin(phi) * Math.cos(theta);
      icon.dataset.y = radius * Math.sin(phi) * Math.sin(theta);
      icon.dataset.z = radius * Math.cos(phi);
    });

    let rotX = 0;
    let rotY = 0;
    let targetX = 0;
    let targetY = 0;
    const autoRotY = isMobile ? 0.005 : 0.008;
    const smooth = 0.05;

    const onMouseMove = (e) => {
      targetX =
        ((e.clientY - window.innerHeight / 2) / (window.innerHeight / 2)) *
        (Math.PI / 2);
      targetY =
        ((e.clientX - window.innerWidth / 2) / (window.innerWidth / 2)) *
        (Math.PI / 2);
    };
    document.addEventListener("mousemove", onMouseMove);

    const tick = () => {
      rotY += autoRotY;
      rotX += (targetX - rotX) * smooth;
      rotY += (targetY - rotY) * smooth;

      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);

      iconEls.forEach((icon) => {
        const x = parseFloat(icon.dataset.x);
        const y = parseFloat(icon.dataset.y);
        const z = parseFloat(icon.dataset.z);

        const y1 = y * cosX - z * sinX;
        const z1 = y * sinX + z * cosX;
        const x2 = x * cosY + z1 * sinY;
        const z2 = -x * sinY + z1 * cosY;

        icon.style.transform = `translate3d(${x2}px, ${y1}px, ${z2}px)`;

        const depth = (z2 + radius) / (2 * radius);
        icon.style.opacity = (depth * 0.8 + 0.2).toFixed(2);

        const scale = isMobile ? 0.7 + depth * 0.5 : 0.8 + depth * 0.7;
        icon.style.fontSize = `${(scale * (isMobile ? 1.3 : 1.8)).toFixed(2)}rem`;
      });

      animFrameRef.current = requestAnimationFrame(tick);
    };

    animFrameRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      document.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <section id="home" className="hero">
      <div className="container">
        {/* Left — Content */}
        <div className="hero-content">
          <h3>Hi, Myself</h3>
          <h1>{personalInfo.name}</h1>

          <div className="typing-effect">
            <h3>
              I&apos;m a&nbsp;
              <span className="typed-text">{typedText}</span>
              <span className="cursor">|</span>
            </h3>
          </div>

          <p>{personalInfo.tagline}</p>

          <div className="social-links">
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <i className="fab fa-github"></i>
            </a>
            <a href={`mailto:${personalInfo.email}`} aria-label="Email">
              <i className="fas fa-envelope"></i>
            </a>
          </div>

          <a href={personalInfo.resumeUrl} className="btn" download>
            Download Resume
          </a>
        </div>

        {/* Right — 3D Sphere */}
        <div className="hero-image">
          <div className="sphere-container active">
            <div className="container-3d" ref={sphereRef}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
