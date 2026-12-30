import { Section } from "./Section";
const CDN = "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons";
const ICONS = [["Angular", "angular/angular-original"], ["React", "react/react-original"], ["JavaScript", "javascript/javascript-original"], ["TypeScript", "typescript/typescript-original"], ["Python", "python/python-original"], ["HTML5", "html5/html5-original"], ["CSS3", "css3/css3-original"], ["Tailwind CSS", "tailwindcss/tailwindcss-original"], ["Bootstrap", "bootstrap/bootstrap-original"], ["Node.js", "nodejs/nodejs-original"], ["Java", "java/java-original"], ["Spring Boot", "spring/spring-original"], ["FastAPI", "fastapi/fastapi-original"], ["MySQL", "mysql/mysql-original"], ["PostgreSQL", "postgresql/postgresql-original"], ["MongoDB", "mongodb/mongodb-original"], ["AWS", "amazonwebservices/amazonwebservices-original-wordmark"], ["Docker", "docker/docker-original"], ["GitHub", "github/github-original"]];

export default function Technologies() {
  return (
    <Section
      id="technologies"
      nav="Technologies"
      kicker="Technologies"
      title="A modern toolkit, chosen for the product."
      lead="We work across the languages, frameworks, and platforms below. The stack for a project is picked from what the product needs, not from a fixed template."
    >
      <div className="marquee">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 || undefined}>
              {ICONS.map(([name, path]) => (
                <li key={name}>
                  <img src={`${CDN}/${path}.svg`} alt="" width="32" height="32" loading="lazy" />
                  {name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </Section>
  );
}
