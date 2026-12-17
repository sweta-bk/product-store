"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

export default function ProductDetails() {
    const { id } = useParams();

    const[product,setProduct] = useState(null);
    const[loading,setLoading] = useState(true);

    useEffect(() => {
        fetch(`https://dummyjson.com/products/${id}`)
        .then((response) => response.json())
        .then((data) => setProduct(data))
        .catch((error) => console.log(error))
        .finally(() => setLoading(false));
    }, [id]);
    if (loading) return <p>Loading product...</p>;

    if (!product || !product.id) {
        return <p>Product not found.</p>;
    }
     return(
        <main className="details-page">
            <div className="details-card">
                <div className="details-image">
                    <img src={product.thumbnail} alt={product.title} />
                </div>
                <div className="details-info">
                    <p className="details-category">{product.category}</p>

                    <h1>{product.title}</h1>
                    <p className="details-description">
                        {product.description}
                    </p>

                    <h2>${product.price}</h2>
                    <p> Rating: {product.rating}</p>
                    <p>Stock available: {product.stock}</p>

                    <Link href="/" className="back-button">
                    Back to Products 
                    </Link>
                </div>
            </div>
        </main>
     );
    }
        
