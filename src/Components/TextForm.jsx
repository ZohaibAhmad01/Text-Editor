import React, { useState } from "react";

export default function TextForm(props) {
  const [text, setText] = useState("");

  // Convert to Uppercase
  const handleUpClick = () => {
    setText(text.toUpperCase());
  };

  // Convert to Lowercase
  const handleLowClick = () => {
    setText(text.toLowerCase());
  };

  // Clear text
  const handleClearClick = () => {
    setText("");
  };

  // Copy to clipboard
  const handleCopyClick = () => {
    navigator.clipboard.writeText(text);
  };

  // Handle typing
  const handleOnChange = (event) => {
    setText(event.target.value);
  };

  return (
    <div className="container">
      <h1>{props.heading}</h1>
      <div className="mb-3">
        <textarea
          className="form-control"
          value={text}
          onChange={handleOnChange}
          id="Textbox"
          rows="8"
          placeholder="Enter Text Here"
        ></textarea>
      </div>

      {/* Buttons */}
      <button className="btn btn-primary me-2" onClick={handleUpClick}>
        Uppercase
      </button>
      <button className="btn btn-success me-2" onClick={handleLowClick}>
        Lowercase
      </button>
      <button className="btn btn-warning me-2" onClick={handleCopyClick}>
        Copy
      </button>
      <button className="btn btn-danger" onClick={handleClearClick}>
        Clear
      </button>

      {/* Summary */}
      <div className="mt-3">
        <h2>Text Summary</h2>
        <p>
          {text.trim().split(/\s+/).filter(Boolean).length} words,{" "}
          {text.length} characters
        </p>
        <p>{0.008 * text.split(" ").filter(Boolean).length} minutes read</p>
      </div>
    </div>
  );
}
