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

//               <Route element={<AllCartHeader/>}>
//               <Route path="/restaurant" element={<Restaurant/>}></Route>
//               <Route path="/city/dehradun/:id" element={<RestMenu/>}></Route>
//               <Route path="/city/dehradun/:id/search" element={<SearchSpecificFood/>}></Route>

//  jab hum /restaurant ya teeno mai sai kisi mai bhi jayenge to sabse pehle <AllCartHeader/> chalega , or uske andr 
//  <CartHeader/> chalega or <outlet/> ki jagah jis bhi path pe gaye honge uska function call ho jayega
//    eg. =>  agr hum /restaurant wale path pe gaye. to pehle <CartHeader/> chalega or 
//    <outlet/> (ki jagah)= <Restaurant/> aa jayega
//    or is tarah routed nesting kaam karti hai