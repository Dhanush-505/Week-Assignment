

import Bread1 from "../assets/Bread1.jpg";


export  function Part9() {
  return (
    <section className="bakery-info" id="Part9">
      <div className="top-bg"></div>
      <div className="info-container">
        <div className="category-grid">
          <div className="category-card">
            <img src={Bread1} alt="Breads" />
            <h3>Breads</h3>
            <p>
              Freshly baked artisan breads made with premium ingredients every
              day.
            </p>
          </div>

          <div className="category-card">
            <img src={Bread1} alt="Cookies" />
            <h3>Cookies</h3>
            <p>
              Delicious homemade cookies prepared fresh for every customer.
            </p>
          </div>

          <div className="category-card">
            <img src={Bread1} alt="Pastries" />
            <h3>Pastries</h3>
            <p>
              Sweet and savory pastries crafted by our expert bakers.
            </p>
          </div>
        </div>

        <div className="bottom-content">
          <div className="newsletter">
            <h3>Sign up for the newsletter</h3>

            <p>
              Want to be the first to read our news? Subscribe to the newsletter
              to keep abreast of all events.
            </p>

            <div className="subscribe-box">
              <input
                type="email"
                placeholder="Enter a valid email address"
              />
              <button>SUBMIT</button>
            </div>

            <div className="social-icons">
              <i className="fa-brands fa-facebook-f"></i>
              <i className="fa-brands fa-twitter"></i>
              <i className="fa-brands fa-instagram"></i>
              <i className="fa-brands fa-linkedin-in"></i>
              <i className="fa-brands fa-pinterest-p"></i>
            </div>
          </div>

          <div className="location">
            <h3>Hours & Location</h3>

            <p>14 E 12th St,</p>
            <p>New York, NY 10007</p>
            <p>(123) 456-2253</p>

            <p className="timing">
              Monday - Sunday
              <br />
              7:00am - 8:00pm
            </p>

            <span className="credit">
              Image from <a href="#">Pinterest</a>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}