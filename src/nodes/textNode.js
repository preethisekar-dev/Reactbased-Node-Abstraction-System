// textNode.js

import { useState, useEffect, useRef } from 'react';
import { Handle, Position } from 'reactflow';
import './textNode.css';

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const [dimensions, setDimensions] = useState({ width: 250, height: 'auto' });
  const textareaRef = useRef(null);

  // Extract variables from text (e.g., {{variableName}})
  useEffect(() => {
    const regex = /\{\{(\s*[a-zA-Z_$][a-zA-Z0-9_$]*\s*)\}\}/g;
    const matches = [];
    let match;

    while ((match = regex.exec(text)) !== null) {
      const variableName = match[1].trim();
      if (!matches.includes(variableName)) {
        matches.push(variableName);
      }
    }

    setVariables(matches);
  }, [text]);

  // Auto-resize based on content
  useEffect(() => {
    if (textareaRef.current) {
      const textarea = textareaRef.current;

      // Reset height to auto to get the correct scrollHeight
      textarea.style.height = 'auto';

      // Calculate new dimensions
      const newHeight = Math.max(80, Math.min(400, textarea.scrollHeight + 20));
      const lineCount = text.split('\n').length;
      const charCount = text.length;

      // Adjust width based on content
      const newWidth = Math.max(250, Math.min(500, 250 + Math.floor(charCount / 3)));

      setDimensions({
        width: newWidth,
        height: newHeight
      });

      // Set the actual height
      textarea.style.height = `${newHeight - 20}px`;
    }
  }, [text]);

  const handleTextChange = (e) => {
    setText(e.target.value);
  };

  return (
    <div
      className="text-node base-node node-processing"
      style={{
        width: dimensions.width,
        minHeight: dimensions.height
      }}
    >
      {/* Input Handles for Variables */}
      {variables.map((variable, index) => (
        <Handle
          key={`var-${variable}`}
          type="target"
          position={Position.Left}
          id={variable}
          style={{
            top: `${((index + 1) * 100) / (variables.length + 1)}%`,
            background: '#6366f1'
          }}
          className="text-node-handle"
        >
          <span className="text-node-handle-label">{variable}</span>
        </Handle>
      ))}

      {/* Output Handle */}
      <Handle
        type="source"
        position={Position.Right}
        id="output"
        style={{ background: '#6366f1' }}
      />

      {/* Node Header */}
      <div className="node-header">
        <span className="node-icon">📝</span>
        <span className="node-title">Text</span>
      </div>

      {/* Node Body */}
      <div className="node-body">
        <div className="node-field">
          <label className="node-field-label">Text Content</label>
          <textarea
            ref={textareaRef}
            value={text}
            onChange={handleTextChange}
            placeholder="Enter text with variables like {{input}}..."
            className="text-node-textarea"
            rows={3}
          />
          {variables.length > 0 && (
            <div className="text-node-variables">
              <span className="text-node-variables-label">Variables:</span>
              {variables.map((variable) => (
                <span key={variable} className="text-node-variable-badge">
                  {variable}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
