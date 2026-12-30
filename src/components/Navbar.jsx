import { Menu, X } from "lucide-react";
import { company, nav } from "../content";

export default function Navbar({ active, open, setOpen }) {
  return (
    <header className={`topbar ${open ? "is-open" : ""}`}>
      <nav className="wrap nav" aria-label="Primary">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <img className="logo" src="/logo.png" alt="" width="40" height="40" />
          <span>
            <strong>{company.name}</strong>
            <small>{company.tagline}</small>
          </span>
        </a>

        <div id="primary-menu" className={open ? "menu open" : "menu"}>
          {nav.filter(([label]) => label !== "Process").map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === label ? "on" : undefined}
              aria-current={active === label ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </div>

        <a className="btn btn-primary nav-quote" href="#contact" onClick={() => setOpen(false)}>
          <span className="quote-long">Get a Quote</span>
          <span className="quote-short">Quote</span>
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="primary-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </nav>
    </header>
  );
}
