import "../../styles/home.css";
import image from "/images/1764353652049.webp";

export function Rise() {
  return (
    <section className="rise">
      <span className="rise-hdr">Becoming a Fitness Icon</span>
      <div className="rise-main">
        <div className="rise-txt">
          James Lay’s rise came at a time when the world was shifting toward
          authenticity, natural physique building, and sustainable fitness
          routines. Social platforms were evolving. People wanted real results,
          real discipline, and real humans — not filters or gimmicks. <br />
          James arrived at the perfect moment. <br />
          What made him stand out wasn’t just the body. It was the precision.
          <div>
            <span>
              He trained like an artist sculpting his own masterpiece, combining
            </span>

            <ul>
              <li>Aesthetic bodybuilding</li>
              <li>Athletic strength training</li>
              <li>High-intensity routines</li>
              <li>Flexibility, mobility, and recovery discipline</li>
              <li>Mental conditioning</li>
            </ul>
          </div>
        </div>

        <div className="rise-main-img">
          <img src={image} />
        </div>
      </div>

      <div className="rise-main-extra">
        His content resonated globally because it was raw, honest, accessible,
        and deeply motivating. <br />
        Soon, his physique and presence caught the attention of modeling
        agencies, fitness brands, and lifestyle companies. James became the face
        of campaigns that valued authenticity, strength, and modern masculinity.{" "}
        <br />
        He didn’t just rise — he influenced a generation
      </div>
    </section>
  );
}
