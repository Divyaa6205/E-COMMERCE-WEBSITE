import React, { useContext,useState } from 'react';
import './ProductDisplay.css';
import star_icon from "../Assets/star_icon.png";
import star_dull_icon from "../Assets/star_dull_icon.png";
import { ShopContext } from '../../Context/ShopContext';

const ProductDisplay = (props) => {
    const { product } = props;
const{addToCart}= useContext(ShopContext);
// Size select karne ke liye state
    const [selectedSize, setSelectedSize] = useState(null);
    
    // Add to cart button state (color aur text change karne ke liye)
    const [isAdded, setIsAdded] = useState(false);

    const handleAddToCart = () => {
        addToCart(product.id);
        setIsAdded(true);

        // 2 seconds ke baad button wapas normal ho jayega
        setTimeout(() => {
            setIsAdded(false);
        }, 2000);
    };


    return (
        <div className='productDisplay'>
            
            {/* LEFT SECTION - IMAGES */}
            <div className='productDisplay-left'>
                <div className='productDisplay-img-list'>
                    <img src={product.image} alt=''/>
                    <img src={product.image} alt=''/>
                    <img src={product.image} alt=''/>
                    <img src={product.image} alt=''/>
                </div>
                <div className='productDisplay-img'>
                    <img className='productDisplay-main-img' src={product.image} alt="Main Product" />
                </div>
            </div>

            {/* RIGHT SECTION - DETAILS */}
            <div className='productDisplay-right'>
                <h1>{product.name}</h1>

                <div className="productDisplay-right-stars">
                    <img src={star_icon} alt="" />
                    <img src={star_icon} alt="" />
                    <img src={star_icon} alt="" />
                    <img src={star_icon} alt="" />
                    <img src={star_dull_icon} alt="" />
                    <p>122</p>
                </div>

                <div className="productDisplay-right-price">
                    <div className="productDisplay-right-price-old">${product.old_price}</div>
                    <div className="productDisplay-right-price-new">${product.new_price}</div>
                </div>

                <div className="productDisplay-right-discription">
                    A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves.
                </div>

                <div className="productDisplay-right-size">
                    <h1>Select Size</h1>
                    <div className="productDisplay-right-sizes">
                      {['XS', 'S', 'M', 'L', 'XL'].map((item) => (
                            <div 
                                key={item}
                                onClick={() => setSelectedSize(item)}
                                
                                    
                                style={{
                                    background: selectedSize === item ? '#ff4141' : '#fbfbfb',
                                    color: selectedSize === item ? '#ffffff' : '#555555',
                                    border: selectedSize === item ? '1px solid #ff4141' : '1px solid #ebebeb',
                                    padding: '10px 18px',
                                    cursor: 'pointer',
                                    borderRadius: '3px'
                                }}
                            >
                                {item}
                            </div>
                        ))}
                    </div>
                </div>

               <button 
                    onClick={handleAddToCart}
                    style={{
                        background: isAdded ? '#4BB543' : '#ff4141', // Click hone par green ho jayega
                        transition: '0.3s ease'
                    }}
                >
                    {isAdded ? 'ADDED TO CART' : 'ADD TO CART'}
                </button>
                <p className='productDisplay-right-category'><span>Category :</span> Women, T-Shirt, Crop Top</p>
                <p className='productDisplay-right-category'><span>Tags :</span> Modern, Latest</p>
            </div>

        </div>
    );
};

export default ProductDisplay;