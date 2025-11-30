import { useSelector } from "react-redux";
import { Link } from "react-router";

export default function CartHeader(){

    const Count = useSelector(state=>state.CartSlice.count);

    return(
        <>
        <div className="container mx-auto py-5 px-5 shadow-lg flex justify-between items-center sticky top-0 bg-white z-10">
            <div>
                <p className="">Swiggy</p>
            </div>
            <div>
                <Link to="/checkout">
                <p>Cart {`${Count}`}</p>
                </Link>
            </div>
        </div>
        </>
    )
}