import React from 'react'
import { useSearchParams } from 'react-router'

function Search() 
{
    const [params,setParams]=useSearchParams();
  return (
    <div>
        <br />
        <p>
            Search Text={params.get("query")}
        </p>
        <p>
            User Id={params.get("uid")}
        </p>

    </div>
  )
}

export default Search
