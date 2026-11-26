import Navbar from "../components/Navbar.jsx";
import SlideUp from "../components/SlideUp.jsx";
import FoodCard from "../components/FoodCard.jsx";
import BottomBar from "../components/BottomBar.jsx"

import starter1 from "../assets/images/food5.jpg";

import "./Menu.css";

function Menu() {
    document.title = "Menu | Exquis";
    return(
        <>
            <Navbar/>
            <section className="py-5 d-flex align-items-center text-center menu">
                <div className="container half-width">
                    <SlideUp>
                        <h1 className="rgb-darkblue">Menu</h1>
                        <h5>Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus illum quos deserunt veritatis, officiis voluptates.</h5>
                    </SlideUp>
                </div>
            </section>
            <section className="py-5 d-flex justify-content-center text-center menu-rest">
                <div className="containe half-width">
                    <SlideUp><h3>Starters</h3></SlideUp>
                    <div className="row my-2">
                        <div className="col-md-4">
                            <FoodCard image={starter1} title="Ramen" description="Lorem ipsum dolor sit amet consectetur adipisicing elit" price="10"/>
                        </div>
                        <div className="col-md-4">
                            <FoodCard image={starter1} title="Ramen" description="Lorem ipsum dolor sit amet consectetur adipisicing elit" price="10"/>
                        </div>
                        <div className="col-md-4">
                            <FoodCard image={starter1} title="Ramen" description="Lorem ipsum dolor sit amet consectetur adipisicing elit" price="10"/>
                        </div>
                        <div className="col-md-4">
                            <FoodCard image={starter1} title="Ramen" description="Lorem ipsum dolor sit amet consectetur adipisicing elit" price="10"/>
                        </div>
                        <div className="col-md-4">
                            <FoodCard image={starter1} title="Ramen" description="Lorem ipsum dolor sit amet consectetur adipisicing elit" price="10"/>
                        </div>
                    </div>

                    <SlideUp><h3>Main Course</h3></SlideUp>
                    <div className="row my-2">
                        <div className="col-md-4">
                            <FoodCard image={starter1} title="Ramen" description="Lorem ipsum dolor sit amet consectetur adipisicing elit" price="10"/>
                        </div>
                        <div className="col-md-4">
                            <FoodCard image={starter1} title="Ramen" description="Lorem ipsum dolor sit amet consectetur adipisicing elit" price="10"/>
                        </div>
                        <div className="col-md-4">
                            <FoodCard image={starter1} title="Ramen" description="Lorem ipsum dolor sit amet consectetur adipisicing elit" price="10"/>
                        </div>
                        <div className="col-md-4">
                            <FoodCard image={starter1} title="Ramen" description="Lorem ipsum dolor sit amet consectetur adipisicing elit" price="10"/>
                        </div>
                        <div className="col-md-4">
                            <FoodCard image={starter1} title="Ramen" description="Lorem ipsum dolor sit amet consectetur adipisicing elit" price="10"/>
                        </div>
                    </div>

                    <SlideUp><h3>Dessert</h3></SlideUp>
                    <div className="row my-2">
                        <div className="col-md-4">
                            <FoodCard image={starter1} title="Ramen" description="Lorem ipsum dolor sit amet consectetur adipisicing elit" price="10"/>
                        </div>
                        <div className="col-md-4">
                            <FoodCard image={starter1} title="Ramen" description="Lorem ipsum dolor sit amet consectetur adipisicing elit" price="10"/>
                        </div>
                        <div className="col-md-4">
                            <FoodCard image={starter1} title="Ramen" description="Lorem ipsum dolor sit amet consectetur adipisicing elitf" price="10"/>
                        </div>
                        <div className="col-md-4">
                            <FoodCard image={starter1} title="Ramen" description="Lorem ipsum dolor sit amet consectetur adipisicing elit" price="10"/>
                        </div>
                        <div className="col-md-4">
                            <FoodCard image={starter1} title="Ramen" description="Lorem ipsum dolor sit amet consectetur adipisicing elit" price="10"/>
                        </div>
                    </div>
                </div>
            </section>
            <BottomBar/>
        </>
    );
}

export default Menu