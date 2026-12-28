import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Brain, Cloud, Code2, FlaskConical, GraduationCap } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PortfolioSculpture from "@/components/PortfolioSculpture";
import Stats from "@/components/Stats";
import { CodeArt, WaveArt } from "@/components/ui/tile-art";

export const metadata: Metadata = {
  title: "Arghya Das Dev — AI, full-stack and cloud developer",
  description:
    "Portfolio of Arghya Das Dev, founder of Dev Technology: machine learning projects, full-stack platforms, publications and teaching.",
};

const EMAIL = "mailto:arghayadasdev@gmail.com";
const GITHUB = "https://github.com/Arghyadasdev";

const stats = [
  { num: "15+", label: "Projects built" },
  { num: "3+", label: "Years teaching" },
  { num: "3", label: "Publications" },
  { num: "12+", label: "Technologies" },
];

const work = [
  {
    icon: Code2,
    title: "Software engineering",
    desc: "Full-stack development across React, Next.js, Node.js, PHP and Python. Production applications from system design through deployment.",
    tone: "deep",
  },
  { icon: Brain, title: "AI and machine learning", desc: "Predictive models, NLP, computer vision and forecasting.", tone: "lime" },
  { icon: Cloud, title: "Cloud and DevOps", desc: "AWS deployments, containers and lab infrastructure.", tone: "plain" },
  { icon: FlaskConical, title: "Research", desc: "Healthcare AI, financial forecasting, document analysis.", tone: "mint" },
  { icon: GraduationCap, title: "Education and mentorship", desc: "Lab teaching, curriculum design and final-year project mentoring.", tone: "mint", wide: true },
  { icon: BookOpen, title: "Open source", desc: "ML utilities, web tools and educational resources on GitHub.", tone: "plain", wide: true },
];

const moreProjects = [
  { name: "Disease Prediction System", tags: "XGBoost, Flask" },
  { name: "Health Risk Assessment", tags: "FastAPI, Next.js" },
  { name: "Food Label OCR / NLP", tags: "OpenCV, spaCy" },
  { name: "Dev Technology Platform", tags: "Next.js, WebGL" },
  { name: "Cloud Lab Management", tags: "AWS, Terraform" },
];

const experience = [
  {
    role: "Teaching Assistant and Lab Faculty",
    org: "Academic institution",
    period: "2023 – present",
    points: [
      "Lab sessions for Programming, DBMS and Web Development",
      "Curriculum design and student assessment evaluation",
      "Mentor for AI/ML final-year projects and dissertations",
      "Cloud lab infrastructure management for practicals",
    ],
  },
  {
    role: "Freelance Full-Stack Developer",
    org: "Self-employed",
    period: "2022 – present",
    points: [
      "End-to-end web applications: React, Next.js, Node.js, PHP",
      "ML solutions from data preprocessing through deployment",
      "Cloud deployment on AWS EC2, S3 and Lambda",
      "Clients in e-commerce, healthcare and education sectors",
    ],
  },
];

const skills = [
  { label: "Languages", items: ["Python", "JavaScript", "Java", "PHP"] },
  { label: "Web", items: ["React", "Next.js", "Node.js", "SQL"] },
  { label: "AI and ML", items: ["Machine learning", "TensorFlow"] },
  { label: "Cloud and DevOps", items: ["AWS", "Docker", "Git", "GitHub"] },
];

const publications = [
  { title: "Ensemble Approaches for Early Disease Detection from Symptom Patterns", venue: "International Conference on AI in Healthcare", year: "2024" },
  { title: "Comparative Study of LSTM Architectures for Financial Time-Series Forecasting", venue: "Journal of Applied Machine Learning", year: "2024" },
  { title: "OCR-Augmented NLP Pipeline for Food Nutrition Extraction", venue: "IEEE Workshop on Document Analysis", year: "2023" },
];

const education = [
  { title: "B.Tech, Computer Science and Engineering", place: "West Bengal University of Technology", detail: "2019 – 2023. Specialisation in AI and machine learning, CGPA 8.4 / 10." },
  { title: "Higher Secondary, Science (PCM + CS)", place: "West Bengal Board of Secondary Education", detail: "2017 – 2019. 82%." },
];

const contacts = [
  { label: "arghayadasdev@gmail.com", href: EMAIL },
  { label: "+91 7001982361", href: "tel:+917001982361" },
  { label: "github.com/Arghyadasdev", href: GITHUB },
  { label: "devtech.live", href: "https://devtech.live" },
];

/** Price history, then a forecast inside its widening range. */
function ForecastArt() {
  return (
    <div className="job-art" aria-hidden="true">
      <svg viewBox="0 0 400 220" fill="none">
        <path d="M30 60 H370 M30 110 H370 M30 160 H370" stroke="currentColor" opacity="0.3" />
        <path d="M242 94 L290 62 L370 22 V112 L290 104 Z" fill="currentColor" opacity="0.22" />
        <path d="M30 166 L58 150 L84 158 L112 128 L138 140 L166 108 L192 120 L218 88 L242 94" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
        <path className="hot trace" pathLength={1} d="M242 94 L268 80 L290 84 L318 62 L342 70 L370 48" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
        <circle className="hot" cx="242" cy="94" r="6" fill="currentColor" />
      </svg>
    </div>
  );
}

export default function PortfolioPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="me-hero">
          <div className="me-art">
            <PortfolioSculpture />
          </div>
          <div className="container hero-inner">
            <h1 className="display">
              Arghya
              <br />
              <span className="gradient-text">Das Dev</span>
            </h1>
            <p className="lead">
              AI and full-stack developer, cloud engineer and educator in West Bengal, India. Founder
              of Dev Technology.
            </p>
            <div className="actions">
              <a href={EMAIL} className="btn-violet">
                Hire me <ArrowRight size={17} />
              </a>
              <a href={GITHUB} className="btn-outline">
                View GitHub
              </a>
            </div>
          </div>
        </section>
        <Stats stats={stats} />

        <section id="about-section" className="section tone-light">
          <div className="container">
            <div className="head rise">
              <h2 className="title">Builder, teacher, researcher</h2>
              <p className="lead">I turn raw ideas into shipped software, then teach others to do the same.</p>
            </div>
            <div className="tiles">
              {work.map(({ icon: Icon, title, desc, tone, wide }) => (
                <div key={title} className="tile" data-tone={tone} data-wide={wide}>
                  <Icon size={30} strokeWidth={1.6} aria-hidden="true" />
                  {tone === "deep" && <CodeArt />}
                  {tone === "lime" && <WaveArt />}
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects-section" className="section tone-forest">
          <div className="container">
            <div className="head rise">
              <h2 className="title">Featured projects</h2>
            </div>
            <article className="job" style={{ position: "static", "--art": "#a3e635", "--ink": "#14532d", "--hot": "#0b2213" } as CSSProperties}>
              <ForecastArt />
              <div className="job-body">
                <span>AI and forecasting</span>
                <h3>StockPredictor AI</h3>
                <p>
                  LSTM-based stock price forecasting with real-time data ingestion, technical
                  indicator features and an interactive dashboard, built for traders who need signal,
                  not noise.
                </p>
                <ul>
                  {["Python", "TensorFlow", "LSTM", "React"].map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </article>
            <ul className="more">
              {moreProjects.map((p) => (
                <li key={p.name}>
                  <h3>{p.name}</h3>
                  <span>{p.tags}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="experience-section" className="section tone-light">
          <div className="container split">
            <div className="aside">
              <h2 className="title">Experience</h2>
            </div>
            <ol className="entries">
              {experience.map((e) => (
                <li key={e.role}>
                  <h3>{e.role}</h3>
                  <p>
                    {e.org}, {e.period}
                  </p>
                  <ul>
                    {e.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="skills-section" className="section tone-forest">
          <div className="container split">
            <div className="aside">
              <h2 className="title">Tools and technologies</h2>
            </div>
            <dl className="spec">
              {skills.map((g) => (
                <div key={g.label}>
                  <dt>{g.label}</dt>
                  <dd>
                    {g.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="section tone-light">
          <div className="container split">
            <div className="aside">
              <h2 className="title">Publications</h2>
            </div>
            <ol className="entries">
              {publications.map((p) => (
                <li key={p.title}>
                  <h3>{p.title}</h3>
                  <p>
                    {p.venue}, {p.year}
                  </p>
                </li>
              ))}
            </ol>
          </div>
          <div className="container split" style={{ marginTop: "var(--section)" }}>
            <div className="aside">
              <h2 className="title">Education</h2>
            </div>
            <ol className="entries">
              {education.map((e) => (
                <li key={e.title}>
                  <h3>{e.title}</h3>
                  <p>{e.place}</p>
                  <p>{e.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contact-section" className="tone-light" style={{ paddingBottom: "var(--section)" }}>
          <div className="container">
            <div className="reach-out">
              <div>
                <h2 className="title">Let&apos;s build something together</h2>
                <p>
                  Open for collaborations, research partnerships, teaching opportunities and freelance
                  projects. For company work, see <Link href="/" style={{ display: "inline", padding: 0, border: 0, fontSize: "inherit", textDecoration: "underline" }}>Dev Technology</Link>.
                </p>
              </div>
              <ul>
                {contacts.map((c) => (
                  <li key={c.label}>
                    <a href={c.href}>
                      {c.label} <ArrowUpRight size={20} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
