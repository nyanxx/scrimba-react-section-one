import "./index.css";
import { createRoot } from "react-dom/client";
const root = createRoot(document.getElementById("root"));

/** Mini Challenge: Custom Components - Parent/Child Components
 *
 * Move the `header` element from the Page component into
 * its own component called "Header"
 *
 * Then render an instance of the Header component inside
 * the Page component where the `header` used to be.
 *
 * Now do same for the other : main and footer
 */

function Header() {
  return (
    <header>
      <img src="./src/assets/react.svg" width="40px" alt="React logo" />
    </header>
  );
}

function Main() {
  return (
    <main>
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
    <footer>
      <small>© 2024 Ziroll development. All rights reserved.</small>
    </footer>
  );
}

function Page() {
  return (
    <>
      <Header />
      <Main />
      <Footer />
    </>
  );
}

root.render(<Page />);
