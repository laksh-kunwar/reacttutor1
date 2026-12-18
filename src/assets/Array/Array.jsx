import React from 'react'

function Array({skill , subject}) {
  return (
    <div>
      <h1>this is an example of the arrayprosp</h1>
      <h3>Skills</h3>
      <ul>
        {
            skill.map((skills)=>(
                <li key={skills}> {skills}</li>

            ))
        }
  <h1 >BOOKS </h1>
        {
          
subject.map((book)=>(
    
    <li key ={book} > {book}</li>
))
        }
      </ul>
    </div>
  )
}

export default Array
