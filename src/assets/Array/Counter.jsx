import React, { useState } from 'react'
import './Counter.css'

function Counter() {

    const [count , setcount] = useState(0) 

function increase(){
if (count>0){  
    setcount(count+1);
}

}

function decrease (){
    if(count>0){  
    setcount(count-1)
    
    } 
}
function reset(){
    setcount(0)

}



  return (
    <div>  
 <h1 className='head'>This is the counter </h1>
    <div className="btns">
     
      <button   onClick={increase}   className="btn" > + </button>
     
        <button class="btn" onClick={reset}>Reset</button> 
      <button class="btn" onClick={decrease}>-</button>   

      <h1 className ="countBox">count :{count}</h1> 
    
      
         </div>
         </div>
  )
}

export default Counter
