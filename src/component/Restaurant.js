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
    // return <h1 className="text-3xl font-bold ">data is loading...</h1>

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


// shimmer effect => to fool user and show something on screen that make user to think that data is loading

// You need to first visit this URL in your browser:

// 👉 https://cors-anywhere.herokuapp.com/corsdemo

// Open the above link in your browser.

// Click the "Request temporary access" button.

// Then reload your React app and try again.

// cors issue

// when you'll fetch data from swiggy server it will respond it and give you data , but in its header
// section (Access-Control-Allow-Origin) is off by swiggy itself,if (Access-Control-Allow-Origin) is
// on that means our browser will give access to us and if its off then browser
// will not give access to swiggy data.
// so, to solve this problem we call a third party Server (proxy server), which will fetch data of swiggy
// and then it'll modify swiggy data's header part (means (Access-Control-Allow-Origin)=>on) and then
// it'll give that modified data to us and our browser will let us access it.

// proxy server -> "https://cors-anywhere.herokuapp.com/"