// formatNode.js
// A node for formatting and transforming data output

import { BaseNode } from './BaseNode';

export const FormatNode = ({ id, data }) => {
  const config = {
    title: 'Format',
    icon: '🎨',
    variant: 'processing',
    fields: [
      {
        name: 'outputFormat',
        type: 'select',
        label: 'Output Format',
        defaultValue: 'json',
        options: [
          { value: 'json', label: 'JSON' },
          { value: 'xml', label: 'XML' },
          { value: 'csv', label: 'CSV' },
          { value: 'markdown', label: 'Markdown' },
          { value: 'html', label: 'HTML' }
        ]
      },
      {
        name: 'prettyPrint',
        type: 'checkbox',
        label: 'Pretty Print',
        defaultValue: true
      },
      {
        name: 'customTemplate',
        type: 'textarea',
        label: 'Custom Template',
        defaultValue: '',
        placeholder: 'Optional: Enter custom format template...',
        rows: 3
      }
    ],
    handles: [
      {
        type: 'target',
        id: 'input'
      },
      {
        type: 'source',
        id: 'output'
      }
    ]
  };

  return <BaseNode id={id} data={data} config={config} />;
};

