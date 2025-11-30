import { useState } from "react"
import RestMenuCardInfo from "./RestMenuCardInfo"
import RestMenuSlideCard from "./RestMenuSlideCard";

export default function RestMenuCard({menuItems, selected}){

    const [isOpen,setisOpen] = useState(true);


    if("carousel" in menuItems){
        return (
            <div className="w-full ">
                <p className="font-bold text-2xl">{menuItems?.title}</p>
                <div className="container mx-auto flex mt-5 gap-10 overflow-x-auto">
                    {
                        menuItems?.carousel?.map((items)=><RestMenuSlideCard key={items?.dish?.info?.id} items={items} selected={selected} />)
                    }
                </div>
            </div>
        )
    }

    if("categories" in menuItems){
        return (
            <div className="w-full ">
                <p className="font-bold text-2xl">{menuItems?.title}</p>
                <div>
                    {
                        menuItems?.categories?.map((items)=><RestMenuCard key={items?.title} menuItems={items} selected={selected} />)
                    }
                </div>
            </div>
        )
    }

    if(!isOpen){

        return(
            <div className="w-full ">
                <div className="flex justify-between w-full">
                    <p className="font-bold text-2xl">{menuItems?.title}</p>
                    <button className="text-2xl mr-10" onClick={()=>setisOpen(!isOpen)}>{isOpen?"⌃":"⌄"}</button>
                </div>
                <hr className="bg-gray-200 h-5 border-0 rounded my-5"></hr>
            </div>

        )
         
    }

    if(selected==='Veg'){
        return(
            <>
            <div className="w-full ">
                <div className="flex justify-between w-full">
                    <p className="font-bold text-2xl">{menuItems?.title}</p>
                    <button className="text-2xl mr-10" onClick={()=>setisOpen(!isOpen)}>{isOpen?"⌃":"⌄"}</button>
                </div>
                <div>
                    {
                        menuItems?.itemCards?.filter((Food)=>"isVeg" in Food?.card?.info).map((items)=>{
                            return <RestMenuCardInfo key={items?.card?.info?.id} items={items?.card?.info}/>
                        })
                    }
                </div>
                <hr className="bg-gray-200 h-5 border-0 rounded my-5"></hr>
            </div>
            </>
        )
     }
        
    if(selected==='Non-Veg'){
        return(
            <>
            <div className="w-full ">
                <div className="flex justify-between w-full">
                    <p className="font-bold text-2xl">{menuItems?.title}</p>
                    <button className="text-2xl mr-10" onClick={()=>setisOpen(!isOpen)}>{isOpen?"⌃":"⌄"}</button>
                </div>
                <div>
                    {
                        menuItems?.itemCards?.filter((Food)=>!("isVeg" in Food?.card?.info)).map((items)=>{
                            return <RestMenuCardInfo key={items?.card?.info?.id} items={items?.card?.info}/>
                        })
                    }
                </div>
                <hr className="bg-gray-200 h-5 border-0 rounded my-5"></hr>
            </div>
            </>
        )
    }
    return(
        <>
      
        <div className="w-full ">
             <div className="flex justify-between w-full">
                <p className="font-bold text-2xl">{menuItems?.title}</p>
                <button className="text-2xl mr-10" onClick={()=>setisOpen(!isOpen)}>{isOpen?"⌃":"⌄"}</button>
            </div>
            <div>
                {
                    menuItems?.itemCards?.map((items)=>{
                        return <RestMenuCardInfo key={items?.card?.info?.id} items={items?.card?.info}/>
                    })
                }
            </div>
            <hr className="bg-gray-200 h-5 border-0 rounded my-5"></hr>
        </div>
        
        </>
    )
}