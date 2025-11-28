import "../../styles/home.css";
import image from "/images/1764353652134.webp";

export function Biography() {
  return (
    <section className="biography" id="about">
      <span className="biography-hdr">Biography</span>

      <div className="biography-txt">
        <div>
          James Lay was born in a quiet suburban town, raised in an environment
          that valued structure, resilience, and personal growth. His early life
          revolved around athletics — sprinting, calisthenics, and competitive
          sports — but he was never just chasing trophies. He was studying the
          body. <br />
          He grew up observing how physique, mindset, and lifestyle work
          together, long before he ever imagined stepping into the global
          fitness scene.
        </div>

        <div className="biography-txt-img">
          <img src={image} />
        </div>

        <div>
          <span>James’ childhood was shaped by:</span>
          <ul>
            <li>Long hours spent training on outdoor fields</li>
            <li>A natural curiosity about physical potential</li>
            <li>Learning self-discipline from mentors and coaches</li>
            <li>Balancing academics, sports, and personal challenges</li>
          </ul>
        </div>
        <div>
          He wasn’t born into fame — he was built by consistency. <br />
          As he grew, his athletic ability turned into something more: a vision.
          <br />A vision to become a model of physical excellence, wellness
          inspiration, and a guide for anyone seeking transformation.
        </div>
      </div>
    </section>
  );
}
