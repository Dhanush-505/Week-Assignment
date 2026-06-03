import BreadIcon from "../assets/Bread.png";
import GreatValueIcon from "../assets/Great.png";
import InstitutionIcon from "../assets/Institute.png";
import DeliveryIcon from "../assets/Delivery.png";
import OrderIcon from "../assets/Order.png";

export function Part1() {
  const features = [
    {
      img: BreadIcon,
      title: "Baked Fresh Daily",
      desc: "Freshly baked bread and pastries made every morning with simple ingredients and rich bakery flavor.",
    },
    {
      img: GreatValueIcon,
      title: "Great Value",
      desc: "Competitive pricing and generous portions help you serve more customers without sacrificing quality.",
    },
    {
      img: InstitutionIcon,
      title: "Institutions",
      desc: "Reliable bulk orders for schools, offices, hotels, and event venues delivered on time every day.",
    },
    {
      img: DeliveryIcon,
      title: "Delivery To Your Door",
      desc: "Fast, friendly delivery for bakery staples and fresh treats right to your doorstep.",
    },
    {
      img: OrderIcon,
      title: "No Order Too Large",
      desc: "From small family orders to large wholesale runs, we handle every order with care.",
    },
  ];

  return (
    <section className="Part1">
      <h1>
        We bake fresh, handmade bread, pastries
        <br />
        and cakes every day
      </h1>

      <div className="features-container">
        {features.map((item, index) => (
          <div className="feature-card" key={index}>
            <div className="feature-icon">
              <img src={item.img} alt={item.title} />
            </div>

            <h3>{item.title}</h3>

            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}