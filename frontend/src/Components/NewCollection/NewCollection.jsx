import React, { useEffect, useState } from 'react'
import './NewCollections.css'
import Item from '../Item/Item'

const NewCollections = () => {

    const [new_collection,setNew_collection] = useState([]);

    useEffect(()=>{
        fetch('http://localhost:4000/newcollections')
        .then((response)=>response.json())
        .then((data)=>setNew_collection(data));
    },[])

  return (
    <div className='new-collections'>
      {/* Return statement aur mapping video mein aage aayegi */}
    </div>
  )
}

export default NewCollections