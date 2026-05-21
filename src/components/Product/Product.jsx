import React from 'react';
import { Link } from 'react-router';

const Product = ({ product }) => {
    const { brand, price, img, category, _id } = product
    return (
        <div>

            <div className="card h-4/5   p-3  bg-base-200 shadow-sm ">
                <figure className="px-2 pt-2">
                    <img
                        src={img}
                        alt="Shoes"
                        className="rounded-xl" />
                </figure>
                <div className='text-2xl'>
                    <h2 className="">Name:{brand}</h2>
                    <p>Category:{category}</p>
                    <p>${price}</p>
                    <div className="card-actions ">
                        <Link to={`/productDetails/${_id}`} className="btn btn-neutral  w-full">Details</Link>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Product;