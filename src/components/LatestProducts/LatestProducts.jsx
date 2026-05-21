import React, { use } from 'react';
import Product from '../Product/Product';

const LatestProducts = ({ latestProducts }) => {
    const products = use(latestProducts)
    console.log(products)
    return (
        <div >
            <h2 className='text-center my-4 text-4xl text-slate-600'>Latest Prodects</h2>
            <div className='grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3  max-w-7xl mx-auto'>
                {
                    products.map(product => <Product
                        key={product._id}
                        product={product}
                    >

                    </Product>)
                }
            </div>
        </div >
    );
};

export default LatestProducts;