import { FormEvent, ReactNode, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Award, Download, ExternalLink, Github, GraduationCap, Linkedin, Loader2, Mail, Send, Star, Trophy, X } from "lucide-react";
import { Particles } from "./Chrome";
import { achievements, certs, education, links, projects, Project, roles, skills } from "../data";

function Head({ title, sub }: { title: string; sub?: string }) {
  return <div className="mb-10 max-w-2xl"><h2 className="font-display text-3xl font-bold md:text-4xl">{title}</h2>{sub && <p className="mt-3 text-muted">{sub}</p>}</div>;
}
const Ext = ({ href, children, cls = "btn-g" }: { href: string; children: ReactNode; cls?: string }) =>
  <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{children}</a>;

export function Hero() {
  const [i, setI] = useState(0);
  const [img, setImg] = useState(true);
  useEffect(() => { const t = setInterval(() => setI((v) => (v + 1) % roles.length), 2400); return () => clearInterval(t); }, []);
  return (
    <section id="top" className="relative overflow-hidden pt-24">
      <Particles />
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full opacity-30 blur-3xl" style={{ background: "var(--b)" }} />
      <div className="sec relative grid items-center gap-12 !pt-16 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="text-muted">Hi, I'm</p>
          <h1 className="font-display text-5xl font-extrabold leading-[1.05] md:text-7xl">Chaithra <span className="grad">B H</span></h1>
          <div className="mt-4 h-9 font-display text-xl text-cyan md:text-2xl" aria-live="polite">
            <AnimatePresence mode="wait"><motion.span key={i} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} className="inline-block">{roles[i]}</motion.span></AnimatePresence>
          </div>
          <p className="mt-5 font-display text-2xl font-bold md:text-3xl">I build full-stack applications, from the database to the screen.</p>
          <p className="mt-4 max-w-xl text-muted">Information Science undergraduate at Sahyadri College (2027). I work with Java, Spring Boot, React and Node.js, and I'm looking for a Full Stack, Software Developer, Java Developer or internship role.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-p">View My Projects <ArrowRight size={16} /></a>
            <a href={links.resume} download="Chaithra_BH_Resume.pdf" className="btn-g"><Download size={16} /> Download My Resume</a>
            <a href="#contact" className="btn-g"><Mail size={16} /> Contact Me</a>
            <Ext href={links.github}><Github size={16} /> View GitHub</Ext>
            <Ext href={links.linkedin}><Linkedin size={16} /> LinkedIn Profile</Ext>
          </div>
        </div>
        <div className="mx-auto w-full max-w-xs">
          <div className="rounded-[2rem] p-[2px]" style={{ background: "linear-gradient(140deg,var(--a),var(--b))" }}>
            <div className="glass relative grid aspect-[4/5] place-items-center overflow-hidden rounded-[2rem] !bg-bg">
              {img && <img src="/myphoto.jpeg" alt="Chaithra B H" className="absolute inset-0 h-full w-full object-cover" onError={() => setImg(false)} />}
              {!img && <span className="font-display text-8xl font-extrabold grad" aria-label="Chaithra B H">CBH</span>}
              <div className="glass absolute inset-x-3 bottom-3 p-3 text-sm backdrop-blur-xl"><b>B.E. Information Science</b><br /><span className="text-muted">Sahyadri College, Mangaluru · 2027 · CGPA 7.95</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="sec">
      <Head title="About" />
      <div className="grid gap-8 md:grid-cols-2 text-muted leading-relaxed">
        <p>I'm studying Information Science and Engineering at Sahyadri College of Engineering and Management, Mangaluru, graduating in 2027. I started with strong fundamentals: programming, data structures and algorithms, OOP and DBMS. Then I moved into building complete applications.</p>
        <p>I like projects where several pieces have to work together, like Lumora, where microservices, a message queue, a cache and a React frontend all serve one live order flow. I'm also exploring how AI, IoT and blockchain can support sustainable agriculture in my final-year project. I learn quickly, enjoy picking up new technologies, and I'm looking for a team where I can keep building real software. I'm also learning Japanese at a beginner level.</p>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="sec">
      <Head title="Technical skills" sub="Everything here comes from my resume and the projects on it." />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s) => (
          <div key={s.title} className="glass p-5 transition hover:border-cyan">
            <h3 className="font-display text-lg font-bold">{s.title}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {s.items.map((t, k) => <motion.span key={t} initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: k * 0.05 }} whileHover={{ y: -3 }} className="rounded-lg border border-line px-3 py-1.5 text-sm">{t}</motion.span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Flow({ steps }: { steps: string[] }) {
  return <ol className="flex flex-col gap-2 md:flex-row md:items-stretch">{steps.map((s, k) => (
    <li key={s} className="flex flex-1 items-center gap-2"><span className="glass flex-1 p-3 text-center text-sm">{s}</span>{k < steps.length - 1 && <ArrowRight size={16} className="hidden shrink-0 text-cyan md:block" />}</li>))}</ol>;
}

function Modal({ p, onClose }: { p: Project; onClose: () => void }) {
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === "Escape" && onClose(); window.addEventListener("keydown", k); document.body.style.overflow = "hidden"; return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; }; }, [onClose]);
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] grid place-items-center bg-black/70 p-4" onClick={onClose}>
      <motion.div role="dialog" aria-modal="true" aria-label={p.title} initial={{ y: 30, scale: 0.97 }} animate={{ y: 0, scale: 1 }} exit={{ y: 20, opacity: 0 }} onClick={(e) => e.stopPropagation()} className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-line bg-bg p-6 md:p-8">
        <div className="flex items-start justify-between gap-4"><h3 className="font-display text-2xl font-bold">{p.title}</h3><button autoFocus onClick={onClose} aria-label="Close" className="btn-g !p-2"><X size={16} /></button></div>
        <div className="mt-2 flex flex-wrap gap-2">{p.tech.map((t) => <span key={t} className="tag">{t}</span>)}</div>
        {[["Problem", p.problem], ["Overview", p.overview]].map(([h, t]) => <div key={h} className="mt-6"><h4 className="font-display font-bold text-cyan">{h}</h4><p className="mt-1 text-muted">{t}</p></div>)}
        <div className="mt-6"><h4 className="font-display font-bold text-cyan">My contribution</h4><ul className="mt-1 list-disc space-y-1 pl-5 text-muted">{p.contribution.map((c) => <li key={c}>{c}</li>)}</ul></div>
        <div className="mt-6"><h4 className="font-display font-bold text-cyan">Key features</h4><ul className="mt-1 list-disc space-y-1 pl-5 text-muted">{p.features.map((c) => <li key={c}>{c}</li>)}</ul></div>
        <div className="mt-6"><h4 className="mb-2 font-display font-bold text-cyan">Workflow</h4><Flow steps={p.flow} /></div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Ext href={p.repo ?? links.github} cls="btn-p"><Github size={16} /> {p.repo ? "Repository" : "GitHub profile"}</Ext>
          {p.live && <Ext href={p.live}><ExternalLink size={16} /> Live demo</Ext>}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const [open, setOpen] = useState<Project | null>(null);
  return (
    <section id="projects" className="sec">
      <Head title="Featured projects" sub="Two projects that show how I design systems end to end." />
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <motion.article key={p.id} whileHover={{ y: -6 }} className="glass flex flex-col overflow-hidden">
            <div className={`relative h-40 bg-gradient-to-br ${p.grad}`}>
              <div className="absolute inset-0 grid place-items-center font-display text-4xl font-extrabold opacity-80">{p.id === "lumora" ? "Lumora" : "Carbon DAO"}</div>
              {p.featured && p.id === "carbon" && <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-bg/80 px-3 py-1 text-xs"><Star size={12} /> Final-year project</span>}
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-display text-xl font-bold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted">{p.short}</p>
              <div className="mt-3 flex flex-wrap gap-2">{p.tech.map((t) => <span key={t} className="tag">{t}</span>)}</div>
              <div className="mt-auto flex flex-wrap gap-2 pt-5">
                <button onClick={() => setOpen(p)} className="btn-p">View Details</button>
                <Ext href={p.repo ?? links.github}><Github size={16} /> {p.repo ? "GitHub" : "GitHub profile"}</Ext>
                {p.live && <Ext href={p.live}><ExternalLink size={16} /> Live Demo</Ext>}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
      <AnimatePresence>{open && <Modal p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}

export function Credentials() {
  return (
    <section id="credentials" className="sec">
      <Head title="Education, certifications and achievements" />
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <h3 className="mb-5 flex items-center gap-2 font-display text-xl font-bold"><GraduationCap size={20} className="text-cyan" /> Education</h3>
          <ol className="relative space-y-6 border-l border-line pl-6">
            {education.map((e) => (
              <li key={e.school} className="relative"><span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full" style={{ background: "var(--a)" }} />
                <p className="font-bold">{e.what}</p><p className="text-sm text-muted">{e.school}</p><p className="text-sm text-cyan">{e.when} · {e.score}</p></li>))}
          </ol>
        </div>
        <div className="space-y-8">
          <div>
            <h3 className="mb-5 flex items-center gap-2 font-display text-xl font-bold"><Award size={20} className="text-cyan" /> Certifications</h3>
            <div className="space-y-4">{certs.map((c) => (
              <div key={c.name} className={`glass p-4 ${c.star ? "border-cyan" : ""}`}>
                {c.star && <span className="mb-2 inline-flex items-center gap-1 text-xs text-cyan"><Star size={12} /> Elite grade</span>}
                <p className="font-bold">{c.name}</p><p className="text-sm text-muted">{c.org}</p></div>))}</div>
          </div>
          <div>
            <h3 className="mb-5 flex items-center gap-2 font-display text-xl font-bold"><Trophy size={20} className="text-cyan" /> Achievements</h3>
            <ul className="space-y-3 text-muted">{achievements.map((a) => <li key={a} className="glass p-4 text-sm">{a}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}

type Repo = { id: number; name: string; html_url: string; description: string | null; language: string | null; stargazers_count: number; fork: boolean };
export function GitHubSection() {
  const [repos, setRepos] = useState<Repo[] | null>(null);
  const [err, setErr] = useState(false);
  useEffect(() => {
    fetch(`https://api.github.com/users/${links.githubUser}/repos?sort=updated&per_page=30`)
      .then((r) => { if (!r.ok) throw new Error(); return r.json(); })
      .then((d: Repo[]) => setRepos(d.filter((r) => !r.fork).slice(0, 6)))
      .catch(() => setErr(true));
  }, []);
  return (
    <section id="github" className="sec">
      <Head title="On GitHub" sub="Live from my public repositories." />
      {!repos && !err && <p className="flex items-center gap-2 text-muted"><Loader2 className="animate-spin" size={16} /> Loading repositories…</p>}
      {err && <p className="text-muted">GitHub's API couldn't be reached right now. You can browse everything on my profile instead.</p>}
      {repos && repos.length === 0 && <p className="text-muted">No public repositories to show yet.</p>}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {repos?.map((r) => (
          <a key={r.id} href={r.html_url} target="_blank" rel="noopener noreferrer" className="glass block p-5 transition hover:-translate-y-1 hover:border-cyan">
            <h3 className="font-display font-bold">{r.name}</h3>
            <p className="mt-2 text-sm text-muted">{r.description ?? "No description provided."}</p>
            <div className="mt-4 flex gap-2">{r.language && <span className="tag">{r.language}</span>}<span className="tag inline-flex items-center gap-1"><Star size={11} /> {r.stargazers_count}</span></div>
          </a>))}
      </div>
      <Ext href={links.github} cls="btn-g mt-8"><Github size={16} /> Visit github.com/{links.githubUser}</Ext>
    </section>
  );
}

export function Contact() {
  const [st, setSt] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [errs, setErrs] = useState<Record<string, string>>({});
  const formId = import.meta.env.VITE_FORMSPREE_ID as string | undefined;
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget; const d = Object.fromEntries(new FormData(f)) as Record<string, string>;
    const v: Record<string, string> = {};
    if (!d.name.trim()) v.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(d.email)) v.email = "Enter a valid email address.";
    if (!d.subject.trim()) v.subject = "Enter a subject.";
    if (d.message.trim().length < 10) v.message = "Write at least 10 characters.";
    setErrs(v); if (Object.keys(v).length) return;
    if (!formId) { // no backend configured: open the visitor's mail app with the message filled in
      window.location.href = `mailto:${links.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(`${d.message}\n\n${d.name} (${d.email})`)}`;
      setSt("ok"); return;
    }
    setSt("sending");
    try {
      const r = await fetch(`https://formspree.io/f/${formId}`, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(d) });
      if (!r.ok) throw new Error();
      setSt("ok"); f.reset();
    } catch { setSt("err"); }
  }
  const F = ({ n, l, area }: { n: string; l: string; area?: boolean }) => (
    <label className="block text-sm"><span className="mb-1 block text-muted">{l}</span>
      {area ? <textarea name={n} rows={5} className="field" aria-invalid={!!errs[n]} /> : <input name={n} type={n === "email" ? "email" : "text"} className="field" aria-invalid={!!errs[n]} />}
      {errs[n] && <span role="alert" className="mt-1 block text-xs text-red-400">{errs[n]}</span>}</label>);
  return (
    <section id="contact" className="sec">
      <Head title="Let's talk" sub="Open to Full Stack, Software Developer, Java Developer and internship roles." />
      <div className="grid gap-8 md:grid-cols-[1fr_1.3fr]">
        <div className="space-y-4">
          <a className="glass flex items-center gap-3 p-4 hover:border-cyan" href={`mailto:${links.email}`}><Mail size={18} className="text-cyan" /> {links.email}</a>
          <Ext href={links.linkedin} cls="glass flex items-center gap-3 p-4 hover:border-cyan"><Linkedin size={18} className="text-cyan" /> LinkedIn</Ext>
          <Ext href={links.github} cls="glass flex items-center gap-3 p-4 hover:border-cyan"><Github size={18} className="text-cyan" /> GitHub</Ext>
        </div>
        <form onSubmit={submit} noValidate className="glass space-y-4 p-6">
          <div className="grid gap-4 sm:grid-cols-2"><F n="name" l="Name" /><F n="email" l="Email" /></div>
          <F n="subject" l="Subject" /><F n="message" l="Message" area />
          <button disabled={st === "sending"} className="btn-p disabled:opacity-60">{st === "sending" ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />} Send Message</button>
          <div aria-live="polite" className="text-sm">
            {st === "ok" && <p className="text-emerald-400">{formId ? "Message sent. I'll reply soon." : "Your mail app should open with the message ready to send."}</p>}
            {st === "err" && <p className="text-red-400">Couldn't send. Please try again or email {links.email} directly.</p>}
          </div>
        </form>
      </div>
    </section>
  );
}
