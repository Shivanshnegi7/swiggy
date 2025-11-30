import { Link } from "react-router";

export default function Header(){

return (
<header className="bg-white font-serif shadow-md">
<div className="flex justify-between container mx-auto py-8">
    <img className="w-40 h-12" src="https://upload.wikimedia.org/wikipedia/commons/a/a0/Swiggy_Logo_2024.webp"/>
    <div className="text-base font-bold flex gap-20 items-center">
        <a target="_blank" href="https://www.swiggy.com/corporate/">Swiggy Corporate</a>
        <input className="w-70 p-1 border-1 rounded-2xl" placeholder="Search for restaurant and food"></input>
        <a target="_blank" href="https://www.swiggy.com/support">Help</a>
        <a target="_blank" className="mr-5 border-2 rounded-2xl py-2 px-4 hover:bg-[#ff5200] hover:text-white">Sign in</a>
    </div>
</div>
<div className="pt-12 pb-6 relative">
    <img className="h-70 w-70 absolute top-0 left-0" src="https://media.istockphoto.com/id/1410898016/photo/fresh-strawberries-in-air.jpg?s=612x612&w=0&k=20&c=oaoAnRb88yWfjsq-0_PyzTVTWnE8-7mDPi35p6XK6gw="/>
    <img className="h-70 w-70 absolute top-0 right-0"src="https://media.istockphoto.com/id/510567871/photo/glass-salad-bowl-in-flight-with-vegetables.jpg?s=612x612&w=0&k=20&c=2rGLsZyjZUtibcReucurw3NXDmWrnkTevMEpnOBXpoU="/>
    <div className="text-5xl font-bold max-w-[60%] container mx-auto text-center">
        Order food and groceries. Discover best restaurants. Swiggy it!
    </div>
    <div className="max-w-[70%] container mx-auto flex mt-5 justify-center">
    <input className="max-w-[50%] bg-gray-100 shadow text-base p-1 font-bold" placeholder="search for places"></input>
    </div>
</div>
<div className="max-w-[80%] container mx-auto flex justify-center">
    <Link to="/restaurant">
    <img className="h=100 w-100" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/ec86a309-9b06-48e2-9adc-35753f06bc0a_Food3BU.png"/>
    </Link>
    <a href="https://www.swiggy.com/instamart?entryId=1234&entryName=mainTileEntry4&v=1">
        <img className="h=100 w-100" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b5c57bbf-df54-4dad-95d1-62e3a7a8424d_IM3BU.png"/>
    </a>
    <a href="https://www.swiggy.com/dineout">
        <img className="h=100 w-100" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b6d9b7ab-91c7-4f72-9bf2-fcd4ceec3537_DO3BU.png"/>
    </a>
</div>
</header>
)
}


// first div - swiggy logo and others
//  sec div - 2 images and other
//  third div - food delivery / instamart / dineout



