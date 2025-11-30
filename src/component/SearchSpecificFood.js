import { useState,useEffect } from "react";
import { useParams } from "react-router";

export default function SearchSpecificFood(){

    const {id} = useParams();
    const [SpecificFood,setSpecificFood] = useState("");
    const [restData,setrestData] = useState([]);

    useEffect(()=>{
    
                async function fetchData() {
                const proxyServer = "https://cors-anywhere.herokuapp.com/";
                const swiggyAPI = `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=30.3275&lng=78.0325&restaurantId=${id}`;
                const res = await fetch(proxyServer+swiggyAPI);
                const Data = await res.json();
                const tempData = Data?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards;
                const filterData = tempData.filter((items)=> 'title' in items?.card?.card) ;   // items => key in object
                setrestData(filterData);
                }
    
            fetchData();
            },[])

    return(
        <>
        <div className="w-[80%] mx-auto flex justify-center mt-20 p-5 rounded-xl">
            <input className="w-[100%] focus:outline-0" placeholder="Search for Specific Dishes" onChange={(e)=>setSpecificFood.target.value}></input>
            <span >🔍</span>
        </div>
        <hr className="text-gray-700 w-[80%] mx-auto"></hr>
        </>
    )
}