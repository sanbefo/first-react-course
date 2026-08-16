import React from 'react';
import './TodoSearch.css';
import { TodoContext } from '../App/TodoContext/index';

function TodoSearch() {
  const { searchValue, setSearchValue } = React.useContext(TodoContext);
  return (
    <input
      placeholder="Buscar TODO..."
      className="TodoSearch"
      value={searchValue}
      onChange={(event) => {
        console.log('Search TODO');
        setSearchValue(event.target.value);
      }}
    />
  );
}

export { TodoSearch };
