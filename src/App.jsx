import React, { useEffect, useRef, useState, lazy, Suspense } from "react";
import "@fontsource-variable/inter/index.css";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowUp,
  Sun,
  Moon,
  Menu,
  X,
  Mail,
  MapPin,
  Download,
  Copy,
  Check,
  Terminal,
  Braces,
  Network,
  Database,
  Plug,
  Bug,
  GraduationCap,
  BrainCircuit,
  BriefcaseBusiness,
  Phone,
  Play,
} from "lucide-react";
import { FaJava, FaAws, FaGithub, FaLinkedin } from "react-icons/fa6";
import {
  SiSpringboot,
  SiPostgresql,
  SiApachekafka,
  SiDocker,
  SiGit,
  SiSpringsecurity,
} from "react-icons/si";
import { profile as p, skills, jobs, services } from "./data";
import Projects from "./Projects";
const GithubPanel = lazy(() => import("./GithubPanel"));
const navigation = [
  "Home",
  "About",
  "Skills",
  "Experience",
  "Projects",
  "Services",
  "Contact",
];
const tech = [
  FaJava,
  SiSpringboot,
  SiPostgresql,
  SiApachekafka,
  SiDocker,
  SiSpringsecurity,
  SiGit,
  BrainCircuit,
];
const brands = [
  ["Java", FaJava],
  ["Spring Boot", SiSpringboot],
  ["PostgreSQL", SiPostgresql],
  ["Kafka", SiApachekafka],
  ["Docker", SiDocker],
  ["AWS", FaAws],
];
const serviceIcons = [Braces, Terminal, Network, Database, Plug, Bug];
const logo = (
  <a className="logo" href="#home" aria-label="Ankit Pal home">
    <img src="./ap.svg" alt="" width="48" height="38" />
  </a>
);
function Navigation() {
  const [light, setLight] = useState(
    document.documentElement.dataset.theme === "light",
  );
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const menu = useRef();
  useEffect(() => {
    if (open) document.querySelector("#navigation a")?.focus();
  }, [open]);
  useEffect(() => {
    const update = () => {
      const height = document.documentElement.scrollHeight - innerHeight;
      document.documentElement.style.setProperty(
        "--progress",
        Math.min(1, scrollY / height),
      );
      setActive(
        scrollY >= height - 2
          ? "Contact"
          : navigation
              .filter(
                (n) =>
                  document
                    .getElementById(n.toLowerCase())
                    .getBoundingClientRect().top <= 145,
              )
              .pop() || "Home",
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  function toggle() {
    const theme = light ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    setLight(!light);
    try {
      localStorage.setItem("ap-theme", theme);
    } catch {}
  }
  return (
    <>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            setOpen(false);
            menu.current.focus();
          }
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
        }}
        onClick={(e) => {
          if (e.target.closest("a")) setOpen(false);
        }}
      >
        <div className="wrap bar">
          {logo}
          <nav id="navigation" className={open ? "open" : ""}>
            {navigation.map((n) => (
              <a
                key={n}
                href={"#" + n.toLowerCase()}
                aria-current={n === active ? "location" : undefined}
              >
                {n}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <button
              className="icon"
              onClick={toggle}
              aria-label={
                light ? "Switch to dark mode" : "Switch to light mode"
              }
            >
              {light ? <Moon /> : <Sun />}
            </button>
            <a className="btn hire" href="#contact">
              Hire Me <ArrowUpRight />
            </a>
            <button
              ref={menu}
              className="mobile"
              aria-controls="navigation"
              aria-expanded={open}
              aria-label="Menu"
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      {active !== "Home" && (
        <a className="top icon" href="#home" aria-label="Back to top">
          <ArrowUp />
        </a>
      )}
    </>
  );
}
function CopyButton({ value, label }) {
  const [status, set] = useState("");
  useEffect(() => {
    if (status) {
      const timer = setTimeout(() => set(""), 2500);
      return () => clearTimeout(timer);
    }
  }, [status]);
  return (
    <button
      className="relative"
      aria-label={"Copy " + label}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          set("Copied");
        } catch {
          set("Copy manually");
        }
      }}
    >
      {status === "Copied" ? <Check /> : <Copy />}
      <span role="status" className={status ? "tooltip" : ""}>
        {status}
      </span>
    </button>
  );
}
function Socials() {
  return (
    <div className="social">
      <a aria-label="GitHub" href={p.github}>
        <FaGithub />
      </a>
      <a aria-label="LinkedIn" href={p.linkedin}>
        <FaLinkedin />
      </a>
      <a aria-label="Email" href={"mailto:" + p.email}>
        <Mail />
      </a>
    </div>
  );
}
function Editor() {
  const [output, show] = useState(false);
  const code = `public class Developer {
    private String name = "${p.name}";
    private String role =
        "${p.role}";

    public String[] stack() {
        return new String[] {
            "Java", "Spring Boot",
            "PostgreSQL", "Kafka"
        };
    }
}`;
  const lines = code.split("\n");
  return (
    <div className="editor">
      <div className="toolbar">
        <span className="dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="filename">
          <FaJava /> Developer.java
        </span>
        <CopyButton value={code} label="Java code" />
      </div>
      <pre tabIndex="0" aria-label="Java sample">
        <code>
          {lines.map((line, i) => (
            <span className="line" key={i}>
              {line
                .split(
                  /("[^"]*"|\b(?:public|class|private|return|new|String|Developer|stack)\b)/g,
                )
                .map((s, j) =>
                  j % 2 ? (
                    <span
                      key={j}
                      className={
                        s.startsWith('"')
                          ? "str"
                          : s === "stack"
                            ? "method"
                            : ["Developer", "String"].includes(s)
                              ? "type"
                              : "keyword"
                      }
                    >
                      {s}
                    </span>
                  ) : (
                    s
                  ),
                )}
              {"\n"}
            </span>
          ))}
        </code>
      </pre>
      {output && (
        <div className="output" role="status">
          stack() →{" "}
          {lines
            .slice(7, 9)
            .join(" ")
            .match(/"[^"]+"/g)
            .join(", ")}
        </div>
      )}
      <div className="status">
        <span>
          <Terminal /> Java
        </span>
        <button aria-expanded={output} onClick={() => show(!output)}>
          {output ? <X /> : <Play />}
          {output ? "Close output" : "Preview output"}
        </button>
      </div>
    </div>
  );
}
function Wave() {
  return (
    <svg
      className="waves"
      aria-hidden="true"
      viewBox="0 0 1440 680"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="wave">
          <stop stopColor="#216eff" stopOpacity=".1" />
          <stop offset=".48" stopColor="#368aff" />
          <stop offset=".76" stopColor="#795bff" />
          <stop offset="1" stopColor="#b478ff" />
        </linearGradient>
      </defs>
      {Array.from({ length: 45 }, (_, i) => (
        <path
          key={i}
          d={`M-30 ${470 + i * 4} C300 ${560 + i * 4} 410 ${750 - i * 4} 760 ${525 + i * 2} S1200 ${630 - i * 8} 1480 ${245 + i * 6}`}
          stroke="url(#wave)"
          fill="none"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="0.3 6"
        />
      ))}
    </svg>
  );
}
function Hero() {
  return (
    <section id="home">
      <Wave />
      <div className="wrap hero">
        <div className="intro">
          <span className="available">
            <i />
            Available for work
          </span>
          <h1>
            Hi, I’m <span>{p.name}</span>
          </h1>
          <div className="role">{p.role}</div>
          <p>{p.intro}</p>
          <div className="actions">
            <a className="btn primary" href="#projects">
              View Projects <ArrowRight />
            </a>
            <a download className="btn" href="./Ankit-Pal-Resume.pdf">
              <Download /> Download Resume
            </a>
          </div>
          <div className="connect">
            <Socials />
            <span>
              <MapPin />
              {p.location}
            </span>
          </div>
        </div>
        <Editor />
      </div>
      <div className="strip">
        <div className="wrap">
          {brands.map(([name, Icon]) => (
            <span key={name}>
              <Icon />
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
function Contact() {
  const [draft, setDraft] = useState("");
  function submit(e) {
    e.preventDefault();
    const { name, email, message } = Object.fromEntries(new FormData(e.target));
    if (!message.trim()) {
      setDraft("Enter a message before opening your email app.");
      return;
    }
    const url =
      "mailto:" +
      p.email +
      "?subject=" +
      encodeURIComponent("Portfolio enquiry from " + name.trim()) +
      "&body=" +
      encodeURIComponent(message.trim() + "\n\n" + name.trim() + "\n" + email);
    setDraft(
      "Send the draft in your email app. If it didn’t open, copy my email address and contact me directly.",
    );
    window.location.href = url;
  }
  return (
    <section id="contact" className="wrap block split">
      <div>
        <small>Contact</small>
        <h2>Let’s work together.</h2>
        <p>{p.availability}.</p>
        {[
          [Mail, p.email, "mailto:", "email"],
          [Phone, p.phone, "tel:", "phone"],
        ].map(([Icon, value, prefix, label]) => (
          <div className="direct" key={label}>
            <Icon />
            <a href={prefix + value.replaceAll(" ", "")}>{value}</a>
            <CopyButton value={value} label={label} />
          </div>
        ))}
        <Socials />
      </div>
      <form onSubmit={submit} onChange={() => setDraft("")}>
        <label>
          Name
          <input
            name="name"
            autoComplete="name"
            required
            pattern=".*\S.*"
            maxLength="80"
          />
        </label>
        <label>
          Email
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength="150"
          />
        </label>
        <label>
          Message
          <textarea name="message" required rows="4" maxLength="1200" />
        </label>
        <button className="btn primary">
          Open email app <ArrowUpRight />
        </button>
        <p role="status">
          {draft || "You’ll review and send the message in your email app."}
        </p>
      </form>
    </section>
  );
}
function About() {
  return (
    <section className="wrap block split" id="about">
      <div>
        <small>About me</small>
        <h2>Behind the APIs</h2>
        <div className="education">
          <GraduationCap />
          <div>
            {p.education}
            <p>
              {p.university} · {p.graduation}
            </p>
          </div>
        </div>
      </div>
      <div>
        {p.about.map((t) => (
          <p key={t}>{t}</p>
        ))}
      </div>
    </section>
  );
}
function Cards({ work = false }) {
  return (
    <section className="wrap block" id={work ? "services" : "skills"}>
      <small>{work ? "Services" : "Skills"}</small>
      <h2>{work ? "How I can help" : "Technical toolkit"}</h2>
      <div className={"cards " + (work ? "services" : "")}>
        {(work ? services : skills).map(([title, ...list], i) => {
          const Icon = (work ? serviceIcons : tech)[i];
          return (
            <article className="card" key={title}>
              <Icon />
              <h3>{title}</h3>
              <p>{list.join(" · ")}</p>
              {work && (
                <a href="#contact" aria-label={"Contact about " + title}>
                  <ArrowUpRight />
                </a>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
function Experience() {
  return (
    <section id="experience" className="wrap block">
      <small>Experience</small>
      <h2>Professional experience</h2>
      {jobs.map((j) => (
        <article key={j.role} className="job">
          <BriefcaseBusiness />
          <div>
            {j.dates}
            <small>{j.type}</small>
          </div>
          <div>
            <h3>{j.role}</h3>
            <strong>{p.employer}</strong>
            <ul>
              {j.items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <div className="tags">
              {j.stack.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
export default function App() {
  const [github, setGithub] = useState(false);
  useEffect(() => {
    const watch = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) return;
          if (target.id === "lab") setGithub(true);
          target.classList.add("seen");
          watch.unobserve(target);
        }),
      { rootMargin: "120px" },
    );
    document.querySelectorAll(".block").forEach((el) => watch.observe(el));
    const id =
      {
        hero: "home",
        architecture: "skills",
        timeline: "experience",
        archive: "projects",
      }[location.hash.slice(1)] || location.hash.slice(1);
    document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    return () => watch.disconnect();
  }, []);
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Navigation />
      <main id="main">
        <Hero />
        <About />
        <Cards />
        <Experience />
        <Projects />
        <section className="wrap block" id="lab">
          <small>Open source</small>
          <h2>GitHub activity</h2>
          <Suspense fallback={<p>Loading GitHub…</p>}>
            {github && <GithubPanel />}
          </Suspense>
        </section>
        <Cards work />
        <Contact />
      </main>
      <footer>
        <div className="wrap flex items-center justify-between">
          {logo} © {new Date().getFullYear()} {p.name}
          <Socials />
        </div>
      </footer>
    </>
  );
}
