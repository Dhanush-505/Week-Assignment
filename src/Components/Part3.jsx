import Baker1 from "../assets/Baker1.jpg";
export function Part3() {
  return (
    <section className="Part3">
      <div className="about-content">

        <div className="about-left">
          <h1>About Bakery</h1>

          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
            enim ad minim veniam, quis nostrud exercitation ullamco laboris
            nisi ut aliquip ex ea commodo consequat.
          </p>

          <div className="about-grid">
            <div className="item">Our People</div>
            <div className="item">Our Values</div>

            <div className="item">Our History</div>
            <div className="item">Our Culture</div>

            <div className="item">Ingredients</div>
            <div className="item">Our Bakery</div>
          </div>
        </div>

        <div className="about-right">
          <img src={Baker1} alt="Baker" />
        </div>

      </div>
    </section>
  );
}