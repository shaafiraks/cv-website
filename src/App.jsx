import { useState } from "react";
import { DATA } from "./data.js";

const NAV = [
  ["about", "About"],
  ["projects", "Projects"],
  ["experience", "Experience"],
  ["skills", "Skills"],
  ["education", "Education"],
];

function Bullets({ items }) {
  return (
    <ul style={{ margin: 0, paddingLeft: 20 }}>
      {items.map((p, i) => (
        <li key={i}>{p}</li>
      ))}
    </ul>
  );
}

function Job({ job }) {
  const [open, setOpen] = useState(!!job.open);
  return (
    <details open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary>
        <span className="t">{job.name}</span>
        <span>{job.date}</span>
      </summary>
      <ul>
        {job.pts.map((p, i) => (
          <li key={i}>{p}</li>
        ))}
      </ul>
    </details>
  );
}

export default function App() {
  return (
    <>
      <nav aria-label="Sections">
        <div className="wrap">
          <b>Shafira K. Salsabila</b>
          {NAV.map(([id, label]) => (
            <a key={id} href={"#" + id}>{label}</a>
          ))}
        </div>
      </nav>

      <header className="hero">
        <div className="wrap">
          <div className="ball" aria-hidden="true" />
          <h1>Shafira Kemala Salsabila</h1>
          <p className="role">Junior Front-End Developer</p>
          <p className="lede">
            Based in Bogor, Indonesia. I build responsive, user-friendly interfaces with Angular, Vue, and React.
          </p>
          <div className="pills">
            <a className="pill" href={"mailto:" + DATA.email}>{DATA.email}</a>
            <a className="pill" href={"tel:" + DATA.phone.replace(/\s/g, "")}>{DATA.phone}</a>
            <a className="pill" href={DATA.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
      </header>

      <main>
        <section id="about">
          <div className="wrap">
            <h2>About</h2>
            <p className="summary">{DATA.summary}</p>
          </div>
        </section>

        <section id="experience">
          <div className="wrap">
            <h2>Experience</h2>
            <div className="tl">
              <div className="co">
                <h3>PT Ogya Tekno Nusantara</h3>
                <p className="meta">Front-end Developer · Jakarta · Nov 2022 – present</p>
              </div>
              {DATA.jobs1.map((j) => (
                <Job key={j.name} job={j} />
              ))}
            </div>
            <div className="grid g2" style={{ marginTop: 28 }}>
              {DATA.other.map((o) => (
                <div key={o.org} className="card">
                  <h3>{o.role}</h3>
                  <p className="meta">{o.org} · {o.date}</p>
                  <Bullets items={o.pts} />
                </div>
              ))}
            </div>
          </div>
        </section>


        <section id="projects">
          <div className="wrap">
            <h2>Projects</h2>
            <div className="grid g2">
              {DATA.projects.map((p) => (
                <article key={p.name} className={"tile " + p.color}>
                  <span className="tag">{p.tag}</span>
                  <h3>{p.name}</h3>
                  <p style={{ margin: 0 }}>{p.text}</p>
                  {p.url && (
                    <p style={{ margin: "12px 0 0" }}>
                      <a href={p.url} target="_blank" rel="noopener noreferrer">Open project</a>
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="skills">
          <div className="wrap">
            <h2>Skills</h2>
            <div className="grid g2">
              {DATA.skills.map(([title, items]) => (
                <div key={title} className="skill">
                  <h3>{title}</h3>
                  <ul className="chips">
                    {items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="education">
          <div className="wrap">
            <h2>Education</h2>
            <div className="grid g2">
              {DATA.edu.map((e) => (
                <div key={e.name} className="card">
                  <h3>{e.name}</h3>
                  <p className="meta">{e.sub} · {e.date}</p>
                  <Bullets items={e.pts} />
                </div>
              ))}
            </div>
            <h2 style={{ marginTop: 48 }}>Organizations</h2>
            <div className="grid g2">
              {DATA.orgs.map(([org, role, year], i) => (
                <div key={i} className="card">
                  <h3>{org}</h3>
                  <p className="meta" style={{ margin: "4px 0 0" }}>{role} · {year}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <span>© {new Date().getFullYear()} Shafira Kemala Salsabila</span>
          <a href={"mailto:" + DATA.email}>Email me</a>
        </div>
      </footer>
    </>
  );
}
