import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github, X } from "lucide-react";
import { projects, showcases } from "../content";
import { Section, useFade } from "./Section";
import ProjectPreview from "./ProjectPreview";

const PROJECT_DETAILS = {
  "Business Corporate Website": {
    objective: "Give a growing engineering firm a clear digital presence and turn service interest into qualified enquiries.",
    features: ["Service-led navigation", "Industry capability highlights", "Responsive enquiry path"],
    role: "Information architecture, interface design, responsive frontend, and enquiry-flow implementation.",
    highlights: ["Clear service discovery", "Accessible page structure", "Mobile-first layouts"],
  },
  "CRM Management System": {
    objective: "Help a sales team track leads, ownership, and deal progress from one shared workspace.",
    features: ["Lead pipeline", "Contact and account records", "Follow-up activity and reporting"],
    role: "Workflow design, dashboard UI, frontend implementation, and API integration.",
    highlights: ["At-a-glance pipeline health", "Consistent lead records", "Faster follow-up planning"],
  },
  "E-commerce Website": {
    objective: "Make it easy for shoppers to discover products, compare options, and complete a purchase.",
    features: ["Product catalogue", "Category and product details", "Cart and checkout flow"],
    role: "Storefront UX, responsive product layouts, and cart interaction design.",
    highlights: ["Clear product hierarchy", "Responsive catalogue", "A focused path to checkout"],
  },
  "Hospital Management System": {
    objective: "Bring appointment, patient, and billing workflows into a clear workspace for care teams.",
    features: ["Appointment schedule", "Patient records", "Billing and care-team overview"],
    role: "Workflow mapping, role-based interface design, and application implementation.",
    highlights: ["Quick access to daily schedules", "Structured patient information", "Operational overview"],
  },
  "Learning Management System": {
    objective: "Give learners and instructors a straightforward place to access courses and track progress.",
    features: ["Course catalogue", "Lesson and video access", "Learner progress tracking"],
    role: "Course discovery UX, learning dashboard, and responsive frontend.",
    highlights: ["Clear learning paths", "Progress at a glance", "Works across screen sizes"],
  },
  "Real Estate Website": {
    objective: "Help property seekers explore listings and connect with an agent from any device.",
    features: ["Property search", "Listing details and photos", "Enquiry capture"],
    role: "Property discovery UX, listing-page design, and responsive implementation.",
    highlights: ["Search-first experience", "Scannable listing details", "Direct enquiry path"],
  },
  "HR Management System": {
    objective: "Make everyday people operations easier to manage for employees and HR teams.",
    features: ["Employee directory", "Leave and attendance", "Team activity overview"],
    role: "People-workflow design, HR dashboard, and application frontend.",
    highlights: ["Centralized employee records", "Clear leave status", "Less manual coordination"],
  },
  "Analytics Dashboard": {
    objective: "Turn business activity into a useful view of performance, trends, and areas to investigate.",
    features: ["Revenue and order metrics", "Traffic and conversion trends", "Date-range reporting"],
    role: "Metric hierarchy, dashboard visualization, and responsive data UI.",
    highlights: ["Key metrics surfaced first", "Trend comparisons", "Readable reporting views"],
  },
};

const TECH_ICONS = {
  React: "react",
  "Tailwind CSS": "tailwindcss",
  FastAPI: "fastapi",
  PostgreSQL: "postgresql",
  "Node.js": "nodejs",
  MySQL: "mysql",
  Angular: "angular",
  "Spring Boot": "spring",
  Python: "python",
};

export default function Projects({ active, setActive, onEnquire }) {
  const m = useFade();
  const [filter, setFilter] = useState("All");
  const triggerRef = useRef(null);
  const closeProject = useCallback(() => setActive(null), [setActive]);
  const cards = [
    ...projects.map((item) => ({ ...item, badge: "Project" })),
    ...showcases.map((item) => ({ ...item, badge: "Sample project" })),
  ];

  return (
    <Section
      id="projects"
      nav="Projects"
      kicker="Projects"
      title="The kinds of products we put together."
      lead="These cards describe representative solution types. They are not completed client engagements, and they do not use client names. Finished work will be added here when it can be shared."
    >
      <div className="filters" role="group" aria-label="Filter projects">
        {["All", "Websites", "Web Applications", "Dashboard", "E-commerce"].map((name) => (
          <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)}>{name}</button>
        ))}
      </div>
      <motion.div
        key={filter}
        className="work-grid"
        initial="hidden"
        animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: m.stagger } } }}
      >
        {cards.filter((item) => filter === "All" || item.category === filter).map((item) => (
          <motion.article
            key={item.name}
            className="card project"
            variants={{ hidden: m.hidden, show: { ...m.show, transition: m.transition } }}
            whileHover={m.reduce ? undefined : { y: -6 }}
          >
            {item.image
              ? <img className="shot" src={item.image} alt={`${item.name} preview`} loading="lazy" decoding="async" />
              : <Mock tone={item.tone || "ocean"} />}
            <div className="project-body">
              <span className="badge">{item.badge}</span>
              <small>{item.category}</small>
              <h3>{item.name}</h3>
              <p>{item.text}</p>
              <ul className="tags">
                {(item.stack || []).map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
              <button
                type="button"
                className="text-link"
                onClick={(event) => {
                  triggerRef.current = event.currentTarget;
                  setActive(item);
                }}
              >
                View Details <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </div>
          </motion.article>
        ))}
      </motion.div>

      {createPortal(
        <AnimatePresence mode="wait">
          {active && (
            <ProjectDetailsModal
              key={active.name}
              project={active}
              onClose={closeProject}
              onEnquire={onEnquire}
              triggerRef={triggerRef}
              reduceMotion={m.reduce}
            />
          )}
        </AnimatePresence>,
        document.body,
      )}
    </Section>
  );
}

function ProjectDetailsModal({ project, onClose, onEnquire, triggerRef, reduceMotion }) {
  const closeRef = useRef(null);
  const dialogRef = useRef(null);
  const [device, setDevice] = useState("desktop");
  const detail = PROJECT_DETAILS[project.name] || {};
  const features = Array.isArray(project.features) ? project.features : detail.features || ["Responsive interface", "Clear project workflows", "Accessible content structure"];
  const objectives = project.objective || detail.objective || project.detail || project.text;
  const role = project.role || detail.role || "Product design and development, from interface structure through implementation.";
  const highlights = Array.isArray(project.highlights) ? project.highlights : detail.highlights || ["Responsive layouts", "Clear information hierarchy", "A focused user experience"];
  const demoUrl = validHttpUrl(project.demoUrl || project.liveDemoUrl || project.link);
  const githubUrl = validHttpUrl(project.githubUrl || project.repoUrl);

  useEffect(() => {
    const returnFocus = triggerRef.current;
    document.body.classList.add("dialog-open");
    closeRef.current?.focus();

    function onKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = dialogRef.current?.querySelectorAll(
        'button:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("dialog-open");
      returnFocus?.focus();
    };
  }, [onClose, triggerRef]);

  return (
    <motion.div
      className="project-modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : .18 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.section
        ref={dialogRef}
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: .985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: .99 }}
        transition={{ duration: reduceMotion ? 0 : .22, ease: [0.22, 1, 0.36, 1] }}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className="project-modal-header">
          <div className="project-modal-title">
            <div className="project-modal-eyebrow">
              <span className="badge">{project.badge || "Project"}</span>
              <span>{project.category}</span>
            </div>
            <h2 id="project-modal-title">{project.name}</h2>
            <p>{project.detail || project.text}</p>
          </div>
          <button ref={closeRef} type="button" className="icon-btn project-modal-close" onClick={onClose} aria-label="Close project details">
            <X size={18} />
          </button>
        </header>

        <div className="project-modal-scroll">
          <ProjectPreview
            project={project}
            device={device}
            reduceMotion={reduceMotion}
            onDeviceChange={setDevice}
          />

          <div className="project-detail-grid">
            <section className="project-info-card">
              <h3>Project objectives</h3>
              <p>{objectives}</p>
              <h3>Main features</h3>
              <ul className="project-feature-list">
                {features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
            </section>
            <section className="project-info-card">
              <h3>Role &amp; responsibilities</h3>
              <p>{role}</p>
              <h3>Key highlights</h3>
              <ul className="project-feature-list">
                {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            </section>
          </div>

          <section className="project-tech-section" aria-label="Technology stack">
            <h3>Built with</h3>
            <div className="project-tech-list">
              {(project.stack || []).map((technology) => (
                <TechBadge key={technology} technology={technology} />
              ))}
            </div>
          </section>

          <footer className="project-modal-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                onClose();
                window.setTimeout(() => onEnquire(""), 0);
              }}
            >
              Discuss a similar project
            </button>
            <div className="project-external-actions">
              {demoUrl && (
                <a className="btn btn-ghost" href={demoUrl} target="_blank" rel="noreferrer">
                  <ExternalLink size={16} aria-hidden="true" /> Live Demo
                </a>
              )}
              {githubUrl && (
                <a className="btn btn-ghost" href={githubUrl} target="_blank" rel="noreferrer">
                  <Github size={16} aria-hidden="true" /> GitHub
                </a>
              )}
            </div>
          </footer>
        </div>
      </motion.section>
    </motion.div>
  );
}

function TechBadge({ technology }) {
  const icon = TECH_ICONS[technology];
  const code = technology.split(/[\s.-]/).map((part) => part[0]).join("").slice(0, 2);
  return (
    <span className="project-tech-badge">
      {icon && (
        <img
          src={`https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/${icon}/${icon}-original.svg`}
          alt=""
          loading="lazy"
          onError={(event) => {
            event.currentTarget.hidden = true;
            event.currentTarget.nextElementSibling.hidden = false;
          }}
        />
      )}
      <span className="project-tech-fallback" aria-hidden="true" hidden={!!icon}>{code}</span>
      {technology}
    </span>
  );
}

function validHttpUrl(value) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

function Mock({ tone }) {
  return (
    <div className={`shot mock tone-${tone}`} aria-hidden="true">
      <div className="mock-top"><i /><i /><i /></div>
      <div className="mock-layout">
        <span />
        <div>
          <b /><b /><b />
          <em /><em />
        </div>
      </div>
    </div>
  );
}
