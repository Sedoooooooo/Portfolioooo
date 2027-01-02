import {
  Suspense,
  lazy,
  memo,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Home,
  Mail,
  Moon,
  Sun,
  X,
} from "lucide-react";
import WorldNote from "./WorldNote.jsx";
const LazyWorldExperience = lazy(() => import("./WorldExperience.jsx"));
const WorldExperience = memo((props) => <LazyWorldExperience {...props} />);
import { worldLocations } from "./worldLocations.js";
import "./App.css";

const experience = [
  {
    role: "Software Engineer / Analyst",
    company: "Communitas IT Inc.",
    period: "June 2025 — Present",
    details: [
      "On of the pillars to the full-stack transition from YAKAP 1.1 to YAKAP 2.0, integrating PhilHealth APIs and resolving flow issues.",
      "Built a REST API that lets participating hospitals submit claims from their own systems, with server-side validation.",
      "Reduced database queries on key forms from 126 to 2 by resolving N+1 query issues.",
      "Modernized Material React Table and MUI, removing deprecated packages and updating legacy code.",
      "Delivered regulatory forms, ITR synchronization, background patient registration, and a standalone Patient Portal.",
    ],
  },
  {
    role: "Freelance Full-Stack Software Engineer",
    company: "Microsphere System Technologies Inc.",
    period: "December 2024 — November 2025",
    details: [
      "Collaborated with a four-person student team to build JOBSYS, a job order management system.",
      "Designed a dedicated IT Services workflow alongside centralized archiving and activity logs.",
      "Built a role-based profile viewer and dashboard with operational metrics.",
    ],
  },
];

const skillGroups = [
  {
    title: "Application development",
    items: "Laravel · React · Vue.js · Inertia.js · Livewire · Frappe",
  },
  {
    title: "Languages & interface",
    items: "PHP · JavaScript · Python · HTML · CSS · Tailwind · Bootstrap",
  },
  {
    title: "Data & integration",
    items: "MySQL · SQL · REST APIs · API caching · Data synchronization",
  },
  {
    title: "Tools & delivery",
    items: "Git · GitHub · Docker · Google Cloud · Linux · Bash",
  },
];

function InfoContent({ panel }) {
  if (panel === "about") {
    return (
      <>
        <p className="panel-kicker">PROFILE / 01</p>
        <h2 id="panel-title">
          Engineering with <em>purpose.</em>
        </h2>
        <p className="panel-lead">
          I’m Sed, a full-stack software engineer who enjoys turning complex
          requirements into dependable applications people can use.
        </p>
        <p className="panel-copy">
          My work spans production healthcare systems, third-party integrations,
          performance improvements, and business workflow tools. I like
          understanding the problem end-to-end—from data rules and API design to
          the details people interact with.
        </p>
        <div className="fact-grid">
          <div>
            <span>BASED IN</span>
            <strong>Laguna, Philippines</strong>
          </div>
          <div>
            <span>EDUCATION</span>
            <strong>BS Information Technology</strong>
          </div>
          <div>
            <span>UNIVERSITY</span>
            <strong>
              Polytechnic University of the Philippines - Santa Rosa Campus
            </strong>
          </div>
          <div>
            <span>CERTIFICATE</span>
            <strong>AWS Networking Core Knowledge · 2026</strong>
          </div>
        </div>
      </>
    );
  }

  if (panel === "experience") {
    return (
      <>
        <p className="panel-kicker">CAREER / 02</p>
        <h2 id="panel-title">
          Experience built <em>in production.</em>
        </h2>
        <div className="experience-list">
          {experience.map((item) => (
            <article className="experience-item" key={item.company}>
              <div className="experience-meta">
                <span>{item.period}</span>
                <span>{item.company}</span>
              </div>
              <h3>{item.role}</h3>
              <ul>
                {item.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="confidential-note">
          Healthcare work is described at a high level to respect patient
          privacy and employer confidentiality.
        </p>
      </>
    );
  }

  if (panel === "work") {
    return (
      <>
        <p className="panel-kicker">SELECTED WORK / 03</p>
        <h2 id="panel-title">
          Software made for <em>real workflows.</em>
        </h2>
        <article className="case-study">
          <span className="case-index">01 / COLLABORATIVE PROJECT</span>
          <h3>JOBSYS — Job Order Management System</h3>
          <p>
            A full-stack system built with a four-person team. My contributions
            included a standalone IT Services workflow, centralized records
            archiving, activity logs, and role-based dashboards.
          </p>
          <div className="tag-row">
            <span>Laravel 12</span>
            <span>Vue.js</span>
            <span>Inertia.js</span>
            <span>Tailwind CSS</span>
          </div>
          <a
            className="text-link"
            href="https://www.jomsys.cloud/login"
            target="_blank"
            rel="noreferrer"
          >
            Visit the application <ArrowUpRight size={16} />
          </a>
        </article>
        <article className="case-study">
          <span className="case-index">02 / PROFESSIONAL EXPERIENCE</span>
          <h3>Healthcare Integrations & Performance</h3>
          <p>
            Production work across PhilHealth API integrations, claim
            validation, modernization, and query optimization. Employer-owned
            source code and private system details are not published.
          </p>
          <div className="tag-row">
            <span>Laravel</span>
            <span>REST APIs</span>
            <span>React</span>
            <span>MySQL</span>
          </div>
        </article>
      </>
    );
  }

  if (panel === "skills") {
    return (
      <>
        <p className="panel-kicker">TOOLKIT / 04</p>
        <h2 id="panel-title">
          A practical <em>engineering toolkit.</em>
        </h2>
        <div className="skill-groups">
          {skillGroups.map((group) => (
            <article key={group.title}>
              <h3>{group.title}</h3>
              <p>{group.items}</p>
            </article>
          ))}
        </div>
      </>
    );
  }

  return (
    <>
      <p className="panel-kicker">CONTACT / 05</p>
      <h2 id="panel-title">
        Have a good <em>problem to solve?</em>
      </h2>
      <p className="panel-lead">
        I’m open to conversations about software engineering roles and
        thoughtful projects.
      </p>
      <div className="contact-card">
        <a className="contact-row" href="mailto:redondoblessed@gmail.com">
          <Mail size={19} />
          <span>
            <small>EMAIL</small>redondoblessed@gmail.com
          </span>
          <ArrowUpRight size={16} />
        </a>
        <a
          className="contact-row"
          href="https://www.linkedin.com/in/blessed-redondo-38373919b/"
          target="_blank"
          rel="noreferrer"
        >
          <BriefcaseBusiness size={19} />
          <span>
            <small>LINKEDIN</small>linkedin.com/in/blessed-redondo
          </span>
          <ArrowUpRight size={16} />
        </a>
        <a
          className="contact-row"
          href="https://github.com/Sedoooooooo"
          target="_blank"
          rel="noreferrer"
        >
          <Code2 size={19} />
          <span>
            <small>GITHUB</small>github.com/Sedoooooooo
          </span>
          <ArrowUpRight size={16} />
        </a>
      </div>
    </>
  );
}

function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "light";
    return (
      window.localStorage.getItem("portfolio-theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light")
    );
  });
  const [started, setStarted] = useState(false);
  const [worldRequested, setWorldRequested] = useState(false);
  const [worldReady, setWorldReady] = useState(false);
  const [activePanel, setActivePanel] = useState(null);
  const [worldNote, setWorldNote] = useState(null);
  const [nearby, setNearby] = useState(null);
  const [isTouch] = useState(
    () =>
      typeof window !== "undefined" &&
      (window.matchMedia("(pointer: coarse)").matches ||
        navigator.maxTouchPoints > 0),
  );
  const inputRef = useRef({
    enabled: false,
    forward: false,
    backward: false,
    left: false,
    right: false,
  });
  const onWorldReady = useCallback(() => setWorldReady(true), []);
  const onNearby = useCallback((id) => {
    setNearby((current) => (current === id ? current : id));
  }, []);
  useEffect(() => {
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape" && worldNote) {
        setWorldNote(null);
        inputRef.current.enabled = started;
      } else if (event.key === "Escape" && activePanel) {
        setActivePanel(null);
        inputRef.current.enabled = started;
      } else if (
        (event.key === "e" || event.key === "E" || event.key === "Enter") &&
        nearby &&
        !activePanel &&
        !worldNote
      ) {
        if (started) {
          setActivePanel(null);
          setWorldNote(nearby);
          inputRef.current.enabled = true;
        } else {
          setActivePanel(nearby);
          inputRef.current.enabled = false;
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePanel, nearby, started, worldNote]);

  const openPanel = useCallback((id) => {
    setWorldNote(null);
    setActivePanel(id);
    inputRef.current.enabled = false;
  }, []);

  const openWorldNote = useCallback((id) => {
    setActivePanel(null);
    setWorldNote(id);
    inputRef.current.enabled = true;
  }, []);

  const loadExperience = () => setWorldRequested(true);

  const enterExperience = () => {
    setStarted(true);
    inputRef.current.enabled = true;
    inputRef.current.resetRequested = true;
  };

  const returnToMain = () => {
    inputRef.current.enabled = false;
    inputRef.current.forward = false;
    inputRef.current.backward = false;
    inputRef.current.left = false;
    inputRef.current.right = false;
    setStarted(false);
    setWorldRequested(false);
    setWorldReady(false);
    setActivePanel(null);
    setWorldNote(null);
    setNearby(null);
  };

  const closeWorldNote = () => {
    setWorldNote(null);
    inputRef.current.enabled = started;
  };

  const closePanel = () => {
    setActivePanel(null);
    inputRef.current.enabled = started;
  };

  const setTouchDirection = (direction, pressed, event) => {
    inputRef.current[direction] = pressed;
    if (!event) return;
    if (pressed) event.currentTarget.setPointerCapture(event.pointerId);
    else if (event.currentTarget.hasPointerCapture(event.pointerId))
      event.currentTarget.releasePointerCapture(event.pointerId);
  };

  return (
    <MotionConfig reducedMotion="user">
      <main
        className={`portfolio theme-${theme} ${started ? "is-exploring" : ""}`}
      >
        <header className="site-header">
          <button
            className="wordmark"
            type="button"
            onClick={() => openPanel("about")}
            aria-label="Open Blessed Redondo profile"
          >
            <span className="wordmark-symbol">BR</span>
            <span>
              BLESSED REDONDO<small>SOFTWARE ENGINEER</small>
            </span>
          </button>
          <nav className="site-nav" aria-label="Portfolio sections">
            {worldLocations.map((location) => (
              <button
                type="button"
                key={location.id}
                onClick={() => openPanel(location.id)}
              >
                {location.nav}
              </button>
            ))}
          </nav>
          <div className="header-actions">
            <button
              className="theme-toggle"
              type="button"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            >
              {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
            </button>
            <a
              className="resume-link"
              href="/Blessed_Redondo_Resume.pdf"
              download
            >
              Resume <ArrowDownToLine size={15} />
            </a>
          </div>
        </header>

        <section
          className={`experience-stage ${started ? "is-exploring" : ""}`}
          aria-label="Interactive portfolio environment"
        >
          {worldRequested && (
            <Suspense fallback={null}>
              <WorldExperience
                theme={theme}
                inputRef={inputRef}
                onReady={onWorldReady}
                onNearby={onNearby}
                onOpen={openWorldNote}
              />
            </Suspense>
          )}

          {!started && !worldRequested && (
            <motion.div
              className="welcome-screen"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="welcome-card">
                <p className="eyebrow">
                  <span /> INTERACTIVE PORTFOLIO
                </p>
                <h1>
                  Engineering with <em>purpose.</em>
                </h1>
                <p className="welcome-intro">
                  I’m Sed, a software engineer building practical digital
                  solutions through thoughtful engineering and continuous
                  improvement.
                </p>
                <div className="role-tags">
                  <span>Full-stack development</span>
                  <span>API integration</span>
                  <span>Production systems</span>
                </div>
                <div className="welcome-actions">
                  <button
                    className="button-primary"
                    type="button"
                    onClick={loadExperience}
                  >
                    Enter the experience <ArrowRight size={17} />
                  </button>
                  <button
                    className="button-quiet"
                    type="button"
                    onClick={() => openPanel("about")}
                  >
                    View my profile
                  </button>
                </div>
                <p className="welcome-hint">
                  {isTouch
                    ? "Drag to look · use the on-screen pad to move."
                    : "Arrow keys / WASD to move · drag to look · E to interact"}
                </p>
              </div>
            </motion.div>
          )}

          {worldRequested && worldReady && (
            <motion.div
              className={`world-ready ${started ? "is-hidden" : ""}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <p className="eyebrow">
                <span /> THE SPACE IS READY
              </p>
              <button
                className="button-primary"
                type="button"
                onClick={enterExperience}
              >
                Begin exploration <ArrowRight size={17} />
              </button>
              <p>
                {isTouch
                  ? "Drag to look · use the directional pad to move · tap a portal to open"
                  : "Arrow keys / WASD to move · click and drag to look · E near a portal to open"}
              </p>
            </motion.div>
          )}

          {!started && worldRequested && !worldReady && (
            <div className="scene-loading">Preparing the experience…</div>
          )}

          {started && (
            <>
              <div className="world-status">
                <span className="status-dot" /> PORTFOLIO WORLD{" "}
                <span className="status-divider">/</span>{" "}
                {nearby
                  ? `NEAR ${worldLocations.find((item) => item.id === nearby)?.title.toUpperCase()}`
                  : "EXPLORING"}
                <button
                  type="button"
                  onClick={() => {
                    inputRef.current.resetRequested = true;
                  }}
                  aria-label="Reset first-person view"
                >
                  RESET
                </button>
              </div>
              <div className="world-actions">
                <button
                  className="world-theme-toggle"
                  type="button"
                  onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                  aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
                  title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
                >
                  {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
                </button>
                <button
                  className="world-home"
                  type="button"
                  onClick={returnToMain}
                  aria-label="Return to main page"
                >
                  <Home size={15} />
                  <span>Main page</span>
                </button>
              </div>
              <div className="crosshair" aria-hidden="true">
                <span />
                <span />
              </div>
              {!isTouch ? (
                <div className="controls-hint">
                  <span>ARROWS / WASD MOVE</span>
                  <span>·</span>
                  <span>DRAG TO LOOK</span>
                  <span>·</span>
                  <kbd>E</kbd> INTERACT
                </div>
              ) : (
                <div className="controls-hint touch-hint">
                  DRAG TO LOOK · D-PAD TO MOVE · TAP PORTALS TO OPEN
                </div>
              )}
              {nearby && !activePanel && !worldNote && (
                <button
                  className="nearby-prompt"
                  type="button"
                  onClick={() => openWorldNote(nearby)}
                >
                  {!isTouch && (
                    <>
                      <kbd>E</kbd>{" "}
                    </>
                  )}
                  Explore{" "}
                  {worldLocations.find((item) => item.id === nearby)?.title}{" "}
                  <ArrowRight size={15} />
                </button>
              )}
              {isTouch && (
                <div className="touch-controls" aria-label="Movement controls">
                  <button
                    type="button"
                    className="touch-up"
                    aria-label="Move forward"
                    onPointerDown={(event) =>
                      setTouchDirection("forward", true, event)
                    }
                    onPointerUp={(event) =>
                      setTouchDirection("forward", false, event)
                    }
                    onPointerCancel={(event) =>
                      setTouchDirection("forward", false, event)
                    }
                    onLostPointerCapture={(event) =>
                      setTouchDirection("forward", false, event)
                    }
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    className="touch-left"
                    aria-label="Move left"
                    onPointerDown={(event) =>
                      setTouchDirection("left", true, event)
                    }
                    onPointerUp={(event) =>
                      setTouchDirection("left", false, event)
                    }
                    onPointerCancel={(event) =>
                      setTouchDirection("left", false, event)
                    }
                    onLostPointerCapture={(event) =>
                      setTouchDirection("left", false, event)
                    }
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    className="touch-down"
                    aria-label="Move backward"
                    onPointerDown={(event) =>
                      setTouchDirection("backward", true, event)
                    }
                    onPointerUp={(event) =>
                      setTouchDirection("backward", false, event)
                    }
                    onPointerCancel={(event) =>
                      setTouchDirection("backward", false, event)
                    }
                    onLostPointerCapture={(event) =>
                      setTouchDirection("backward", false, event)
                    }
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    className="touch-right"
                    aria-label="Move right"
                    onPointerDown={(event) =>
                      setTouchDirection("right", true, event)
                    }
                    onPointerUp={(event) =>
                      setTouchDirection("right", false, event)
                    }
                    onPointerCancel={(event) =>
                      setTouchDirection("right", false, event)
                    }
                    onLostPointerCapture={(event) =>
                      setTouchDirection("right", false, event)
                    }
                  >
                    →
                  </button>
                </div>
              )}
            </>
          )}

          <AnimatePresence>
            {activePanel && (
              <motion.div
                className="panel-layer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <button
                  className="panel-backdrop"
                  type="button"
                  onClick={closePanel}
                  aria-label="Close portfolio panel"
                />
                <motion.aside
                  className="detail-panel"
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="panel-title"
                  initial={{ x: 32, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: 24, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                >
                  <div className="panel-header">
                    <span>
                      <i /> FIELD NOTES / BLESSED REDONDO
                    </span>
                    <button
                      type="button"
                      onClick={closePanel}
                      aria-label="Close panel"
                    >
                      <X size={19} />
                    </button>
                  </div>
                  <div className="panel-content">
                    <InfoContent panel={activePanel} />
                  </div>
                  <div className="panel-footer">
                    <span>
                      Click a portal or choose a section to keep exploring.
                    </span>
                    <button type="button" onClick={closePanel}>
                      Back to world <ArrowRight size={14} />
                    </button>
                  </div>
                </motion.aside>
              </motion.div>
            )}
          </AnimatePresence>
          <AnimatePresence>
            {worldNote && (
              <WorldNote
                key={worldNote}
                location={worldLocations.find((item) => item.id === worldNote)}
                onClose={closeWorldNote}
              >
                <InfoContent panel={worldNote} />
              </WorldNote>
            )}
          </AnimatePresence>
        </section>

        <footer className="site-footer">
          <span>© 2027 Blessed King M. Redondo</span>
          <span>Built for curiosity. Designed for clarity.</span>
          <div>
            <a
              href="https://github.com/Sedoooooooo"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Code2 size={17} />
            </a>
            <a
              href="https://www.linkedin.com/in/blessed-redondo-38373919b/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <BriefcaseBusiness size={17} />
            </a>
            <a href="mailto:redondoblessed@gmail.com" aria-label="Email">
              <Mail size={17} />
            </a>
          </div>
        </footer>
      </main>
    </MotionConfig>
  );
}

export default App;
