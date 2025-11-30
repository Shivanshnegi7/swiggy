import { Link } from "react-router";

export default function RestaurantCard({restData}){

    return( 
        <Link to={"/city/dehradun/"+restData?.info?.id}>
            <div className="max-w-[280px] transform transition duration-300 hover:scale-90">
                <img className ="w-70 h-45 object-cover rounded-xl" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+restData?.info?.cloudinaryImageId}/>
                <div className="w-[95%] mx-auto mt-3">
                    <div className="font-bold h-7 overflow-hidden">{restData?.info?.name}</div>
                    <div className="flex gap-2 items-center mt-1">
                        <div className="inline-flex items-center justify-center w-5 h-5 bg-green-500 rounded-2xl">
                            <svg xmlns="http://www.w3.org/2000/svg" // star icon
                            fill="currentColor" 
                            viewBox="0 0 24 24" 
                            className="w-3 h-3 text-white">
                            <path d="M12 .587l3.668 7.431 8.2 1.193-5.934 5.782 1.4 8.168L12 18.897l-7.334 3.864 1.4-8.168L.132 9.211l8.2-1.193L12 .587z"/>
                            </svg>
                        </div>
                        <span>{restData?.info?.avgRating}</span>
                        <span className="font-semibold">{restData?.info?.sla?.slaString}</span>
                    </div>
                    <div className="text-gray-500 mt-1 h-7 overflow-hidden">{restData?.info?.cuisines.join(" ")}</div>
                    <div>{restData?.info?.areaName}</div>
                </div>
            </div>
        </Link>
    )
}