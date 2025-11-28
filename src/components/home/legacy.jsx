import "../../styles/home.css";
import image from "/images/1764353652161.webp";

export function Legacy() {
  return (
    <section className="legacy" id="legacy">
      <span className="legacy-hdr">Cultural Impact & Legacy</span>

      <div className="legacy-main">
        <div className="legacy-main-txt">
          <span></span>

          <div>
            <span>James Lay’s influence continues to shape:</span>

            <ul>
              <li>Modern fitness standards</li>
              <li>The aesthetics of natural bodybuilding</li>
              <li>The rise of authentic fitness models</li>
              <li>New generations of men focused on wellness</li>
              <li>The blending of athleticism with artistic expression</li>
              <li>Fitness content built on truth, not trends</li>
            </ul>
          </div>

          <span>
            He represents a new era of fitness culture — one rooted in
            sustainability, authenticity, and emotional intelligence. <br />
            He didn’t chase viral moments. <br />
            He built lasting value.
          </span>
        </div>

        <div className="legacy-img">
          <img src={image} />
        </div>
      </div>
    </section>
  );
}
