function ProductCard(props){
    return (
        <>
        <div className="product-card">
            <img src={props.image} alt={props.name} />
            <h2>{props.name}</h2>
            <p>{props.description}</p>
            <p>Price: ${props.price}</p>
            { <button onClick={props.addToCart}>Add To Cart</button>}
            <input type="checkbox" onChange={props.checked}/>
        </div>
        </>
    );
}
export default ProductCard;