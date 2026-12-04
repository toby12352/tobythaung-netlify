import React, { createContext, useContext, useMemo, useState } from "react";

const PreloaderContext = createContext({
  entered: false,
  markEntered: () => {},
});

export const PreloaderProvider = ({ children }) => {
  const [entered, setEntered] = useState(false);

  const value = useMemo(
    () => ({
      entered,
      markEntered: () => setEntered(true),
    }),
    [entered]
  );

  return (
    <PreloaderContext.Provider value={value}>
      {children}
    </PreloaderContext.Provider>
  );
};

export const usePreloaderEntered = () => useContext(PreloaderContext);

export default PreloaderContext;
