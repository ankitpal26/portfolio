import React, { useRef, useState } from "react";
import {
  Cloud,
  Server,
  Database,
  ArrowRight,
  Plus,
  Minus,
  ArrowUpRight,
  X,
  Code2,
} from "lucide-react";
import { projects, profile } from "./data";
const key = "ankit_portfolio_custom_projects_v1";
function readProjects() {
  try {
    const list = JSON.parse(localStorage.getItem(key) || "[]");
    return list.filter((x) => x?.isCustom && Array.isArray(x.stack));
  } catch {
    return [];
  }
}
function Preview({ project }) {
  const icons = [Cloud, Server, Database];
  return (
    <div className="preview" aria-label="Architecture illustration">
      {project.flow ? (
        project.flow.map((label, i) => {
          const Icon = icons[i];
          return (
            <React.Fragment key={label}>
              {i > 0 && <ArrowRight />}
              <span>
                <Icon />
                {label}
              </span>
            </React.Fragment>
          );
        })
      ) : (
        <Code2 />
      )}
    </div>
  );
}
function Project({ project: item, remove }) {
  return (
    <article className="card project">
      <Preview project={item} />
      <div className="pad">
        <small>{item.category || "Personal"}</small>
        <h3>{item.title}</h3>
        <p>{item.summary}</p>
        <div className="tags">
          {item.stack.map((tag, i) => (
            <span key={i}>{tag}</span>
          ))}
        </div>
        <details>
          <summary>
            Project details <Plus />
            <Minus />
          </summary>
          {[
            [item.problem, "Challenge"],
            [item.approach, "Architecture and solution"],
            [item.proof, "Features and impact"],
          ].map(
            ([body, title]) =>
              body && (
                <div key={title}>
                  <strong>{title}</strong>
                  <p>{body}</p>
                </div>
              ),
          )}
        </details>
        {[
          [item.repoUrl, "View on GitHub"],
          [item.demoUrl, "Live demo"],
        ].map(
          ([link, label]) =>
            /^https?:\/\//i.test(link) && (
              <a
                key={label}
                className="inline-flex items-center gap-2 mr-3 mt-4 text-sm font-semibold text-[var(--blue)] hover:underline"
                href={link}
                aria-label={label + " — " + item.title}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link === profile.github ? "GitHub profile" : label}
                <ArrowUpRight />
              </a>
            ),
        )}
        {item.isCustom && (
          <button onClick={remove}>Remove local project</button>
        )}
      </div>
    </article>
  );
}
export default function Projects() {
  const [custom, set] = useState(readProjects);
  const [filter, choose] = useState("All");
  const dialog = useRef();
  const all = [...projects, ...custom];
  function save(list) {
    try {
      localStorage.setItem(key, JSON.stringify(list));
    } catch {
      alert("Local storage is unavailable. Changes could not be saved.");
      return false;
    }
    set(list);
    choose("All");
    return true;
  }
  function add(e) {
    e.preventDefault();
    const values = Object.fromEntries(new FormData(e.target));
    if (
      save([
        {
          ...values,
          id: "custom-" + Date.now(),
          isCustom: true,
          category: "Personal",
          stack: values.stack
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
        },
        ...custom,
      ])
    ) {
      dialog.current.close();
      e.target.reset();
    }
  }
  return (
    <section id="projects" className="wrap block">
      <small>Projects</small>
      <h2>Featured projects</h2>
      <div className="filters">
        {["All", ...new Set(all.map((x) => x.category || "Personal"))].map(
          (t) => (
            <button
              key={t}
              aria-pressed={filter === t}
              onClick={() => choose(t)}
            >
              {t}
            </button>
          ),
        )}
      </div>
      <div className="cards projects">
        {all
          .filter(
            (x) => filter === "All" || (x.category || "Personal") === filter,
          )
          .map((item) => (
            <Project
              key={item.id}
              project={item}
              remove={() => {
                if (confirm("Remove this project from this browser?"))
                  save(custom.filter((x) => x.id !== item.id));
              }}
            />
          ))}
      </div>
      <button className="add" onClick={() => dialog.current.showModal()}>
        <Plus />
        Add personal project
      </button>
      <dialog ref={dialog} aria-labelledby="add-title">
        <form onSubmit={add}>
          <button
            type="button"
            className="float-right"
            aria-label="Close"
            onClick={() => dialog.current.close()}
          >
            <X />
          </button>
          <h3 id="add-title">Add personal project</h3>
          <p>Saved only in this browser.</p>
          {Object.entries({
            title: "Title",
            summary: "Summary",
            stack: "Technologies, comma separated",
            repoUrl: "Repository URL",
            demoUrl: "Demo URL",
            problem: "Challenge",
            approach: "Architecture and solution",
            proof: "Key features",
          }).map(([field, label]) => (
            <label key={field}>
              {label}
              <input
                name={field}
                required={["title", "summary"].includes(field)}
                type={field.endsWith("Url") ? "url" : "text"}
                pattern={field.endsWith("Url") ? "https?://.+" : ".*\\S.*"}
              />
            </label>
          ))}
          <button className="btn primary">Save locally</button>
        </form>
      </dialog>
    </section>
  );
}
