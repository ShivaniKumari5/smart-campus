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
        <div className="col-lg-4 col-md-6">
          <div className="team-member">
            <div className="main-content">
              <img src="assets/images/profile imges.jpg" alt="" />
              <span className="category">Frontened Developer</span>
              <h4>Member 1</h4>
              <ul className="social-icons">
                <li>
                  <Link to="#">
                    <i className="fab fa-facebook" />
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
        <div className="col-lg-4 col-md-6">
          <div className="team-member">
            <div className="main-content">
              <img src="assets/images/profile imges.jpg" alt="" />
              <span className="category">Backened & Database Developer</span>
              <h4>Member 2</h4>
              <ul className="social-icons">
                <li>
                  <Link to="#">
                    <i className="fab fa-facebook" />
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
        <div className="col-lg-4 col-md-6">
          <div className="team-member">
            <div className="main-content">
              <img src="assets/images/profile imges.jpg" alt="" />
              <span className="category"> Full Stack Developer</span>
              <h4> Member 3</h4>
              <ul className="social-icons">
                <li>
                  <Link to="#">
                    <i className="fab fa-facebook" />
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
                Developed the user interface using React.js, HTML, CSS, and JavaScript,
               ensuring a responsive, interactive, and user-friendly experience.
              </p>
              <div className="author">
                <img src="/assets/images/profile imges.jpg" alt="" />
                <span className="category">Frontened Developer</span>
                <h4>Member 1</h4>
              </div>
            </div>
            <div className="item">
              <p>
           Manages server-side functionality, API integration, authentication and 
           database operations using Node.js, Express.js and MongoDB.
              </p>
              <div className="author">
                <img src="/assets/images/profile imges.jpg" alt="" />
                <span className="category">Backened & DB Developer</span>
                <h4>Member 2</h4>
              </div>
            </div>
            <div className="item">
              <p>
              Responsible for project planning, overall development, team coordination 
              and integrating different modules of the application.
              </p>
              <div className="author">
                <img src="/assets/images/profile imges.jpg" alt="" />
                <span className="category">Full Stack Developer</span>
                <h4>Member 3</h4>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-5 align-self-center">
          <div className="section-heading">
            <h6>TESTIMONIALS</h6>
            <h2>What Our Campus Community Says</h2>
            <p>
            "EduSphere makes it easy to access resources, check college notices and stay updated about upcoming events.
             Everything is available in one place!"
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