import { useEffect, useState } from "react";
import RestaurantCard from "./RestaurantCard";
import ShimmerRestaurant from "./ShimmerRestaurant";

export default function Restaurant(){

    const [restroData,setrestroData] = useState([]);

   useEffect(()=>{

    async function fetchData() {
        const proxyServer = "https://cors-anywhere.herokuapp.com/";
        const swiggyAPI = "https://www.swiggy.com/dapi/restaurants/list/v5?lat=30.3275&lng=78.0325&is-seo-homepage-enabled=true";
        const res = await fetch(proxyServer+swiggyAPI);
        const Data = await res.json();
        setrestroData(Data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
    }

    fetchData();
   },[])

   // Shimmer Effect
   if(restroData.length==0){

    return <ShimmerRestaurant/>
   }

   return(
    <div className="flex flex-wrap">
    <h2 className="flex w-[90%] mx-auto text-2xl mt-10 mb-10 font-bold">Restaurants with online food delivery in Dehradun</h2>
    <div className="flex flex-wrap w-[100%] mx-[4%] mt-5 mb-10 gap-4">
        {
            restroData.map((restData)=>{
                return  <RestaurantCard key={restData?.info?.id} restData={restData}/>
            })
        }
    </div>
    </div>
   )

}


