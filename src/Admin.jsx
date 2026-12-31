import { useEffect, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { api, API_BASE_URL } from "./api";
const STATUS = ["New","Contacted","In Discussion","Proposal Sent","Converted","Rejected","Archived"];

export default function Admin() {
  const [data, setData] = useState(null), [err, setErr] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const load = () => api("/api/admin/data").then(setData).catch(() => setData(null));
  useEffect(() => { load(); }, []);
  async function login(e) {
    e.preventDefault(); setErr("");
    try { await api("/api/admin/login", Object.fromEntries(new FormData(e.target))); load(); }
    catch (x) { setErr(x.message); }
  }
  if (!data) return <form className="glow login" onSubmit={login}><h2>Sign in</h2>
    <label>Username<input name="username" autoComplete="username" required/></label>
    <label>Password
      <span className="password-input">
        <input name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" required/>
        <button
          type="button"
          className="password-toggle"
          aria-label={showPassword ? "Hide password" : "Show password"}
          aria-pressed={showPassword}
          onClick={() => setShowPassword(value => !value)}
        >
          {showPassword ? <EyeOff size={18} aria-hidden="true"/> : <Eye size={18} aria-hidden="true"/>}
        </button>
      </span>
    </label>
    <button type="submit">Sign in</button><p className="err">{err}</p></form>;
  return <main>
    <h2>Experts Coder dashboard</h2>
    <p><button onClick={load}>Refresh</button> <a href={`${API_BASE_URL}/api/admin/export`}>Export CSV</a> <button onClick={() => api("/api/admin/logout", {}).then(() => setData(null))}>Log out</button></p>
    <div className="grid">{[["Page views",data.views],["Unique visitors",data.unique],["Enquiries",data.total],["New",data.new]].map(([k,v]) => <article key={k}><h1>{v}</h1>{k}</article>)}</div>
    
    <h3>Enquiries</h3>

    {data.leads.map(l => (
      <details key={l.id} className="lead-entry">
        <summary>
          EC-{String(l.id).padStart(5, "0")}
          {" · "}
          {l.full_name}
          {" · "}
          {l.service}
          {" · "}
          {l.status}
        </summary>

        <div className="lead-details">
          <p><b>Full Name:</b> {l.full_name}</p>
          <p><b>Email:</b> {l.email}</p>
          <p><b>Phone:</b> {l.phone || "Not provided"}</p>
          <p><b>Service:</b> {l.service}</p>

          <div>
            <b>Project Details:</b>
            <p>{l.description}</p>
          </div>

          <hr />

          <p>
            <b>Received:</b> {l.created}
          </p>

          <p>
            <b>Email Notification:</b> {l.email_status || "Pending"}
          </p>

          <label>
            Enquiry Status
            <select
              value={l.status}
              onChange={e =>
                api(
                  "/api/admin/leads/" + l.id,
                  { status: e.target.value },
                  "PATCH"
                ).then(load)
              }
            >
              {STATUS.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </label>

          <p>
            <a href={"mailto:" + l.email}>Reply by email</a>
          </p>
        </div>
      </details>
    ))}

    <h3>Recent visits</h3>
    <div className="scroll"><table><tbody>{data.visits.map(v => <tr key={v.id}><td>{v.created.slice(0,16)} UTC</td><td>{v.visitor.slice(0,8)}</td><td>{v.path}</td><td>{v.device}</td><td>{v.referrer || "Direct"}</td></tr>)}</tbody></table></div>
  </main>;
}
