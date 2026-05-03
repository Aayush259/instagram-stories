import { CheckCircle2, Play, ChevronRight, Volume2, MoreHorizontal, X, UserRound } from "lucide-react";

const StoryHeader = () => {
    return (
        <div className="w-full p-4 flex items-start justify-between">
            <div className="flex items-center gap-3">
                <div className="relative p-[2px] rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]">
                    <div className="rounded-full p-[2px]">
                        <div className="w-8 h-8 p-1 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                            <UserRound className="w-full h-full text-gray-500" />
                        </div>
                    </div>
                </div>

                <div className="flex flex-col">
                    <div className="flex items-center gap-1.5">
                        <span className="text-white font-semibold text-sm">@aayush259</span>
                        <CheckCircle2 className="w-3 h-3 fill-blue-500 text-white" />
                        <span className="text-white/60 text-sm ml-1">12 h</span>
                    </div>

                    <div className="flex items-center gap-1 mt-0.5 group cursor-pointer">
                        <div className="bg-white/20 rounded-full p-0.5">
                            <Play className="w-2 h-2 fill-white text-white" />
                        </div>
                        <span className="text-white text-[11px] font-medium">Watch Full Reel</span>
                        <ChevronRight className="w-3 h-3 text-white/80" />
                    </div>
                </div>
            </div>

            {/* Right Section: Actions */}
            <div className="flex items-center gap-4 pt-1">
                <button className="text-white hover:opacity-70 transition-opacity">
                    <Volume2 className="w-5 h-5" />
                </button>
                <button className="text-white hover:opacity-70 transition-opacity">
                    <MoreHorizontal className="w-6 h-6" />
                </button>
                <button className="text-white hover:opacity-70 transition-opacity">
                    <X className="w-7 h-7" />
                </button>
            </div>
        </div>
    );
}

export default StoryHeader;
