import React from 'react'

function Eventobject() {



function collectData(event)
{
    
console.log(event.target);
console.log(event.target.className);
console.log(event.target.tagName);
console.log(event.target.id);
console.log(event.target.name);

console.log(event.clentX);
console.log(event.clentY);
console.log(event.shiftKey);
console.log(event.altKey);
console.log(event.ctrlKey);
console.log(event.preventDefault());
console.log(event.stopPropagation())

        
}

  return (
    <div className='container mt-5'>


   <button className='btn btn-danger' id="btn1" name="hello" onClick={collectData}>Click</button>

    </div>
  )
}

export default Eventobject