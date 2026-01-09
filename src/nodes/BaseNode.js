// BaseNode.js
// A flexible abstraction for creating ReactFlow nodes with configurable fields and handles

import { useState } from 'react';
import { Handle, Position } from 'reactflow';
import './BaseNode.css';

/**
 * BaseNode - A reusable node component that accepts configuration
 *
 * @param {Object} config - Node configuration
 * @param {string} config.title - Node title displayed at the top
 * @param {string} config.icon - Optional emoji or icon to display next to title
 * @param {Array} config.fields - Array of field configurations
 * @param {Array} config.handles - Array of handle configurations
 * @param {Object} config.style - Custom styles for the node container
 * @param {Object} config.titleStyle - Custom styles for the title section
 * @param {string} config.content - Static content to display (alternative to fields)
 * @param {Function} config.customRender - Custom render function for the body (receives fieldValues, handleFieldChange)
 * @param {string} config.className - Optional CSS class name
 */
export const BaseNode = ({ id, data, config }) => {
  // Initialize state for all fields
  const [fieldValues, setFieldValues] = useState(() => {
    const initialState = {};
    if (config.fields) {
      config.fields.forEach(field => {
        initialState[field.name] = data?.[field.name] || field.defaultValue || '';
      });
    }
    return initialState;
  });

  // Handle field value changes
  const handleFieldChange = (fieldName, value) => {
    setFieldValues(prev => ({
      ...prev,
      [fieldName]: value
    }));

    // Call optional onChange callback
    if (config.onChange) {
      config.onChange(fieldName, value, fieldValues);
    }
  };

  // Render a single field based on its type
  const renderField = (field) => {
    const value = fieldValues[field.name];

    switch (field.type) {
      case 'text':
        return (
          <div key={field.name} className="node-field">
            <label className="node-field-label">{field.label}</label>
            <input
              type="text"
              value={value}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
              placeholder={field.placeholder}
            />
          </div>
        );

      case 'select':
        return (
          <div key={field.name} className="node-field">
            <label className="node-field-label">{field.label}</label>
            <select
              value={value}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
            >
              {field.options.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        );

      case 'textarea':
        return (
          <div key={field.name} className="node-field">
            <label className="node-field-label">{field.label}</label>
            <textarea
              value={value}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
              placeholder={field.placeholder}
              rows={field.rows || 3}
            />
          </div>
        );

      case 'number':
        return (
          <div key={field.name} className="node-field">
            <label className="node-field-label">{field.label}</label>
            <input
              type="number"
              value={value}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
              min={field.min}
              max={field.max}
              step={field.step}
            />
          </div>
        );

      case 'checkbox':
        return (
          <div key={field.name} className="node-field node-field-checkbox">
            <input
              type="checkbox"
              id={`${id}-${field.name}`}
              checked={value}
              onChange={(e) => handleFieldChange(field.name, e.target.checked)}
            />
            <label htmlFor={`${id}-${field.name}`}>{field.label}</label>
          </div>
        );

      default:
        return null;
    }
  };

  // Render handles
  const renderHandles = () => {
    if (!config.handles) return null;

    return config.handles.map((handle, index) => (
      <Handle
        key={`${handle.type}-${handle.id || index}`}
        type={handle.type}
        position={handle.position || (handle.type === 'target' ? Position.Left : Position.Right)}
        id={`${id}-${handle.id || index}`}
        style={handle.style}
      />
    ));
  };

  // Determine node variant class
  const getNodeVariantClass = () => {
    if (config.variant) return `node-${config.variant}`;
    // Auto-detect based on title or type
    const title = config.title.toLowerCase();
    if (title.includes('input')) return 'node-input';
    if (title.includes('output')) return 'node-output';
    if (title.includes('llm')) return 'node-llm';
    if (title.includes('transform') || title.includes('filter') || title.includes('validator')) return 'node-processing';
    if (title.includes('conditional') || title.includes('merge') || title.includes('split')) return 'node-logic';
    if (title.includes('api') || title.includes('aggregator') || title.includes('debug')) return 'node-data';
    return '';
  };

  return (
    <div
      className={`base-node ${getNodeVariantClass()} ${config.className || ''}`}
      style={config.style}
    >
      {renderHandles()}

      <div className="node-header" style={config.titleStyle}>
        {config.icon && <span className="node-icon">{config.icon}</span>}
        <span className="node-title">{config.title}</span>
      </div>

      <div className="node-body">
        {config.content && (
          <div className="node-content">{config.content}</div>
        )}

        {config.customRender ? (
          config.customRender(fieldValues, handleFieldChange, id)
        ) : (
          config.fields && (
            <div className="node-fields">
              {config.fields.map(field => renderField(field))}
            </div>
          )
        )}
      </div>
    </div>
  );
};

