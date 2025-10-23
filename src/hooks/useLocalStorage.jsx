import { useState, useEffect } from "react";
// Save and load data from localStorage easily
export function useLocalStorage(key, initialValue) {
  // Get initial value from localStorage or use the provided initialValue
  const [value, setValue] = useState(() => {
    try {
        const stored = localStorage.getItem(key);
        // Handle malformed JSON safely
        return stored ? JSON.parse(stored) : initialValue;
    } catch (error) {
        console.error("Error reading localStorage key “" + key + "”: ", error);
        return initialValue;
    }
  });
  // Effect to sync state changes to localStorage
  useEffect(() => {
    try {
        // Save the current state value to localStorage whenever it changes
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error("Error writing to localStorage key “" + key + "”: ", error);
    }
  }, [key, value]);
  //  Clears the value from localStorage and resets the state
  const clearStorage = () => {
    try {
        // 1. Remove the item from browser storage
        localStorage.removeItem(key);
        // 2. Reset the state value back to the initial value
        setValue(initialValue);
        console.log(`Key "${key}" cleared from localStorage.`);
    } catch (error) {
        console.error("Error clearing localStorage key “" + key + "”: ", error);
    }
  };
  // Return the value, the standard setter, AND the new clear function
  return [value, setValue, clearStorage];
}