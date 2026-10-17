export default function User_Header() {
    return (
        <>
            {/* ***** Header Area Start ***** */}
            <header className="header-area header-sticky">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <nav className="main-nav">
                                {/* ***** Logo Start ***** */}
                                <link to="index.html" className="logo">
                                    <h1>Scholar</h1>
                                </link>
                                {/* ***** Logo End ***** */}
                                {/* ***** Serach Start ***** */}
                                <div className="search-input">
                                    <form id="search" action="#">
                                        <input
                                            type="text"
                                            placeholder="Type Something"
                                            id="searchText"
                                            name="searchKeyword"
                                            onkeypress="handle"
                                        />
                                        <i className="fa fa-search" />
                                    </form>
                                </div>
                                {/* ***** Serach Start ***** */}
                                {/* ***** Menu Start ***** */}
                                <ul className="nav">
                                    <li className="scroll-to-section">
                                        <link to="#top" className="active">
                                            Home
                                        </link>
                                    </li>
                                    <li className="scroll-to-section">
                                        <a href="#services">Services</a>
                                    </li>
                                    <li className="scroll-to-section">
                                        <a href="#courses">Courses</a>
                                    </li>
                                    <li className="scroll-to-section">
                                        <a href="#team">Team</a>
                                    </li>
                                    <li className="scroll-to-section">
                                        <a href="#events">Events</a>
                                    </li>
                                    <li className="scroll-to-section">
                                        <a href="#contact">Register Now!</a>
                                    </li>
                                </ul>
                                <a className="menu-trigger">
                                    <span>Menu</span>
                                </a>
                                {/* ***** Menu End ***** */}
                            </nav>
                        </div>
                    </div>
                </div>
            </header>
            {/* ***** Header Area End ***** */}
        </>
    )
}
