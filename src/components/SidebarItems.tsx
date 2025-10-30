import type { ReactElement } from "react";

export function SidebarItems({ text, icon }: { text: string, icon: ReactElement }) {
    return <div className="flex items-center gap-3 px-3 py-2 hover:bg-gray-200 rounded cursor-pointer pl-4 transition-all duration-150">
        <div className="items-center justify-center text-gray-600">
            {icon}
        </div>
        <div className="text-base font-medium">
            {text}
        </div>
    </div>
}