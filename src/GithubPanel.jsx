import React, { useEffect, useState } from "react";
import { profile } from "./data";
import { ArrowUpRight } from "lucide-react";
const user = profile.github.split("/").pop();
const key = "github-v1-" + user;
const ttl = 30 * 60 * 1000;
function cached() {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}
async function fetchStats(signal) {
  const get = async (path) => {
    const res = await fetch("https://api.github.com/users/" + user + path, {
      signal,
    });
    if (!res.ok) throw Error("GitHub unavailable");
    return res.json();
  };
  const [account, activity] = await Promise.all([
    get(""),
    get("/events/public?per_page=5").catch(() => null),
  ]);
  let repos = [];
  for (
    let page = 1;
    page === 1 || repos.length < account.public_repos;
    page++
  ) {
    const batch = await get(
      "/repos?type=owner&sort=pushed&per_page=100&page=" + page,
    );
    repos.push(...batch);
    if (batch.length < 100) break;
  }
  return {
    date: Date.now(),
    followers: account.followers,
    count: account.public_repos,
    stars: repos.reduce((sum, r) => sum + r.stargazers_count, 0),
    recent: repos.slice(0, 4).map((r) => r.name),
    activity: activity
      ?.sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at))
      .slice(0, 3)
      .map((e) => ({
        name: e.repo.name,
        type: e.type.replace(/Event$/, "").replace(/([a-z])([A-Z])/g, "$1 $2"),
        date: e.created_at,
      })),
  };
}
export default function GithubPanel() {
  const [data, set] = useState(cached);
  const [failed, fail] = useState(false);
  const [attempt, retry] = useState(0);
  useEffect(() => {
    let cancel = false,
      controller;
    async function load() {
      if (!attempt && Date.now() - cached()?.date < ttl) return;
      controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 14000);
      fail(false);
      try {
        const stats = await fetchStats(controller.signal);
        if (cancel) return;
        set(stats);
        try {
          localStorage.setItem(key, JSON.stringify(stats));
        } catch {}
      } catch {
        if (!cancel) fail(true);
      } finally {
        clearTimeout(timer);
      }
    }
    load();
    const id = setInterval(load, ttl);
    return () => {
      cancel = true;
      controller?.abort();
      clearInterval(id);
    };
  }, [attempt]);
  return (
    <div className="card github">
      <a className="inline-flex items-center gap-2" href={profile.github}>
        @{user}
        <ArrowUpRight />
      </a>
      <div role="status">
        {failed ? (
          <p>
            GitHub is unavailable. {data && "Showing saved data."}{" "}
            <button onClick={() => retry(attempt + 1)}>Retry</button>
          </p>
        ) : (
          !data && "Loading public activity…"
        )}
      </div>
      {data && (
        <>
          <div className="stats">
            {[
              [data.count, "Public repositories"],
              [data.stars, "Stars received"],
              [data.followers, "Followers"],
            ].map(([n, label]) => (
              <div key={label}>
                <h3>{n}</h3>
                {label}
              </div>
            ))}
          </div>
          <div className="tags">
            {data.recent.map((name) => (
              <a key={name} href={profile.github + "/" + name}>
                {name} ↗
              </a>
            ))}
          </div>
          {data.activity?.map((event, i) => (
            <p key={i}>
              {new Date(event.date).toLocaleDateString()} · {event.type} ·{" "}
              <a href={"https://github.com/" + event.name}>{event.name}</a>
            </p>
          ))}
          <p>Updated {new Date(data.date).toLocaleString()}</p>
        </>
      )}
    </div>
  );
}
