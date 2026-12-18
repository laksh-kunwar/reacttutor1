import React, { useState } from 'react'

function Password() {

    const [show,setshow] = useState(false);
  return (
    <div>
        <h1>enter password</h1>
      <input type={show? "text":"password" } placeholder="enter password" />

      <button onClick={()=>setshow(!password)}>  {password? "HidePassword":"Showpassword"}</button>


      {/* • useState(false): Starts with show equal to false.
• type={show ? 'text' : 'password'}: If show is true, show normal text; otherwise, hide it with dots.
• onClick={() => setShow(!show)}: Flips false to true (and true to false) every time you click the button.
 */}
    </div>
  )
}

export default Password
