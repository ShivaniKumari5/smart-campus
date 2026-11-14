// import { Link } from "react-router-dom";

// function Home(){
//     return(
// <>
// <div className="main-banner" id="top">
//   <div className="container">
//     <div className="row">
//       <div className="col-lg-12">
//         <div className="owl-carousel owl-banner">
//           <div className="item item-1">
//             <div className="header-text">
//               <span className="category">Our Courses</span>
//               <h2>With Scholar Teachers, Everything Is Easier</h2>
//               <p>
//                 Scholar is free CSS template designed by TemplateMo for online
//                 educational related websites. This layout is based on the famous
//                 Bootstrap v5.3.0 framework.
//               </p>
//               <div className="buttons">
//                 <div className="main-button">
//                 <Link to="#">Request Demo</Link>
//                 </div>
//                 <div className="icon-button">
//                 <Link to="#">
//                     <i className="fa fa-play" /> What's Scholar?
//                   </Link>
//                 </div>
//               </div>
//             </div>
//           </div>
//           <div className="item item-2">
//             <div className="header-text">
//               <span className="category">Best Result</span>
//               <h2>Get the best result out of your effort</h2>
//               <p>
//                 You are allowed to use this template for any educational or
//                 commercial purpose. You are not allowed to re-distribute the
//                 template ZIP file on any other website.
//               </p>
//               <div className="buttons">
//                 <div className="main-button">
//                 <Link to="#">Request Demo</Link>
//                 </div>
//                 <div className="icon-button">
//                 <Link to="#">
//                     <i className="fa fa-play" /> What's the best result?
//                   </Link>
//                 </div>
//               </div>
//             </div>
//           </div>
//           <div className="item item-3">
//             <div className="header-text">
//               <span className="category">Online Learning</span>
//               <h2>Online Learning helps you save the time</h2>
//               <p>
//                 Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
//                 eiusmod temporious incididunt ut labore et dolore magna aliqua
//                 suspendisse.
//               </p>
//               <div className="buttons">
//                 <div className="main-button">
//                 <Link to="#">Request Demo</Link>
//                 </div>
//                 <div className="icon-button">
//                 <Link to="#">
//                     <i className="fa fa-play" /> What's Online Course?
//                   </Link>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   </div>
// </div>

// </>

        
    

//     )
// }
// export default Home;
import { Link } from "react-router-dom";
import { useEffect } from "react"; // <-- Imported useEffect

function Home() {
  
  // <-- Added this useEffect to start the carousel -->
  useEffect(() => {
    // We use a small timeout to ensure jQuery and Owl Carousel are fully loaded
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
                    <span className="category">Our Resources</span>
                    <h2>Our Resources- Everything You Need in One Place</h2>
                    <p>
                     This Section provides students and faculty 
                     with easy access to important academic and 
                     campus-related resources through a single digital platform.
                    </p>
                    <div className="buttons">
                      <div className="main-button">
                        <Link to="#">Request Demo</Link>
                      </div>
                      <div className="icon-button">
                        <Link to="#">
                          <i className="fa fa-play" /> What's Scholar?
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="item item-2">
                  <div className="header-text">
                    <span className="category">Our Notice</span>
                    <h2>Our Notices- Stay Updated, Stay Connected</h2>
                    <p>
                      The Notice section keeps students, faculty and staff informed about
                      important campus announcements and upcoming activities. It provides a 
                      centralised platform for sharing timely information.
                    </p>
                    <div className="buttons">
                      <div className="main-button">
                        <Link to="#">Request Demo</Link>
                      </div>
                      <div className="icon-button">
                        <Link to="#">
                          <i className="fa fa-play" /> What's the best result?
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="item item-3">
                  <div className="header-text">
                    <span className="category">Our Events</span>
                    <h2>Our Events- Explore, Participate & Celebrate it</h2>
                    <p>
                      The Events section allows students to discover upcoming college activities,
                      participate in competitions and stay connected with campus celebrations.It 
                      makes event management and student participation easier and more organised.
                    </p>
                    <div className="buttons">
                      <div className="main-button">
                        <Link to="#">Request Demo</Link>
                      </div>
                      <div className="icon-button">
                        <Link to="#">
                          <i className="fa fa-play" /> What's Online Course?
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