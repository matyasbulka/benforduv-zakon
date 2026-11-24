import Papa from 'papaparse'
import { useState } from 'react'
import './App.css'

function App() {

  const [file, setFile] = useState(null);
  const [data, setData] = useState([]);

/*
  fileInput.addEventListener('change', async (event) => {
    const target = event.currentTarget as HTMLInputElement;
    const file = target.files[0]
  })
*/




  async function Analyze() {

    if(!file)
    {
      alert("please isert a csv file first");
      return;
    }
    console.log(file);


    //Doesn't return anything. Results are provided asynchronously to a callback function.
    Papa.parse(file, {
      delimiter: ",", 
      header: true,
      complete: function(results) {
        setData(results.data);
        console.log(results); 
      }
    });
  }
  
  return (
    <>
      <input type="file" id='csvInput' onChange={e => setFile(e.target.files[0])} accept='.csv' placeholder='nahrajte CSV soubor'/>
      <input type="text" placeholder='zadejte data v CSV formatu'/>
      <button type='submit' onClick={Analyze}>Analyze</button>
    </>
  )
}

export default App
