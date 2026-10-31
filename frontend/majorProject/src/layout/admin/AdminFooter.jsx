import { Link } from "react-router-dom";

function AdminFooter(){
    return(
        <>
        <footer>
  <div className="container">
    <div className="col-lg-12">
      <p>
        Copyright © 2036 Scholar Organization. All rights reserved.
        &nbsp;&nbsp;&nbsp; Design:{" "}
        <Link to="https://templatemo.com" rel="nofollow" target="_blank">
          TemplateMo
        </Link>{" "}
        Distribution:{" "}
        <Link to="https://themewagon.com" rel="nofollow" target="_blank">
          ThemeWagon
        </Link>
      </p>
    </div>
  </div>
</footer>

        </>
    )
}
export default AdminFooter;