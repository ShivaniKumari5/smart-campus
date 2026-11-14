function Contact(){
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

        <div className="contact-us section" id="contact">
  <div className="container">
    <div className="row">
      <div className="col-lg-6  align-self-center">
        <div className="section-heading">
          <h6>Contact Us</h6>
          <h2>Feel free to contact us anytime</h2>
          <p>
             Thank you for choosing EduSphere! We are here to make your campus experience smarter, easier and more connected.
              If you have any questions, suggestions or need assistance regarding academic resources,
              college notices, events or other campus services, feel free to contact us.
          </p>
          <div className="special-offer">
            <span className="offer">
              <br />
              <em>24/7</em>
            </span>
            <h6>
              Valide: <em>ALWAYS HERE FOR YOU</em>
            </h6>
            <h4>
              SMART CAMPUS SUPPORT 
            </h4>
            <a href="#">
              <i className="fa fa-angle-right" />
            </a>
          </div>
        </div>
      </div>
      
      <div className="col-lg-6">
        <div className="contact-us-content">
          <form id="contact-form" action="" method="post">
            <div className="row">
              <div className="col-lg-12">
                <fieldset>
                  <input
                    type="name"
                    name="name"
                    id="name"
                    placeholder="Your Name..."
                    autoComplete="on"
                    required=""
                  />
                </fieldset>
              </div>
              <div className="col-lg-12">
                <fieldset>
                  <input
                    type="text"
                    name="email"
                    id="email"
                    pattern="[^ @]*@[^ @]*"
                    placeholder="Your E-mail..."
                    required=""
                  />
                </fieldset>
              </div>
              <div className="col-lg-12">
                <fieldset>
                  <textarea
                    name="message"
                    id="message"
                    placeholder="Your Message"
                    defaultValue={""}
                  />
                </fieldset>
              </div>
              <div className="col-lg-12">
                <fieldset>
                  <button
                    type="submit"
                    id="form-submit"
                    className="orange-button"
                  >
                    Send Message Now
                  </button>
                </fieldset>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</div>

        </>
    )

}
export default Contact