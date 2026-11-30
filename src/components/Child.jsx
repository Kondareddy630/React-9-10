import React, { useContext } from 'react'
import Grandchild from './Grandchild'
// import { mycontext } from '../App'

function Child() {

  let emp=useContext(mycontext);

  return (
    <div>Child

      <p>{emp.empno},{emp.name},{emp.job}</p>

      {/* <Grandchild></Grandchild> */}
    </div>
  )
}

export default Child