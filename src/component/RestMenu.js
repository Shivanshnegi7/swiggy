import { useState, useEffect } from "react";
import { Link, useParams } from "react-router";
import RestMenuCard from "./RestMenuCard";
import ShimmerRestMenu from "./ShimmerRestMenu";

export default function RestMenu(){

        const {id} = useParams();

        const [restData,setrestData] = useState([]);
        const [selected,setselected] = useState(null); 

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

        if(restData.length==0){
            return <ShimmerRestMenu/>
        }

        // console.log(restData);


        return(
            <>
            <div className="w-[80%] mx-auto mt-10 mb-10 bg-gray-100 rounded-xl  py-3">
                <Link to={`/city/dehradun/${id}/search`}>
                <p className="flex justify-center text-gray-600">Search for Dishes 🔍</p>
                </Link>
            </div>
            <div className="w-[80%] mx-auto mt-10 mb-10">
                <button className={`text-xl px-4 py-2 border rounded-xl ${selected=="Veg"?"bg-green-500 text-white":"bg-white"} `} onClick={()=>setselected(selected==='Veg'?null:'Veg')}>Veg</button>
                <button className={`text-xl px-4 py-2 border rounded-xl ml-2 ${selected=="Non-Veg"?"bg-red-500 text-white":"bg-white"}`} onClick={()=>setselected(selected==='Non-Veg'?null:'Non-Veg')}>Non-Veg</button>
            </div>
            <div className="w-[80%] mx-auto mt-10">
                {
                    restData.map((menuItems)=>{
                        return <RestMenuCard key={menuItems?.card?.card?.title}  menuItems={menuItems?.card?.card} selected={selected}/>
                    })
                }
            </div>
            </>
        )
}