import { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  Eye,
  EyeOff,
  ExternalLink,
  LockKeyhole,
  LogOut,
  RefreshCw,
  Search,
  UserRound,
} from "lucide-react";
import { api, API_BASE_URL } from "./api";

const STATUS = ["New", "Contacted", "In Discussion", "Proposal Sent", "Converted", "Rejected", "Archived"];

function parseDateTime(value) {
  const timestamp = String(value || "");
  const normalized = timestamp.includes("T") ? timestamp : timestamp.replace(" ", "T");
  const withTimezone = /(?:Z|[+-]\d{2}:?\d{2})$/i.test(normalized) ? normalized : `${normalized}Z`;
  return new Date(withTimezone);
}

function formatDateTime(value) {
  const date = parseDateTime(value);
  if (Number.isNaN(date.getTime())) return "Date unavailable";
  return new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

function dateTimeAttribute(value) {
  const date = parseDateTime(value);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
}

function localDateKey(value) {
  const date = parseDateTime(value);
  if (Number.isNaN(date.getTime())) return "";
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function formatDateLabel(value) {
  return new Intl.DateTimeFormat(undefined, { dateStyle: "long" }).format(new Date(`${value}T00:00:00`));
}

function dateRangeQuery(value) {
  const start = new Date(`${value}T00:00:00`);
  const end = new Date(start);
  end.setDate(end.getDate() + 1);
  return new URLSearchParams({ start: start.toISOString(), end: end.toISOString() }).toString();
}

function formatLeadId(id) {
  return `EC-${String(id).padStart(5, "0")}`;
}

export default function Admin() {
  const [data, setData] = useState(null), [err, setErr] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [leadSearch, setLeadSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [selectedLeadDate, setSelectedLeadDate] = useState(() => localDateKey(new Date().toISOString()));
  const [leadActivity, setLeadActivity] = useState({});
  const [activityLoading, setActivityLoading] = useState({});
  const [activityErrors, setActivityErrors] = useState({});
  const [statusDrafts, setStatusDrafts] = useState({});
  const [remarkDrafts, setRemarkDrafts] = useState({});
  const [savingActivity, setSavingActivity] = useState({});
  const load = (date = selectedLeadDate) => api(`/api/admin/data?${dateRangeQuery(date)}`).then(setData).catch(() => setData(null));
  useEffect(() => { load(); }, []);

  async function loadActivity(leadId) {
    setActivityLoading(previous => ({ ...previous, [leadId]: true }));
    setActivityErrors(previous => ({ ...previous, [leadId]: "" }));
    try {
      const activity = await api(`/api/admin/leads/${leadId}/activity`);
      setLeadActivity(previous => ({ ...previous, [leadId]: activity }));
    } catch (error) {
      setActivityErrors(previous => ({ ...previous, [leadId]: error.message }));
    } finally {
      setActivityLoading(previous => ({ ...previous, [leadId]: false }));
    }
  }

  async function saveStatusUpdate(event, lead) {
    event.preventDefault();
    const note = (remarkDrafts[lead.id] || "").trim();
    if (!note) {
      setActivityErrors(previous => ({ ...previous, [lead.id]: "Add a remark before saving." }));
      return;
    }
    setSavingActivity(previous => ({ ...previous, [lead.id]: true }));
    setActivityErrors(previous => ({ ...previous, [lead.id]: "" }));
    try {
      await api(`/api/admin/leads/${lead.id}`, {
        status: statusDrafts[lead.id] || lead.status,
        remark: note,
      }, "PATCH");
      setRemarkDrafts(previous => ({ ...previous, [lead.id]: "" }));
      await loadActivity(lead.id);
      await load();
    } catch (error) {
      setActivityErrors(previous => ({ ...previous, [lead.id]: error.message }));
    } finally {
      setSavingActivity(previous => ({ ...previous, [lead.id]: false }));
    }
  }

  async function login(e) {
    e.preventDefault();
    setErr("");
    try {
      await api("/api/admin/login", Object.fromEntries(new FormData(e.target)));
      load();
    } catch (x) {
      setErr(x.message);
    }
  }

  if (!data) return <main className="admin-login-page">
    <form className="admin-login" onSubmit={login}>
      <div className="admin-login-brand">
        <span className="admin-eyebrow">EXPERTS CODER · WORKSPACE</span>
        <span className="admin-login-badge"><LockKeyhole size={13} aria-hidden="true" /> Admin only</span>
      </div>
      <h1>Welcome back</h1>
      <p>Sign in to manage enquiries and see how visitors find you.</p>
      <label>Username<input name="username" autoComplete="username" required /></label>
      <label>Password
        <span className="password-input">
          <input name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" required />
          <button
            type="button"
            className="password-toggle"
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            onClick={() => setShowPassword(value => !value)}
          >
            {showPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
          </button>
        </span>
      </label>
      <button className="admin-button admin-button-primary" type="submit">Sign in <ArrowRight size={17} aria-hidden="true" /></button>
      {err && <p className="admin-error" role="alert">{err}</p>}
    </form>
  </main>;

  const todayUtc = new Date().toISOString().slice(0, 10);
  const todayVisits = data.visits.filter(visit => visit.created.slice(0, 10) === todayUtc);
  const todayLocalDate = localDateKey(new Date().toISOString());
  const leadsForSelectedDate = data.leads.filter(lead => localDateKey(lead.created) === selectedLeadDate);
  const normalizedSearch = leadSearch.trim().toLowerCase();
  const filteredLeads = leadsForSelectedDate.filter(lead => {
    const matchesStatus = statusFilter === "All statuses" || lead.status === statusFilter;
    const searchable = [formatLeadId(lead.id), lead.full_name, lead.email, lead.service, lead.description]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return matchesStatus && (!normalizedSearch || searchable.includes(normalizedSearch));
  });
  const hasLeadFilters = normalizedSearch || statusFilter !== "All statuses";
  const newLeadsForSelectedDate = leadsForSelectedDate.filter(lead => lead.status === "New").length;
  const conversionRate = data.views ? Math.round((data.total / data.views) * 100) : 0;
  const metrics = [
    { label: "Page views", value: data.views, note: "Total visits to your site", icon: "↗", tone: "blue" },
    { label: "Unique visitors", value: data.unique, note: "People who found you", icon: "◎", tone: "violet" },
    { label: "Enquiries", value: data.total, note: `${conversionRate}% of page views`, icon: "✳", tone: "teal" },
    { label: "Need a reply", value: data.new, note: data.new ? "Ready for your follow-up" : "You’re all caught up", icon: "→", tone: data.new ? "amber" : "teal" },
  ];

  return <main className="admin-dashboard">
    <header className="admin-header">
      <div>
        <span className="admin-eyebrow">EXPERTS CODER · WORKSPACE</span>
        <h1>Your overview</h1>
        <p>A clear view of the people finding and contacting your team.</p>
      </div>
      <div className="admin-actions">
        <button className="admin-button admin-button-secondary" onClick={load}><RefreshCw size={16} aria-hidden="true" /> Refresh</button>
        <a className="admin-button admin-button-secondary" href={`${API_BASE_URL}/api/admin/export`}><ExternalLink size={16} aria-hidden="true" /> Export CSV</a>
        <button className="admin-button admin-button-quiet" onClick={() => api("/api/admin/logout", {}).then(() => setData(null))}><LogOut size={16} aria-hidden="true" /> Log out</button>
      </div>
    </header>

    <section className="admin-metrics" aria-label="Website and enquiry metrics">
      {metrics.map(metric => <article className="admin-metric" key={metric.label}>
        <div className="admin-metric-top"><span>{metric.label}</span><span className={`admin-metric-icon ${metric.tone}`} aria-hidden="true">{metric.icon}</span></div>
        <strong>{metric.value}</strong>
        <span className="admin-metric-note">{metric.note}</span>
      </article>)}
    </section>

    <section className="admin-journey" aria-labelledby="journey-title">
      <div className="admin-journey-copy">
        <span className="admin-eyebrow">THE CUSTOMER JOURNEY</span>
        <h2 id="journey-title">From first visit to a real conversation</h2>
        <p>See the path people take, then give new enquiries a timely, personal reply.</p>
      </div>
      <div className="journey-steps" aria-label={`Visitor journey: ${data.views} page views, ${data.total} enquiries, ${data.new} waiting for a reply`}>
        <div className="journey-step"><span className="journey-orbit"><UserRound size={19} aria-hidden="true" /></span><strong>{data.unique}</strong><span>Visitors</span></div>
        <span className="journey-connector" aria-hidden="true"><ArrowRight size={17} /></span>
        <div className="journey-step"><span className="journey-orbit"><ArrowDownRight size={19} aria-hidden="true" /></span><strong>{data.total}</strong><span>Enquiries</span></div>
        <span className="journey-connector" aria-hidden="true"><ArrowRight size={17} /></span>
        <div className={`journey-step ${data.new ? "journey-step-action" : ""}`}><span className="journey-orbit"><span aria-hidden="true">✳</span></span><strong>{data.new}</strong><span>To follow up</span></div>
      </div>
    </section>

    <section className="admin-section" aria-labelledby="enquiries-title">
      <div className="admin-section-heading">
        <div><span className="admin-eyebrow">KEEP THE CONVERSATION MOVING</span><h2 id="enquiries-title">{selectedLeadDate === todayLocalDate ? "Today’s leads" : `Leads for ${formatDateLabel(selectedLeadDate)}`}</h2></div>
        {newLeadsForSelectedDate > 0 && <button className="admin-pending" onClick={() => { setStatusFilter("New"); setLeadSearch(""); }}><span aria-hidden="true" /> {newLeadsForSelectedDate} need a reply <ArrowRight size={14} aria-hidden="true" /></button>}
      </div>
      <div className="admin-lead-toolbar">
        <label className="admin-search"><Search size={17} aria-hidden="true" /><input type="search" value={leadSearch} onChange={e => setLeadSearch(e.target.value)} placeholder="Search name, email, service…" aria-label="Search enquiries" /></label>
        <label className="admin-date-filter">Date
          <input
            type="date"
            value={selectedLeadDate}
            onChange={e => {
              const date = e.target.value || todayLocalDate;
              setSelectedLeadDate(date);
              load(date);
            }}
            aria-label="Filter enquiries by date"
          />
        </label>
        <label className="admin-filter">Status
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} aria-label="Filter enquiries by status">
            <option>All statuses</option>
            {STATUS.map(status => <option key={status} value={status}>{status}</option>)}
          </select>
        </label>
        <span className="admin-result-count">{filteredLeads.length} of {leadsForSelectedDate.length} for date</span>
      </div>
      {filteredLeads.length ? <div className="admin-leads">{filteredLeads.map(l => (
        <details
          key={l.id}
          className="admin-lead"
          onToggle={event => {
            if (event.currentTarget.open && !Object.prototype.hasOwnProperty.call(leadActivity, l.id)) {
              loadActivity(l.id);
            }
          }}
        >
          <summary>
            <span className="admin-lead-avatar" aria-hidden="true">{l.full_name?.charAt(0) || "?"}</span>
            <span className="admin-lead-main">
              <span className="admin-lead-title"><strong>{l.full_name}</strong><span className="admin-lead-id">({formatLeadId(l.id)})</span></span>
              <span className="admin-lead-subtitle"><span>{l.service}</span><span aria-hidden="true">·</span><time dateTime={dateTimeAttribute(l.created)}>{formatDateTime(l.created)}</time></span>
            </span>
            <span className={`admin-status ${l.status === "New" ? "status-new" : ""}`}>{l.status}</span>
            <span className="admin-lead-expand" aria-hidden="true"><ArrowRight size={17} /></span>
          </summary>
          <div className="admin-lead-details">
            <div className="admin-contact-grid">
              <p><b>Name</b><span>{l.full_name}</span></p>
              <p><b>Lead ID</b><span>{formatLeadId(l.id)}</span></p>
              <p><b>Email</b><a href={"mailto:" + l.email}>{l.email}</a></p>
              <p><b>Phone</b><span>{l.phone || "Not provided"}</span></p>
              <p><b>Received</b><time dateTime={dateTimeAttribute(l.created)}>{formatDateTime(l.created)}</time></p>
            </div>
            <div className="admin-project"><b>Project details</b><p>{l.description}</p></div>
            <div className="admin-activity">
              <div className="admin-activity-heading">
                <div><b>Private activity &amp; remarks</b><span>Keep a record of the client’s interest and next steps.</span></div>
                <span className="admin-private-label">Admin only</span>
              </div>
              {activityLoading[l.id] && <p className="admin-activity-message">Loading activity…</p>}
              {!activityLoading[l.id] && leadActivity[l.id]?.length > 0 && <ol className="admin-activity-list">
                {leadActivity[l.id].map(activity => (
                  <li key={activity.id}>
                    <div className="admin-activity-meta">
                      <strong>{activity.from_status === activity.to_status ? "Remark added" : `${activity.from_status} → ${activity.to_status}`}</strong>
                      <time dateTime={dateTimeAttribute(activity.created)}>{formatDateTime(activity.created)}</time>
                    </div>
                    <p>{activity.note}</p>
                  </li>
                ))}
              </ol>}
              {!activityLoading[l.id] && !leadActivity[l.id]?.length && !activityErrors[l.id] && <p className="admin-activity-message">No remarks yet. Add the client’s website requirements, discussion points, or reason for the status change.</p>}
              {activityErrors[l.id] && <p className="admin-error" role="alert">{activityErrors[l.id]}</p>}
              <form className="admin-status-form" onSubmit={event => saveStatusUpdate(event, l)}>
                <label>Status
                  <select
                    value={statusDrafts[l.id] || l.status}
                    onChange={event => setStatusDrafts(previous => ({ ...previous, [l.id]: event.target.value }))}
                  >
                    {STATUS.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </label>
                <label>Remark <span className="admin-required">Required</span>
                  <textarea
                    value={remarkDrafts[l.id] || ""}
                    onChange={event => setRemarkDrafts(previous => ({ ...previous, [l.id]: event.target.value }))}
                    placeholder="What website does the client need? What did you discuss?"
                    maxLength={1000}
                    required
                    rows={3}
                  />
                </label>
                <div className="admin-status-form-footer">
                  <span>Saved privately with the status-change history.</span>
                  <button className="admin-button admin-button-primary" type="submit" disabled={savingActivity[l.id]}>
                    {savingActivity[l.id] ? "Saving…" : "Save status & remark"} <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </form>
              <div className="admin-lead-footer">
                <a className="admin-button admin-button-secondary" href={"mailto:" + l.email}>Reply to {l.full_name.split(" ")[0]} <ArrowRight size={16} aria-hidden="true" /></a>
              </div>
            </div>
          </div>
        </details>
      ))}</div> : <div className="admin-empty"><span className="journey-orbit"><UserRound size={19} aria-hidden="true" /></span><div><strong>{!leadsForSelectedDate.length ? (data.leads.length ? "No leads for this date" : "No leads yet") : "No matching leads"}</strong><p>{!leadsForSelectedDate.length ? (data.leads.length ? "Choose another date to see leads from a different day." : "New enquiries will appear here when someone reaches out.") : "Try another search or clear your status filter."}</p>{hasLeadFilters && <button className="admin-clear-filters" onClick={() => { setLeadSearch(""); setStatusFilter("All statuses"); }}>Clear filters</button>}</div></div>}
    </section>

    <section className="admin-section admin-visits" aria-labelledby="visits-title">
      <div className="admin-section-heading">
        <div><span className="admin-eyebrow">WHAT’S BRINGING PEOPLE IN</span><h2 id="visits-title">Today’s visits</h2></div>
        <span className="admin-visit-context">{todayVisits.length} {todayVisits.length === 1 ? "visit" : "visits"} today · UTC</span>
      </div>
      <div className="admin-table-wrap"><table>
        <thead><tr><th scope="col">Time (UTC)</th><th scope="col">Visitor</th><th scope="col">Page</th><th scope="col">Device</th><th scope="col">Found you via</th></tr></thead>
        <tbody>{todayVisits.length ? todayVisits.map(v => <tr key={v.id}><td>{v.created.slice(0, 16)}</td><td><span className="admin-visitor"><span className="admin-visitor-dot" aria-hidden="true" />{v.visitor.slice(0, 8)}</span></td><td>{v.path}</td><td>{v.device}</td><td>{v.referrer || "Direct"}</td></tr>) : <tr><td className="admin-no-visits" colSpan="5">No visits recorded today.</td></tr>}</tbody>
      </table></div>
    </section>
    <footer className="admin-footer">A thoughtful follow-up can turn a first visit into your next great project.</footer>
  </main>;
}
