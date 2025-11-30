import { useSelector } from "react-redux"

export default function CheckOut(){

    const items = useSelector(state=>state.CartSlice.items);

    return(
        <div>
            {
                items.map((value)=>{
                    return <div className="text-2xl" key={value.id}>{value.name}</div>
                })
            }
        </div>
    )
}