import React, { useState } from "react";
import Read from "./components/Read";
import Create from "./components/Create";

const App = () => {
  

  return (
    <div className="bg-black text-white w-full h-screen p-10">
      <Read />
      <hr />
      <Create />
    </div>
  );
};

export default App;
