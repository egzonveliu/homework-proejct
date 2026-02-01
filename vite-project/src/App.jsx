import "./App.css";

function App() {
  return (
    <>
      <header className="navbar">
        <div className="logo">SOFTGRAY</div>
        <nav>
          <a href="#">Products</a>
          <a href="#">Services</a>
          <a href="#">About</a>
          <a href="#">Jobs</a>
          <a href="#">Contact</a>
        </nav>
        <div className="phone">+38349******</div>
      </header>

      <section className="hero">
        <div className="text">
          <h1>Creative Hub</h1>
          <p> <br></br>
              <br></br>Creative Hub is a modern education and innovation center focused on practical skills, not theory fluff. It <br></br>trains people for real-world jobs in tech, design, and digital business through hands-on projects, <br></br>mentorship, and industry-oriented programs. The goal is simple: make students job-ready, not just “certified.”<br></br>
          </p>
        </div>
      </section>

      
      
      <div className="services-section">
  <div className="service">
    <div className="service-icon">💬</div>
    <h3>Consulting</h3>
    <br></br><p>Lorem ipsum dolor sit amet,
      <br></br> consectetur adipiscing elit.
      <br></br>Lorem ipsum dolor sit amet.
    </p>
  </div>

  <div className="service">
    <div className="service-icon">&lt;/&gt;</div>
    <h3>Developing</h3>
  <br></br><p>Lorem ipsum dolor sit amet, 
      <br></br>consectetur adipiscing elit.
      <br></br>Lorem ipsum dolor sit amet.
    </p>
  </div>

  <div className="service">
    <div className="service-icon">🧩</div>
    <h3>Designing</h3>
   <br></br> <p>Lorem ipsum dolor sit amet,
      <br></br> consectetur adipiscing elit
      <br></br>Lorem ipsum dolor sit amet.</p>
  </div>

  <div className="service">
    <div className="service-icon">📈</div>
    <h3>Analysis</h3>
   <br></br> <p>Lorem ipsum dolor sit amet, 
      <br></br>consectetur adipiscing elit.
      <br></br>Lorem ipsum dolor sit amet.
    </p>
  </div>
</div>
<div className="lorem-section">
  <div className="lorem-left">
    <span className="small-text">Lorem ipsum dolor sit amet</span>
    <h2>LOREM IPSUM</h2>
    <p>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      Vestibulum at orci nulla. Quisque fermentum nisi sed eros aliquet,
      nec pulvinar justo iaculis.
    </p>
    <button className="view-btn">VIEW MORE</button>
  </div>

  <div className="lorem-right">
    <div className="laptop-mock">
    
    </div>
  </div>
</div>

<div className="products-section">
  <div className="product-card">
    <p className="product-label">MAGAZINE PUBLISHING TOOL</p>
    <h3>THE NEWS</h3>
    <img src="https://thumbs.dreamstime.com/b/news-newspaper-as-laptop-screen-25913000.jpg"
     alt="The News" />
  </div>

  <div className="product-card">
    <p className="product-label">DIGITAL BOOK PUBLISHING TOOL</p>
    <h3>LIBRO</h3>
  <img src="https://img.freepik.com/premium-photo/open-book-white-background_87394-13238.jpg"
     alt=" LIBRO"  />
  </div>

  <div className="product-card dark">
    <p className="product-label">FONT EDITOR</p>
    <h3>ELITE</h3>
    <img src="https://img.pikbest.com/ai/illus_our/20230423/bb9dab3b4daa75b1e55338b1f53a6f64.jpg!w700wp" alt="Elite" />
  </div>
</div>


    </>
  );
}

export default App;
