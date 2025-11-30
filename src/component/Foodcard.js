export default function FoodCard({foodData}){

    return(
        <div className="flex-shrink-0 text-center pb-5">
        <img className="h-40 w-30" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+foodData?.imageId}/>
        </div>
    )
}