import "./Footer.css";

/**
 * Site footer. Shows the course strapline, topic list and the
 * Creative Commons licence notice.
 * @returns {JSX.Element}
 */
export default function Footer() {
  return (
    <footer className="app-footer">
      <div className="container app-footer-inner">
        <span>OOP Foundations &mdash; a Level 2 / BTEC / T-Level course on Object-Oriented Programming.</span>
        <span>Classes &middot; Instances &middot; Methods &middot; Properties</span>
      </div>
      <div className="container app-footer-licence">
        <a
          href="https://creativecommons.org/licenses/by-nc-sa/4.0/"
          target="_blank"
          rel="license noopener noreferrer"
        >
          CC BY-NC-SA 4.0 International
        </a>
        <span>
          {" "}&mdash; Simon Rundell. Free to share and adapt with attribution, non-commercial use only,
          share-alike.
        </span>
      </div>
    </footer>
  );
}
