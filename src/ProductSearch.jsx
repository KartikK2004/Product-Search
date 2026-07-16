import React, { useState } from "react";
import products from "./assets/all_product";
import "./Product.css";

const ProductSearch = () => {
    const [id, setId] = useState("");
    const [product, setProduct] = useState(null);

    const searchProduct = () => {
        const result = products.find(
            (item) => item.id === Number(id)
        );

        setProduct(result || null);
    };

    return (
        <div className="container mt-5 main-container" >
            <div className="card p-4 shadow">
                <h2 className="text-center mb-4">
                    Product Search By ID
                </h2>

                <div className="input-group mb-3">
                    <input
                        type="number"
                        className="form-control"
                        placeholder="Enter Product ID"
                        value={id}
                        onChange={(e) => setId(e.target.value)}
                    />

                    <button
                        className="btn btn-primary"
                        onClick={searchProduct}
                    >
                        Search
                    </button>
                </div>

                {product ? (
                    <div className="text-center">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="img-fluid rounded mb-3"
                            style={{ maxWidth: "250px" }}
                        />

                        <h3>{product.name}</h3>
                        <h4 className="text-success">
                            ₹{product.new_price}
                        </h4>

                        <p>{product.description}</p>
                    </div>
                ) : (
                    <p className="text-center text-danger">
                        Enter a Product ID and click Search
                    </p>
                )}
            </div>
        </div>
    );
};

export default ProductSearch;