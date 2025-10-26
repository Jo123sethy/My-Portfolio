// src/components/globalcontext/GlobalContext.jsx
import React, { createContext, useState } from "react";

export const MyContext = createContext();

const GlobalContext = ({ children }) => {
  const [user, setUser] = useState(null);

  return (
    <MyContext.Provider value={{ user, setUser }}>
      {children}
    </MyContext.Provider>
  );
};

export default GlobalContext;
