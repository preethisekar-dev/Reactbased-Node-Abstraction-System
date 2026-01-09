# Node Abstraction System

A flexible, declarative system for creating ReactFlow nodes with minimal boilerplate code.

## Overview

This abstraction system allows you to create new nodes by simply defining a configuration object, eliminating the need to write repetitive React component code. The system provides:

- **BaseNode**: A reusable component that renders nodes based on configuration
- **nodeFactory**: Helper functions and presets for even faster node creation
- **Consistent styling**: Automatic styling with customization options
- **Type safety**: Structured configuration for fields and handles

## Quick Start

### Method 1: Direct BaseNode Usage

```javascript
import { BaseNode } from './BaseNode';

export const MyNode = ({ id, data }) => {
  const config = {
    title: 'My Node',
    icon: '🎯',
    fields: [
      { name: 'field1', type: 'text', label: 'Field 1', defaultValue: '' }
    ],
    handles: [
      { type: 'target', id: 'input' },
      { type: 'source', id: 'output' }
    ]
  };
  
  return <BaseNode id={id} data={data} config={config} />;
};
```

### Method 2: Using nodeFactory (Recommended)

```javascript
import { createNode, NodePresets, FieldPresets } from './nodeFactory';

export const MyNode = createNode({
  ...NodePresets.simpleIO('My Node', '🎯'),
  fields: [
    FieldPresets.textInput('field1', 'Field 1')
  ]
});
```

## Configuration Options

### Core Properties

| Property | Type | Description |
|----------|------|-------------|
| `title` | string | Node title displayed at the top |
| `icon` | string | Optional emoji/icon next to title |
| `fields` | array | Array of field configurations |
| `handles` | array | Array of handle configurations |
| `style` | object | Custom CSS styles for container |
| `titleStyle` | object | Custom CSS styles for title |
| `content` | string | Static content (alternative to fields) |
| `customRender` | function | Custom render function for body |
| `className` | string | Optional CSS class name |
| `onChange` | function | Callback when field values change |

### Field Configuration

Each field object supports:

```javascript
{
  name: 'fieldName',        // Required: unique field identifier
  type: 'text',             // Required: text, number, select, checkbox, textarea
  label: 'Field Label',     // Required: display label
  defaultValue: '',         // Optional: initial value
  placeholder: '',          // Optional: placeholder text (text/textarea)
  min: 0,                   // Optional: minimum value (number)
  max: 100,                 // Optional: maximum value (number)
  step: 1,                  // Optional: step increment (number)
  rows: 3,                  // Optional: number of rows (textarea)
  options: []               // Required for select: [{value, label}, ...]
}
```

### Handle Configuration

Each handle object supports:

```javascript
{
  type: 'target',           // Required: 'target' or 'source'
  id: 'handleId',           // Required: unique handle identifier
  position: Position.Left,  // Optional: handle position (defaults based on type)
  style: { top: '50%' }     // Optional: custom positioning
}
```

## Examples

### Example 1: Simple Text Processor

```javascript
export const TextProcessorNode = createNode({
  title: 'Text Processor',
  icon: '📝',
  fields: [
    FieldPresets.selectInput('operation', 'Operation', [
      { value: 'uppercase', label: 'Uppercase' },
      { value: 'lowercase', label: 'Lowercase' }
    ])
  ],
  handles: [
    { type: 'target', id: 'input' },
    { type: 'source', id: 'output' }
  ],
  style: {
    border: '2px solid #2196F3',
    backgroundColor: '#E3F2FD'
  }
});
```

### Example 2: Multi-Input Merger

```javascript
export const MergerNode = createNode({
  ...NodePresets.multiInput('Merger', 3, '🔗'),
  fields: [
    FieldPresets.textInput('separator', 'Separator', ', ')
  ]
});
```

### Example 3: Custom Rendering

```javascript
export const CustomNode = ({ id, data }) => {
  const config = {
    title: 'Custom Node',
    icon: '✨',
    customRender: (fieldValues, handleFieldChange) => (
      <div style={{ padding: '8px' }}>
        <input
          value={fieldValues.myField || ''}
          onChange={(e) => handleFieldChange('myField', e.target.value)}
          style={{ width: '100%' }}
        />
        <div style={{ marginTop: '8px', color: '#666', fontSize: '11px' }}>
          Value: {fieldValues.myField}
        </div>
      </div>
    ),
    handles: [
      { type: 'target', id: 'input' },
      { type: 'source', id: 'output' }
    ]
  };
  
  return <BaseNode id={id} data={data} config={config} />;
};
```

## Node Factory Presets

### NodePresets

- `simpleIO(title, icon)` - Basic input/output node
- `multiInput(title, inputCount, icon)` - Multiple inputs, single output
- `multiOutput(title, outputCount, icon)` - Single input, multiple outputs
- `processor(title, color, icon)` - Styled processor node

### FieldPresets

- `textInput(name, label, defaultValue, placeholder)`
- `numberInput(name, label, defaultValue, min, max)`
- `selectInput(name, label, options, defaultValue)`
- `checkbox(name, label, defaultValue)`
- `textarea(name, label, defaultValue, rows)`

## Registration

After creating a node, register it in two files:

**1. src/ui.js**
```javascript
import { MyNode } from './nodes/myNode';

const nodeTypes = {
  myNode: MyNode,
  // ...
};
```

**2. src/toolbar.js**
```javascript
<DraggableNode type='myNode' label='My Node' />
```

## Benefits

✅ **Reduced Boilerplate**: Create nodes with 5-10 lines instead of 50+
✅ **Consistency**: Automatic styling and behavior across all nodes
✅ **Maintainability**: Changes to BaseNode affect all nodes
✅ **Flexibility**: Support for custom rendering when needed
✅ **Type Safety**: Structured configuration prevents errors

## See Also

- `USAGE_EXAMPLES.md` - Detailed usage examples
- `BaseNode.js` - Core abstraction implementation
- `nodeFactory.js` - Factory helpers and presets
- Example nodes: `delayNode.js`, `apiNode.js`, `aggregatorNode.js`, etc.

