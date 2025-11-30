export default function GroceryCard({foodData}){

    return(
        <div className="min-w-[150px] flex-shrink-0">
        <a href={foodData?.action.link}>
        <img className="h-30 w-30 object-cover" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+foodData.imageId}/>
        </a>
        <h2>{foodData?.action.text}</h2>
        </div>
    )
}