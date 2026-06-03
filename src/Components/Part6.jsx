import Bread1 from "../assets/Bread1.jpg";

export function Part6() {
  const items = [
    {
      img: Bread1,
      title: "CROISSANT",
    },
    {
      img: Bread1,
      title: "BROWNIES",
    },
    {
      img: Bread1,
      title: "CINNAMON BUN",
    },
    {
      img: Bread1,
      title: "TURKISH BAGELS",
    },
    {
      img: Bread1,
      title: "DONUTS",
    },
    {
      img: Bread1,
      title: "PIES",
    },
    {
      img: Bread1,
      title: "PUFF PASTRY",
    },
    {
      img: Bread1,
      title: "COOKIES",
    },
  ];

  return (
    <section className="Part6">
      <h1>Brownies, Pastries, etc</h1>

      <div className="pastries-grid">
        {items.map((item, index) => (
          <div className="pastry-card" key={index}>
            <img src={item.img} alt={item.title} />

            <h2>{item.title}</h2>

            <p>
              Sample text. Click to select the text box.
              Click again or double click to start editing
              the text.
            </p>

            <a href="/">more</a>
          </div>
        ))}
      </div>
    </section>
  );
}