// import { nanoid } from "nanoid";
// import React, { useState } from "react";

// const Create = (props) => {
//   let setTodu = props.setTodu;
//   let todu = props.todu;

//   let [name, setName] = useState("");
//   let [age, setAge] = useState("");

//   let submitHendaler = (e) => {
//     e.preventDefault();
//     let newtodu = {
//       id: nanoid(),
//       name,
//       age,
//     };
//     let copytodu = [...todu];
//     copytodu.push(newtodu);
//     setTodu(copytodu);

//     setName("");
//     setAge("");
//   };
//   return (
//     <>
//       <br />
//       <form onSubmit={submitHendaler}>
//         <input
//           onChange={(e) => setName(e.target.value)}
//           value={name}
//           type="text"
//           placeholder="Enter the Your name"
//         />
//         <input
//           onChange={(e) => setAge(e.target.value)}
//           value={age}
//           type="number"
//           placeholder="Enter the Your age"
//         />

//         <button>Submit</button>
//       </form>
//     </>
//   );
// };

// export default Create;



import { nanoid } from "nanoid";
import React, { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { toducontext } from "../../Wrapper";

const Create = () => {
  let [todu, setTodu] = useContext(toducontext)

  let {register, handleSubmit, reset, formState: {errors},} = useForm();


  const submitHendaler = (data) => {
    
    data.id = nanoid(),
    console.log(data)

    let copytodu = [...todu]
    copytodu.push(data)
    setTodu(copytodu)


    toast.success("todu created!")
    reset();

    
  };

  return (
    <>
      <br />
      <form onSubmit={handleSubmit(submitHendaler)}>
        <input 
          {...register("name", { required: "Name can not be empty", maxLength: 20 })}
          type="text"
          placeholder="Enter the Your name"
        />
        {/* {errors && errors.name && <small>{errors.name.message}</small>} */}
        <small>{errors?.name?.message}</small>
        
        <input
          {...register("age", { required: "Age can not be empty", min: 0 })}
          type="number"
          placeholder="Enter the Your age"
        />

        <button>Submit</button>
      </form>
    </>
  );
};

export default Create;

