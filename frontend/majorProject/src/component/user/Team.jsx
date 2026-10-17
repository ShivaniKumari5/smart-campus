import { useEffect } from "react";
import { Link } from "react-router-dom";
function Team(){
     // Initialize the Testimonials Carousel
  useEffect(() => {
    const timer = setTimeout(() => {
      if (window.$ && window.$.fn.owlCarousel) {
        window.$(".owl-testimonials").owlCarousel({
          loop: true,
          margin: 10,
          nav: true,
          dots: true,
          autoplay: true,
          autoplayTimeout: 5000,
          items: 1,
           navText: [
            "<i class='fa fa-angle-left'></i>",
            "<i class='fa fa-angle-right'></i>"
          ]
        });
      }
    }, 100);

    return () => clearTimeout(timer);
  }, []);
    return(
        <>
         {/* ADD THIS PAGE HEADING BLOCK */}
          <div className="page-heading">
            <div className="container">
              <div className="row">
                <div className="col-lg-12">
                  <div className="header-text">
                    <h2>Our Services</h2>
                    <p>Explore what we offer</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* END OF PAGE HEADING */}

  <div className="team section" id="team">
    <div className="container">
      <div className="row">
        <div className="col-lg-3 col-md-6">
          <div className="team-member">
            <div className="main-content">
              <img src="assets/images/member-01.jpg" alt="" />
              <span className="category">UX Teacher</span>
              <h4>Sophia Rose</h4>
              <ul className="social-icons">
                <li>
                  <Link to="#">
                    <i className="fab fa-facebook" />
                  </Link>
                </li>
                <li>
                  <Link to="#">
                    <i className="fab fa-twitter" />
                  </Link>
                </li>
                <li>
                  <Link to="#">
                    <i className="fab fa-linkedin" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-md-6">
          <div className="team-member">
            <div className="main-content">
              <img src="assets/images/member-02.jpg" alt="" />
              <span className="category">Graphic Teacher</span>
              <h4>Cindy Walker</h4>
              <ul className="social-icons">
                <li>
                  <Link to="#">
                    <i className="fab fa-facebook" />
                  </Link>
                </li>
                <li>
                  <Link to="#">
                    <i className="fab fa-twitter" />
                  </Link>
                </li>
                <li>
                  <Link to="#">
                    <i className="fab fa-linkedin" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-md-6">
          <div className="team-member">
            <div className="main-content">
              <img src="assets/images/member-03.jpg" alt="" />
              <span className="category">Full Stack Master</span>
              <h4>David Hutson</h4>
              <ul className="social-icons">
                <li>
                  <Link to="#">
                    <i className="fab fa-facebook" />
                  </Link>
                </li>
                <li>
                  <Link to="#">
                    <i className="fab fa-twitter" />
                  </Link>
                </li>
                <li>
                  <Link to="#">
                    <i className="fab fa-linkedin" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-md-6">
          <div className="team-member">
            <div className="main-content">
              <img src="assets/images/member-04.jpg" alt="" />
              <span className="category">Digital Animator</span>
              <h4>Stella Blair</h4>
              <ul className="social-icons">
                <li>
                  <Link to="#">
                    <i className="fab fa-facebook" />
                  </Link>
                </li>
                <li>
                  <Link to="#">
                    <i className="fab fa-twitter" />
                  </Link>
                </li>
                <li>
                  <Link to="#">
                    <i className="fab fa-linkedin" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div className="section testimonials">
    <div className="container">
      <div className="row">
        <div className="col-lg-7">
          <div className="owl-carousel owl-testimonials">
            <div className="item">
              <p>
                “Please tell your friends or collegues about TemplateMo website.
                Anyone can access the website to download free templates. Thank
                you for visiting.”
              </p>
              <div className="author">
                <img src="/assets/images/testimonial-author.jpg" alt="" />
                <span className="category">Full Stack Master</span>
                <h4>Claude David</h4>
              </div>
            </div>
            <div className="item">
              <p>
                “Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
                ipsum suspendisse ultrices gravid.”
              </p>
              <div className="author">
                <img src="/assets/images/testimonial-author.jpg" alt="" />
                <span className="category">UI Expert</span>
                <h4>Thomas Jefferson</h4>
              </div>
            </div>
            <div className="item">
              <p>
                “Scholar is free website template provided by TemplateMo for
                educational related websites. This CSS layout is based on
                Bootstrap v5.3.0 framework.”
              </p>
              <div className="author">
                <img src="/assets/images/testimonial-author.jpg" alt="" />
                <span className="category">Digital Animator</span>
                <h4>Stella Blair</h4>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-5 align-self-center">
          <div className="section-heading">
            <h6>TESTIMONIALS</h6>
            <h2>What they say about us?</h2>
            <p>
              You can search free CSS templates on Google using different
              keywords such as templatemo portfolio, templatemo gallery,
              templatemo blue color, etc.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</>

    )

}
export default Team;