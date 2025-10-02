import React from "react";
import { useId } from "react";

// code define the reusable input component 
//The main purpose of forwardRef is to let a parent component directly access the DOM element
//Using forwardRef makes this input flexible for actions like focus, selection, or reading value directly from the DOM.

//So in your Input component, forwardRef is for uncontrolled usage (accessing the input directly), but if you want, you can still use state and make it controlled.
const Input =  React.forwardRef(function Input({
    label,
    type = "text",
    className = "",
    ...props
},ref){
    const id = useId()
    return (
        <div className="w-full">
           {label && <label
           className="inline-block mb-1 pl-1"
           htmlFor={id}>  
            {/* links the label to the input for better accessibility. */}
            {label}
            </label>}
            <input
            type={type}
            className={`px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-full ${className}`}
            ref={ref}  //connects this input with the forwarded ref.
            {...props}
            id={id}/>
        </div>
    )
})
export default Input