
import React, { useEffect, useState } from "react";

const photos = {
  design: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=900",
  website: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900",
  branding: "https://images.unsplash.com/photo-1634942536790-2533f4b4e2b5?w=900",
  workspace: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200",
  creative: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=1000",
};

const pageLogos = {
  home: "/logos/logo.png",
  services: "/logos/novaweb-beige.png",
  projects: "/logos/novaweb-coral.png",
  fees: "/logos/novaweb-light.jpg",
  about: "/logos/novaweb-beige.png",
  contact: "/logos/logo.png",
};

function Logo({ page = "home" }) {
  return (
    <a href="#/home" className="brand">
      <img
        src={pageLogos[page] || pageLogos.home}
        alt="NovaWeb Logo"
        className="logo"
      />
    </a>
  );
}


function Button({ children, to = "#/contact", secondary = false }) {
  return (
    <a className={`button ${secondary ? "button-secondary" : ""}`} href={to}>
      {children}
    </a>
  );
}

function Tag({ children }) {
  return <span className="section-tag">{children}</span>;
}

function Header({ page }) {
  const [open, setOpen] = useState(false);

  const links = [
  ["Home", "home"],
  ["Services", "services"],
  ["Projects", "projects"],
  ["Fees", "fees"],
  ["About", "about"],
];

  return (
    <header className="header">
      <Logo page={page} />

      <button
        className="menu-button"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        {open ? "✕" : "☰"}
      </button>

      <nav className={open ? "navigation navigation-open" : "navigation"}>
        {links.map(([label, route]) => (
          <a
            key={route}
            href={`#/${route}`}
            className={page === route ? "nav-active" : ""}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}

        <a
          href="#/contact"
          className="nav-cta"
          onClick={() => setOpen(false)}
        >
          Let's Talk
        </a>
      </nav>
    </header>
  );
}

function Footer({ page }) {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <Logo page={page} />
        </div>
        <a href="#/contact" className="footer-contact">
          Have a project in mind? Let's talk.
        </a>
      </div>

      <div className="footer-bottom">
        <span>© 2026 NovaWeb. All rights reserved.</span>
        <span>Made with creativity. ✳</span>
      </div>
    </footer>
  );
}

function ProjectCard({ image, name, category, number }) {
  return (
    <article className="project-card">
      <div className="project-image">
        <img src={image} alt={name} loading="lazy" />
        <span className="project-number">{number}</span>
      </div>

      <div className="project-info">
        <div>
          <h3>{name}</h3>
          <p>{category}</p>
        </div>
        <span className="project-symbol">✳</span>
      </div>
    </article>
  );
}
function ProjectVideo({ video, name, category, number }) {
  const [error, setError] = useState(false);

  return (
    <article className="project-card">
      <div className="project-image">

        {error && (
          <div className="video-loading">
            Video could not be loaded. Please check the file path.
          </div>
        )}

        <video
          controls
          playsInline
          preload="metadata"
          onError={() => setError(true)}
          onLoadedMetadata={() => setError(false)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            borderRadius: "12px",
          }}
        >
          <source src={video} type="video/mp4" />
          Your browser does not support video playback.
        </video>

        <span className="project-number">{number}</span>

      </div>

      <div className="project-info">
        <div>
          <h3>{name}</h3>
          <p>{category}</p>
        </div>
        <span className="project-symbol">✳</span>
      </div>
    </article>
  );
}

function Home() {
  return (
    <>
      <section className="hero page-width reveal">
         
        <div className="hero-content">
          <Tag>YOUR CREATIVE DIGITAL PARTNER</Tag>

          <h1>
            Ideas that
            <br />
            deserve to
            <br />
            <span className="gradient-text">stand out.</span>
          </h1>

          <p>
            We create beautiful digital experiences, memorable brands and
            websites that make an impact.
          </p>

          <div className="hero-actions">
            <Button>Start a project</Button>
            <Button to="#/projects" secondary>
              Explore work
            </Button>
          </div>

          <div className="hero-caption">
            <span className="caption-dot"></span>
            Ideas • Innovation • Impact
          </div>
        </div>

        <div className="hero-visual">
          <img src="hero.png" />

          <div className="hero-floating-card">
            <span className="floating-icon">✳</span>
            <div>
              <strong>Think. Create. Inspire.</strong>
              <small>Welcome to NovaWeb</small>
            </div>
          </div>

          <div className="hero-orbit"></div>
        </div>
      </section>

      <section className="section page-width reveal" >
        <div className="section-heading">
          <div>
           <span className="section-tag what-we-do-tag">
  WHAT WE DO
</span>
            <h2>
              We make digital
              <br />
              <span className="text">feel different.</span>
            </h2>
          </div>
          <a href="#/services" className="text-link">
            Discover services
          </a>
        </div>

        <div className="service-preview-grid">
      <a
  href="#/services"
  className=" webdev-card"
>
  <div className="webdev-overlay">
    <h3>Web Development</h3>
    <p>Beautiful websites. Thoughtful experiences.</p>
  </div>
</a>

          <a href="#/services" className="design-card">
          <div className="webdev-overlay">
            <h3>UI / UX Design</h3>
            <p>Simple, intuitive and memorable interfaces.</p>
          </div>
          </a>

          <a href="#/services" className="brand-card">
            <div className="webdev-overlay">
            <h3>Brand Identity</h3>
            <p>Visual identities with personality.</p>
            </div>
          </a>
        </div>
      </section>

      <section className="section page-width reveal">
        <div className="section-heading">
          <div>
            <span className="section-tag creative-world-tag">
  OUR CREATIVE WORLD
</span>
            <h2>
              Work worth
              <br />
              <span className="text2">looking at.</span>
            </h2>
          </div>

          <a href="#/projects" className="text-link">
            View all projects
          </a>
        </div>

        <div className="projects-grid">
  <ProjectVideo
  video="/videos/project1.mp4"
    name="Yummy Food"
    category="Yummy food that touches your heart"
    number="01"
  />

  <ProjectVideo
    video="/videos/project2.mp4"
    name="Graceful Clothes"
     category="Graceful clothes that make you wear them again and again."
    number="02"
  />

  <ProjectVideo
    video="/videos/project3.png"
    name="Delicious Desserts"
     category="Delicious Deserts that make you visit again."
    number="03"
  />
</div>
        <p className="sample-note">
          These are sample projects created to showcase our creative design and development capabilities. They are not completed client projects. To learn more about our sample work, visit the Discover Projects section. For live previews, please contact us at 8930762800.

        </p>
      </section>

      <section className="know-banner page-width reveal">
        <div className="KNOW">
          <Tag>GET TO KNOW US</Tag>
          <h2>
            There's more
            <br />
            to <span className="gradient-text">NovaWeb.</span>
          </h2>
          <p>Discover our story, our approach and what inspires us.</p>
          <Button to="#/about">Know more</Button>
        </div>
      </section>

      <ContactPreview />
    </>
  );
}

function About() {
  return (
    <div className="inner-page page-width">
      <div className="inner-hero">
        <Tag>GET TO KNOW NOVAWEB</Tag>
        <h1>
          Creativity with
          <br />
          <span className="text">a purpose.</span>
        </h1>
        <p>
          We believe great digital experiences begin with great ideas.
          NovaWeb brings creativity and technology together to turn those
          ideas into something meaningful.
        </p>
      </div>

      <div className="about-photo">
        <img src="novaweb.png" alt="Creative design workspace" />
      </div>

      <section className="about-details">
        <div>
          <Tag>OUR STORY</Tag>
          <h2>Built around ideas.</h2>
        </div>
        <p>
          NovaWeb is a creative digital studio focused on helping ideas find
          their place in the digital world. We explore design, development
          and technology to create thoughtful experiences.
        </p>
      </section>

      <section className="values-grid">
        <div>
          <span>01</span>
          <h3>Creativity</h3>
          <p>We approach every idea with curiosity and imagination.</p>
        </div>
        <div>
          <span>02</span>
          <h3>Innovation</h3>
          <p>We explore better ways to bring ideas to life.</p>
        </div>
        <div>
          <span>03</span>
          <h3>Impact</h3>
          <p>We focus on experiences that have a purpose.</p>
        </div>
      </section>

      <section className="process-section">
        <Tag>OUR APPROACH</Tag>
        <h2>From idea to reality.</h2>

        <div className="process-list">
          {[
            [ "*","Discover", "Understanding your goals and vision."],
            [ "*","Design", "Creating the right visual direction."],
            [ "*","Develop", "Building your digital experience."],
            [ "*","Deliver", "Polishing and launching the final result."],
          ].map(([number, title, description]) => (
            <div className="process-row" key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>

      <ContactPreview />
    </div>
  );
}

function Services() {
  const list = [
    {
      title: "Website Development",
      number: "01",
      image: "webdev.jpeg",
      description:
        "Responsive, modern websites designed to make your digital presence memorable. The websites are made using AI and polishing is done by manual programming. These might include HTML, CSS, JS, React, node.js and other backend languages. Time and cost required to make a website varies from website to website. ",
    },
    {
      title: "UI / UX Design",
      number: "02",
      image: "design.jpg",
      description:
        "Intuitive layouts and thoughtful interfaces that put people first. Find extraordinary responsive designs according to you. These are created using AI thus highly custumizable. If you dont like a design for your web you can freely demand for another and a new design would be availbale to you in just a few hours even earlier than that. No charge is applied for such demands a few times.",
    },
    {
      title: "Brand Identity",
      number: "03",
      image:"brand.png",
      description:
        "Distinctive visual identities that communicate your brand's personality. Design and website would be as per required by the custumer maintaing brand value. You can demand to add or remove features as you want 3 times according to your needs.",
    },
     {
      title: "Hosting and Domain",
      number: "04",
      image:"hosting.jpg",
      description:
        "Hosting and domain are that services that nesseceraily charged. Our company uses various platforms for hosting and domain but if you want you can specify any platform where you want the hosting to be done. Domain is the suffix used after you wesite's name like .in or .com and these are charged seperately. For Hosting and domain two plans are currenly available. Click on fees to know more.",
    },
     {
      title: "SEO Ranking",
      number: "05",
      image:"seo.jpeg",
      description:
        "Want your website to be at top in google search you are at the right place. You would find SEO specialists in our team that would help your website to become easily discoverable and rank at top among all the related searches. This would help you busniess to gain a digital identity and you might get the benift of online orders.",
    },
  ];

  return (
    <div className="inner-page page-width">
      <div className="inner-hero">
        <span className="section-tag ">
  WHAT WE DO
</span>
        <h1>
          Good ideas.
          <br />
          <span className="text">Great execution.</span>
        </h1>
        <p>
          Creative services designed to help your brand grow in the digital
          world.
        </p>
      </div>

      <div className="detailed-services">
        {list.map((service) => (
          <article className="detailed-service" key={service.number}>
            <div className="detailed-service-image">
              <img src={service.image} alt={service.title} />
            </div>

            <div className="detailed-service-info">
              <span>{service.number}</span>
              <h2>{service.title}</h2>
              <p>{service.description}</p>
              <a href="#/contact" className="text-link">
                Discuss your project
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function Projects() {
  return (
    <div className="inner-page page-width">
      <div className="inner-hero">
        <Tag>THE PORTFOLIO</Tag>
        <h1>
          A little bit
          <br />
          <span className="text2">of everything.</span>
        </h1>
        <p>
          A collection of visual directions and creative inspiration.
          These projects were not sold and thus available for showcase.
        </p>
      </div>

      <div className="projects-grid projects-page-grid">
        <ProjectVideo
          video="/videos/project1.mp4"
          name="Yummy Food"
          category="This project costs about 2000 to 3000 only. The time taken to build this was approximately 3 hours. It had multiple features like menu, online delivery etc."
          number="01"
        />

        <ProjectVideo
          video="/videos/project2.mp4"
          name="Graceful Clothes"
          category="This project costs about 4000 to 5000 only. The time taken to bulid this was about 5 to 6 hours. It was decorated waith graceful transitions and animations."
          number="02"
        />

        <ProjectVideo
          video="/videos/project3.png"
          name="Delicious Deserts"
          category="This project costs about 1000 to 3000 only. It includes multipe order features and the time taken to build it was about 2 hours. Right now the vedio isnt available because of some temporary website issues we are working on it and soon a vedio would be available."
          number="03"
        />
      </div>
    </div>
  );
}

function Fees() {
  return (
    <div className="inner-page page-width fees-page">

      <div className="inner-hero">
        <Tag>TRANSPARENT PRICING</Tag>

        <h1>
          Great websites.
          <br />
          <span className="text">Clear pricing.</span>
        </h1>

        <p>
          Choose a payment plan that works for your project
          and your budget. These prices aren't fixed these might vary according to various type of websites and requirements of custumer.<b> Our  services are the most affordable and reasonable among all other developers.</b>
          <b> We provide after-sales services like nobody else can.</b> Our goal is to provide<b> affordable and quality services </b>to everyone.
        </p>
      </div>

      <section className="pricing-grid">

        <article className="pricing-card">
          <span className="pricing-label">ONE-TIME PAYMENT</span>

          <h2>Complete Ownership</h2>

          <div className="price">
            ₹2000 to ₹10000 <small>/ project</small>
          </div>

          <p>Pay once and get your website built. Hosting and domain are charged seprately.</p>

          <ul>
            <li>Up to 5 website pages</li>
            <li>Responsive web design</li>
            <li>Basic SEO setup</li>
            <li>Contact form integration</li>
            <li>2 revision rounds</li>
            <li>60 days basic support</li>
            
          </ul>

          <Button to="#/contact">Choose One-Time</Button>
        </article>


        <article className="pricing-card featured-plan">
          <span className="pricing-label">MONTHLY PAYMENT</span>

          <h2>Flexible Plan</h2>

          <div className="price">
            ₹1000 to ₹1400 <small>/ month</small>
          </div>

          <p>Spread your website cost over 12 months.Charges for hosting and domain are included.</p>

          <ul>
            <li>Up to 5 website pages</li>
            <li>Responsive web design</li>
            <li>Basic SEO setup</li>
            <li>Contact form integration</li>
            <li>3 revision rounds</li>
            <li>Basic support and complete maintainance during subscription</li>
          </ul>

          <Button to="#/contact">Choose Monthly</Button>
        </article>

      </section>

      <p className="pricing-note">
        * Domain registration, hosting, premium tools and
        advanced features are charged separately.
        Final pricing may vary depending on project requirements.
        Hosting can be done on various platforms according to the developer as well as according to the custumer.
        Domain charges would be applied as per market rates.
        Currently for a .in website it may require you to pay ₹700 to ₹1000 monthly while for a .com website the price may go above ₹1000 monthly.
        We provide excellent after-sales sevices and websites at a very affordable and reasonable rate. <br></br><b>Thank you for visiting us!</b>
        
      </p>

    </div>
  );
}

function ContactPreview() {
  return (
  <section className="contact-banner page-width">
    <div className="KNOW">
    <Tag>LET'S CREATE SOMETHING</Tag>
    <h2>
      Your next big idea
      <br />
      starts <span>here.</span>
    </h2>
    <p>Tell us what you're imagining. Let's make it happen.</p>
    <Button to="#/contact">Start a conversation</Button>
</div>

  </section>
);
}

const websiteTypes = [
  "Business Website",
  "E-commerce Store",
  "Portfolio Website",
  "Personal Website",
  "Landing Page",
  "Blog / Magazine",
  "Educational Website",
  "Real Estate Website",
  "Restaurant Website",
  "Agency Website",
  "Booking Website",
  "Web Application",
  "Other",
];

const features = [
  "Contact Form",
  "WhatsApp Integration",
  "Online Payments",
  "Shopping Cart",
  "Product Catalogue",
  "Login / Signup",
  "Booking System",
  "Admin Dashboard",
  "Blog Section",
  "Image Gallery",
  "Animations",
  "SEO Optimization",
  "Live Chat",
  "Newsletter",
  "Google Maps",
  "Social Media Integration",
  "Multilingual Support",
  "Customer Reviews",
  "Analytics Integration",
  "Not Sure Yet",
];

const initialForm = {
  name: "",
  business: "",
  email: "",
  phone: "",
  existingWebsite: "",
  social: "",
  type: "Business Website",
  pages: "4–6 pages",
  audience: "",
  features: [],
  design: "Modern & Minimal",
  references: "",
  description: "",
  budget: "₹10,000–₹25,000",
  timeline: "Within a month",
  extra: "",
};

function Contact() {
  const [form, setForm] = useState(initialForm);
  const [step, setStep] = useState(1);
  const [sent, setSent] = useState(false);

  function update(event) {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSent(false);
  }

  function toggleFeature(feature) {
    setForm((prev) => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter((item) => item !== feature)
        : [...prev.features, feature],
    }));
  }

  function nextStep() {
    const current = document.getElementById(`contact-step-${step}`);

    const inputs = current.querySelectorAll(
      "input[required], textarea[required], select[required]"
    );

    for (const input of inputs) {
      if (!input.reportValidity()) return;
    }

    setStep((prev) => Math.min(prev + 1, 4));
  }

  function submit(event) {
    event.preventDefault();

    const message = `
*NEW PROJECT ENQUIRY — NOVAWEB*

━━━━━━━━━━━━━━━━━━

*01. ABOUT YOU*

Name: ${form.name}
Business: ${form.business || "Not provided"}
Email: ${form.email || "Not provided"}
Phone: ${form.phone}
Existing Website: ${form.existingWebsite || "None"}
Social Media: ${form.social || "Not provided"}

━━━━━━━━━━━━━━━━━━

*02. YOUR WEBSITE*

Website Type: ${form.type}
Number of Pages: ${form.pages}
Target Audience: ${form.audience || "Not specified"}
Design Preference: ${form.design}

━━━━━━━━━━━━━━━━━━

*03. FEATURES & REQUIREMENTS*

Selected Features:
${form.features.length
  ? form.features.map((f) => "• " + f).join("\n")
  : "Not decided yet"}

Reference Websites:
${form.references || "None"}

Project Description:
${form.description}

━━━━━━━━━━━━━━━━━━

*04. BUDGET & TIMELINE*

Budget: ${form.budget}
Timeline: ${form.timeline}

Additional Information:
${form.extra || "None"}

━━━━━━━━━━━━━━━━━━

Looking forward to discussing this project with NovaWeb!
`;

    window.open(
      `https://wa.me/918930762800?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );

    setSent(true);
  }

  return (
    <div className="inner-page page-width contact-page">

      {/* HERO */}

      <div className="inner-hero">
        <Tag>LET'S TALK</Tag>

        <h1>
          Have an idea?
          <br />
          <span className="gradient-text">Let's build it.</span>
        </h1>

        <p>
          Tell us about your vision. We'll help bring it to life.
        </p>
      </div>

      {/* FORM */}

      <form className="contact-form premium-form" onSubmit={submit}>

        {/* FORM HEADER */}

        <div className="form-heading">
          <div>
            <span className="form-kicker">PROJECT ENQUIRY</span>

            <h2>Let's get to know your project.</h2>

            <p>
              A few details will help us understand what you're looking for.
            </p>
          </div>

          <span className="step-number">0{step} / 04</span>
        </div>

        {/* PROGRESS */}

        <div className="form-progress">
          <div
            className="form-progress-fill"
            style={{ width: `${step * 25}%` }}
          />
        </div>

        <div className="form-step-labels">
          <span className={step >= 1 ? "active" : ""}>About you</span>
          <span className={step >= 2 ? "active" : ""}>Your website</span>
          <span className={step >= 3 ? "active" : ""}>Features</span>
          <span className={step >= 4 ? "active" : ""}>Budget</span>
        </div>

        {/* STEP 1: ABOUT YOU */}

        <div
          id="contact-step-1"
          className="form-step"
          hidden={step !== 1}
        >
          <div className="step-intro">
            <span>01 — INTRODUCTION</span>
            <h3>First, tell us about yourself.</h3>
            <p>We'd love to know who we're building for.</p>
          </div>

          <div className="form-row">
            <label>
              Your name *
              <input
                name="name"
                value={form.name}
                onChange={update}
                placeholder="Enter your full name"
                required
              />
            </label>

            <label>
              Business / Brand name
              <input
                name="business"
                value={form.business}
                onChange={update}
                placeholder="Your business name"
              />
            </label>
          </div>

          <div className="form-row">
            <label>
              Email address <span className="optional">(optional)</span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={update}
                placeholder="you@example.com"
              />
            </label>

            <label>
              WhatsApp / Phone number *
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={update}
                placeholder="+91 XXXXX XXXXX"
                required
              />
            </label>
          </div>

          <label>
            Existing website <span className="optional">(optional)</span>
            <input
              name="existingWebsite"
              value={form.existingWebsite}
              onChange={update}
              placeholder="https://yourwebsite.com"
            />
          </label>

          <label>
            Instagram / Social media
            <span className="optional"> (optional)</span>
            <input
              name="social"
              value={form.social}
              onChange={update}
              placeholder="Your social media link"
            />
          </label>
        </div>

        {/* STEP 2: WEBSITE */}

        <div
          id="contact-step-2"
          className="form-step"
          hidden={step !== 2}
        >
          <div className="step-intro">
            <span>02 — YOUR VISION</span>
            <h3>What kind of website do you need?</h3>
            <p>Choose the type that best describes your idea.</p>
          </div>

          <label>Website category</label>

          <div className="choice-grid">
            {websiteTypes.map((type) => (
              <button
                type="button"
                key={type}
                className={`choice-card ${
                  form.type === type ? "selected" : ""
                }`}
                onClick={() => setForm({ ...form, type })}
              >
                <span>{form.type === type ? "✓" : "+"}</span>
                {type}
              </button>
            ))}
          </div>

          <label>
            How many pages do you need?
            <select
              name="pages"
              value={form.pages}
              onChange={update}
            >
              <option>Single page</option>
              <option>2–3 pages</option>
              <option>4–6 pages</option>
              <option>7–10 pages</option>
              <option>10+ pages</option>
              <option>Not sure yet</option>
            </select>
          </label>

          <label>
            Who is your target audience?<span className="optional">(optional)</span>
            <input
              name="audience"
              value={form.audience}
              onChange={update}
              placeholder="e.g. Students, businesses, customers..."
            />
          </label>

          <label>What design style do you prefer?</label>

          <select
            name="design"
            value={form.design}
            onChange={update}
          >
            <option>Modern & Minimal</option>
            <option>Luxury & Premium</option>
            <option>Colourful & Creative</option>
            <option>Professional & Corporate</option>
            <option>Elegant & Minimalist</option>
            <option>Bold & Experimental</option>
            <option>Not sure</option>
          </select>
        </div>

        {/* STEP 3: FEATURES */}

        <div
          id="contact-step-3"
          className="form-step"
          hidden={step !== 3}
        >
          <div className="step-intro">
            <span>03 — THE DETAILS</span>
            <h3>What should your website include?</h3>
            <p>Select as many features as you need.</p>
          </div>

          <div className="feature-grid">
            {features.map((feature) => (
              <button
                type="button"
                key={feature}
                className={`feature-card ${
                  form.features.includes(feature) ? "selected" : ""
                }`}
                onClick={() => toggleFeature(feature)}
              >
                <span>
                  {form.features.includes(feature) ? "✓" : "+"}
                </span>

                {feature}
              </button>
            ))}
          </div>

          <label>
            Reference websites
            <span className="optional"> (optional)</span>

            <textarea
              name="references"
              value={form.references}
              onChange={update}
              rows="3"
              placeholder="Paste links to websites whose design you like..."
            />
          </label>

          <label>
            Describe your website idea *

            <textarea
              name="description"
              value={form.description}
              onChange={update}
              rows="6"
              placeholder="Tell us what your website is about, what it should do, the pages you imagine and anything important..."
              required
            />
          </label>
        </div>

        {/* STEP 4: BUDGET */}

        <div
          id="contact-step-4"
          className="form-step"
          hidden={step !== 4}
        >
          <div className="step-intro">
            <span>04 — THE PLAN</span>
            <h3>Let's talk about your budget.</h3>
            <p>
              This helps us suggest an approach that works for you.
            </p>
          </div>

          <label>What's your estimated budget?</label>

          <div className="budget-grid">
            {[
              "Under ₹5,000",
              "₹5,000–₹10,000",
              "₹10,000–₹25,000",
              "₹25,000–₹50,000",
              "₹50,000–₹1,00,000",
              "₹1,00,000+",
              "Let's discuss",
            ].map((budget) => (
              <button
                type="button"
                key={budget}
                className={`choice-card ${
                  form.budget === budget ? "selected" : ""
                }`}
                onClick={() => setForm({ ...form, budget })}
              >
                <span>{form.budget === budget ? "✓" : "+"}</span>
                {budget}
              </button>
            ))}
          </div>

          <label>
            When would you like your website ready?

            <select
              name="timeline"
              value={form.timeline}
              onChange={update}
            >
              
              <option>2-4 days</option>
              <option>4-6 days</option>
              <option>Within 1–2 weeks</option>
              <option>Within a month</option>
              <option>Within 2–3 months</option>
              <option>As soon as possible</option>
              <option>No fixed deadline</option>
            </select>
          </label>

          <label>
            Anything else we should know?
            <span className="optional"> (optional)</span>

            <textarea
              name="extra"
              value={form.extra}
              onChange={update}
              rows="4"
              placeholder="Additional requirements, questions or special requests..."
            />
          </label>

          <div className="form-review-note">
            Your enquiry will open in WhatsApp. You can review everything
            before sending it.
          </div>
        </div>

        {/* BUTTONS */}

        <div className="form-navigation">

          {step > 1 && (
            <button
              type="button"
              className="back-button"
              onClick={() => setStep(step - 1)}
            >
              ← Back
            </button>
          )}

          {step < 4 ? (
            <button
              type="button"
              className="button form-next"
              onClick={nextStep}
            >
              Continue →
            </button>
          ) : (
            <button
              type="submit"
              className="button form-next"
            >
              Send enquiry on WhatsApp →
            </button>
          )}

        </div>

        {sent && (
          <p className="success-message">
            Your WhatsApp enquiry is ready. Review it and press Send!
          </p>
        )}

        <p className="form-footnote">
          Your information is used to understand your project enquiry.
        </p>

      </form>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState(
    window.location.hash.replace("#/", "") || "home"
  );

   useEffect(() => {
    function changePage() {
      const nextPage = window.location.hash.replace("#/", "") || "home";
      setPage(nextPage);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    window.addEventListener("hashchange", changePage);
    return () => window.removeEventListener("hashchange", changePage);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
      }
    );

    document.querySelectorAll(".reveal").forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [page]);

  const pages = {
    home: <Home />,
    about: <About />,
    services: <Services />,
    projects: <Projects />,
    contact: <Contact />,
    fees: <Fees />,
  };

  return (
    <div className="app" data-theme={page}>
      <Header page={page} />

      <main key={page} className="page-transition">
        {pages[page] || <Home />}
      </main>

      <Footer page={page} />
    </div>
  );
}
