import "./App.css";
import Navbar from "./components/Navbar";
import Editor from "@monaco-editor/react";
import Select from "react-select";
import { useState } from "react";

function App() {
  const options = [
    { value: "javascript", label: "JavaScript" },
    { value: "typescript", label: "TypeScript" },
    { value: "python", label: "Python" },
    { value: "java", label: "Java" },
    { value: "cpp", label: "C++" },
    { value: "c", label: "C" },
    { value: "csharp", label: "C#" },
    { value: "go", label: "Go" },
    { value: "rust", label: "Rust" },
    { value: "php", label: "PHP" },
    { value: "html", label: "HTML" },
    { value: "css", label: "CSS" },
    { value: "json", label: "JSON" },
    { value: "markdown", label: "Markdown" },
    { value: "sql", label: "SQL" },
    { value: "shell", label: "Shell" },
  ];

  const [selectedOption, setSelectedOption] = useState(options[0]);

  const customStyles = {
    control: (provided) => ({
      ...provided,
      backgroundColor: "#18181b",
      borderColor: "#3f3f46",
      color: "white",
      width: "100%",
    }),
    menu: (provided) => ({
      ...provided,
      backgroundColor: "#18181b",
    }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isFocused ? "#27272a" : "#18181b",
      color: "white",
      cursor: "pointer",
    }),
    singleValue: (provided) => ({
      ...provided,
      color: "white",
    }),
  };

  return (
    <div className="h-screen flex flex-col bg-zinc-900 text-white">
      <Navbar />

      <div className="flex flex-1">

        {/* LEFT PANEL */}
        <div className="w-1/2 flex flex-col h-full bg-zinc-900">

          {/* Dropdown */}
          <div className="p-2">
            <Select
              value={selectedOption}
              onChange={(e) => setSelectedOption(e)}
              options={options}
              styles={customStyles}
            />
            <button className="btnNormal bg-zinc-800 min-w-[120px] mt-2 hover:bg-zinc-700 transition-all">
              Review
            </button>
          </div>

          {/* Editor */}
          <div className="flex-1">
            <Editor
              height="100%"
              width="100%"
              theme="vs-dark"
              language={selectedOption.value}
              value="// some comment"
            />
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="w-1/2 h-full bg-zinc-800"></div>

      </div>
    </div>
  );
}

export default App;