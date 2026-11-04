import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import asciiArt from "../assets/levi.txt?raw";
import "../styles/pages/HomePage.css";

export function HomePage() {
  return (
    <>
      <Helmet>
        <title>Levi Kingma: Software Developer</title>
        <meta
          name="description"
          content="Software developer at Wageningen University & Research and VR systems administrator at NHL Stenden. Focused on backend engineering and system design."
        />
        <link rel="canonical" href="https://www.levikingma.com/" />
        <meta property="og:type" content="profile" />
        <meta property="og:title" content="Levi Kingma: Software Developer" />
        <meta
          property="og:description"
          content="Software developer at Wageningen University & Research and VR systems administrator at NHL Stenden. Focused on backend engineering and system design."
        />
        <meta property="og:url" content="https://www.levikingma.com/" />
        <meta property="profile:first_name" content="Levi" />
        <meta property="profile:last_name" content="Kingma" />
        <meta name="twitter:title" content="Levi Kingma: Software Developer" />
        <meta
          name="twitter:description"
          content="Software developer at Wageningen University & Research and VR systems administrator at NHL Stenden. Focused on backend engineering and system design."
        />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            "@id": "https://www.levikingma.com/#webpage",
            url: "https://www.levikingma.com/",
            name: "Levi Kingma: Software Developer",
            isPartOf: { "@id": "https://www.levikingma.com/#website" },
            mainEntity: { "@id": "https://www.levikingma.com/#person" },
            image: "https://www.levikingma.com/assets/levi-kingma.png",
          })}
        </script>
      </Helmet>
      <nav className="top-nav">
        <Link to="/posts" className="nav-link">
          posts
        </Link>
        <Link to="/library" className="nav-link">
          books
        </Link>
      </nav>

      <header>
        <div className="intro" data-nosnippet="">
          <p>
            Levi Kingma
            <br />
            Based in Friesland, Netherlands
            <br />I like making stuff at{" "}
            <a href="https://www.wur.nl/en">WUR</a> and{" "}
            <a href="https://www.nhlstenden.com/en">NHL</a>
            <br />
            And I use{" "}
            <a href="https://github.com/levi-ivel/dotfiles" target="_blank" rel="noreferrer">
              Arch
            </a>
            , btw
          </p>
        </div>

        <div className="name" data-nosnippet="">
          <pre className="ascii-art">{asciiArt}</pre>
        </div>

        <div className="contact-links">
          <a
            href="https://github.com/levi-ivel"
            target="_blank"
            rel="noreferrer"
            className="social-btn"
          >
            <i className="fab fa-github fa-2x spring-icon"></i>
          </a>
          <a href="mailto:zakelijk@levikingma.com" className="social-btn">
            <i className="fas fa-envelope fa-2x spring-icon"></i>
          </a>
          <a
            href="https://www.linkedin.com/in/levi-kingma-36a317293/"
            target="_blank"
            rel="noreferrer"
            className="social-btn"
          >
            <i className="fab fa-linkedin fa-2x spring-icon"></i>
          </a>
        </div>
      </header>
    </>
  );
}
