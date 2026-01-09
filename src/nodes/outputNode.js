// outputNode.js

import { BaseNode } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  const config = {
    title: 'Output',
    icon: '📤',
    variant: 'output',
    fields: [
      {
        name: 'outputName',
        type: 'text',
        label: 'Name',
        defaultValue: id.replace('customOutput-', 'output_')
      },
      {
        name: 'outputType',
        type: 'select',
        label: 'Type',
        defaultValue: 'Text',
        options: [
          { value: 'Text', label: 'Text' },
          { value: 'File', label: 'Image' }
        ]
      }
    ],
    handles: [
      {
        type: 'target',
        id: 'value'
      }
    ]
  };

  return <BaseNode id={id} data={data} config={config} />;
}
