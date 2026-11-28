
import './App.css'

function App() {
  return (
    <div className="container">
      <nav>
        <h2>MyWebsite</h2>
        <div>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section id="home" className="hero">
        <h1>My name is Charan</h1>
        <p>
          Welcome to my first deployed website.
          I'm learning Full Stack Development.
        </p>
        <a href="#about" className="btn">
          Explore More
        </a>
      </section>

      <section id="about" className="about">
  <h2>About Me</h2>

  <p>
    I am passionate about software development,
    web technologies and problem solving.
  </p>

  <div className="skills">
    <h3>My Skills</h3>

    <ul>
      <li>Java</li>
      <li>Python</li>
      <li>React</li>
      <li>JavaScript</li>
      <li>SQL</li>
    </ul>
  </div>
</section>

      <section id="contact" className="contact">
        <h2>Contact Me</h2>
        <p>Email: developer@example.com</p>
      </section>

      <footer>
        <p>© 2026 MyWebsite. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
