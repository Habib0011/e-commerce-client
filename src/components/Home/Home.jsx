import React from 'react';
import LatestProducts from '../LatestProducts/LatestProducts';
const latestProducts = fetch("http://localhost:3000/latestProducts").then(res => res.json())

const Home = () => {
    return (

        <div >
            <div className='text-center'>
                <p className="py-6 text-5xl ">
                    Deal your Products
                    <br />
                    in a Smart way !
                </p>
                <div>
                    <input type="search" name="" id="" className='bg-slate-900 text-white rounded-md text-2xl p-2' placeholder='serch' />
                    <div>
                        <button className='btn btn-neutral mt-2'>search</button>
                    </div>
                </div>
            </div>
            <LatestProducts latestProducts={latestProducts}></LatestProducts>
        </div>
    );
};

export default Home;