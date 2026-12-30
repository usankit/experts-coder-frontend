import { company, nav, services, socials } from "../content";
import { SocialLink } from "./Social";

export default function Footer({ onEnquire }) {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <a className="brand" href="#home">
            <img className="logo" src="/logo.png" alt="" width="40" height="40" />
            <span><strong>{company.name}</strong><small>{company.tagline}</small></span>
          </a>
          <p>We design and build websites and software that help businesses present themselves clearly and operate with more confidence.</p>
        </div>
        <div className="footer-explore">
          <h2>Explore</h2>
          <ul>
            {nav.map(([label, id]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}
          </ul>
        </div>
        <div>
          <h2>Services</h2>
          <ul>
            {services.map((service) => (
              <li key={service.title}>
                <a href="#contact" onClick={(event) => { event.preventDefault(); onEnquire(service.title); }}>{service.title}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Connect</h2>
          <div className="socials">
            {socials.map((item) => <SocialLink key={item.name} item={item} />)}
          </div>
        </div>
      </div>
      <div className="wrap legal">
        <p>© 2023 Experts Coder. All Rights Reserved.</p>
        <p>Enquiry details are stored so we can reply.</p>
      </div>
    </footer>
  );
}
