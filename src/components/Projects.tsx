const projectData = [
  {
    title: "title",
    techStack: ["item1", "item2", "item3"],
    description: "description of project",
    link: "link",
    icon: "icon",
  },
  {
    title: "title",
    techStack: ["item1", "item2", "item3"],
    description: "description of project",
    link: "link",
    icon: "icon",
  },
  {
    title: "title",
    techStack: ["item1", "item2", "item3"],
    description: "description of project",
    link: "link",
    icon: "icon",
  },
  {
    title: "title",
    techStack: ["item1", "item2", "item3"],
    description: "description of project",
    link: "link",
    icon: "icon",
  },
  {
    title: "title",
    techStack: ["item1", "item2", "item3"],
    description: "description of project",
    link: "link",
    icon: "icon",
  },
];

export function Projects() {
  return (
    <section className="projects-section">
      <h4>Featured Projects</h4>
      <div className="projects-container">
        {projectData.map((i) => {
          return (
            <div className="project-card-wrapper">
              <div className="project-card"></div>
              <div className="project-card">
                <h5>{i.title}</h5>
                <div className="cardwrapper">
                  {i.techStack.map((s) => {
                    return <span>{s}</span>;
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

{
  /* <section class="projects-section">
  <h4>Featured Projects</h4>

  <div class="project-container">
    <div class="project-card-wrapper">
      <div class="project-card project-card-one"></div>
      <div class="project-card">
        <h5>Developer Site and Portfolio</h5>
        <div class="card-wrapper">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>Another</span>
        </div>
        <p>
          A personal project showcasing the full range of skills required to
          publish and maintain a functional website. Features both front-end and
          back-end integration, with the flexibility to adapt and implement
          project needs on the fly.
        </p>
        <div class="card-wrapper">
          <a href="" class="anchor-style">
            Repository<i class="fa-solid fa-arrow-up-right-from-square"></i>
          </a>
        </div>
      </div>
    </div>

    <div class="project-card-wrapper">
      <div class="project-card project-card-two"></div>
      <div class="project-card">
        <h5>Command Line Application</h5>
        <div class="card-wrapper">
          <span>Node.js</span>
          <span>Javascript</span>
        </div>
        <p>
          A clean, responsive website built with HTML and CSS, leveraging
          Flexbox for precise layout control across all devices. Designed to
          adapt seamlessly from mobile to desktop while maintaining a polished,
          user-friendly interface.
        </p>
        <div class="card-wrapper">
          <a href="" class="anchor-style">
            Repository<i class="fa-solid fa-arrow-up-right-from-square"></i>
          </a>
        </div>
      </div>
    </div>

    <div class="project-card-wrapper">
      <div class="project-card project-card-three"></div>
      <div class="project-card">
        <h5>Social Media Landing Page - Frontend</h5>
        <div class="card-wrapper">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
        </div>
        <p>
          Another personal project and a versatile, responsive social media
          landing page built with strong front-end fundamentals. Utilizes
          JavaScript for interactive elements and dynamic content, delivering a
          smooth and engaging user experience across all devices.
        </p>
        <div class="card-wrapper">
          <a href="" class="anchor-style">
            Repository<i class="fa-solid fa-arrow-up-right-from-square"></i>
          </a>
        </div>
      </div>
    </div>

    <div class="project-card-wrapper">
      <div class="project-card project-card-four"></div>
      <div class="project-card">
        <h5>Mood Journal API - Fullstack</h5>
        <div class="card-wrapper">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>SQL</span>
          <span>Node.js</span>
        </div>
        <p>
          A full-stack mood tracking app where users can log their daily mood
          through a gradient-based selector and review entries in a calendar
          view. Built with HTML, CSS, JavaScript, and SQL, the backend securely
          stores mood entries with timestamps, while bonus features like mood
          graphs and weekly summaries provide insightful trends over time.
        </p>
        <div class="card-wrapper">
          <a href="" class="anchor-style">
            Repository<i class="fa-solid fa-arrow-up-right-from-square"></i>
          </a>
        </div>
      </div>
    </div>

    <div class="project-card-wrapper">
      <div class="project-card project-card-five"></div>
      <div class="project-card">
        <h5>Login Register Page with User & Admin - Fullstack</h5>
        <div class="card-wrapper">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>Another</span>
        </div>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Qui
          voluptatibus perspiciatis consequatur ullam odit ea laborum, quia
          minima, animi perferendis adipisci id facere vitae? Placeat dolore
          ipsam corrupti eligendi quidem?
        </p>
        <div class="card-wrapper">
          <a href="" class="anchor-style">
            Repository<i class="fa-solid fa-arrow-up-right-from-square"></i>
          </a>
        </div>
      </div>
    </div>

    <div class="project-card-wrapper">
      <div class="project-card project-card-six"></div>
      <div class="project-card">
        <h5>Title here</h5>
        <div class="card-wrapper">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>Another</span>
        </div>
        <p>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Laboriosam
          eaque ipsa sed nisi expedita id rem quos consequuntur deserunt. Magnam
          iusto illum eos laborum obcaecati voluptatum, repellat ex dolorum
          pariatur!
        </p>
        <div class="card-wrapper">
          <a href="" class="anchor-style">
            Repository<i class="fa-solid fa-arrow-up-right-from-square"></i>
          </a>
        </div>
      </div>
    </div>
  </div>
  <a href="./pages/projects.html">View All</a>
</section>; */
}
