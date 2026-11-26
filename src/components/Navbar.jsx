import "./Navbar.css";
import logo from "../assets/images/ExquisLogo.png";

function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg sticky-top">
            <div className="container">
                <a className="navbar-brand" href="/">
                    <img src={logo} alt="Exquis" height="40px"/>
                </a>
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarContent"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarContent">
                    <ul className="navbar-nav position-absolute start-50 translate-middle-x">
                        <li className="nav-item">
                            <a className="nav-link link" href="/about">About</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link link" href="/menu">Menu</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link link" href="/gallery">Gallery</a>
                        </li>
                    </ul>
                    <div className="ms-auto d-flex gap-3">
                        <a href="#">
                            <i className="bi bi-facebook"></i>
                        </a>
                        <a href="#">
                            <i className="bi bi-instagram"></i>
                        </a>
                        <a href="#">
                            <i className="bi bi-youtube"></i>
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar