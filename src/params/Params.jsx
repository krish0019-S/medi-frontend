import React from 'react'
import { useParams } from 'react-router'

function Params() {
    let params=useParams();
  return (

    <div>
        <br />
        <h1>Using Params</h1>
        <br />

        <p>
            Name:{params.name}
        </p>
        
        <p>
            Mobile:{params.mobile}
        </p>
    </div>
  )
}

export default Params