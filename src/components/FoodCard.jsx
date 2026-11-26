import "./FoodCard.css";

function FoodCard({ image, title, description, price }) {
    return (
        <div className="product-card my-3">
            <div className="product-card-image">
                <img src={image} alt={title} />
            </div>
            <h5>{title}</h5>
            <p>{description}</p>
            <p>${price}</p>
        </div>
    );
}

export default FoodCard