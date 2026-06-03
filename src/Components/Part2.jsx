import bread1 from "../assets/bread1.jpg";
import bread2 from "../assets/bread2.jpg";
import bread3 from "../assets/bread3.jpg";
import bread4 from "../assets/bread4.jpg";

export function Part2() {
  return (
    <section className="Part2">
      <h1>Our Bread</h1>

      <p className="subtitle">
        A values-driven bakery
      </p>

      <div className="bread-gallery">
        <img src={bread1} alt="Bread 1" />
        <img src={bread2} alt="Bread 2" />
        <img src={bread3} alt="Bread 3" />
        <img src={bread4} alt="Bread 4" />
      </div>
    </section>
  );
}