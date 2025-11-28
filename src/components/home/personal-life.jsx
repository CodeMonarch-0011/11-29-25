import "../../styles/home.css";
// import { ContactContextFunction } from "../../context/contact.jsx";
// import image from "/images/img-8.webp";

export function PersonalLife() {
  // const { openContactPopup } = ContactContextFunction();

  return (
    <section className="personal-life" id="personal-life">
      <span className="personal-life-hdr">Personal Life & Interests</span>
      <div className="personal-life-txt">
        <span>
          Beyond the gym and cameras, James is grounded, introverted in spirit,
          and deeply connected to simplicity.
        </span>

        <div className="personal-life-text-mid">
          <div className="personal-life-list">
            <span>His personal passions include:</span>

            <ul>
              <li>Minimalist living</li>
              <li>Outdoor training and nature grounding</li>
              <li>Reading self-improvement and psychology</li>
              <li>Meditation and breathwork</li>
              <li>Plant-forward nutrition with athletic balance</li>
              <li>Dogs — especially large, loyal breeds</li>
              <li>Quiet moments away from social noise</li>
              <li>Creative photography and visual aesthetics</li>
            </ul>
          </div>

          {/* <div className="personal-life-img">
            <img src={image} />
          </div> */}
        </div>

        <span>
          James values privacy. He understands the world wants access, but he
          protects the pieces of himself that fuel his discipline.
        </span>

        {/* <button onClick={openContactPopup}>Get in Touch</button> */}
      </div>
    </section>
  );
}
