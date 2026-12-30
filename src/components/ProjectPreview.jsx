import { AnimatePresence, motion } from "framer-motion";
import {
  Activity, ArrowRight, BarChart3, BookOpen, Building2, CalendarDays,
  Check, GraduationCap, House, Menu, Monitor, Search, ShoppingBag,
  Smartphone, Star, Tablet, TrendingUp, Users,
} from "lucide-react";

const DEVICE_OPTIONS = [
  ["desktop", "Desktop", Monitor],
  ["tablet", "Tablet", Tablet],
  ["mobile", "Mobile", Smartphone],
];

const PREVIEW_SITES = {
  "Business Corporate Website": {
    kind: "landing",
    brand: "NorthBridge",
    links: ["Capabilities", "Industries", "About"],
    action: "Contact",
    eyebrow: "ENGINEERING · INFRASTRUCTURE",
    title: "Engineering that moves industry.",
    summary: "Practical expertise for complex projects and a more resilient future.",
    cta: "Explore capabilities",
    visual: Building2,
    section: "Built for what comes next",
    cards: [["Advisory", "Make confident decisions."], ["Engineering", "Move from plan to delivery."], ["Operations", "Keep essential work moving."]],
  },
  "CRM Management System": {
    kind: "crm",
    brand: "Northstar CRM",
    links: ["Overview", "Leads", "Pipeline", "Reports"],
    stats: [["Open leads", "248", "+12%"], ["Pipeline", "$84.2k", "+8%"], ["Win rate", "32.8%", "+4.2%"]],
    columns: [
      ["New", ["Aster Labs", "BluePeak Co.", "Morrow Health"]],
      ["Qualified", ["Northwind Studio", "Lumen Works"]],
      ["Proposal", ["Arcwell Group", "Cedar Systems"]],
    ],
  },
  "E-commerce Website": {
    kind: "shop",
    brand: "Vastra Studio",
    links: ["New in", "Clothing", "Home"],
    action: "Bag (2)",
    eyebrow: "THE EVERYDAY EDIT",
    title: "Pieces made to be lived in.",
    summary: "Thoughtful essentials, crafted for every day.",
    products: [["Linen shirt", "$68", "Shirt"], ["Weekender tote", "$52", "Bag"], ["Everyday knit", "$84", "Knit"]],
  },
  "Hospital Management System": {
    kind: "hospital",
    brand: "Carepoint",
    links: ["Overview", "Appointments", "Patients", "Billing"],
    action: "Today",
    stats: [["Appointments", "36", "8 upcoming"], ["Checked in", "12", "On schedule"], ["Care teams", "8", "All active"]],
    rows: [["09:30", "Olivia Bennett", "Dr. Chen", "Checked in"], ["10:00", "Marcus Reed", "Dr. Patel", "Arriving"], ["10:30", "Sofia Martinez", "Dr. Kim", "Confirmed"]],
  },
  "Learning Management System": {
    kind: "learning",
    brand: "SkillSpring",
    links: ["Explore", "My learning", "For teams"],
    action: "Sign in",
    eyebrow: "LEARN AT YOUR PACE",
    title: "Make your next skill count.",
    summary: "Expert-led courses that help turn curiosity into capability.",
    cta: "Explore courses",
    visual: GraduationCap,
    section: "Popular learning paths",
    cards: [["Product design", "12 lessons · Beginner"], ["Data essentials", "8 lessons · Intermediate"], ["Modern web", "16 lessons · All levels"]],
  },
  "Real Estate Website": {
    kind: "realestate",
    brand: "Cedar & Stone",
    links: ["Buy", "Rent", "Neighborhoods"],
    action: "Talk to an agent",
    eyebrow: "FIND YOUR PLACE",
    title: "Room to live a little more.",
    summary: "Explore homes and neighborhoods that feel like you.",
    cta: "Browse homes",
    visual: House,
    section: "Homes worth a closer look",
    cards: [["Willow Creek", "3 beds · 2 baths · $685,000"], ["Parkside House", "2 beds · 2 baths · $542,000"], ["The Elm Residence", "4 beds · 3 baths · $829,000"]],
  },
  "HR Management System": {
    kind: "people",
    brand: "PeopleFirst",
    links: ["Overview", "Directory", "Time off", "Reports"],
    action: "Add employee",
    stats: [["Team members", "128", "+6 this month"], ["On leave", "8", "Across 4 teams"], ["Open roles", "12", "3 new applicants"]],
    rows: [["Maya Johnson", "Product design", "Today · 9:04 AM", "Active"], ["Ethan Brooks", "Engineering", "Today · 8:52 AM", "Active"], ["Ava Wilson", "Customer success", "Yesterday", "On leave"]],
  },
  "Analytics Dashboard": {
    kind: "analytics",
    brand: "Pulse Analytics",
    links: ["Overview", "Revenue", "Audience", "Reports"],
    action: "Last 30 days",
    stats: [["Revenue", "$48,290", "+12.8%"], ["Orders", "1,284", "+8.2%"], ["Conversion", "3.9%", "+0.6%"]],
    rows: [["Online store", "8,420 visits", "4.8%"], ["Organic search", "6,180 visits", "3.7%"], ["Email campaign", "3,910 visits", "6.2%"]],
  },
};

export default function ProjectPreview({ project, device, reduceMotion, onDeviceChange }) {
  const site = PREVIEW_SITES[project.name] || fallbackSite(project);
  const DeviceIcon = DEVICE_OPTIONS.find(([id]) => id === device)?.[2] || Monitor;

  return (
    <section className="project-preview" aria-label={`${project.name} responsive website preview`}>
      <div className="project-preview-header">
        <div>
          <span className="project-preview-kicker">RESPONSIVE PREVIEW</span>
          <p>Explore the sample experience at different screen sizes.</p>
        </div>
        <div className="project-device-controls" role="group" aria-label="Preview device size">
          {DEVICE_OPTIONS.map(([id, label, Icon]) => (
            <button key={id} type="button" aria-pressed={device === id} onClick={() => onDeviceChange(id)}>
              <Icon size={15} aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={device}
          className={`project-preview-stage stage-${device}`}
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -5 }}
          transition={{ duration: reduceMotion ? 0 : .18 }}
        >
          <div className={`project-device-frame device-${device}`}>
            {device === "mobile"
              ? <span className="project-phone-notch" aria-hidden="true" />
              : (
                <div className={`project-browser-bar browser-${device}`} aria-hidden="true">
                  {device === "desktop" && <span className="browser-dot-row"><i /><i /><i /></span>}
                  <span className="browser-address">{site.brand.toLowerCase().replace(/[^a-z0-9]+/g, "")}.example</span>
                </div>
              )}
            <div className="project-preview-screen">
              <MiniWebsite site={site} device={device} />
            </div>
          </div>
          <span className="project-preview-device-label"><DeviceIcon size={14} aria-hidden="true" /> {device}</span>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

function MiniWebsite({ site, device }) {
  const BrandIcon = site.visual || Activity;
  return (
    <div className={`mini-website mini-${site.kind}`} data-device={device}>
      <header className="mini-nav">
        <div className="mini-brand"><span>{site.brand.slice(0, 1)}</span>{site.brand}</div>
        <nav className="mini-nav-links" aria-hidden="true">
          {site.links.map((link) => <span key={link}>{link}</span>)}
        </nav>
        {site.action && <span className="mini-nav-action">{site.action}</span>}
        <Menu className="mini-nav-menu" size={16} aria-hidden="true" />
      </header>

      {site.kind === "crm" && <CrmDashboard site={site} />}
      {site.kind === "hospital" && <OperationsDashboard site={site} />}
      {site.kind === "people" && <PeopleDashboard site={site} />}
      {site.kind === "analytics" && <AnalyticsDashboard site={site} />}
      {site.kind === "shop" && <Storefront site={site} />}
      {site.kind === "landing" && <LandingPage site={site} BrandIcon={BrandIcon} />}
      {site.kind === "learning" && <LearningPage site={site} BrandIcon={BrandIcon} />}
      {site.kind === "realestate" && <RealEstatePage site={site} BrandIcon={BrandIcon} />}
    </div>
  );
}

function LandingPage({ site, BrandIcon }) {
  return (
    <div className="mini-page">
      <section className="mini-landing-hero">
        <div>
          <span className="mini-eyebrow">{site.eyebrow}</span>
          <h1>{site.title}</h1>
          <p>{site.summary}</p>
          <span className="mini-cta">{site.cta}<ArrowRight size={12} /></span>
        </div>
        <div className="mini-feature-art"><BrandIcon size={64} strokeWidth={1.2} /><span>Built around your goals</span></div>
      </section>
      <section className="mini-content-section">
        <div className="mini-section-heading"><h2>{site.section}</h2><span>View all <ArrowRight size={11} /></span></div>
        <div className="mini-feature-grid">
          {site.cards.map(([title, text], index) => (
            <article key={title} className="mini-feature-card">
              <span className={`mini-feature-symbol feature-symbol-${index}`}><Check size={14} /></span>
              <b>{title}</b><small>{text}</small>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function Storefront({ site }) {
  const productIcons = [ShoppingBag, Star, BookOpen];
  return (
    <div className="mini-page mini-store-page">
      <section className="mini-shop-hero">
        <div><span className="mini-eyebrow">{site.eyebrow}</span><h1>{site.title}</h1><p>{site.summary}</p></div>
        <span className="mini-shop-cta">Shop the collection <ArrowRight size={12} /></span>
      </section>
      <section className="mini-content-section">
        <div className="mini-section-heading"><h2>Customer favorites</h2><span>Shop all <ArrowRight size={11} /></span></div>
        <div className="mini-product-grid">
          {site.products.map(([name, price], index) => {
            const Icon = productIcons[index];
            return (
              <article className={`mini-product-card product-tone-${index}`} key={name}>
                <div className="mini-product-art"><Icon size={31} strokeWidth={1.3} /><span>NEW ARRIVAL</span></div>
                <b>{name}</b><small>{price}</small>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function LearningPage({ site, BrandIcon }) {
  return (
    <div className="mini-page">
      <section className="mini-learning-hero">
        <div><span className="mini-eyebrow">{site.eyebrow}</span><h1>{site.title}</h1><p>{site.summary}</p><span className="mini-cta">{site.cta}<ArrowRight size={12} /></span></div>
        <div className="mini-learning-art"><BrandIcon size={46} /><span>LEARN · PRACTICE · GROW</span></div>
      </section>
      <section className="mini-content-section">
        <div className="mini-section-heading"><h2>{site.section}</h2><span>View catalog <ArrowRight size={11} /></span></div>
        <div className="mini-course-grid">
          {site.cards.map(([title, text], index) => (
            <article key={title} className="mini-course-card">
              <div className={`mini-course-art course-art-${index}`}><BookOpen size={22} /><span>{["DESIGN", "DATA", "DEVELOPMENT"][index]}</span></div>
              <b>{title}</b><small>{text}</small>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function RealEstatePage({ site, BrandIcon }) {
  return (
    <div className="mini-page">
      <section className="mini-realestate-hero">
        <span className="mini-eyebrow">{site.eyebrow}</span>
        <h1>{site.title}</h1>
        <p>{site.summary}</p>
        <div className="mini-property-search"><Search size={13} /><span>City, neighborhood, or ZIP</span><b>Search homes</b></div>
      </section>
      <section className="mini-content-section">
        <div className="mini-section-heading"><h2>{site.section}</h2><span>Explore all <ArrowRight size={11} /></span></div>
        <div className="mini-property-grid">
          {site.cards.map(([name, detail], index) => (
            <article className="mini-property-card" key={name}>
              <div className={`mini-property-art property-art-${index}`}><House size={27} /><span>FOR SALE</span></div>
              <b>{name}</b><small>{detail}</small>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function CrmDashboard({ site }) {
  return (
    <div className="mini-page mini-dashboard-page">
      <DashboardHeading title="Sales overview" action="This month" />
      <StatCards stats={site.stats} />
      <section className="mini-crm-board">
        {site.columns.map(([title, cards]) => (
          <div className="mini-crm-column" key={title}>
            <div><b>{title}</b><span>{cards.length}</span></div>
            {cards.map((card, index) => <article key={card}><span className={`mini-avatar avatar-${index}`}>{card.slice(0, 1)}</span><b>{card}</b><small>Updated {index + 1}d ago</small></article>)}
          </div>
        ))}
      </section>
    </div>
  );
}

function OperationsDashboard({ site }) {
  return (
    <div className="mini-page mini-dashboard-page">
      <DashboardHeading title="Care team overview" action="Today · Apr 24" />
      <StatCards stats={site.stats} />
      <section className="mini-panel mini-schedule-panel">
        <div className="mini-section-heading"><h2>Upcoming appointments</h2><span><CalendarDays size={11} /> Schedule</span></div>
        {site.rows.map(([time, name, provider, status]) => (
          <div className="mini-table-row" key={name}><b>{time}</b><span>{name}<small>{provider}</small></span><em>{status}</em></div>
        ))}
      </section>
    </div>
  );
}

function PeopleDashboard({ site }) {
  return (
    <div className="mini-page mini-dashboard-page">
      <DashboardHeading title="People overview" action="This week" />
      <StatCards stats={site.stats} />
      <section className="mini-panel">
        <div className="mini-section-heading"><h2>Team directory</h2><span><Users size={11} /> All employees</span></div>
        {site.rows.map(([name, team, time, status], index) => (
          <div className="mini-table-row" key={name}><span className={`mini-avatar avatar-${index}`}>{name.slice(0, 1)}</span><span>{name}<small>{team}</small></span><span>{time}</span><em>{status}</em></div>
        ))}
      </section>
    </div>
  );
}

function AnalyticsDashboard({ site }) {
  const bars = [36, 54, 42, 70, 58, 82, 63, 94, 72, 86, 68, 100];
  return (
    <div className="mini-page mini-dashboard-page">
      <DashboardHeading title="Performance overview" action="Last 30 days" />
      <StatCards stats={site.stats} />
      <div className="mini-analytics-grid">
        <section className="mini-panel mini-chart-panel">
          <div className="mini-section-heading"><h2>Revenue over time</h2><span><TrendingUp size={11} /> +12.8%</span></div>
          <div className="mini-chart-bars">{bars.map((height, index) => <i key={index} style={{ "--bar-height": `${height}%` }} />)}</div>
          <div className="mini-chart-axis"><span>Apr 01</span><span>Apr 15</span><span>Apr 30</span></div>
        </section>
        <section className="mini-panel mini-source-panel">
          <div className="mini-section-heading"><h2>Top channels</h2><BarChart3 size={12} /></div>
          {site.rows.map(([name, visits, rate], index) => <div className="mini-source-row" key={name}><span>{name}</span><b>{rate}</b><i style={{ "--source-width": `${82 - index * 18}%` }} /></div>)}
        </section>
      </div>
    </div>
  );
}

function DashboardHeading({ title, action }) {
  return (
    <div className="mini-dashboard-heading">
      <div><span className="mini-eyebrow">WORKSPACE</span><h1>{title}</h1></div>
      <span className="mini-dashboard-action"><CalendarDays size={11} /> {action}</span>
    </div>
  );
}

function StatCards({ stats }) {
  return (
    <div className="mini-stat-grid">
      {stats.map(([title, value, trend], index) => (
        <article className="mini-stat-card" key={title}>
          <span>{title}</span><b>{value}</b><small className={index === 1 ? "stat-neutral" : ""}><TrendingUp size={10} /> {trend}</small>
        </article>
      ))}
    </div>
  );
}

function fallbackSite(project) {
  const kind = project.category === "Dashboard" ? "analytics" : "landing";
  return {
    kind,
    brand: project.name.split(" ")[0] || "Studio",
    links: ["Overview", "Features", "About"],
    action: "Get started",
    eyebrow: project.category || "DIGITAL PRODUCT",
    title: project.name,
    summary: project.detail || project.text || "A thoughtful digital experience designed around real user needs.",
    cta: "Explore more",
    visual: Building2,
    section: "Designed for everyday work",
    cards: [["Clear workflows", "Simple paths through essential tasks."], ["Responsive UI", "Useful at every screen size."], ["Flexible platform", "Ready for the next stage."]],
    stats: [["Activity", "1,284", "+8.2%"], ["Engagement", "84%", "+4.1%"], ["Growth", "12.8%", "+2.4%"]],
    rows: [["Overview", "Recent activity", "+4.8%"], ["Engagement", "Active users", "+3.2%"], ["Growth", "New accounts", "+6.1%"]],
  };
}
