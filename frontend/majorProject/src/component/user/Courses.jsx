import { useEffect } from "react";
import { Link } from "react-router-dom";
function Courses()
{
  useEffect(() => {
    const timer = setTimeout(() => {
      // 1. Make sure jQuery and Isotope are loaded
      if (window.$ && window.$.fn.isotope) {
        const $grid = window.$(".event_box");
        
        // 2. Initialize Isotope
        $grid.isotope({
          itemSelector: ".event_outer",
          layoutMode: "fitRows",
        });

        // 3. Listen for clicks on the filter buttons
        window.$(".event_filter a").on("click", function (e) {
          e.preventDefault(); // Stop the page from jumping to the top
          
          // Remove active class from all buttons and add to the clicked one
          window.$(".event_filter a").removeClass("is_active");
          window.$(this).addClass("is_active");
          
          // Get the filter value (e.g., ".design") and apply it
          const filterValue = window.$(this).attr("data-filter");
          $grid.isotope({ filter: filterValue });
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
    
  <section className="section courses" id="courses">
    <div className="container">
      <div className="row">
        <div className="col-lg-12 text-center">
          <div className="section-heading">
            <h6>Latest Courses</h6>
            <h2>Latest Courses</h2>
          </div>
        </div>
      </div>
      <ul className="event_filter">
  <li>
    <a className="is_active" href="#!" data-filter="*">
      Show All
    </a>
  </li>
  <li>
    <a href="#!" data-filter=".design">
      Webdesign
    </a>
  </li>
  <li>
    <a href="#!" data-filter=".development">
      Development
    </a>
  </li>
  <li>
    <a href="#!" data-filter=".wordpress">
      Wordpress
    </a>
  </li>
</ul>
      <div className="row event_box">
        <div className="col-lg-4 col-md-6 align-self-center mb-30 event_outer col-md-6 design">
          <div className="events_item">
            <div className="thumb">
              <Link to="#">
                <img src="assets/images/course-01.jpg" alt="" />
              </Link>
              <span className="category">Webdesign</span>
              <span className="price">
                <h6>
                  <em>$</em>160
                </h6>
              </span>
            </div>
            <div className="down-content">
              <span className="author">Stella Blair</span>
              <h4>Learn Web Design</h4>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 align-self-center mb-30 event_outer col-md-6  development">
          <div className="events_item">
            <div className="thumb">
              <Link to="#">
                <img src="assets/images/course-02.jpg" alt="" />
              </Link>
              <span className="category">Development</span>
              <span className="price">
                <h6>
                  <em>$</em>340
                </h6>
              </span>
            </div>
            <div className="down-content">
              <span className="author">Cindy Walker</span>
              <h4>Web Development Tips</h4>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 align-self-center mb-30 event_outer col-md-6 design wordpress">
          <div className="events_item">
            <div className="thumb">
              <Link to="#">
                <img src="assets/images/course-03.jpg" alt="" />
              </Link>
              <span className="category">Wordpress</span>
              <span className="price">
                <h6>
                  <em>$</em>640
                </h6>
              </span>
            </div>
            <div className="down-content">
              <span className="author">David Hutson</span>
              <h4>Latest Web Trends</h4>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 align-self-center mb-30 event_outer col-md-6 development">
          <div className="events_item">
            <div className="thumb">
              <Link to="#">
                <img src="assets/images/course-04.jpg" alt="" />
              </Link>
              <span className="category">Development</span>
              <span className="price">
                <h6>
                  <em>$</em>450
                </h6>
              </span>
            </div>
            <div className="down-content">
              <span className="author">Stella Blair</span>
              <h4>Online Learning Steps</h4>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 align-self-center mb-30 event_outer col-md-6 wordpress development">
          <div className="events_item">
            <div className="thumb">
              <Link to="#">
                <img src="assets/images/course-05.jpg" alt="" />
              </Link>
              <span className="category">Wordpress</span>
              <span className="price">
                <h6>
                  <em>$</em>320
                </h6>
              </span>
            </div>
            <div className="down-content">
              <span className="author">Sophia Rose</span>
              <h4>Be a WordPress Master</h4>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 align-self-center mb-30 event_outer col-md-6 wordpress design">
          <div className="events_item">
            <div className="thumb">
              <Link to="#">
                <img src="assets/images/course-06.jpg" alt="" />
              </Link>
              <span className="category">Webdesign</span>
              <span className="price">
                <h6>
                  <em>$</em>240
                </h6>
              </span>
            </div>
            <div className="down-content">
              <span className="author">David Hutson</span>
              <h4>Full Stack Developer</h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  <div className="section fun-facts">
    <div className="container">
      <div className="row">
        <div className="col-lg-12">
          <div className="wrapper">
            <div className="row">
              <div className="col-lg-3 col-md-6">
                <div className="counter">
                  <h2
                    className="timer count-title count-number"
                    data-to={150}
                    data-speed={1000}
                  />
                  <p className="count-text ">Happy Students</p>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="counter">
                  <h2
                    className="timer count-title count-number"
                    data-to={804}
                    data-speed={1000}
                  />
                  <p className="count-text ">Course Hours</p>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="counter">
                  <h2
                    className="timer count-title count-number"
                    data-to={50}
                    data-speed={1000}
                  />
                  <p className="count-text ">Employed Students</p>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="counter end">
                  <h2
                    className="timer count-title count-number"
                    data-to={15}
                    data-speed={1000}
                  />
                  <p className="count-text ">Years Experience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</>

)
    

}
export default Courses;