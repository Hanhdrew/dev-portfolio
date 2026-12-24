export function Carousel() {
  return (
    <>
      <section className="carousel-section">
        <CarouselText />
        <CarouselIcons />
      </section>
      ;
    </>
  );
}

function CarouselText() {
  const text = ["HTML5", "CSS", "Javascript", "Typescript", "SQL", "REACT"];
  return (
    <div className="carousel-text-container">
      <div className="carousel-text">
        {text.map((item) => {
          return <p key={item}>{item}</p>;
        })}
      </div>
    </div>
  );
}

function CarouselIcons() {
  const icons = ["item", "item", "item"];
  return (
    <div className="carousel-icons-container">
      <div className="carousel-icons">
        {icons.map((item) => {
          return (
            <div key={item} className="icon-wrapper">
              <img src={item} alt="" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
