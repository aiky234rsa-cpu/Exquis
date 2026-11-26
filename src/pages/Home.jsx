import Navbar from "../components/Navbar.jsx"
import SlideUp from "../components/SlideUp.jsx";
import BottomBar from "../components/BottomBar.jsx";

import "./Home.css";
import logo from "../assets/images/ExquisLogo.png";
import food1 from "../assets/images/food1.jpg";
import food2 from "../assets/images/food2.jpg";
import food3 from "../assets/images/food3.jpg";
import food4 from "../assets/images/food4.jpg";
import food5 from "../assets/images/food5.jpg";
import food6 from "../assets/images/food6.jpg";

function Home() {
    document.title = "Exquis";
    return (
        <>
            <Navbar />
            <section className="showcase d-flex align-items-center text-center">
                <div className="container">
                    <SlideUp>
                        <img className="showcase-logo" src={logo} alt="Exquis" />
                    </SlideUp>
                </div>
            </section>
            <section className="py-5 d-flex align-items-center text-center bg-clr-beige full-height">
                <div className="container">
                    <SlideUp>
                        <h5>We're pleased to serve you</h5>
                        <br />
                        <h3>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Distinctio porro adipisci aspernatur illo voluptatum. Repellendus, quia amet, sequi laborum aspernatur optio quisquam mollitia expedita magni est quibusdam ratione quo magnam.</h3>
                        <br />
                        <button className="normal-button">More info</button>
                    </SlideUp>
                </div>
            </section>
            <section className="split-section bg-light">
                <div className="split-text">
                    <div className="text-center">
                        <SlideUp>
                            <h5>Food made with love</h5>
                            <hr className="mx-auto my-4" />
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem porro tenetur unde aut repellendus labore, in est alias accusantium, nemo dolorum esse, ipsam ratione ipsum soluta. Nesciunt quas debitis eligendi!</p>
                            <button className="normal-button mt-4">Show menu</button>
                        </SlideUp>
                    </div>
                </div>
                <div className="split-image">
                    <img src={food1} alt="Food made with love" />
                </div>
            </section>
            <section className="split-section bg-light">
                <div className="split-image">
                    <img src={food2} alt="Raw materials" />
                </div>
                <div className="split-text">
                    <div className="text-center">
                        <SlideUp>
                            <h5>Raw materials</h5>
                            <hr className="mx-auto my-4" />
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem porro tenetur unde aut repellendus labore, in est alias accusantium, nemo dolorum esse, ipsam ratione ipsum soluta. Nesciunt quas debitis eligendi!</p>
                        </SlideUp>
                    </div>
                </div>
            </section>
            <section className="py-5 text-center bg-clr-beige">
                <div className="container">
                    <SlideUp>
                        <h1>Follow us on Instagram!</h1>
                        <h2 className="my-4">@exquis</h2>
                        <div className="row g-2">
                            <div className="col-6 col-md-3">
                                <div className="image-square">
                                    <img className="hover-image" src={food3} alt="image" />
                                </div>
                            </div>
                            <div className="col-6 col-md-3">
                                <div className="image-square">
                                    <img className="hover-image" src={food4} alt="image" />
                                </div>
                            </div>
                            <div className="col-6 col-md-3">
                                <div className="image-square">
                                    <img className="hover-image" src={food5} alt="image" />
                                </div>
                            </div>
                            <div className="col-6 col-md-3">
                                <div className="image-square">
                                    <img className="hover-image" src={food6} alt="image" />
                                </div>
                            </div>
                        </div>
                    </SlideUp>
                </div>
            </section>
            <BottomBar />
        </>
    );
}

export default Home