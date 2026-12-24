export function Hero() {
  const firstName = "Andrew";
  const image = "image";

  return (
    <section className="hero-section">
      <div className="hero-header">
        <p>Hello</p>
        <p>My name is</p>
        <p>{firstName}</p>
        <h2>Fullstack Web Developer</h2>
      </div>
      <div className="hero-btn-wrapper">
        <a href="">Contact Now</a>
        <a href="">My resume</a>
      </div>
      <div className="hero-footer">
        <div className="img-wrapper">
          <img src={image} alt="" />
        </div>
      </div>
    </section>
  );
}
