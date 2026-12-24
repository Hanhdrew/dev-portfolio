const btn = document.getElementById("nav-btn");
const nav = document.getElementById("nav-menu");

btn.addEventListener("click", () => {
  nav.classList.toggle("open");
});

function setupEmailJS() {
  emailjs.init("1bkOTscosxtKZemWs");

  const form = document.getElementById("contact-form");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      emailjs
        .sendForm("service_h8k2sjj", "template_cpdyblo", form)
        .then(() => {
          alert("Message sent successfully!");
        })
        .catch((error) => {
          console.error("EmailJS error:", error);
          alert("Failed to send message. Please try again.");
        });
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setupEmailJS();
});

function setupEffects() {
  const videoCards = document.querySelectorAll(".project-card-wrapper");

  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.5,
  };

  const observerCallback = (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      } else {
        entry.target.style.opacity = "0";
        entry.target.style.transform = "translateY(20px)";
      }
    });
  };

  const observer = new IntersectionObserver(observerCallback, observerOptions);

  videoCards.forEach((card) => {
    observer.observe(card);
  });

  const videoCardContents = document.querySelectorAll(".project-card");

  videoCardContents.forEach((card) => {
    let touchTimeout;

    card.addEventListener("touchstart", () => {
      touchTimeout = setTimeout(() => {
        card.classList.add("touch-active");
      }, 100);
    });

    card.addEventListener("touchend", () => {
      clearTimeout(touchTimeout);
      card.classList.remove("touch-active");
    });

    card.addEventListener("touchmove", () => {
      clearTimeout(touchTimeout);
      card.classList.remove("touch-active");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupEffects();
});
