import Navbar from "../components/Navbar";
import BottomBar from "../components/BottomBar";
import SlideUp from "../components/SlideUp";

import chef1 from "../assets/images/chef1.jpg";
import chef2 from "../assets/images/chef2.jpg";

import "./About.css";

function About() {
    document.title = "About Exquis";
    return (
        <>
            <Navbar />
            <section className="nos-chefs py-5 d-flex align-items-center text-center">
                <div className="container">
                    <SlideUp><h1 className="rgb-darkblue">Our chefs</h1></SlideUp>
                </div>
            </section>
            <section className="full-height-min bg-darkblue">
                <div className="container-fluid">
                    <div className="row f-row">
                        <div className="col-md-6 img-container-one">
                            <img className="chef-img" src={chef1} alt="img" />
                        </div>
                        <div className="col-md-6 p-5 d-flex justify-content-center align-items-center">
                            <div className="text-center">
                                <h1>John Poirreau</h1>
                                <hr className="mx-auto my-4" />
                                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque, accusamus laudantium deserunt vel quo numquam repellat aliquid velit impedit eligendi quos possimus illo laborum consequatur aperiam deleniti facilis unde sunt dolores magnam aspernatur expedita. Nam ipsum suscipit facilis consectetur minima!</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="nos-chefs py-5 d-flex align-items-center text-center">
                <div className="container">
                    <SlideUp><h1 className="rgb-darkblue">and</h1></SlideUp>
                </div>
            </section>
            <section className="full-height-min bg-darkblue">
                <div className="container-fluid">
                    <div className="row f-row">
                        <div className="col-md-6 p-5 d-flex justify-content-center align-items-center">
                            <div className="text-center">
                                <h1>Jak Poirreau</h1>
                                <hr className="mx-auto my-4" />
                                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque, accusamus laudantium deserunt vel quo numquam repellat aliquid velit impedit eligendi quos possimus illo laborum consequatur aperiam deleniti facilis unde sunt dolores magnam aspernatur expedita. Nam ipsum suscipit facilis consectetur minima!</p>
                            </div>
                        </div>
                        <div className="col-md-6 img-container-one">
                            <img className="chef-img" src={chef2} alt="img" />
                        </div>
                    </div>
                </div>
            </section>
            <BottomBar/>
        </>
    );
}

export default About