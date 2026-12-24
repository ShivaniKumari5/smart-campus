import { Link } from "react-router-dom";
import { useEffect } from "react";

function Home() {
  // start the owl carousel after the page is loaded
  useEffect(() => {
    const timer = setTimeout(() => {
      if (window.$ && window.$.fn.owlCarousel) {
        window.$(".owl-banner").owlCarousel({
          loop: true,
          margin: 0,
          nav: true,
          dots: false,
          autoplay: true,
          autoplayTimeout: 5000,
          autoplayHoverPause: true,
          items: 1,
          navText: ["<i class='fa fa-angle-left'></i>", "<i class='fa fa-angle-right'></i>"]
        });
      }
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div className="main-banner" id="top">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="owl-carousel owl-banner">
                <div className="item item-1">
                  <div className="header-text">
                    <span className="category">Our Events</span>
                    <h2>Explore, Participate &amp; Celebrate</h2>
                    <p>Discover upcoming college events like Christmas Fest and see all the competitions inside them, such as painting and singing.</p>
                    <div className="buttons">
                      <div className="main-button">
                        <Link to="/event">View Events</Link>
                      </div>
                      <div className="icon-button">
                        <Link to="/service">
                          <i className="fa fa-play" /> Our Services
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="item item-2">
                  <div className="header-text">
                    <span className="category">Competitions</span>
                    <h2>Register and Show Your Talent</h2>
                    <p>Register for a competition and your request goes to the teacher in charge. The teacher approves you and manages the competition.</p>
                    <div className="buttons">
                      <div className="main-button">
                        <Link to="/register">Register Now</Link>
                      </div>
                      <div className="icon-button">
                        <Link to="/login">
                          <i className="fa fa-play" /> Login
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="item item-3">
                  <div className="header-text">
                    <span className="category">Certificates</span>
                    <h2>Win, Get Certified</h2>
                    <p>Winners (1st, 2nd, 3rd) and participants get a certificate that you can print or save as PDF.</p>
                    <div className="buttons">
                      <div className="main-button">
                        <Link to="/myregistrations">My Registrations</Link>
                      </div>
                      <div className="icon-button">
                        <Link to="/event">
                          <i className="fa fa-play" /> All Events
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default Home;
