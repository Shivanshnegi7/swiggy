import { groceries } from "../utils/Groceries"
import GroceryCard from "./GroceryCard"

export default function GroceryOption(){

    return(
        <div className="font-serif mt-5 max-w-[80%] container mx-auto mb-20">
            <h1 className="font-bold text-xl">Shop groceries on instamart</h1>
        <div className="max-w-[100%] container mx-auto flex mt-5 pb-5 gap-3 overflow-x-auto">
            {
            groceries.map((foodData)=>{
                return <GroceryCard key={foodData.id} foodData={foodData}/>
            })
            }
        </div>
        </div>
    )
}