import React from 'react'

function Hello(props) {

    console.log(props.children);

  return (
    <div>Hello

        <h1>{props.children[0]}</h1>
        <p>{props.children[1]}</p>
        
    </div>
  )
}

export default Hello