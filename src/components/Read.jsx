import React, { useContext } from "react";
import { toast } from "react-toastify";
import { toducontext } from "../../Wrapper";

const Read = () => {

  let [todu, setTodu] = useContext(toducontext)


     let DeleteHanler = (id) => {
       let filterTodu = todu.filter((item) => item.id !== id);
        setTodu(filterTodu);
        toast.error("Todu deleted")
  };

  let reneruser = todu.map((item) => {
    return (
      <li key={item.id}>{item.name} | {item.age} | <span onClick={()=> DeleteHanler(item.id)}>Delete</span></li> 
    );
  });

  return (
    <>
      <ul>{reneruser}</ul>
      <br />
    </>
  );
};

export default Read;
