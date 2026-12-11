import { Link } from "react-router-dom";

function StudentIllustration() {
  return (
    <div className="hero-visual">

      <div className="visual-glow"></div>
      <div className="orbit orbit-one"></div>
      <div className="orbit orbit-two"></div>

      {/* Laptop */}
      <div className="floating-card laptop-card">
        <div className="laptop-screen">
          <div className="screen-top">
            <span></span><span></span><span></span>
          </div>
          <div className="screen-content">
            <div className="screen-line"></div>
            <div className="screen-line short"></div>
            <div className="screen-chart">↗</div>
          </div>
        </div>
        <div className="laptop-base"></div>
      </div>

      {/* Student */}
      <div className="student-character">
        <div className="character-shadow"></div>

        <div className="character-head">
          <div className="character-hair"></div>
          <div className="character-face">
            <span className="eye eye-left"></span>
            <span className="eye eye-right"></span>
            <span className="smile"></span>
          </div>
        </div>

        <div className="character-neck"></div>

        <div className="character-body">
          <div className="character-shirt"></div>
          <div className="character-arm arm-left"></div>
          <div className="character-arm arm-right"></div>
        </div>

        <div className="character-leg leg-left"></div>
        <div className="character-leg leg-right"></div>
      </div>

      {/* Floating cards */}
      <div className="floating-card opportunity-card">
        <div className="opportunity-icon">🚀</div>
        <div>
          <strong>New Opportunity!</strong>
          <p>Software Internship</p>
          <span className="status-badge">Open Now</span>
        </div>
      </div>

      <div className="floating-card cap-card">🎓</div>
      <div className="floating-card books-card">📚</div>

      <div className="floating-card achievement-card">
        <span className="achievement-icon">🏆</span>
        <div>
          <strong>Keep Growing!</strong>
          <p>Your next milestone awaits.</p>
        </div>
      </div>

    </div>
  );
}

function Home() {
  return (
    <div className="home-page">

      <style>{`

        .home-page {
          overflow: hidden;
          background: #fff;
          color: #17172f;
        }

        /* HERO SECTION */

        .hero-section {
          max-width: 1440px;
          min-height: 650px;
          margin: auto;
          padding: 75px 7%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 35px;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 9px 17px;
          border-radius: 30px;
          background: #f1efff;
          color: #6048d8;
          font-size: 13px;
          font-weight: 700;
        }

        .badge-dot {
          width: 8px;
          height: 8px;
          background: #7857ee;
          border-radius: 50%;
        }

        .hero-content h1 {
          margin-top: 25px;
          max-width: 700px;
          font-size: clamp(42px, 4vw, 58px);
          line-height: 1.15;
          letter-spacing: -2px;
          font-weight: 800;
          color: #17172f;
        }

        .gradient-text {
          background: linear-gradient(110deg, #4169f5, #9852e8);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .hero-description {
          max-width: 570px;
          margin-top: 24px;
          font-size: 17px;
          line-height: 1.9;
          color: #73758a;
        }

        .hero-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 15px;
          margin-top: 32px;
        }

        .primary-btn,
        .secondary-btn {
          display: inline-block;
          padding: 15px 25px;
          border-radius: 12px;
          font-weight: 650;
          transition: .25s ease;
        }

        .primary-btn {
          color: white;
          background: linear-gradient(110deg, #4169f5, #8950e8);
          box-shadow: 0 10px 25px #6954e533;
        }

        .primary-btn:hover {
          transform: translateY(-4px);
          box-shadow: 0 15px 30px #6954e555;
        }

        .secondary-btn {
          border: 1px solid #e5e4ef;
          background: white;
          color: #24243c;
        }

        .secondary-btn:hover {
          background: #f7f5ff;
          transform: translateY(-3px);
        }

        .hero-note {
          margin-top: 25px;
          font-size: 13px;
          color: #9293a4;
        }

        /* HERO VISUAL */

        .hero-visual {
          height: 510px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          perspective: 1000px;
        }

        .visual-glow {
          position: absolute;
          width: 420px;
          height: 420px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            #b9a2ff88,
            #d8caff33 50%,
            transparent 72%
          );
          filter: blur(12px);
        }

        .orbit {
          position: absolute;
          border: 1px solid #b7a5ed55;
          border-radius: 50%;
        }

        .orbit-one {
          width: 480px;
          height: 220px;
          transform: rotate(-25deg);
        }

        .orbit-two {
          width: 430px;
          height: 300px;
          transform: rotate(40deg);
        }

        /* STUDENT */

        .student-character {
          position: absolute;
          width: 190px;
          height: 320px;
          z-index: 3;
          top: 105px;
          left: 50%;
          transform: translateX(-50%);
          animation: studentFloat 4s ease-in-out infinite;
        }

        .character-shadow {
          position: absolute;
          bottom: 0;
          left: 15px;
          width: 160px;
          height: 20px;
          border-radius: 50%;
          background: #6d55bb30;
          filter: blur(7px);
        }

        .character-head {
          position: absolute;
          top: 0;
          left: 57px;
          width: 82px;
          height: 95px;
          background: #b97852;
          border-radius: 45% 45% 48% 48%;
          z-index: 3;
          box-shadow: inset -10px -5px #985e48;
        }

        .character-hair {
          position: absolute;
          top: -8px;
          left: -3px;
          width: 89px;
          height: 52px;
          background: #27223b;
          border-radius: 50% 50% 35% 35%;
        }

        .character-face {
          position: absolute;
          top: 39px;
          left: 18px;
          display: flex;
          gap: 23px;
        }

        .eye {
          width: 5px;
          height: 6px;
          border-radius: 50%;
          background: #27223b;
        }

        .smile {
          position: absolute;
          top: 16px;
          left: 11px;
          width: 15px;
          height: 7px;
          border-bottom: 2px solid #743f3d;
          border-radius: 50%;
        }

        .character-neck {
          position: absolute;
          top: 82px;
          left: 87px;
          width: 25px;
          height: 32px;
          background: #b97852;
        }

        .character-body {
          position: absolute;
          top: 105px;
          left: 35px;
          width: 120px;
          height: 130px;
          background: #6352cb;
          border-radius: 35px 35px 12px 12px;
          z-index: 2;
        }

        .character-shirt {
          position: absolute;
          left: 40px;
          top: 12px;
          width: 40px;
          height: 110px;
          background: #f5f1ff;
          clip-path: polygon(
            0 0, 100% 0, 75% 100%, 25% 100%
          );
        }

        .character-arm {
          position: absolute;
          width: 28px;
          height: 105px;
          background: #b97852;
          border-radius: 20px;
          top: 15px;
        }

        .arm-left {
          left: -19px;
          transform: rotate(15deg);
        }

        .arm-right {
          right: -16px;
          transform: rotate(-24deg);
        }

        .character-leg {
          position: absolute;
          top: 222px;
          width: 37px;
          height: 90px;
          background: #282943;
          border-radius: 10px 10px 15px 15px;
          z-index: 1;
        }

        .leg-left {
          left: 48px;
          transform: rotate(5deg);
        }

        .leg-right {
          right: 48px;
          transform: rotate(-5deg);
        }

        /* FLOATING ELEMENTS */

        .floating-card {
          position: absolute;
          z-index: 5;
          background: #ffffffed;
          border: 1px solid #ffffff;
          box-shadow: 0 15px 40px #443b7620;
          backdrop-filter: blur(12px);
          border-radius: 17px;
        }

        .laptop-card {
          top: 35px;
          left: 5px;
          width: 145px;
          padding: 10px;
          animation: float 5s ease-in-out infinite;
        }

        .laptop-screen {
          height: 88px;
          border: 5px solid #272943;
          border-radius: 8px;
          background: #eeedff;
          overflow: hidden;
        }

        .screen-top {
          display: flex;
          gap: 4px;
          padding: 6px;
          background: #dcd8fa;
        }

        .screen-top span {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #8d79db;
        }

        .screen-content {
          padding: 10px;
        }

        .screen-line {
          height: 5px;
          width: 80%;
          background: #9e8be9;
          border-radius: 5px;
        }

        .screen-line.short {
          width: 50%;
          margin-top: 6px;
          background: #c0b4f5;
        }

        .screen-chart {
          color: #5b4bc4;
          font-size: 22px;
          text-align: right;
        }

        .laptop-base {
          height: 7px;
          width: 120%;
          margin-left: -10%;
          background: #b6b5d0;
          border-radius: 3px 3px 10px 10px;
        }

        .opportunity-card {
          right: -5px;
          top: 105px;
          display: flex;
          gap: 12px;
          align-items: center;
          padding: 16px;
          animation: float 5s ease-in-out 1s infinite;
        }

        .opportunity-icon {
          width: 43px;
          height: 43px;
          display: grid;
          place-items: center;
          border-radius: 12px;
          background: #eeeaff;
          font-size: 22px;
        }

        .opportunity-card strong,
        .achievement-card strong {
          font-size: 12px;
          color: #25243e;
        }

        .opportunity-card p,
        .achievement-card p {
          font-size: 10px;
          color: #85859a;
          margin-top: 3px;
        }

        .status-badge {
          display: inline-block;
          margin-top: 7px;
          padding: 3px 8px;
          border-radius: 20px;
          color: #168b60;
          background: #e3f8ed;
          font-size: 9px;
        }

        .cap-card {
          left: 15px;
          bottom: 95px;
          padding: 13px;
          font-size: 30px;
          animation: float 4s ease-in-out 1s infinite;
        }

        .books-card {
          right: 30px;
          bottom: 95px;
          padding: 13px;
          font-size: 30px;
          animation: float 5s ease-in-out infinite;
        }

        .achievement-card {
          right: 0;
          bottom: 15px;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 13px;
          animation: float 4s ease-in-out 2s infinite;
        }

        .achievement-icon {
          font-size: 25px;
        }

        /* ANIMATIONS */

        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-13px);
          }
        }

        @keyframes studentFloat {
          0%, 100% {
            margin-top: 0;
          }
          50% {
            margin-top: -10px;
          }
        }

        /* FEATURES */

        .features-section {
          padding: 85px 7%;
          background: #f8f8ff;
        }

        .section-heading {
          text-align: center;
          max-width: 650px;
          margin: auto;
        }

        .section-heading span {
          color: #6952d6;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .section-heading h2 {
          margin-top: 12px;
          font-size: clamp(30px, 4vw, 43px);
          font-weight: 800;
          letter-spacing: -1px;
        }

        .section-heading p {
          margin-top: 12px;
          color: #85859a;
        }

        .feature-grid {
          max-width: 1150px;
          margin: 50px auto 0;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 25px;
        }

        .feature-card {
          padding: 30px;
          border: 1px solid #eeeefa;
          border-radius: 20px;
          background: white;
          transition: .3s ease;
        }

        .feature-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px #39306d12;
        }

        .feature-icon {
          width: 55px;
          height: 55px;
          display: grid;
          place-items: center;
          border-radius: 16px;
          background: #efedff;
          font-size: 25px;
        }

        .feature-card h3 {
          margin-top: 22px;
          font-size: 19px;
          font-weight: 750;
        }

        .feature-card p {
          margin-top: 10px;
          color: #85859a;
          font-size: 14px;
          line-height: 1.8;
        }

        /* PLATFORM FEATURES */

        .platform-section {
          padding: 100px 7%;
          background: linear-gradient(
            180deg,
            #f8f8ff 0%,
            #ffffff 100%
          );
        }

        .platform-heading {
          max-width: 700px;
          margin: auto;
          text-align: center;
        }

        .platform-heading > span {
          color: #6952d6;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .platform-heading h2 {
          margin-top: 15px;
          font-size: clamp(30px, 4vw, 44px);
          font-weight: 800;
          letter-spacing: -1.5px;
          line-height: 1.2;
        }

        .platform-heading p {
          margin-top: 18px;
          color: #85859a;
          font-size: 16px;
          line-height: 1.8;
        }

        .platform-grid {
          max-width: 1200px;
          margin: 55px auto 0;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 25px;
        }

        .platform-card {
          position: relative;
          padding: 35px;
          background: white;
          border: 1px solid #eeecf8;
          border-radius: 22px;
          transition: all .3s ease;
          overflow: hidden;
        }

        .platform-card::after {
          content: "";
          position: absolute;
          width: 130px;
          height: 130px;
          right: -55px;
          bottom: -65px;
          background: #eeeaff;
          border-radius: 50%;
          transition: .4s;
        }

        .platform-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 45px #5142a51a;
          border-color: #d9d2ff;
        }

        .platform-card:hover::after {
          transform: scale(1.6);
        }

        .platform-icon {
          width: 60px;
          height: 60px;
          display: grid;
          place-items: center;
          border-radius: 18px;
          font-size: 28px;
          margin-bottom: 25px;
        }

        .purple-icon {
          background: #eeeaff;
        }

        .blue-icon {
          background: #e8f1ff;
        }

        .pink-icon {
          background: #fff0f6;
        }

        .green-icon {
          background: #e8f9ef;
        }

        .platform-tag {
          color: #7966d9;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .platform-card h3 {
          margin-top: 12px;
          font-size: 22px;
          font-weight: 750;
          color: #20203a;
        }

        .platform-card p {
          max-width: 440px;
          margin-top: 12px;
          color: #85859a;
          font-size: 14px;
          line-height: 1.9;
        }

        .platform-card-bottom {
          position: relative;
          z-index: 2;
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 28px;
          padding-top: 17px;
          border-top: 1px solid #f0eef7;
          color: #6652d2;
          font-size: 13px;
          font-weight: 700;
        }

        .platform-card-bottom span:last-child {
          font-size: 20px;
        }

        /* HOW IT WORKS */

        .how-section {
          padding: 90px 7%;
          background: white;
        }

        .steps-grid {
          max-width: 1150px;
          margin: 50px auto 0;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 25px;
        }

        .step-card {
          position: relative;
          padding: 32px;
          border: 1px solid #eeeafa;
          border-radius: 20px;
          background: #fff;
          transition: .3s ease;
        }

        .step-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 15px 35px #5040a515;
        }

        .step-number {
          position: absolute;
          top: 20px;
          right: 25px;
          font-size: 35px;
          font-weight: 800;
          color: #eeeaff;
        }

        .step-icon {
          font-size: 35px;
          margin-bottom: 22px;
        }

        .step-card h3 {
          font-size: 19px;
          font-weight: 750;
        }

        .step-card p {
          margin-top: 12px;
          color: #85859a;
          font-size: 14px;
          line-height: 1.8;
        }

        /* FINAL CTA */

        .final-cta {
          margin: 30px 7% 80px;
          padding: 75px 25px;
          text-align: center;
          border-radius: 28px;
          background: linear-gradient(120deg, #414fe0, #8951df);
          color: white;
        }

        .final-cta span {
          font-size: 12px;
          letter-spacing: 2px;
          font-weight: 700;
        }

        .final-cta h2 {
          margin-top: 15px;
          font-size: clamp(28px, 4vw, 42px);
          font-weight: 800;
        }

        .final-cta p {
          margin-top: 12px;
          color: #e4e0ff;
        }

        .cta-button {
          display: inline-block;
          margin-top: 25px;
          padding: 14px 25px;
          border-radius: 10px;
          background: white;
          color: #5544c8;
          font-weight: 700;
          transition: .3s;
        }

        .cta-button:hover {
          transform: translateY(-4px);
        }

        /* RESPONSIVE */

        @media (max-width: 900px) {

          .hero-section {
            grid-template-columns: 1fr;
            text-align: center;
            padding-top: 65px;
          }

          .hero-description {
            margin-left: auto;
            margin-right: auto;
          }

          .hero-buttons {
            justify-content: center;
          }

          .hero-visual {
            width: 100%;
            max-width: 550px;
            margin: auto;
          }

        }

        @media (max-width: 700px) {

          .steps-grid {
            grid-template-columns: 1fr;
          }

          .platform-grid {
            grid-template-columns: 1fr;
          }

        }

        @media (max-width: 600px) {

          .hero-section {
            padding: 50px 20px 20px;
          }

          .hero-content h1 {
            font-size: 43px;
            letter-spacing: -2px;
          }

          .hero-description {
            font-size: 15px;
          }

          .hero-visual {
            height: 410px;
            transform: scale(.85);
            transform-origin: top center;
            margin-bottom: -55px;
          }

          .feature-grid {
            grid-template-columns: 1fr;
          }

          .features-section {
            padding: 65px 20px;
          }

          .platform-section {
            padding: 65px 20px;
          }

          .platform-card {
            padding: 25px;
          }

          .how-section {
            padding: 65px 20px;
          }

          .final-cta {
            margin-left: 20px;
            margin-right: 20px;
          }

        }

      `}</style>

      {/* HERO SECTION */}

      <section className="hero-section">

        <div className="hero-content">

          <div className="hero-badge">
            <span className="badge-dot"></span>
            YOUR CAREER JOURNEY STARTS HERE
          </div>

          <h1>
            Find Opportunities.
            <br />
            <span className="gradient-text">
              Build Your Future.
            </span>
          </h1>

          <p className="hero-description">
            Discover internships, hackathons, scholarships and
            career opportunities that actually match your skills,
            academic background and ambitions.
          </p>

          <div className="hero-buttons">

            <Link to="/signup" className="primary-btn">
              Get Started →
            </Link>

            <Link to="/opportunities" className="secondary-btn">
              Explore Opportunities
            </Link>

          </div>

          <p className="hero-note">
            ✦ One platform. Endless possibilities.
          </p>

        </div>

        <StudentIllustration />

      </section>

      {/* FEATURES SECTION */}

      <section className="features-section">

        <div className="section-heading">

          <span>WHY CAMPUSCONNECT?</span>

          <h2>
            Everything you need to move forward.
          </h2>

          <p>
            Spend less time searching and more time building your future.
          </p>

        </div>

        <div className="feature-grid">

          <div className="feature-card">
            <div className="feature-icon">🎯</div>

            <h3>Smart Eligibility</h3>

            <p>
              Discover opportunities based on your degree, branch,
              CGPA, skills and graduation year.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🚀</div>

            <h3>Discover Opportunities</h3>

            <p>
              Explore internships, hackathons, scholarships and
              exciting career opportunities.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📊</div>

            <h3>Track Applications</h3>

            <p>
              Save opportunities and keep track of your application
              progress in one place.
            </p>
          </div>

        </div>

      </section>

      {/* PLATFORM FEATURES */}

      <section className="platform-section">

        <div className="platform-heading">

          <span>BUILT FOR YOUR SUCCESS</span>

          <h2>
            Your Career Journey,
            <span className="gradient-text"> Simplified.</span>
          </h2>

          <p>
            Everything you need to discover opportunities,
            make smarter decisions and manage your career journey.
          </p>

        </div>

        <div className="platform-grid">

          <div className="platform-card">

            <div className="platform-icon purple-icon">🎯</div>

            <span className="platform-tag">PERSONALIZED</span>

            <h3>Opportunities That Match You</h3>

            <p>
              Discover opportunities according to your academic
              background, skills, interests and eligibility.
            </p>

            <div className="platform-card-bottom">
              <span>Smart Discovery</span>
              <span>↗</span>
            </div>

          </div>

          <div className="platform-card">

            <div className="platform-icon blue-icon">🔍</div>

            <span className="platform-tag">EXPLORE</span>

            <h3>Discover New Possibilities</h3>

            <p>
              Explore internships, hackathons, scholarships
              and other career-building opportunities.
            </p>

            <div className="platform-card-bottom">
              <span>Explore Opportunities</span>
              <span>↗</span>
            </div>

          </div>

          <div className="platform-card">

            <div className="platform-icon pink-icon">📌</div>

            <span className="platform-tag">STAY ORGANIZED</span>

            <h3>Save What Matters</h3>

            <p>
              Keep your interesting opportunities saved
              so you can revisit them whenever you need.
            </p>

            <div className="platform-card-bottom">
              <span>Saved Opportunities</span>
              <span>↗</span>
            </div>

          </div>

          <div className="platform-card">

            <div className="platform-icon green-icon">📊</div>

            <span className="platform-tag">TRACK PROGRESS</span>

            <h3>Manage Your Applications</h3>

            <p>
              Organize your applications and keep track
              of their progress from one place.
            </p>

            <div className="platform-card-bottom">
              <span>Application Tracker</span>
              <span>↗</span>
            </div>

          </div>

        </div>

      </section>

      {/* HOW IT WORKS */}

      <section className="how-section">

        <div className="section-heading">

          <span>GET STARTED</span>

          <h2>
            Your journey starts with three simple steps.
          </h2>

          <p>
            Everything you need to discover and manage opportunities.
          </p>

        </div>

        <div className="steps-grid">

          <div className="step-card">

            <div className="step-number">01</div>

            <div className="step-icon">👤</div>

            <h3>Create Your Profile</h3>

            <p>
              Add your academic details, skills, interests and career goals.
            </p>

          </div>

          <div className="step-card">

            <div className="step-number">02</div>

            <div className="step-icon">🔎</div>

            <h3>Discover Opportunities</h3>

            <p>
              Explore internships, hackathons and scholarships matching your profile.
            </p>

          </div>

          <div className="step-card">

            <div className="step-number">03</div>

            <div className="step-icon">📈</div>

            <h3>Track Your Progress</h3>

            <p>
              Save opportunities and manage your applications from one place.
            </p>

          </div>

        </div>

      </section>

      {/* FINAL CTA */}

      <section className="final-cta">

        <div>

          <span>YOUR FUTURE IS WAITING</span>

          <h2>
            Ready to find your next opportunity?
          </h2>

          <p>
            Take the first step towards your career journey today.
          </p>

          <Link to="/signup" className="cta-button">
            Join CampusConnect →
          </Link>

        </div>

      </section>

    </div>
  );
}

export default Home;