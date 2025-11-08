export const Card = (props: any) => {
    return (
        <div className="hover:bg-sky-50 rounded-sm cursor-pointer">
            <div className="w-89">
                <img src="/thumbnail.jpg" alt="Thumbnail" className="w-full rounded-sm"/>
                <div className="bg-red-500 w-50 h-1 relative bottom-1"></div>
                <div className="grid grid-cols-12 mt-1 w-full">
                    <img src="/channel.jpg" alt="" className="col-span-1 rounded-full h-8 ml-2 mt-2"/>
                    <div className="col-span-11 ml-7">
                        <div className="text-lg">{props.title}</div>
                        <div className="text-gray-500 text-md">{props.channel}</div>
                        <div className="text-gray-500 text-md">{props.views} views | {props.time} ago</div>
                    </div>
                </div>
            </div>
        </div>
    )
}