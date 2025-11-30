import { RestroData } from "../utils/restroData"

export default function RestroCard({restroData}){

    return (
        <div className="max-w-sm flex-none rounded-xl border border-gray-100">
            <a target="_blank" href={restroData?.cta?.link}>
            <div className="relative">
                <img className="rounded-xl w-80 h-50" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+restroData?.info?.mediaFiles?.[0]?.url}/>
                <p className="absolute bottom-2 left-4 text-white font-bold text-l z-1">{restroData?.info?.name}</p>
                <p className="absolute bottom-2 right-4 text-white font-bold text-l z-1">{restroData?.info?.rating?.value}</p>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black h-13 "></div>
            </div>
            </a>
            <div className="relative pt-10 pb-30">
                <p className="absolute top-0 left-1">{restroData?.info?.cuisines?.join(", ")}</p>
                <p className="absolute top-0 right-1">{restroData?.info?.costForTwo}</p>
                <p className="absolute top-7 left-1">{restroData?.info?.locationInfo?.formattedAddress}</p>
                <p className="absolute top-7 right-1">{restroData?.info?.locationInfo?.distanceString}</p>
                <div>
                    {restroData?.info?.offerInfoV2?.otherOffers?.offers?.[0]?.header &&
                    <div className="absolute top-20 left-2 right-2 bg-green-400 rounded p-1">
                    {restroData.info.offerInfoV2.otherOffers.offers[0].header}
                    </div>
                    }
                </div>
                <div>
                    {restroData?.info?.customerOffer?.infos?.[0]?.description &&
                    <div className="absolute top-30 left-2 right-2 bg-green-200 rounded p-1">
                    {restroData.info.customerOffer.infos[0].description}
                    </div>
                    }
                </div>
            </div>
        </div> 
    )
}