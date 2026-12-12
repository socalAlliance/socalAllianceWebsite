import "@/styles/home-page.css";

const NotFound = () => (
  <main style={{ padding: "5rem 8%", textAlign: "center" }}>
    <h1>Page not found</h1>
    <p>The page you requested does not exist.</p>
    <a href="/" style={{ textDecoration: "underline" }}>
      Return home
    </a>
  </main>
);

export default NotFound;
