import { Link } from "react-router-dom";

function Services() {
  return (
    <>
      <div className="page-heading">
        <div className="container">
          <div className="header-text">
            <h2>Event Services</h2>
            <p>Everything our smart campus offers for events</p>
          </div>
        </div>
      </div>

      <div className="services section" id="services">
        <div className="container">
          <div className="row">
        <div className="col-lg-4 col-md-6 mb-4">
          <div className="service-item">
            <div className="icon">
              <img src="/assets/images/service-03.png" alt="events" />
            </div>
            <div className="main-content">
              <h4>Events &amp; Competitions</h4>
              <p>Admin creates events like Christmas Fest and adds competitions such as painting and singing. A teacher is assigned to each competition.</p>
              <div className="main-button">
                <Link to="/event">View Events</Link>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 mb-4">
          <div className="service-item">
            <div className="icon">
              <img src="/assets/images/service-01.png" alt="registration" />
            </div>
            <div className="main-content">
              <h4>Registration &amp; Results</h4>
              <p>Students register for a competition. The assigned teacher approves the request, manages the competition and declares the 1st, 2nd and 3rd winners.</p>
              <div className="main-button">
                <Link to="/myregistrations">My Registrations</Link>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 mb-4">
          <div className="service-item">
            <div className="icon">
              <img src="/assets/images/service-02.png" alt="certificates" />
            </div>
            <div className="main-content">
              <h4>Resources &amp; Certificates</h4>
              <p>Teachers request rooms and equipment for their competition. Winners and participants get a certificate that can be printed as PDF.</p>
              <div className="main-button">
                <Link to="/login">Login</Link>
              </div>
            </div>
          </div>
        </div>
          </div>
        </div>
      </div>

      <div className="home-features">
        <div className="container">
          <div className="section-heading text-center mb-4">
            <h2>How it works</h2>
          </div>
          <div className="row">
        <div className="col-lg-3 col-md-6 mb-4">
          <div className="feature-card">
            <div className="icon">1</div>
            <h4>Admin adds event</h4>
            <p>Creates the event, its competitions and assigns a teacher.</p>
          </div>
        </div>
        <div className="col-lg-3 col-md-6 mb-4">
          <div className="feature-card">
            <div className="icon">2</div>
            <h4>Student registers</h4>
            <p>Picks a competition from the event and registers.</p>
          </div>
        </div>
        <div className="col-lg-3 col-md-6 mb-4">
          <div className="feature-card">
            <div className="icon">3</div>
            <h4>Teacher manages</h4>
            <p>Approves students, requests resources and declares the result.</p>
          </div>
        </div>
        <div className="col-lg-3 col-md-6 mb-4">
          <div className="feature-card">
            <div className="icon">4</div>
            <h4>Get certificate</h4>
            <p>Winners and participants download their certificate.</p>
          </div>
        </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default Services;
