import React from 'react'

function BooleanProps({isActive ,isPass ,isAvailable}) {
  return (
    <div>
      <h1>this is Boolean props </h1>
      <p>{isActive ? "yes" : "No"}</p>
      <p>{isPass ? "Yes" : "No"}</p>
      <p>{isAvailable ? "Yes":"No"}</p>
      
    </div>
  )
}

export default BooleanProps
