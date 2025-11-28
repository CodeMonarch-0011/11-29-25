import "../../styles/home.css";
import image from "/images/1764353652105.webp";
// import { ContactContextFunction } from "../../context/contact.jsx";

export function Banner() {
  // const { openContactPopup } = ContactContextFunction();

  return (
    <section className="banner" id="home">
      <div className="banner-text">
        <span>Welcome to the World of James Lay</span>
        <span>
          James Lay is a fitness athlete, model, body-transformation strategist,
          and modern wellness figure whose presence has redefined how
          masculinity, discipline, and health are represented in today’s
          culture. His journey blends athletic precision with artistic
          expression — creating an identity that is both visually powerful and
          deeply human. <br />
          He stands at the intersection of physical mastery and mindful living.
          Where discipline becomes lifestyle, and lifestyle becomes influence.
          James represents a rare combination of magnetic confidence, grounded
          humility, and relentless self-improvement. Whether he’s in the gym, in
          front of the camera, or sharing his philosophy with an audience, James
          embodies a simple truth: <br />
          Strength is more than muscle. <br />
          Strength is character
        </span>

        {/* <button onClick={openContactPopup}>Get in Touch</button> */}
      </div>

      <div className="banner-img">
        <img src={image} />
      </div>
    </section>
  );
}
