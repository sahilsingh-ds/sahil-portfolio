
import './App.css';
import {
  Code2,
  BriefcaseBusiness,
  Mail,
  ArrowUpRight,
  Sparkles
} from 'lucide-react';

function App() {
  return (
    <main className="portfolio">

      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#" className="logo">SS<span>.</span></a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk <ArrowUpRight size={16} />
        </a>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">

        <div className="hero-content">

          <div className="availability">
            <span className="status-dot"></span>
            Available for opportunities
          </div>

          <p className="eyebrow">HELLO, I'M SAHIL SINGH</p>

          <h1>
            Turning Data Into
            <span> Intelligent Solutions.</span>
          </h1>

          <p className="hero-description">
            I build data-driven solutions using Python, Machine Learning,
            and analytics to solve real-world business problems.
            Passionate about transforming raw data into meaningful insights.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="primary-button">
              Explore My Work <ArrowUpRight size={18} />
            </a>

            <a href="#contact" className="secondary-button">
              Get In Touch <Mail size={17} />
            </a>
          </div>

          <div className="social-links">
            <a href="https://github.com/sahilsingh-ds" target="_blank" rel="noreferrer">
              <Code2 size={19} />
            </a>

            <a
  href="https://www.linkedin.com/in/sahil077/"
  target="_blank"
  rel="noreferrer"
  aria-label="LinkedIn"
>
  <BriefcaseBusiness size={20} />
</a>
          </div>

        </div>

        <div className="hero-visual">

          <div className="visual-glow"></div>

          <div className="profile-card">

            <div className="card-top">
              <div className="card-icon">
                <Sparkles size={20} />
              </div>
              <span>MY APPROACH</span>
              <span className="card-status">● ACTIVE</span>
            </div>

            <div className="code-window">
              <div className="window-header">
                <span></span><span></span><span></span>
                <p>intelligence.py</p>
              </div>

              <div className="code-content">
                <p><span className="code-purple">class</span> <span className="code-green">DataScientist</span>:</p>
                <p className="indent"><span className="code-purple">def</span> build_solution(self):</p>
                <p className="indent2">data = <span className="code-yellow">"Raw Data"</span></p>
                <p className="indent2">insights = analyze(data)</p>
                <p className="indent2">model = train(insights)</p>
                <p className="indent2"><span className="code-purple">return</span> intelligent_solution</p>
              </div>
            </div>

            <div className="card-bottom">
              <div>
                <strong>Python</strong>
                <span>Core Language</span>
              </div>
              <div>
                <strong>Machine Learning</strong>
                <span>Specialization</span>
              </div>
            </div>

          </div>

          <div className="floating-badge">
            <span className="badge-symbol">✳</span>
            <div>
              <strong>Data → Insights</strong>
              <p>Building with purpose</p>
            </div>
          </div>

        </div>

      </section>

      {/* ABOUT SECTION */}
      <section className="about-section" id="about">

        <div className="section-heading">
          <span className="section-label">GET TO KNOW ME</span>
          <h2>About <span>Me.</span></h2>
          <p>A little about my background, journey and interests.</p>
        </div>

        <div className="about-grid">

          <div className="about-content">
            <h3>
              Building solutions through
              <span> Data & Technology.</span>
            </h3>

            <p>
              I'm Sahil Singh, a Computer Science Engineering graduate
              with a strong interest in Data Science, Machine Learning
              and Artificial Intelligence.
            </p>

            <p>
              I enjoy exploring datasets, identifying meaningful patterns,
              building predictive models and turning analytical findings
              into practical solutions.
            </p>

            <p>
              My approach combines analytical thinking, continuous learning
              and hands-on project development. I'm currently focused on
              strengthening my skills and building end-to-end data-driven
              applications.
            </p>

            <div className="about-tags">
              <span>Problem Solving</span>
              <span>Data Analytics</span>
              <span>Machine Learning</span>
              <span>Continuous Learning</span>
            </div>
          </div>

          <div className="about-details">

            <div className="detail-card">
              <div className="detail-icon">🎓</div>
              <div>
                <span>EDUCATION</span>
                <h4>B.Tech — Computer Science</h4>
                <p>Himachal Pradesh Technical University</p>
                <small>2020 – 2024 · CGPA 8.68</small>
              </div>
            </div>

            <div className="detail-card">
              <div className="detail-icon">💻</div>
              <div>
                <span>CORE INTERESTS</span>
                <h4>Data Science & AI</h4>
                <p>Analytics, predictive modelling and intelligent applications</p>
              </div>
            </div>

            <div className="detail-card">
              <div className="detail-icon">🚀</div>
              <div>
                <span>CURRENT FOCUS</span>
                <h4>Building Real-World Projects</h4>
                <p>End-to-end machine learning and data-driven solutions</p>
              </div>
            </div>

          </div>

        </div>

      </section>


{/* SKILLS SECTION */}
<section className="skills-section" id="skills">

  <div className="section-heading">
    <span className="section-label">MY TECHNICAL EXPERTISE</span>
    <h2>Skills & <span>Technologies.</span></h2>
    <p>Tools and technologies I use to build data-driven solutions.</p>
  </div>

  <div className="skills-grid">

    {/* DATA PROGRAMMING */}
    <div className="skill-card">
      <div className="skill-card-header">
        <span className="skill-number">01</span>
        <h3>Programming & Data</h3>
      </div>

      <p>Working with data, programming and manipulation.</p>

      <div className="skill-tags">
        <span>Python</span>
        <span>NumPy</span>
        <span>Pandas</span>
        <span>SQL</span>
        <span>Matplotlib</span>
        <span>Seaborn</span>
      </div>
    </div>

    {/* MACHINE LEARNING */}
    <div className="skill-card">
      <div className="skill-card-header">
        <span className="skill-number">02</span>
        <h3>Machine Learning</h3>
      </div>

      <p>Developing predictive models and analytical solutions.</p>

      <div className="skill-tags">
        <span>Scikit-learn</span>
        <span>LightGBM</span>
        <span>Regression</span>
        <span>Classification</span>
        <span>Forecasting</span>
        <span>Model Evaluation</span>
      </div>
    </div>

    {/* VISUALIZATION */}
    <div className="skill-card">
      <div className="skill-card-header">
        <span className="skill-number">03</span>
        <h3>Analytics & Visualization</h3>
      </div>

      <p>Transforming complex data into meaningful insights.</p>

      <div className="skill-tags">
        <span>Power BI</span>
        <span>Tableau</span>
        <span>Excel</span>
        <span>Data Cleaning</span>
        <span>EDA</span>
        <span>Dashboard Design</span>
      </div>
    </div>

    {/* DEVELOPMENT */}
    <div className="skill-card">
      <div className="skill-card-header">
        <span className="skill-number">04</span>
        <h3>Development & Tools</h3>
      </div>

      <p>Building and deploying data-driven applications.</p>

      <div className="skill-tags">
        <span>FastAPI</span>
        <span>Flask</span>
        <span>React</span>
        <span>Git</span>
        <span>GitHub</span>
        <span>Jupyter Notebook</span>
      </div>
    </div>

  </div>

</section>

{/* PROJECTS SECTION */}
<section className="projects-section" id="projects">

  <div className="section-heading">
    <span className="section-label">MY RECENT WORK</span>
    <h2>Featured <span>Projects.</span></h2>
    <p>Real-world problems solved through data, analytics and machine learning.</p>
  </div>

  <div className="projects-grid">

    {/* RETAIL PROJECT */}
    <article className="project-card featured-project">

      <div className="project-image">
        <img
          src="/images/retail-project.png"
          alt="Retail Demand and Inventory Intelligence application"
        />

        <span className="image-badge">FEATURED PROJECT</span>
      </div>

      <div className="project-info">

        <div className="project-meta">
          <span>01 / MACHINE LEARNING</span>
          <span className="project-status">COMPLETED</span>
        </div>

        <h3>Retail Demand & Inventory Intelligence System</h3>

        <p>
          An end-to-end machine learning application designed to forecast
          retail product demand and support inventory optimization through
          predictive analytics.
        </p>

        <div className="project-features">
          <span>Demand Forecasting</span>
          <span>LightGBM</span>
          <span>Prediction API</span>
          <span>Power BI Dashboard</span>
        </div>

        <div className="project-tech">
          Python · LightGBM · FastAPI · React · Power BI
        </div>

        <div className="project-links">

          <a
            href=" https://retail-demand-inventory-intelligence.netlify.app/"
            target="_blank"
            rel="noreferrer"
            className="live-demo-button"
          >
            Live Demo <ArrowUpRight size={17} />
          </a>

          <a
            href="https://github.com/sahilsingh-ds/retail-demand-inventory-intelligence"
            target="_blank"
            rel="noreferrer"
          >
            GitHub <Code2 size={17} />
          </a>

        </div>

      </div>

    </article>

    {/* OLIST PROJECT */}
    <article className="project-card">

      <div className="project-image">
        <img
          src="/images/olist-dashboard.png"
          alt="Olist delivery intelligence Power BI dashboard"
        />

        <span className="image-badge">PROJECT 02</span>
      </div>

      <div className="project-info">

        <div className="project-meta">
          <span>02 / PREDICTIVE ANALYTICS</span>
          <span className="project-status">COMPLETED</span>
        </div>

        <h3>Olist Delivery Intelligence System</h3>

        <p>
          An e-commerce analytics and machine learning project focused
          on understanding delivery delays, identifying patterns and
          predicting late deliveries.
        </p>

        <div className="project-features">
          <span>Late Delivery Analysis</span>
          <span>Exploratory Data Analysis</span>
          <span>Feature Engineering</span>
          <span>SQL Analysis</span>
        </div>

        <div className="project-tech">
          Python · Pandas · SQL · Scikit-learn · Power BI
        </div>

        <div className="project-links">

          <a
            href="https://github.com/sahilsingh-ds/olist-ecommerce-delivery-intelligence"
            target="_blank"
            rel="noreferrer"
          >
            GitHub <Code2 size={17} />
          </a>

        </div>

      </div>

    </article>

  </div>

</section>

{/* CONTACT SECTION */}
<section className="contact-section" id="contact">
  <div className="contact-content">
    <span className="section-label">GET IN TOUCH</span>

    <h2>
      Let's Build Something
      <span> Intelligent.</span>
    </h2>

    <p>
      I'm actively looking for opportunities in Data Science,
      Machine Learning and AI. If you have an interesting
      opportunity or project, let's connect.
    </p>

    <a
      href="mailto:sahilsingh.connect07@gmail.com"
      className="contact-button"
    >
      <Mail size={18} />
      Get In Touch
      <ArrowUpRight size={18} />
    </a>

    <div className="contact-socials">
      <a
        href="https://github.com/sahilsingh-ds"
        target="_blank"
        rel="noreferrer"
      >
        GitHub <ArrowUpRight size={15} />
      </a>

      <a
  href="https://www.linkedin.com/in/sahil077/"
  target="_blank"
  rel="noreferrer"
>
  LinkedIn <ArrowUpRight size={15} />
</a>
    </div>
  </div>
</section>

{/* FOOTER */}
<footer className="footer">
  <div className="footer-content">
    <a href="#home" className="logo">
      SS<span>.</span>
    </a>

    <p>
      Designed & Built by Sahil Singh
    </p>

    <a href="#home" className="back-to-top">
      Back to Top ↑
    </a>
  </div>
</footer>




    </main>
  );
}

export default App;
