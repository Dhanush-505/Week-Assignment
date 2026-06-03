export function Part7() {
  const testimonials = [
    {
      name: "STELLA LARSON",
      text: "Sample text. Click to select the text box. Click again or double click to start editing the text.",
    },
    {
      name: "NICK JHONSON",
      text: "Sample text. Click to select the text box. Click again or double click to start editing the text.",
    },
    {
      name: "OLGA IVANOVA",
      text: "Sample text. Click to select the text box. Click again or double click to start editing the text.",
    },
    {
      name: "PAUL HUDSON",
      text: "Sample text. Click to select the text box. Click again or double click to start editing the text.",
    },
    {
      name: "CASH HUDSON",
      text: "Sample text. Click to select the text box. Click again or double click to start editing the text.",
    },
    {
      name: "MIKE PERRY",
      text: "Sample text. Click to select the text box. Click again or double click to start editing the text.",
    },
  ];

  return (
    <section className="Part7">
      <h1>Testimonials</h1>

      <div className="testimonial-grid">
        {testimonials.map((item, index) => (
          <div className="testimonial-card" key={index}>
            <div className="quote">❞</div>

            <p>{item.text}</p>

            <h3>{item.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}