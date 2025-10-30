export interface ButtonProps {
    variant: "primary" | "secondary";
    size: "sm" | "lg" | "md";
    text: string;
    startIcon?: any;
    endIcon?: any;
    onClick?: () => void;
    fullWidth? : boolean;
    loader? : boolean;
}

const variantStyle = {
    "primary": "bg-purple-600 text-white",
    "secondary": "bg-purple-300 text-purple-600"
}

const defaultStyles = "rounded-md flex font-light items-center";

const sizeVariants = {
    "sm": "py-1 px-2",
    "md": "py-2 px-4",
    "lg": "py-4 px-6"
}

export const Button = (props: ButtonProps) => {
    return <button onClick={props.onClick} className={`${variantStyle[props.variant]} ${defaultStyles} ${props.fullWidth ? "w-full flex justify-center items-center" : ""}
    ${props.loader ? "opacity-45" : ""} ${sizeVariants[props.size]}`}>
        {props.startIcon ? <div className="pr-2">{props.startIcon}</div> : null}{props.text}</button>
}

