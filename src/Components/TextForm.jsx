import React, { useState } from "react";

export default function TextForm(props) {
  const [text, setText] = useState("");

  // Convert to Uppercase
  const handleUpClick = () => {
    setText(text.toUpperCase());
    props.showAlert("Converted to Uppercase", "success")
  };

  // Convert to Lowercase
  const handleLowClick = () => {
    setText(text.toLowerCase());
    props.showAlert("Converted to lowercase", "success")
  };

  // Clear text
  const handleClearClick = () => {
    setText("");
    props.showAlert("Cleared Successfully", "success")
  };

  // Copy to clipboard
  const handleCopyClick = () => {
    navigator.clipboard.writeText(text);
    props.showAlert("Copied Succesfully", "success")
  };

  // Handle typing
  const handleOnChange = (event) => {
    setText(event.target.value);
  };

  return (
    <div className="container" style={{color:props.mode === 'dark'? 'white':'#2a2b4e' }}>
      <h1 className="my-3">{props.heading}</h1>
      <div className="mb-3">
        <textarea
          className="form-control"
          value={text}
          onChange={handleOnChange}
          style={{backgroundColor:props.mode === 'dark'? 'grey':'white',
            color:props.mode === 'dark'? 'white':'#2a2b4e' 
           }}
          id="Textbox"
          rows="8"
          placeholder="Enter Text Here"
        ></textarea>
      </div>

      {/* Buttons */}
      <button className="btn btn-primary me-2" onClick={handleUpClick}>
        Uppercase
      </button>
      <button className="btn btn-primary me-2" onClick={handleLowClick}>
        Lowercase
      </button>
      <button className="btn btn-primary me-2" onClick={handleCopyClick}>
        Copy
      </button>
      <button className="btn btn-danger" onClick={handleClearClick}>
        Clear
      </button>

      {/* Summary */}
      <div className="mt-3" style={{color:props.mode === 'dark'? 'white':'#2a2b4e' }}>
        <h2>Text Summary</h2>
        <p>
          {text.trim().split(/\s+/).filter(Boolean).length} words, {text.length}{" "}
          characters
        </p>
        <p>{0.008 * text.split(" ").filter(Boolean).length} minutes read</p>
        <h2>Preview</h2>
        <p>{text.length>0?text:"Enter Something to Preview Here"}</p>
      </div>
    </div>
  );
}
