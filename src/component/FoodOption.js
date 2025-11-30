import { imageGridCards } from "../utils/Fooddata";
import FoodCard from "./Foodcard";

export default function FoodOption(){

    return(
        <>
        <div className="max-w-[80%] container mx-auto flex mt-5 gap-3 overflow-x-auto">
            {
                imageGridCards.map((foodData)=>{
                    return <FoodCard key={foodData.id} foodData={foodData}/>
                })
            }
        </div>

        </>
    )
}