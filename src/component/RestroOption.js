import { RestroData } from "../utils/restroData"
import RestroCard from "./RestroCard"

export default function RestroOption(){

    return (
        <div className="max-w-[80%] mx-auto mb-10">
        <p className="font-bold text-xl mb-5">Discover best restaurants on Dineout</p>
        <div className="flex overflow-x-auto gap-5 pb-3">
            {
                RestroData.map((restroData)=>{
                    return <RestroCard key={restroData?.info?.id} restroData={restroData}/>
                })
            }
        </div>
        </div>
    )
}