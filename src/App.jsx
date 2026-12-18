import { useState } from 'react'
import './App.css'
import Body from './assets/components/Body'
import Navbar from './assets/components/Navbar'
// import Footer  from './assets/components/Footer'
import Student  from './assets/components/Student'
import StringsProps from './assets/components/StringsProps'
import BooleanProps from './assets/components/BooleanProps'
import Numberprops from './assets/components/numberprops'
import Array from './assets/Array/Array'
import ObjectProps from './assets/components/ObjectProps'
import FunctionProps from './assets/components/FunctionProps'
import Counter from './assets/Array/Counter'
import Password from './assets/homework/Password'


function App() {
//  function handleClick(){
//         alert("button was click")
//     }

  return (
    <>
{/* 
<Navbar/>
<Body/>
<Footer/>
<Student 
name="hari"
age={20}
course="react js"
/>
<Student 
name="ram"
age={21}
course="react js"
/>

<StringsProps 
name="lakshya"/>
<Numberprops 
name="lakshya"
age={21}
/>

<BooleanProps
isActive={true}
isPass={false}
isAvailable = {true}
/>

<Array 
const skill ={["coder","player ","reader"]}
 subject ={["NM","statistics","DBMS"]}
/><ObjectProps
student ={
  {
    name:"lakshya",
    age:"20"
  }
}
/>
<FunctionProps
handleClick={handleClick} /> */}


{/* <Counter /> */}


<Password/>
    </>
  )
}

export default App
