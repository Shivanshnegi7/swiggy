import { AddItem, IncrementItem, DecrementItem } from "./Store/CartSlice";
import { useDispatch, useSelector } from "react-redux";

export default function RestMenuSlideCard({items,selected}){

    const CartItems = useSelector(state=>state.CartSlice.items);  // here in this perticular , items refer to slice itmes[]
    const dispatch = useDispatch();

    const element = CartItems.find(item=>item.id===items?.dish?.info?.id);
    const Count = element?element.quantity:0;

    function AddItemInStore(){
        dispatch(AddItem(items));
    }
    function IncrementItemInStore(){
        dispatch(IncrementItem(items));
    }

    function DecrementItemInStore(){
        dispatch(DecrementItem(items));
    }

    return(
        <div className="relative flex-shrink-0 text-center mb-4">
        <img className="h-70 w-80 rounded-2xl" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+items?.dish?.info?.imageId}/>
        <div className="absolute top-10 left-5 text-white font-bold text-xl z-1">{items?.dish?.info?.name}</div>
        <div className="absolute bottom-7 left-5 text-white z-1">{`₹${items?.dish?.info?.defaultPrice/100}`}</div>
        {
            Count===0?(<button className="absolute bottom-5 right-10 text-xl text-green-500 bg-white px-10 py-1 font-bold z-5 rounded-2xl border border-gray-400" onClick={()=>AddItemInStore}>ADD</button>):(
                <div className="absolute flex gap-7 bottom-5 right-10  text-green-500 bg-white px-6 py-1 font-bold z-5 rounded-2xl border border-gray-400">
                    <button onClick={()=>DecrementItemInStore}>-</button>
                    <span>{Count}</span>
                    <button onClick={()=>IncrementItemInStore}>+</button>
                </div>
            )
        }
        <div className="absolute rounded-2xl bottom-0 left-0 right-0 bg-gradient-to-tr from-black h-80 "></div>
        </div>
    )
}