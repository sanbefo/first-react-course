import React from 'react';

function useLocalStorage(itemName, initialValue) {
  const localStorageItem = localStorage.getItem(itemName);
  const [item, setItem] = React.useState(initialValue);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(false);
  let parsedItems;

  React.useEffect(() => {
    setTimeout(() => {
      try {
        if (!localStorageItem) {
          parsedItems = initialValue;
          localStorage.setItem(itemName, JSON.stringify(parsedItems));
        } else {
          parsedItems = JSON.parse(localStorageItem);
          setItem(parsedItems);
        }
      } catch (error) {
        setError(true);
      } finally {
        setLoading(false);
      }
    }, 1000);
  }, []);

  const saveItem = (newItem) => {
    localStorage.setItem(itemName, JSON.stringify(newItem));
    setItem(newItem);
  };
  return { item, saveItem, loading, error };
}

export { useLocalStorage };
