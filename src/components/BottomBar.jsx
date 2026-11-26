import logo from "../assets/images/ExquisLogo.png";
import "./BottomBar.css";

function BottomBar() {
    return (
        <>
            <section className="py-5 text-center bg-clr-beige">
                <img className="showcase-logo" src={logo} alt="Exquis" />
                <div className="container">
                    <h4>Scedhules</h4>
                    <hr className="mx-auto my-4 small-hr" />
                    <h2>Tuesday to Friday: 12AM - 8PM</h2>
                    <h2>Saturday to Sunday: 10AM - 7PM</h2>
                    <div className="row g-5 mt-5">
                        <div className="col-md-4">
                            <h5>Address</h5>
                            <p>15 Maliwan, 123456 Place, Country</p>
                        </div>
                        <div className="col-md-4">
                            <i className="mx-2 bi bi-facebook"></i>
                            <i className="mx-2 bi bi-instagram"></i>
                            <i className="mx-2 bi bi-youtube"></i>
                        </div>
                        <div className="col-md-4">
                            <h5>Contact</h5>
                            <p>aiky234rsa@gmail.com, 01 23 45 67</p>
                        </div>
                    </div>
                    <hr className="my-4"/>
                    <div className="row g-3">
                        <div className="col-md-3">
                            <a href="#">Legal Notices</a>
                        </div>
                        <div className="col-md-3">
                            <a href="#">Cookie Policy</a>
                        </div>
                        <div className="col-md-3">
                            <a href="#">Privacy Policy</a>
                        </div>
                        <div className="col-md-3">
                            <a href="#">Terms of use</a>
                        </div>
                    </div>
                    <p className="mt-3">©2067 by AI Scuti</p>
                </div>
            </section>
        </>
    );
}

export default BottomBar