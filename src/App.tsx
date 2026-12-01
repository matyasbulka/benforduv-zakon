import Papa from "papaparse";
import { useEffect, useState } from "react";
import "./App.css";
import BarChartComponent from "./components/BarChart";



export type BenfordData = {
  digit: number,
  count: number,
  observed: number,
  expected: number
}

type CsvRow = Record<string, string>;

function App() {
  const [file, setFile] = useState<File | null>(null); // https://stackoverflow.com/questions/71471072/argument-of-type-file-is-not-assignable-to-parameter-of-type-setstateactions
  const [data, setData] = useState<CsvRow[]>([]);
  const [benfordData, setBenfordData] = useState<BenfordData[]>([]);
  const [csvInput, setCsvInput] = useState("");
  const [fields, setFields] = useState<string[]>([]);
  const [selectedField, setSelectedField] = useState("");



  function CalculateBenford() {
    const input = csvInput.trim() || file;
    if (!input) {
      alert("please isert a csv file first");
      return;
    }
    console.log(input);

    Papa.parse<CsvRow>(input, {
      delimiter: ",",
      header: true,
      skipEmptyLines: true,
      complete: function (results : Papa.ParseResult<CsvRow>) {
        console.log("Parsed: ", results.data);
        console.log("Fields: ", results.meta.fields);
        setData(results.data);
        setFields(results.meta.fields ?? []);
        setSelectedField(results.meta.fields?.[0] ?? "");
      },
    });

  }

  function CalculateFrequency(data : CsvRow[], key : string) {

    const frequency = Array(10).fill(0);
    let total = 0;

    data.forEach(function (item) {
      const value = Number(item[key]);

      if (!Number.isFinite(value)) {
        return;
      }
      const digit = Number(Math.abs(value).toExponential()[0]);

      frequency[digit]++;
      total++;


    });


    const result: BenfordData[] = [];

    for (let i = 1; i <= 9; i++) {
      const digit = i;
      const count = frequency[i];
      result.push({
        digit: digit,
        count: count,
        observed: (count / total) * 100,
        expected: Math.log10(1 + (1/digit)) * 100
      });
    }

    return result;
  }

  useEffect(() => {
    const result = CalculateFrequency(data, selectedField);
    console.log("Calculated: ", result);
    setBenfordData(result);
  }, [data, selectedField]);
  return (
    <>
      <h1>Benford's law</h1>

      <input
        type="file"
        id="csvInput"
        onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        accept=".csv"
        placeholder="nahrajte CSV soubor"
      />
      <br></br>
      <br></br>
      <textarea value={csvInput} onChange={(e) => setCsvInput(e.target.value)} placeholder="zadejte data v CSV formatu" rows={8} />
      <button type="submit" onClick={CalculateBenford}>
        Calculate
      </button>

      <br></br>
      <br></br>
      <label>select a field: </label>
      <select
        value={selectedField}
        onChange={(e) => setSelectedField(e.target.value)}
      >
        {fields.map((field) => (
          <option key={field} value={field}>{field}</option>
        ))}
      </select>

      <BarChartComponent
        data={benfordData}
      ></BarChartComponent>
    </>
  );
}

export default App;
