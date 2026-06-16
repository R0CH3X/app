import React, { createContext, useContext, useState } from "react";

const DateContext = createContext(null);

export const DateProvider = ({ children }) => {
  const [day, setDay] = useState("");
  const [time, setTime] = useState("");
  const [vibe, setVibe] = useState("");
  return (
    <DateContext.Provider value={{ day, setDay, time, setTime, vibe, setVibe }}>
      {children}
    </DateContext.Provider>
  );
};

export const useDate = () => useContext(DateContext);
