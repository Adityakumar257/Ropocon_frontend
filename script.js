const loading = document.querySelector(".loading-screen");
if (loading) {
  const hideLoading = () => setTimeout(() => loading.classList.add("loaded"), 350);
  if (document.readyState === "complete") hideLoading();
  else window.addEventListener("load", hideLoading, { once:true });
  setTimeout(() => loading.classList.add("loaded"), 1200);
}

const footer = document.querySelector(".site-footer");
if (footer) {
  footer.className = "ropeway-footer";
  footer.innerHTML = `
    <div class="ropeway-stage" aria-label="Animated ropeway cable with moving cabins">
      <div class="ropeway-cable"></div>
      <div class="ropeway-cable-shadow"></div>
      <div class="ropeway-tower one"></div>
      <div class="ropeway-tower two"></div>
      <div class="ropeway-cabin-track">
        <span class="ropeway-cabin"><i></i></span>
        <span class="ropeway-cabin"><i></i></span>
        <span class="ropeway-cabin"><i></i></span>
        <span class="ropeway-cabin"><i></i></span>
      </div>
    </div>
    <div class="container ropeway-footer-grid">
      <div>
        <a class="footer-logo" href="index.html" aria-label="Ropecon Mobility home">
          <img src="assets/ropecon-logo.png" alt="Ropecon Mobility">
          <span><strong>ROPECON</strong><small>MOBILITY</small></span>
        </a>
        <p>From Ropeways Concept to Connectivity<br>Integrated Engineering, Construction &amp; Asset Management Services</p>
      </div>
      <div>
        <h3>Explore</h3>
        <nav class="footer-nav" aria-label="Footer navigation">
          <a href="index.html">Home</a><a href="about.html">About</a><a href="services.html">Services</a>
          <a href="lifecycle.html">Lifecycle</a><a href="projects.html">Sectors</a><a href="compliance.html">Compliance</a>
          <a href="contact.html">Contact</a><a href="manufacturing.html">Manufacturing &amp; Equipment</a><a href="careers.html">Careers</a>
          <a href="privacy.html">Privacy Policy</a><a href="terms.html">Terms of Use</a>
          <a href="company-profile.pdf" download>Download company profile (PDF)</a>
        </nav>
      </div>
      <div>
        <h3>Head office</h3>
        <address>Head Office &amp; Manufacturing Facility:<br>3/20, Site-2, Loni Road Industrial Area,<br>Mohan Nagar, Ghaziabad, Uttar Pradesh 201007, India</address>
        <p><a href="tel:+919953760072">+91-99537-60072</a><br><a href="mailto:Ropecon.Mobility@gmail.com">Ropecon.Mobility@gmail.com</a></p>
      </div>
      <div>
        <h3>Start a conversation</h3>
        <div class="footer-contact">
          <a href="contact.html"><span>↗</span>Project enquiries</a>
          <a href="contact.html"><span>CIN</span>U71100UW2026PTC260274</a>
          <a href="contact.html"><span>GSTIN</span>09AAQCR4573C1Z1</a>
          <a href="contact.html"><span>Udyam</span>UDYAM-UP-29-0267690 (Micro)</a>
        </div>
      </div>
    </div>
    <div class="container footer-bottom">
      <span>© 2026 ROPECON MOBILITY PRIVATE LIMITED. All rights reserved.</span>
      <a href="contact.html">Let’s build the connection ↗</a>
    </div>`;
  document.querySelectorAll(".year").forEach(el => el.textContent = new Date().getFullYear());

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "ROPECON MOBILITY PRIVATE LIMITED",
    "legalName": "ROPECON MOBILITY PRIVATE LIMITED",
    "url": "https://repoconfrontend.vercel.app/",
    "logo": "https://repoconfrontend.vercel.app/assets/ropecon-logo.png",
    "slogan": "From Ropeways Concept to Connectivity",
    "telephone": "+91-99537-60072",
    "email": "Ropecon.Mobility@gmail.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Head Office & Manufacturing Facility: 3/20, Site-2, Loni Road Industrial Area, Mohan Nagar",
      "addressLocality": "Ghaziabad",
      "addressRegion": "Uttar Pradesh",
      "postalCode": "201007",
      "addressCountry": "IN"
    }
  };
  const schemaScript = document.createElement("script");
  schemaScript.type = "application/ld+json";
  schemaScript.textContent = JSON.stringify(organizationSchema);
  document.head.appendChild(schemaScript);

  const serviceSelect = document.querySelector('#enquiry-form select[name="service"]');
  if (serviceSelect) {
    const requestedService = new URLSearchParams(location.search).get("service");
    if (requestedService) {
      [...serviceSelect.options].forEach(option => {
        if (decodeURIComponent(requestedService).toLowerCase() === option.textContent.trim().toLowerCase()) {
          serviceSelect.value = option.value;
        }
      });
    }
  }

  const enquiryForm = document.querySelector("#enquiry-form");
  if (enquiryForm) {
    enquiryForm.addEventListener("submit", async event => {
      event.preventDefault();
      if (!enquiryForm.reportValidity()) return;
      const status = enquiryForm.querySelector(".form-status");
      const submitButton = enquiryForm.querySelector('button[type="submit"]');
      submitButton.disabled = true;
      status.textContent = "Sending your enquiry...";
      const formData = new FormData(enquiryForm);
      const payload = Object.fromEntries(formData.entries());
      payload.consent = formData.get("consent") === "on";
      const file = formData.get("attachment");
      if (file && file.size) {
        if (file.size > 5 * 1024 * 1024) {
          status.textContent = "Please attach a file smaller than 5 MB.";
          submitButton.disabled = false;
          return;
        }
        payload.attachment = {
          name: file.name,
          type: file.type,
          size: file.size,
          base64: await new Promise((resolve,reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result.split(",")[1]);
            reader.onerror = reject;
            reader.readAsDataURL(file);
          })
        };
      }
      try {
        const response = await fetch("/api/enquiry", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        if (!response.ok) throw new Error("Submission could not be saved");
        const subject = encodeURIComponent(`Website enquiry - ${payload.service || "Ropeway enquiry"}`);
        const body = encodeURIComponent([
          `Name: ${payload.name}`,
          `Organisation: ${payload.organisation || "-"}`,
          `Designation: ${payload.designation || "-"}`,
          `Email: ${payload.email}`,
          `Phone: ${payload.phone}`,
          `Country: ${payload.country}`,
          `Service: ${payload.service}`,
          `Project location: ${payload.location || "-"}`,
          `Project stage: ${payload.stage}`,
          "",
          payload.message || ""
        ].join("\n"));
        status.textContent = "Thank you. Your enquiry has been received.";
        enquiryForm.reset();
        if (file && file.size) status.textContent += " The attachment will be included in the email client.";
        window.setTimeout(() => {
          window.location.href = `mailto:Ropecon.Mobility@gmail.com?subject=${subject}&body=${body}`;
        }, 700);
      } catch (error) {
        status.textContent = "We could not send the enquiry. Please email Ropecon.Mobility@gmail.com or call +91-99537-60072.";
      } finally {
        submitButton.disabled = false;
      }
    });
  }
}

const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".main-nav");
menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  document.body.classList.toggle("menu-open", open);
  menuButton.querySelector("span").textContent = open ? "CLOSE" : "MENU";
  menuButton.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
});
nav?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => link.classList.add("is-selected"));
});
document.querySelectorAll(".video-pause").forEach(button => {
  const video = button.parentElement.querySelector("video");
  if (!video) return;
  button.addEventListener("click", () => {
    if (video.paused) {
      video.play().catch(() => {});
      button.textContent = "Pause";
      button.setAttribute("aria-label", "Pause background video");
    } else {
      video.pause();
      button.textContent = "Play";
      button.setAttribute("aria-label", "Play background video");
    }
  });
});
document.querySelectorAll(".year").forEach(el => el.textContent = new Date().getFullYear());

const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealItems = [...document.querySelectorAll(".reveal")];
const isHomePage = document.body.dataset.page === "home";
if (!prefersReduced && "IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((element, index) => {
    element.classList.add("reveal-pending");
    element.classList.toggle("reveal-from-right", index % 2 === 1);
    if (isHomePage && !element.querySelector("img, video")) element.classList.add("text-reveal");
    revealObserver.observe(element);
  });
} else {
  revealItems.forEach(element => element.classList.add("visible"));
}

const progress = document.querySelector(".scroll-progress");
const header = document.querySelector(".site-header");
let scrollFrame = 0;
function updateMotion() {
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  if (progress) progress.style.width = `${docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0}%`;
  header?.classList.toggle("scrolled", window.scrollY > 120);
  scrollFrame = 0;
}
window.addEventListener("scroll", () => {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateMotion);
}, { passive:true });
updateMotion();

if (!prefersReduced && "IntersectionObserver" in window) {
  const videoObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const video = entry.target;
      if (entry.isIntersecting) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, { rootMargin: "150px 0px", threshold: 0.08 });
  document.querySelectorAll("video").forEach(video => videoObserver.observe(video));
}
