const skills = [
  { image: "image", skill: "skill" },
  { image: "image", skill: "skill" },
  { image: "image", skill: "skill" },
];

const textArea = "string of words";

export function AboutMe() {
  return (
    <section className="about-me-section">
      <div className="bullet-container">
        {skills.map((i) => {
          return (
            <div key={i.skill} className="bullet-wrapper">
              <img src={i.image} alt={i.skill} />
              <p>{i.skill}</p>
            </div>
          );
        })}
      </div>
      <div className="about-me-container">
        <h3>About me</h3>
        <p>{textArea}</p>
      </div>
    </section>
  );
}

{
  /* <section class="about-me-section">
  <div class="bullet-container">
    <div class="bullet-wrapper">
      <i class="fa-solid fa-computer"></i>
      <p>Website Development</p>
    </div>
    <div class="bullet-wrapper">
      <i class="fa-solid fa-mobile-screen"></i>
      <p>App Development</p>
    </div>
    <div class="bullet-wrapper">
      <i class="fa-solid fa-server"></i>
      <p>Website Hosting</p>
    </div>
  </div>
  <div class="about-me-container">
    <h3>About me</h3>
    <p>
      After serving in the Marine Corps, I sought new challenges that would
      would push me beyond my comfort zone. With no prior experience in coding,
      I took a leap of faith and enrolled in a coding bootcamp. There, I
      immersed myself in Frontend Web Development, and my passion for learning
      propelled me to become a Fullstack Web Developer. Today, I leverage the
      discipline and resilience during my military service to build robust,
      user-centric web applications and continue growing not only as a Web
      Developer, but to push the boundaries of new fulfilling experiences.
    </p>
  </div>
</section>; */
}
