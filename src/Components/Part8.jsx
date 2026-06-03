import Bread1 from "../assets/Bread1.jpg";
export function Part8() {
  const products = [
    {
      image: Bread1,
      title: "Breads",
      desc: "Sample text. Click to select the text box. Click again or double click to start editing the text.",
    },
    {
      image: Bread1,
      title: "Cookies",
      desc: "Sample text. Click to select the text box. Click again or double click to start editing the text.",
    },
    {
      image: Bread1,
      title: "Pastries",
      desc: "Sample text. Click to select the text box. Click again or double click to start editing the text.",
    },
  ];

  return (
    <section className="Part8">
      <div className="products-grid">
        {products.map((item, index) => (
          <div className="product-card" key={index}>
            <img src={item.image} alt={item.title} />

            <h2>{item.title}</h2>

            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}