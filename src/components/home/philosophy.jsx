import "../../styles/home.css";
import image from "/images/1764353652186.webp";

export function Philosophy() {
  return (
    <section className="philosophy" id="philosophy">
      <span className="philosophy-hdr">Philosophy</span>

      <div className="philosophy-main">
        <div className="philosophy-list">
          <span>
            <em>“Earn your strength. Protect your peace.”</em>
          </span>

          <div>
            <span>James stands for:</span>
            <ul>
              <li>Discipline with compassion</li>
              <li>Growth without ego</li>
              <li>Strength with softness</li>
              <li>Ambition without burnout</li>
              <li>Health as a lifestyle, not a phase</li>
            </ul>
          </div>

          <span>
            His presence is a reminder that anyone can build their body — but
            only a few build their character.
          </span>
        </div>
        <div className="philosophy-img">
          <img src={image} />
        </div>
      </div>
    </section>
  );
}
