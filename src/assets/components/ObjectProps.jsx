import React from 'react'

function ObjectProps({student}) {
  return (
    <div>
      <h1>Introduction</h1>
      <p> name :{student.name}</p>
      <p>age : {student.age}</p>
    </div>
  )
}

export default ObjectProps
