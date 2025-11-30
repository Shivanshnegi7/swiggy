import { AddItem, IncrementItem, DecrementItem } from "./Store/CartSlice";
import { useDispatch, useSelector } from "react-redux";

export default function RestMenuCardInfo({items}){

    // const [Count,setCount] = useState(0);     have to make Count variable global instead of local
    const CartItems = useSelector(state=>state.CartSlice.items);  // here in this perticular , items refer to slice itmes[]
    const dispatch = useDispatch();

    const element = CartItems.find(item=>item.id===items.id);
    const Count = element?element.quantity:0;

    function AddItemInStore(){
        // setCount(1);
        dispatch(AddItem(items));
    }
    function IncrementItemInStore(){
        // setCount(Count+1);
        dispatch(IncrementItem(items));
    }

    function DecrementItemInStore(){
        // setCount(Count-1);
        dispatch(DecrementItem(items));
    }



    return(
        <>
        <div className="flex justify-between w-full pt-10 pb-10">
            <div className="w-[70%]">
                <div className="text-xl font-semibold text-gray-800">{items?.name}</div>
                <p className="mb-3 mt-1 font-semibold">{"₹"+ ("defaultPrice" in items? items?.defaultPrice/100:items?.price/100)}</p>
                <div className="flex items-center">
                    <div className="inline-flex items-center justify-center w-5 h-5 bg-white rounded-2xl">
                            <svg xmlns="http://www.w3.org/2000/svg" // star icon
                            fill="currentColor" 
                            viewBox="0 0 24 24" 
                            className="w-4 h-4 text-green-700">
                            <path d="M12 .587l3.668 7.431 8.2 1.193-5.934 5.782 1.4 8.168L12 18.897l-7.334 3.864 1.4-8.168L.132 9.211l8.2-1.193L12 .587z"/>
                            </svg>
                    </div>
                    <span className="text-green-700">{items?.ratings?.aggregatedRating?.rating}</span>
                    <span>{"("+items?.ratings?.aggregatedRating?.ratingCountV2+")"}</span>
                </div>
                <div className="mt-2">{items?.description}</div> 
            </div>
            <div className="w-[20%] relative">
                <img className="w-full h-[90%] object-cover rounded-2xl" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+items?.imageId}/>
                    {
                        Count===0?(<button className="absolute bottom-0 left-10 font-bold text-green-600 bg-white shadow px-10 py-2 rounded-xl border border-gray-300" onClick={()=>AddItemInStore()}>ADD</button>):(
                        <div className=" absolute bottom-0 left-10 flex gap-6 text-xl text-green-600 bg-white shadow px-4 py-1 rounded-xl border border-gray-300">
                            <button onClick={()=>DecrementItemInStore()}>-</button>
                            <span>{Count}</span>
                            <button onClick={()=>IncrementItemInStore()}>+</button>
                        </div>
                    )
                    }              
                </div>
        </div>
        <hr className="text-gray-300"></hr>
        </>
    )
}