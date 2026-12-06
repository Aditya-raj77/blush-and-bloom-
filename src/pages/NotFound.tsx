import { Link } from "react-router-dom";
import { Botanical } from "../components/ui";

export default function NotFound() {
  return (
    <section className="page-head center notfound">
      <div className="container narrow">
        <Botanical kind="peony" className="nf-bot" />
        <span className="eyebrow">Error 404</span>
        <h1>This petal has drifted away</h1>
        <p className="lead">The page you're looking for doesn't exist or has moved.</p>
        <Link to="/" className="btn">
          Back to home
        </Link>
      </div>
    </section>
  );
}
