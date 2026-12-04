import EnquiryForm from "./enquiry-form";

const projects = [
  { name: "Nigeria WHT extension", stack: "Business Central · AL", status: "Building", step: 4, note: "Withholding tax calculation and posting for Nigerian companies.", url: "" },
  { name: "FIRS E-Invoicing", stack: "Business Central · AL", status: "Live", step: 7, note: "E-invoicing compliance wired into sales posting.", url: "" },
  { name: "AquaFest", stack: "Web · Ticketing", status: "Live", step: 7, note: "Ticket sales site for a pool party event.", url: "https://aquafest-olive.vercel.app" },
  { name: "Venora", stack: "Next.js · Supabase", status: "Building", step: 5, note: "Event ticketing platform for organisers and attendees.", url: "" },
  { name: "SeshBox", stack: "React Native · React", status: "Review", step: 6, note: "Social app with mobile and web versions.", url: "" },
];

const services = [
  ["Business Central extensions", "Custom AL development, integrations, reports and compliance modules."],
  ["Laravel web applications", "Portals, dashboards and internal tools built to be maintained."],
  ["Full-stack products", "Next.js and Supabase products from idea to deployed MVP."],
];

export default function Home() {
  return (
    <>
      <div className="wrap">
        <nav>
          <a className="logo" href="#top">Bako</a>
          <div className="row">
            <a className="btn" href="#work">Work</a>
            <a className="btn solid" href="#book">Book me</a>
          </div>
        </nav>
        <header className="hero" id="top">
          <h1>I build software that ships.</h1>
          <p className="lead">Developer for Business Central, Laravel and full-stack web. Tell me what you need and I will reply with a plan, a timeline and a price.</p>
          <div className="row">
            <a className="btn solid" href="#book">Start a project</a>
            <a className="btn" href="#work">See the work</a>
          </div>
        </header>

        <section id="work">
          <h2>Work in progress</h2>
          <p className="sub">Real projects, with where each one stands today.</p>
          <div className="grid">
            {projects.map((p, i) => (
              <article className="card" key={p.name}>
                <div className="meta"><span>Project {String(i + 1).padStart(2, "0")}</span><span className="pill">{p.status}</span></div>
                <div className="shot">{p.name}</div>
                <h3 className="name">{p.url ? <a href={p.url} target="_blank" rel="noreferrer">{p.name}</a> : p.name}</h3>
                <div className="stack">{p.stack}</div>
                <div className="bar" role="img" aria-label={`Step ${p.step} of 7`}>
                  {Array.from({ length: 7 }, (_, n) => <i key={n} className={n < p.step ? "on" : ""} />)}
                </div>
                <p className="note">{p.note}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="services">
          <h2>What I do</h2>
          <div style={{ marginTop: 24 }}>
            {services.map(([t, d]) => (
              <div className="svc" key={t}><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </section>

        <section id="book">
          <h2>Book me for your project</h2>
          <p className="sub">Fill this in and I will reply within two working days.</p>
          <EnquiryForm />
        </section>

        <footer>© {new Date().getFullYear()} Bako</footer>
      </div>
    </>
  );
}
