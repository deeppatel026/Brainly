import { MainLogo } from "../icons/MainLogo";
import { TwitterIcon } from "../icons/TwitterIcon";
import { YoutubeIcon } from "../icons/YoutubeIcon";
import { SidebarItems } from "./SidebarItems";

export function Sidebar() {
    return <div className="h-screen bg-white border-r w-72 fixed left-0 top-0 pl-2 text-gray-700">
        <div className="flex font-bold text-3xl pb-4 pt-8 items-center">
            <div className="pr-4 text-purple-600">
                <MainLogo />
            </div>
            Brainly
        </div>
        <div className="pt-4">
            <SidebarItems text="Twitter" icon={<TwitterIcon />} />
            <SidebarItems text="Youtube" icon={<YoutubeIcon />} />
        </div>
    </div>
}