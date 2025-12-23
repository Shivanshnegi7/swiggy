import CartHeader from "./CartHeader";
import { Outlet } from "react-router";

export default function AllCartHeader(){

    return(
        <>
        <CartHeader/>
        <Outlet/>
        </>
    )
}

