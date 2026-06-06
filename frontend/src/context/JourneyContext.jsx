import { createContext, useContext, useState } from "react";

const JourneyContext = createContext();

export const JourneyProvider = ({ children }) => {
  const [journeyItems, setJourneyItems] = useState([]);

  // ADD EXPERIENCE
  const addToJourney = (item) => {
    setJourneyItems((prev) => {
      const exists = prev.find((i) => i.id === item.id);
      if (exists) return prev;
      return [...prev, item];
    });
  };

  // REMOVE EXPERIENCE
  const removeFromJourney = (id) => {
    setJourneyItems((prev) => prev.filter((i) => i.id !== id));
  };

  // CLEAR ALL
  const clearJourney = () => {
    setJourneyItems([]);
  };

  return (
    <JourneyContext.Provider
      value={{
        journeyItems,
        addToJourney,
        removeFromJourney,
        clearJourney,
      }}
    >
      {children}
    </JourneyContext.Provider>
  );
};

export const useJourney = () => useContext(JourneyContext);