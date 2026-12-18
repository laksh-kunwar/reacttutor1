import React, { useState } from 'react'

function InputLabel() {
    const [name ,setname] = useState("")
  return (
    <div>
      <h1>Enter the name</h1>
      <input type={name} 
      onChange={(e)=>setname(e.target.value)}
       />
       <h2>Name:{name}</h2>
    </div>
  )
}

export default InputLabel
