import React from 'react'

const Button = ({
    children,
    type = "button",
    bgColor = "bg-blue-600",
    textColor = "text-white",
    className = "", // what is user design it by herself
    ...props    // for additional props pass like another ones so it can take it 
}) => {
  return (
    <div>
        {/* // children as a text */}
      <button className={`px-4 py-2 rounded-lg ${bgColor} ${textColor} ${className}`} {...props}>{children}</button>
    </div>
  )
}

export default Button
