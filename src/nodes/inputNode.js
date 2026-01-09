// inputNode.js

import { BaseNode } from './BaseNode';

export const InputNode = ({ id, data }) => {
  const config = {
    title: 'Input',
    icon: '📥',
    variant: 'input',
    fields: [
      {
        name: 'inputName',
        type: 'text',
        label: 'Name',
        defaultValue: id.replace('customInput-', 'input_')
      },
      {
        name: 'inputType',
        type: 'select',
        label: 'Type',
        defaultValue: 'Text',
        options: [
          { value: 'Text', label: 'Text' },
          { value: 'File', label: 'File' }
        ]
      }
    ],
    handles: [
      {
        type: 'source',
        id: 'value'
      }
    ]
  };

  return <BaseNode id={id} data={data} config={config} />;
}
