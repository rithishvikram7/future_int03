import "./App.css";

function App() {
  return (
    <div>

      <nav className="navbar">

        <div className="logo">
          <h2>ELITE FITNESS</h2>
          <span>STRONGER. FITTER. BETTER.</span>
        </div>

        <ul>
          <li>HOME</li>
          <li>ABOUT</li>
          <li>SERVICES</li>
          <li>TRAINERS</li>
          <li>PLANS</li>
          <li>CONTACT</li>
        </ul>

      </nav>

      <section className="hero">

        <div className="hero-content">

          <p className="subtitle">
            BE THE BEST VERSION OF YOU
          </p>

          <h1>
            TRANSFORM
            <br />
            YOUR <span>BODY</span>
          </h1>

          <p className="hero-text">
            Join Elite Fitness and achieve your fitness goals
            with world-class equipment and expert trainers.
          </p>

          <div className="hero-buttons">
            <button>JOIN NOW</button>
            <button className="secondary">
              EXPLORE MORE
            </button>
          </div>

        </div>

      </section>

      <section className="about">

        <h2>About Us</h2>

        <p>
          Elite Fitness is a premium gym dedicated to helping
          individuals achieve their fitness goals through
          advanced equipment, expert trainers, and personalized
          workout programs.
        </p>

      </section>

      <section className="services">

        <h2>Our Services</h2>

        <div className="cards">

          <div className="card">
            <h3>🏋 Personal Training</h3>
            <p>One-on-one professional coaching.</p>
          </div>

          <div className="card">
            <h3>🔥 Weight Loss</h3>
            <p>Customized fat-loss programs.</p>
          </div>

          <div className="card">
            <h3>💪 Muscle Building</h3>
            <p>Advanced strength training plans.</p>
          </div>

        </div>

      </section>

      <section className="trainers">

        <h2>Our Expert Trainers</h2>

        <div className="cards">

          <div className="card">
            <img
              src="https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=500"
              alt="trainer"
            />
            <h3>Rahul Sharma</h3>
            <p>Strength Coach</p>
          </div>

          <div className="card">
            <img
              src="https://images.unsplash.com/photo-1594381898411-846e7d193883?w=500"
              alt="trainer"
            />
            <h3>Priya Singh</h3>
            <p>Nutrition Expert</p>
          </div>

          <div className="card">
            <img
              src="https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?w=500"
              alt="trainer"
            />
            <h3>Arjun Verma</h3>
            <p>Fitness Trainer</p>
          </div>

        </div>

      </section>

      <section className="plans">

        <h2>Membership Plans</h2>

        <div className="cards">

          <div className="card">
            <h3>Basic</h3>
            <h2>₹999</h2>
            <p>Gym Access</p>
          </div>

          <div className="card">
            <h3>Premium</h3>
            <h2>₹1999</h2>
            <p>Gym + Trainer Support</p>
          </div>

          <div className="card">
            <h3>Elite</h3>
            <h2>₹2999</h2>
            <p>All Features Included</p>
          </div>

        </div>

      </section>

      <section className="testimonials">

        <h2>What Our Members Say</h2>

        <div className="cards">

          <div className="card">
            <p>
              Amazing trainers and excellent environment.
            </p>
            <h4>- Vikram</h4>
          </div>

          <div className="card">
            <p>
              Lost 10kg in 3 months. Highly recommended.
            </p>
            <h4>- Kiran</h4>
          </div>

          <div className="card">
            <p>
              Best gym in the city with modern equipment.
            </p>
            <h4>- Rahul</h4>
          </div>

        </div>

      </section>

      <section className="contact">

        <h2>Contact Us</h2>

        <input
          type="text"
          placeholder="Your Name"
        />

        <input
          type="email"
          placeholder="Your Email"
        />

        <textarea
          placeholder="Your Message"
        ></textarea>

        <button>
          Send Message
        </button>

      </section>

      <footer>

        <h3>ELITE FITNESS CLUB</h3>

        <p>📍 Hyderabad, India</p>

        <p>📞 +91 9876543210</p>

        <p>✉ elitefitness@gmail.com</p>

        <br />

        <p>
          © 2026 Elite Fitness. All Rights Reserved.
        </p>

      </footer>

    </div>
  );
}
<div className="hero-buttons">
  <button>START TODAY →</button>
  <button className="secondary">
    VIEW MEMBERSHIP
  </button>
</div>
export default App;