"use client"

import { use, useReducer, useState } from "react";
import { Roleta } from "./component/roleta"
import { listReducer } from "./reducer/list";
import { item } from "./type/item";

function page() {
  const [inputValue, setInputValue] = useState('');
  const [list, dispatch] = useReducer(listReducer, []);

  function addItem() {
    console.log('Adicionar item');
    dispatch({type: 'add', payload: {id: 1, data: 'Item 1'}});
  }

  return <div className="flex flex-col items-center justify-center min-h-screen">
    <div>
      <input type="text" placeholder="Adicione um item" className="border p-2 mb-4 w-64"/>
      <button className="cursor-pointer border-2 border-green-50 px-2 py-1 ml-1"
      onClick={addItem}>Adicionar</button>
    </div>
    <h1 className="text-2xl font-bold">Roleta</h1>
    <Roleta 
      list={list}
    />
  </div>
}

export default page