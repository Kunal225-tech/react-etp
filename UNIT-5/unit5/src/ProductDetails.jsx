import { useState,useEffect } from "react";
import { useParams , Link } from "react-router-dom";

function ProductDetails() {
    const { id} = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        fetch(`https://fakestoreapi.com/products/${id}`)
        .then(res => res.json())
        .then(data => {
            setProduct(data);
            setLoading(false);
        })
        .catch(err => {
            console.error(err);
            setLoading(false);
        })
    },[id]);
    if(loading){
        return <h1>Loading...</h1>
    }
    if(!product){
        return <h1>Product not found</h1>
    }
    return(
        <>
        <Link to="/">Back to Products</Link>
        <h1>{product.title}</h1>
        <img src={product.image} alt={product.title} />
        <p>{product.description}</p>
        <p>Price: ${product.price}</p>
        <p>Category: {product.category}</p>
        </>
    )
}
export default ProductDetails;