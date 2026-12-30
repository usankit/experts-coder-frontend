export default function TeamMember({ name, role, years, photo, text, stack }) {
  return (
    <article className="member">
      <div className="member-photo"><img src={photo} alt={name} loading="lazy" /></div>
      <div>
        <h3>{name}</h3>
        <p className="member-role">{role} · {years}</p>
        <p>{text}</p>
        <ul className="chips">{stack.split(", ").map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
    </article>
  );
}
