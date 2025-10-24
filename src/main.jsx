import "./index.css";
import { createRoot } from "react-dom/client";
const root = createRoot(document.getElementById("root"));

/**
 * Styling with Classes - Challenge:
 *
 * Add a `nav` > `ul` > `li` (x3) inside header. The 3 items should say:
 * "Pricing", "About", and "Contact"
 *
 * Using flexbox, line up the `li`s horizontally and put them inline
 * with the React logo.
 *
 * NOTE: for practice's sake, don't select any
 * elements, but use classes for all styling.
 *
 * Move the `width` style off the JSX and into CSS with a dedicated
 * className on the img element, and change the width to 55px instead
 */

function Navbar() {
  return (
    <nav>
      <ul className="nav-list">
        <li className="nav-list-items">Pricing</li>
        <li className="nav-list-items">About</li>
        <li className="nav-list-items">Contact</li>
      </ul>
    </nav>
  );
}

function Header() {
  return (
    <header className="header-flex">
      <img src="src/assets/react.svg" alt="React logo" className="img-size" />
      <Navbar />
    </header>
  );
}

function MainContent() {
  return (
    <main className="main">
      <h1>Reason I am excited to learn React</h1>
      <ol>
        <li>
          React is a popular library, so I will be able to fit in with all the
          coolest devs out there! 😎
        </li>
        <li>
          I am more likely to get a job as a front end developer if I know React
        </li>
      </ol>
    </main>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <small>© 2024 Ziroll development. All rights reserved.</small>
    </footer>
  );
}

function Page() {
  return (
    <>
      <Header />
      <MainContent />
      <Footer />
    </>
  );
}

root.render(<Page />);
