import React, { use, useEffect, useRef, useState } from 'react';
import { useLoaderData } from 'react-router';
import { AuthContext } from '../../contexts/AuthContext';
import Swal from 'sweetalert2';

const ProductDetails = () => {
    const singleProduct = useLoaderData()
    const { _id, name, brand, category, img, price, stock } = singleProduct;
    const bidModalRef = useRef()
    const [bids, setBids] = useState([])
    const { user } = use(AuthContext)
    console.log(user)
    useEffect(() => {
        fetch(`http://localhost:3000/products/bids/${_id}`)
            .then(res => res.json())
            .then(data => {
                console.log(data)
                setBids(data)
            })
    }, [_id])

    const handleModalRef = () => {
        bidModalRef.current.showModal()
    }

    const handleBidSubmit = (e) => {
        e.preventDefault()
        const name = e.target.name.value;
        const email = e.target.email.value;
        const bid = e.target.bid.value;
        console.log(name, email, bid)

        const userBids = {
            productId: _id,
            userName: name,
            userEmail: email,
            productName: singleProduct.name,
            bidPrice: bid,

        }
        fetch("http://localhost:3000/bids", {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(userBids)
        })
            .then(res => res.json())
            .then(data => {
                console.log(data)
                if (data._id) {
                    bidModalRef.current.close()
                    Swal.fire({
                        position: "top-end",
                        icon: "success",
                        title: "Your bids placed",
                        showConfirmButton: false,
                        timer: 1500
                    });
                    userBids._id = data._id
                    const newbids = [...bids, userBids]
                    setBids(newbids)

                }

            })
    }
    const handleBidDelete = (_id) => {

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed)
                fetch(`http://localhost:3000/bids/${_id}`, {
                    method: "DELETE"
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.deletedCount) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your file has been deleted.",
                                icon: "success"
                            });
                            const remaining = bids.filter(bid => bid._id !== _id)
                            setBids(remaining)
                        }
                    })


        });





    }


    console.log(singleProduct)
    return (
        <div>
            <div className="card card-side shadow-md mt-8">
                <figure>
                    <img src={img} alt="" className='w-96' />
                </figure>
                <div className="card-body">
                    <div className='text-5xl'>
                        <h2>Name: {name}</h2>
                        <h2>brand: {brand}</h2>
                        <h2>Category: {category}</h2>
                        <h2>Price: ${price}</h2>
                        <h2>Stock :{stock}</h2>
                    </div>
                    <div className="">
                        <button onClick={handleModalRef} className="btn w-full btn-neutral">I want to buy this product</button>
                    </div>

                    {/* Open the modal using document.getElementById('ID').showModal() method */}
                    <dialog ref={bidModalRef} className="modal ">
                        <div className="modal-box">
                            <h3 className="font-bold text-lg">Hello!</h3>
                            <p className="py-4 text-xl ">Place Your bid</p>
                            <div className="">

                                <form onSubmit={handleBidSubmit}>
                                    <fieldset className="fieldset">
                                        <label className="label">Name</label>
                                        <input type="text"
                                            name="name"
                                            defaultValue={user?.displayName}
                                            className="input w-full" readOnly />

                                        <label className="label">Email</label>
                                        <input type="email"
                                            name="email"
                                            defaultValue={user?.email}
                                            className="input w-full" readOnly />
                                        <label className="label">Bids</label>
                                        <input type="text" name="bid" className="input w-full" placeholder='Enter Your bids' />
                                        <button className="btn w-full normal-case btn-neutral mt-4">Place bid</button>

                                    </fieldset>
                                </form>
                                <form method="dialog">
                                    {/* if there is a button in form, it will close the modal */}
                                    <button className="btn w-full bg-red-700">Close</button>
                                </form>
                            </div>
                        </div>
                    </dialog>
                </div>
            </div>
            {/* bids for products */}
            <div>
                <>{bids.length}</>

                <div className="overflow-x-auto max-w-4xl mx-auto">
                    <table className="table">
                        {/* head */}
                        <thead>
                            <tr>
                                <th>
                                    SL NO
                                </th>
                                <th>Buyer Name</th>
                                <th>Buye Email</th>
                                <th>Bid Price</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>

                            {
                                bids.map((bid, index) => <tr>
                                    <th>
                                        {index + 1}
                                    </th>
                                    <td>
                                        <div className="flex items-center gap-3">
                                            <div className="avatar">
                                                <div className="mask mask-squircle h-12 w-12">
                                                    <img
                                                        src="https://img.daisyui.com/images/profile/demo/2@94.webp"
                                                        alt="Avatar Tailwind CSS Component" />
                                                </div>
                                            </div>
                                            <div>
                                                <div className="font-bold">
                                                    {bid.userName}</div>

                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        {bid.userEmail}

                                    </td>
                                    <td>{bid.bidPrice}</td>
                                    <th>
                                        <button onClick={() => handleBidDelete(bid._id)} className="btn btn-outline btn-xs normal-case">Remove bid</button>
                                    </th>
                                </tr>)
                            }
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;