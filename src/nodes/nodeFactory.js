// nodeFactory.js
// A factory utility for creating nodes with minimal boilerplate

import { BaseNode } from './BaseNode';

/**
 * Creates a node component from a configuration object
 * 
 * @param {Object} nodeConfig - The node configuration
 * @returns {Function} A React component for the node
 * 
 * @example
 * export const MyNode = createNode({
 *   title: 'My Node',
 *   icon: '🎯',
 *   fields: [...],
 *   handles: [...],
 *   style: {...}
 * });
 */
export const createNode = (nodeConfig) => {
  return ({ id, data }) => {
    return <BaseNode id={id} data={data} config={nodeConfig} />;
  };
};

/**
 * Preset configurations for common node patterns
 */
export const NodePresets = {
  // Simple input/output node
  simpleIO: (title, icon = '📥') => ({
    title,
    icon,
    handles: [
      { type: 'target', id: 'input' },
      { type: 'source', id: 'output' }
    ],
    style: {
      width: 200,
      height: 100,
      border: '2px solid #607D8B',
      borderRadius: '8px',
      padding: '10px',
      backgroundColor: '#ECEFF1',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }
  }),

  // Multi-input single output
  multiInput: (title, inputCount = 3, icon = '🔗') => ({
    title,
    icon,
    handles: [
      ...Array.from({ length: inputCount }, (_, i) => ({
        type: 'target',
        id: `input${i + 1}`,
        style: { top: `${(100 / (inputCount + 1)) * (i + 1)}%` }
      })),
      { type: 'source', id: 'output' }
    ],
    style: {
      width: 200,
      height: 100 + (inputCount * 15),
      border: '2px solid #607D8B',
      borderRadius: '8px',
      padding: '10px',
      backgroundColor: '#ECEFF1',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }
  }),

  // Single input multi-output
  multiOutput: (title, outputCount = 3, icon = '🔀') => ({
    title,
    icon,
    handles: [
      { type: 'target', id: 'input' },
      ...Array.from({ length: outputCount }, (_, i) => ({
        type: 'source',
        id: `output${i + 1}`,
        style: { top: `${(100 / (outputCount + 1)) * (i + 1)}%` }
      }))
    ],
    style: {
      width: 200,
      height: 100 + (outputCount * 15),
      border: '2px solid #607D8B',
      borderRadius: '8px',
      padding: '10px',
      backgroundColor: '#ECEFF1',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }
  }),

  // Processor node with configurable color
  processor: (title, color = '#2196F3', icon = '⚙️') => ({
    title,
    icon,
    handles: [
      { type: 'target', id: 'input' },
      { type: 'source', id: 'output' }
    ],
    style: {
      width: 200,
      height: 100,
      border: `2px solid ${color}`,
      borderRadius: '8px',
      padding: '10px',
      backgroundColor: `${color}15`,
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    titleStyle: {
      color: color,
      fontSize: '14px'
    }
  })
};

/**
 * Common field configurations
 */
export const FieldPresets = {
  textInput: (name, label, defaultValue = '', placeholder = '') => ({
    name,
    type: 'text',
    label,
    defaultValue,
    placeholder
  }),

  numberInput: (name, label, defaultValue = 0, min = 0, max = 100) => ({
    name,
    type: 'number',
    label,
    defaultValue,
    min,
    max
  }),

  selectInput: (name, label, options, defaultValue = null) => ({
    name,
    type: 'select',
    label,
    defaultValue: defaultValue || options[0].value,
    options
  }),

  checkbox: (name, label, defaultValue = false) => ({
    name,
    type: 'checkbox',
    label,
    defaultValue
  }),

  textarea: (name, label, defaultValue = '', rows = 3) => ({
    name,
    type: 'textarea',
    label,
    defaultValue,
    rows
  })
};

