
import Bread1 from "../assets/Bread1.jpg"; // add your image

export function Part5() {
  return (
    <section className="Part5">

      <div className="bread-image">
        <img src={Bread1} alt="Bread" />
      </div>

      <div className="bread-content">
        <h4>Fresh baked breads</h4>

        <h1>
          Baked fresh daily by
          <br />
          bakers with passion
        </h1>

        <p>
          Article evident arrived express highest men did boy.
          Mistress sensible entirely am so. Quick can manor smart
          money hopes worth too. Comfort produce husband boy her
          had hearing. Law others theirs passed but wishes. You
          day real less till dear read.
        </p>

        <div className="bread-points">
          <p>✔ Tasty, fresh bread baked daily</p>
          <p>✔ We bake real, clean-label bread</p>
        </div>

        <button>VIEW PRODUCTS</button>
        <p>Image from <a href="#">Pinterest</a></p>
      </div>

    </section>
  );
}