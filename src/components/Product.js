import React from 'react';

export default function Product({ 
    product, 
    index, 
    incrementQuantity, 
    decrementQuantity, 
    removeItem 
}) {

    return (
        <div className='row align-items-center mb-3'>

            {/* Image */}
            <div className='col-2 text-center'>
                <img 
                    src={product.image} 
                    alt={product.name} 
                    style={{ 
                        width: "100px", 
                        height: "100px", 
                        objectFit: "contain"   // ✅ BEST FIT
                    }}
                />
            </div>

            {/* Name & Price */}
            <div className='col-3'>
                <h5>
                    {product.name}
                    <span className="badge bg-secondary ms-2">
                        ₹{product.price}
                    </span>
                </h5>
            </div>

            {/* Quantity Buttons */}
            <div className="col-3">
                <div className="btn-group">
                    <button 
                        className="btn btn-danger" 
                        onClick={() => decrementQuantity(index)}
                    >
                        -
                    </button>

                    <button className="btn btn-warning">
                        {product.quantity}
                    </button>

                    <button 
                        className="btn btn-success"
                        onClick={() => incrementQuantity(index)}
                    >
                        +
                    </button>
                </div>
            </div>

            {/* Total */}
            <div className="col-2">
                ₹{product.quantity * product.price}
            </div>

            {/* Remove */}
            <div className="col-2">
                <button 
                    className="btn btn-dark w-100"
                    onClick={() => removeItem(index)}
                >
                    Remove
                </button>
            </div>

        </div>
    );
}