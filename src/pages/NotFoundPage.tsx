import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <main className="blog-container">
      <Helmet>
        <title>Not Found - Levi Kingma</title>
        <meta name="description" content="This page could not be found." />
        <meta name="robots" content="noindex" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Not Found - Levi Kingma" />
        <meta property="og:description" content="This page could not be found." />
        <meta name="twitter:title" content="Not Found - Levi Kingma" />
        <meta name="twitter:description" content="This page could not be found." />
      </Helmet>
      <h1 className="blog-title">404</h1>
      <p>
        Unknown page. <Link to="/">Go home</Link>.
      </p>
    </main>
  );
}

