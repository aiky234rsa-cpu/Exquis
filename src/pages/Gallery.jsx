import Navbar from "../components/Navbar";
import HeroSlider from "../components/HeroSlider";
import BottomBar from "../components/BottomBar";

import img1 from "../assets/images/showcase.jpg";
import img2 from "../assets/images/food1.jpg";
import img3 from "../assets/images/food2.jpg";
import img4 from "../assets/images/food3.jpg";

function Gallery() {
    document.title = "Gallery | Exquis";
    const images = [
        img1,
        img2,
        img3,
        img4
    ]

    return(
        <>
            <Navbar/>
            <HeroSlider images={images}/>
            <BottomBar/>
        </>
    );
}

export default Gallery