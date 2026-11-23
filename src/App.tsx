import {Papa} from 'papaparse'
import { useState } from 'react'
import './App.css'

function App() {
  //mozna usestate for input

  const fileInput = document.getElementById('csvInput');

  fileInput.addEventListener('change', async (event) => {
    const target = event.currentTarget as HTMLInputElement;
    const file = target.files[0]

    var results = Papa.parse(file, {
      delimiter: ",", 
      header: true
    });


    
    
  })
  
  return (
    <>
      <input type="file" id='csvInput' placeholder='nahrajte CSV soubor'/>
      <input type="text" placeholder='zadejte data v CSV formatu'/>
    </>
  )
}

export default App
