import { useEffect, useMemo, useState } from "react";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Check, Code2, Copy, ExternalLink,
  FlaskConical, GitFork, Github, Layers, LoaderCircle, Menu, Sparkles, Star, X,
} from "lucide-react";
import { fetchProjectStats } from "./github";
import {
  apps, principles, profile, projectFilters, projects, skillGroups,
} from "./siteData";

const accentStyles = {
  blue: { dot: "bg-[#1f4fff]", soft: "bg-[#e8edff] text-[#1738b8]", line: "bg-[#1f4fff]" },
  lime: { dot: "bg-[#7aa600]", soft: "bg-[#e9f7c4] text-[#3d5600]", line: "bg-[#9ac61f]" },
  violet: { dot: "bg-[#7b4dff]", soft: "bg-[#efe9ff] text-[#5227b8]", line: "bg-[#7b4dff]" },
  amber: { dot: "bg-[#d68400]", soft: "bg-[#fff0d4] text-[#8a5300]", line: "bg-[#e3a01b]" },
  rose: { dot: "bg-[#df4b78]", soft: "bg-[#ffe7ee] text-[#a3224a]", line: "bg-[#df4b78]" },
};

const toneStyles = {
  blue: "bg-[#e8edff] text-[#1738b8]",
  lime: "bg-[#e9f7c4] text-[#3d5600]",
  violet: "bg-[#efe9ff] text-[#5227b8]",
};

const statusStyles = {
  Live: "bg-[#e6f7d0] text-[#315000]",
  "In progress": "bg-[#fff0d4] text-[#7d4b00]",
  Experiment: "bg-[#e8edff] text-[#1738b8]",
  Concept: "bg-[#f1eef8] text-[#4f3c7a]",
  Learning: "bg-[#f2efe7] text-[#4e4a41]",
};

function compactNumber(value) {
  if (value === undefined || value === null) return "—";
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}m`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(value >= 10_000 ? 0 : 1)}k`;
  return Number(value).toLocaleString();
}

function timeAgo(value) {
  if (!value) return "—";
  const days = Math.max(0, Math.floor((Date.now() - new Date(value).getTime()) / 86_400_000));
  if (days === 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 30) return `${days}d ago`;
  if (days < 365) return `${Math.floor(days / 30)}mo ago`;
  return `${Math.floor(days / 365)}y ago`;
}

function SectionLabel({ number, children, light = false }) {
  return (
    <div className={`flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[.18em] ${light ? "text-white/85" : "text-black/65"}`}>
      <span className={`grid h-6 w-6 place-items-center rounded-full border text-[10px] ${light ? "border-white/40 text-white" : "border-black/15 text-black"}`}>{number}</span>
      {children}
    </div>
  );
}

function ProjectCard({ project, index, wide, stats, loading }) {
  const accent = accentStyles[project.accent] || accentStyles.blue;
  return (
    <article className={`group relative flex min-w-0 flex-col overflow-hidden rounded-[26px] border border-black/10 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(17,19,24,.09)] sm:p-6 ${wide ? "md:col-span-2" : ""}`}>
      <div className={`absolute inset-x-0 top-0 h-1.5 ${accent.line}`} />
      <div className="flex items-start justify-between gap-4">
        <div className={`inline-flex items-center gap-2 rounded-full px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[.12em] ${accent.soft}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} />
          {project.category}
        </div>
        <span className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-medium ${statusStyles[project.status] || "bg-[#f2efe7] text-[#4e4a41]"}`}>
          {project.status}
        </span>
      </div>

      <div className="mt-7 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="truncate font-mono text-[10px] text-black/60">{project.repo}</p>
          <h3 className={`mt-2 font-display font-semibold leading-[.98] tracking-[-.04em] ${wide ? "text-[34px] sm:text-[46px]" : "text-[30px]"}`}>
            {project.name}
          </h3>
        </div>
        <span className="shrink-0 font-mono text-[11px] text-black/55">{String(index + 1).padStart(2, "0")}</span>
      </div>

      <p className={`mt-5 font-display font-medium leading-snug tracking-[-.02em] ${wide ? "max-w-xl text-xl sm:text-2xl" : "text-lg"}`}>
        {project.blurb}
      </p>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-black/60">{project.description}</p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <span key={tag} className="rounded-full border border-black/10 bg-[#f7f5ef] px-2.5 py-1 font-mono text-[10px] text-black/60">{tag}</span>
        ))}
      </div>

      <div className="mt-auto pt-6">
        <div className="grid grid-cols-3 gap-2 border-t border-black/10 pt-4 font-mono text-[10px] text-black/55">
          <span className="inline-flex items-center gap-1.5"><Star size={12} />{stats ? compactNumber(stats.stars) : loading ? "···" : "—"}</span>
          <span className="inline-flex items-center gap-1.5"><GitFork size={12} />{stats ? compactNumber(stats.forks) : loading ? "···" : "—"}</span>
          <span className="inline-flex items-center gap-1.5 truncate"><Code2 size={12} /><span className="truncate">{stats?.language || (loading ? "···" : "Code")}</span></span>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-[10px] text-black/60">{stats?.pushedAt ? `Updated ${timeAgo(stats.pushedAt)}` : "Open source on GitHub"}</span>
          <div className="flex items-center gap-2">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`Open live app: ${project.name}`} className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#111318] px-4 text-xs font-semibold text-white transition hover:bg-[#1f4fff]">
                Live app <ArrowUpRight size={14} />
              </a>
            )}
            <a href={`https://github.com/${project.fullName}`} target="_blank" rel="noreferrer" aria-label={`View source on GitHub: ${project.name}`} className="inline-flex h-9 items-center gap-1.5 rounded-full border border-black/15 px-4 text-xs font-semibold transition hover:border-black hover:bg-[#f7f5ef]">
              <Github size={14} /> Source
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

function Hub({ onOpenLab }) {
  const [filter, setFilter] = useState("All");
  const [stats, setStats] = useState({});
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsFailed, setStatsFailed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetchProjectStats(projects.map((project) => project.fullName), controller.signal)
      .then((result) => {
        setStats(Object.fromEntries((result.items || []).map((item) => [item.fullName, item])));
        setStatsFailed(false);
      })
      .catch((error) => {
        if (error?.name === "AbortError") return;
        setStatsFailed(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setStatsLoading(false);
      });
    return () => controller.abort();
  }, []);

  const filteredProjects = useMemo(
    () => (filter === "All" ? projects : projects.filter((project) => project.category === filter)),
    [filter],
  );
  const liveCount = projects.filter((project) => project.liveUrl).length;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(profile.githubUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const field = document.createElement("textarea");
      field.value = profile.githubUrl;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      const copiedFallback = document.execCommand("copy");
      field.remove();
      setCopied(copiedFallback);
      if (copiedFallback) window.setTimeout(() => setCopied(false), 2000);
    }
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <div id="top" className="min-h-screen overflow-x-hidden bg-[#f2efe7] font-sans text-[#111318]">
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#111318] focus:px-4 focus:py-2 focus:text-sm focus:text-white">
        Skip to projects
      </a>

      <header className="sticky top-0 z-50 border-b border-black/10 bg-[#f2efe7]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#top" onClick={closeMenu} className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#111318] font-display text-[13px] font-bold tracking-[-.04em] text-[#c8f169]">HKP</span>
            <span className="leading-tight">
              <span className="block font-display text-[15px] font-semibold tracking-[-.02em]">HKPHub</span>
              <span className="block font-mono text-[9px] uppercase tracking-[.16em] text-black/65">Student builder</span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-black/65 md:flex" aria-label="Main navigation">
            <a href="#work" className="transition hover:text-black">Work</a>
            <a href="#apps" className="transition hover:text-black">Apps</a>
            <a href="#about" className="transition hover:text-black">About</a>
            <a href="#contact" className="transition hover:text-black">Contact</a>
          </nav>

          <div className="flex items-center gap-2">
            <button onClick={onOpenLab} className="hidden h-10 items-center gap-2 rounded-full border border-black/15 bg-white/60 px-4 text-xs font-semibold transition hover:border-black hover:bg-white sm:inline-flex">
              <FlaskConical size={14} /> Repo Lab
            </button>
            <a href={profile.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="hidden h-10 w-10 place-items-center rounded-full bg-[#111318] text-white transition hover:bg-[#1f4fff] md:inline-flex">
              <Github size={17} />
            </a>
            <button onClick={() => setMenuOpen((open) => !open)} className="grid h-10 w-10 place-items-center rounded-full border border-black/15 bg-white/60 md:hidden" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-black/10 bg-[#f2efe7] px-5 py-4 md:hidden">
            <nav className="grid gap-1 text-sm font-medium" aria-label="Mobile navigation">
              {[["Work", "#work"], ["Apps", "#apps"], ["About", "#about"], ["Contact", "#contact"]].map(([label, href]) => (
                <a key={href} href={href} onClick={closeMenu} className="rounded-xl px-3 py-3 hover:bg-white/70">{label}</a>
              ))}
              <button onClick={() => { closeMenu(); onOpenLab(); }} className="mt-2 inline-flex items-center gap-2 rounded-xl bg-[#111318] px-3 py-3 text-left text-white">
                <FlaskConical size={15} /> Open Repo Lab
              </button>
            </nav>
          </div>
        )}
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute -right-32 top-20 h-[420px] w-[420px] rounded-full bg-[#c8f169]/55 blur-3xl" />
          <div className="pointer-events-none absolute -left-40 top-80 h-[360px] w-[360px] rounded-full bg-[#1f4fff]/10 blur-3xl" />
          <div className="relative mx-auto max-w-[1320px] px-5 pb-16 pt-10 sm:px-8 lg:pb-24 lg:pt-16">
            <div className="grid items-stretch gap-7 lg:grid-cols-[1.35fr_.65fr]">
              <div className="flex flex-col justify-center">
                <p className="inline-flex w-fit items-center gap-2 rounded-full border border-black/15 bg-white/60 px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[.16em] text-black/60">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1f4fff]" /> {profile.role}
                </p>
                <h1 className="mt-6 font-display text-[clamp(3.4rem,9vw,8.2rem)] font-semibold leading-[.86] tracking-[-.065em]">
                  I build useful<br />
                  <span className="relative inline-block">
                    apps
                    <span className="absolute -bottom-2 left-0 h-3 w-full -rotate-1 rounded-full bg-[#c8f169] sm:h-4" aria-hidden="true" />
                  </span>{" "}
                  for<br />
                  student life.
                </h1>
                <p className="mt-7 max-w-[590px] text-[15px] leading-7 text-black/65 sm:text-base">
                  {profile.intro}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a href="#work" className="inline-flex h-12 items-center gap-2 rounded-full bg-[#111318] px-5 text-sm font-semibold text-white transition hover:bg-[#1f4fff]">
                    See my work <ArrowDownRight size={16} />
                  </a>
                  <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full border border-black/15 bg-white/60 px-5 text-sm font-semibold transition hover:border-black hover:bg-white">
                    <Github size={16} /> @{profile.githubHandle}
                  </a>
                </div>
              </div>

              <aside className="relative flex min-h-[440px] flex-col justify-between overflow-hidden rounded-[30px] bg-[#111318] p-6 text-white shadow-[0_24px_60px_rgba(17,19,24,.18)] sm:p-7">
                <div className="pointer-events-none absolute inset-0 opacity-[.13]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.35) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
                <div className="relative flex items-center justify-between gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[.18em] text-white/50">Currently building</span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#c8f169]/30 bg-[#c8f169]/10 px-2.5 py-1 font-mono text-[10px] text-[#c8f169]">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#c8f169]" /> v1.0
                  </span>
                </div>

                <div className="relative py-8">
                  <p className="font-display text-[clamp(5rem,13vw,8rem)] font-semibold leading-none tracking-[-.08em] text-white">
                    HKP<span className="text-[#c8f169]">.</span>
                  </p>
                  <p className="mt-4 max-w-[260px] font-display text-2xl font-medium leading-tight tracking-[-.03em] text-white/90">
                    One hub for everything I build.
                  </p>
                </div>

                <div className="relative grid grid-cols-3 gap-2 border-t border-white/10 pt-5">
                  <div>
                    <p className="font-display text-2xl font-semibold text-[#c8f169]">{String(projects.length).padStart(2, "0")}</p>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[.12em] text-white/65">Projects</p>
                  </div>
                  <div>
                    <p className="font-display text-2xl font-semibold text-[#c8f169]">{String(liveCount).padStart(2, "0")}</p>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[.12em] text-white/65">Live apps</p>
                  </div>
                  <div>
                    <p className="font-display text-2xl font-semibold text-[#c8f169]">01</p>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[.12em] text-white/65">Mission</p>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <div className="border-y border-black/10 bg-[#e8e3d7]">
          <div className="mx-auto grid max-w-[1320px] grid-cols-2 divide-x divide-black/10 px-5 font-mono text-[10px] uppercase tracking-[.14em] text-black/55 sm:px-8 lg:grid-cols-4">
            {[
              ["GitHub", `@${profile.githubHandle}`],
              ["Status", profile.availability],
              ["Focus", "Student tools"],
              ["Stack", "React · Node · Cloud"],
            ].map(([label, value], index) => (
              <div key={label} className={`flex flex-col gap-1.5 px-2 py-5 sm:px-5 ${index < 2 ? "border-b border-black/10 lg:border-b-0" : ""} ${index === 0 ? "pl-0" : ""}`}>
                <span className="text-black/60">{label}</span>
                <span className="truncate font-sans text-xs font-semibold normal-case tracking-normal text-black/80">{value}</span>
              </div>
            ))}
          </div>
        </div>

        <section id="work" className="scroll-mt-24 py-20 sm:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <SectionLabel number="01">Selected work</SectionLabel>
                <h2 className="mt-5 max-w-2xl font-display text-[clamp(2.6rem,6vw,5rem)] font-semibold leading-[.92] tracking-[-.055em]">
                  Things I&apos;ve built,
                  <br />
                  <span className="text-black/50">and what&apos;s next.</span>
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-6 text-black/55">
                A curated slice of my GitHub. Stats update live from the GitHub API; the stories behind each project are written by me.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-y border-black/10 py-4">
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
                {projectFilters.map((item) => (
                  <button key={item} onClick={() => setFilter(item)} aria-pressed={filter === item} className={`h-9 rounded-full px-4 text-xs font-semibold transition ${filter === item ? "bg-[#111318] text-white" : "border border-black/10 bg-white/60 text-black/60 hover:border-black hover:text-black"}`}>
                    {item}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2 font-mono text-[10px] text-black/65">
                {statsLoading ? <LoaderCircle size={12} className="animate-spin" /> : <span className={`h-1.5 w-1.5 rounded-full ${statsFailed ? "bg-[#d68400]" : "bg-[#6f9b00]"}`} />}
                {statsLoading ? "Syncing GitHub stats" : statsFailed ? "GitHub stats unavailable" : "Live from GitHub"}
              </div>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filteredProjects.map((project, index) => (
                <ProjectCard
                  key={project.repo}
                  project={project}
                  index={index}
                  wide={project.repo === "DAV-Project-"}
                  stats={stats[project.fullName]}
                  loading={statsLoading}
                />
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-[22px] border border-dashed border-black/20 px-5 py-5 sm:px-6">
              <p className="text-sm text-black/60">More experiments, assignments, and works in progress live on GitHub.</p>
              <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-[#1f4fff] hover:underline">
                Browse all repositories <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </section>

        <section id="apps" className="scroll-mt-24 bg-[#111318] py-20 text-white sm:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
            <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
              <div>
                <SectionLabel number="02" light>Apps in motion</SectionLabel>
                <h2 className="mt-5 font-display text-[clamp(2.6rem,6vw,5rem)] font-semibold leading-[.92] tracking-[-.055em]">
                  Ideas I&apos;m
                  <br />
                  <span className="text-[#c8f169]">shaping into apps.</span>
                </h2>
                <p className="mt-6 max-w-sm text-sm leading-6 text-white/55">
                  Some are live, some are still sketches. This is the honest snapshot of what I&apos;m working on right now.
                </p>
                <a href="#contact" className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-xs font-semibold text-white transition hover:border-[#c8f169] hover:text-[#c8f169]">
                  Suggest a student tool <ArrowUpRight size={14} />
                </a>
              </div>

              <div className="divide-y divide-white/10 border-y border-white/10">
                {apps.map((app, index) => {
                  const content = (
                    <>
                      <span className="font-mono text-[11px] text-white/60">{String(index + 1).padStart(2, "0")}</span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="font-display text-2xl font-semibold tracking-[-.03em] sm:text-3xl">{app.name}</h3>
                          <span className={`rounded-full px-2.5 py-1 font-mono text-[9px] font-medium uppercase tracking-[.1em] ${toneStyles[app.tone] || "bg-white/10 text-white/70"}`}>{app.status}</span>
                        </div>
                        <p className="mt-1 font-mono text-[10px] uppercase tracking-[.14em] text-white/60">{app.kind}</p>
                        <p className="mt-2 max-w-xl text-sm leading-6 text-white/55">{app.summary}</p>
                      </div>
                      <span className="ml-auto grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 text-white/60 transition group-hover:border-[#c8f169] group-hover:bg-[#c8f169] group-hover:text-[#111318]">
                        {app.href ? <ArrowUpRight size={16} /> : <Sparkles size={15} />}
                      </span>
                    </>
                  );
                  return app.href ? (
                    <a key={app.name} href={app.href} target="_blank" rel="noreferrer" className="group grid grid-cols-[28px_1fr_auto] items-start gap-4 py-6 transition sm:gap-6">
                      {content}
                    </a>
                  ) : (
                    <div key={app.name} className="group grid grid-cols-[28px_1fr_auto] items-start gap-4 py-6 sm:gap-6">
                      {content}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-24 py-20 sm:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
            <div className="grid gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-20">
              <div>
                <SectionLabel number="03">About</SectionLabel>
                <h2 className="mt-5 font-display text-[clamp(2.6rem,6vw,5rem)] font-semibold leading-[.92] tracking-[-.055em]">
                  Student first.
                  <br />
                  <span className="text-black/50">Builder always.</span>
                </h2>
                <div className="mt-7 max-w-xl space-y-4 text-[15px] leading-7 text-black/65">
                  <p>
                    I&apos;m Harshith — a student who learns best by making things. What starts as a small question often turns into an app: a better way to compare cloud regions, read a repository, or organise student work.
                  </p>
                  <p>
                    HKPHub is my public notebook and portfolio. It brings my GitHub projects into one place, makes room for new ideas, and grows with me as I learn frontend, backend, cloud, and product thinking.
                  </p>
                  <p>
                    I&apos;m especially interested in tools that make student life clearer — practical apps that save time, reduce friction, and feel good to use.
                  </p>
                </div>

                <div className="mt-10 grid gap-5 sm:grid-cols-3">
                  {principles.map((item) => (
                    <div key={item.number} className="border-t border-black/15 pt-4">
                      <p className="font-mono text-[10px] text-[#1f4fff]">{item.number}</p>
                      <h3 className="mt-2 font-display text-lg font-semibold tracking-[-.02em]">{item.title}</h3>
                      <p className="mt-1.5 text-xs leading-5 text-black/55">{item.body}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-[28px] border border-black/10 bg-white p-6 sm:p-7">
                  <div className="flex items-center gap-2">
                    <Layers size={16} className="text-[#1f4fff]" />
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[.16em] text-black/70">Tools I build with</p>
                  </div>
                  <div className="mt-6 space-y-6">
                    {skillGroups.map((group) => (
                      <div key={group.label}>
                        <h3 className="text-sm font-semibold">{group.label}</h3>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {group.items.map((item) => (
                            <span key={item} className="rounded-full border border-black/10 bg-[#f7f5ef] px-3 py-1.5 font-mono text-[10px] text-black/65">{item}</span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative overflow-hidden rounded-[28px] bg-[#c8f169] p-6 sm:p-7">
                  <div className="pointer-events-none absolute -right-8 -top-8 grid h-36 w-36 place-items-center rounded-full border-[18px] border-black/5" />
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[.16em] text-black/80">Currently learning</p>
                  <p className="mt-3 max-w-sm font-display text-2xl font-semibold leading-tight tracking-[-.03em]">
                    Shipping consistently, writing cleaner systems, and turning curiosity into finished products.
                  </p>
                  <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-black px-3 py-1.5 font-mono text-[10px] text-white">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#c8f169]" /> Building in public
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 pb-10">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
            <div className="relative overflow-hidden rounded-[32px] bg-[#1f4fff] px-6 py-12 text-white sm:px-10 sm:py-16 lg:px-16">
              <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border-[34px] border-white/10" />
              <div className="pointer-events-none absolute -bottom-24 right-24 h-48 w-48 rounded-full bg-[#c8f169]/20 blur-2xl" />
              <div className="relative grid gap-8 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
                <div>
                  <SectionLabel number="04" light>Say hello</SectionLabel>
                  <h2 className="mt-5 max-w-3xl font-display text-[clamp(2.8rem,6.5vw,5.6rem)] font-semibold leading-[.88] tracking-[-.06em]">
                    Let&apos;s build something useful.
                  </h2>
                  <p className="mt-6 max-w-xl text-sm leading-6 text-white/90">
                    Have an idea for a student tool, a project to collaborate on, or feedback on something here? The best place to reach me is GitHub.
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-[52px] items-center justify-between gap-3 rounded-2xl bg-white px-5 text-sm font-semibold text-[#111318] transition hover:bg-[#c8f169]">
                    <span className="inline-flex items-center gap-2"><Github size={17} /> github.com/{profile.githubHandle}</span>
                    <ExternalLink size={15} />
                  </a>
                  <button onClick={copyLink} className="inline-flex min-h-[52px] items-center justify-between gap-3 rounded-2xl border border-white/25 bg-white/10 px-5 text-sm font-semibold text-white transition hover:bg-white/15">
                    <span className="inline-flex items-center gap-2">{copied ? <Check size={17} /> : <Copy size={16} />}{copied ? "Profile link copied" : "Copy GitHub link"}</span>
                    <ArrowUpRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-4 px-5 py-8 text-xs text-black/65 sm:flex-row sm:items-center sm:px-8">
        <div className="flex items-center gap-2.5">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#111318] font-display text-[9px] font-bold text-[#c8f169]">HKP</span>
          <span>© {new Date().getFullYear()} HKPHub · Built by {profile.name}</span>
        </div>
        <div className="flex items-center gap-5">
          <button onClick={onOpenLab} className="inline-flex items-center gap-1.5 font-medium transition hover:text-black"><FlaskConical size={13} /> Repo Lab</button>
          <a href="#top" className="font-medium transition hover:text-black">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}

export default Hub;
