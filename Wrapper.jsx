import React, { useState } from 'react'
import { createContext } from 'react'

export let toducontext = createContext(null)
const Wrapper = (props) => {

    let [todu, setTodu] = useState([
    // { name: "Rituraj", age: 21 },
  ]);

  return (
    <toducontext.Provider value={[todu, setTodu]}>
        {props.children}
    </toducontext.Provider>
  )
}

export default Wrapper