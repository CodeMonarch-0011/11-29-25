import "../../styles/home.css";
import { ContactContextFunction } from "../../context/contact.jsx";

export function LookingAhead() {
  const { openContactPopup } = ContactContextFunction();

  return (
    <section className="looking-ahead">
      <span className="looking-ahead-hdr">Looking Ahead</span>

      <div>
        <span>James’ future expands into:</span>

        <ul>
          <li>Deeper modeling campaigns</li>
          <li>Global fitness brand collaborations</li>
          <li>New workout programs & digital coaching</li>
          <li>Wellness podcasts</li>
          <li>Documentary-style fitness storytelling</li>
          <li>Leadership in men’s mental health advocacy</li>
        </ul>

        <span></span>
      </div>

      <div className="looking-ahead-txt">
        His next chapter is not about becoming bigger. It’s about becoming
        deeper.
      </div>
      <button onClick={openContactPopup}>Get in Touch</button>
    </section>
  );
}
