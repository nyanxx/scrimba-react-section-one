import { createRoot } from "react-dom/client";
import "./index.css";

function Image() {
  return <img src="src/assets/react.svg" alt="react-logo" />;
}

function Content() {
  return (
    <section>
      <h1>Hello React!</h1>
      <ol>
        <li>Trying React from vite!</li>
        <li>Let go toward the MERRRRN</li>
        <li>How are you pun!</li>
      </ol>
    </section>
  );
}

createRoot(document.getElementById("root")).render(
  <>
    <Image />
    <Content />
  </>
);
