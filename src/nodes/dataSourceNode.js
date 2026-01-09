// dataSourceNode.js
// A node for connecting to various data sources

import { BaseNode } from './BaseNode';

export const DataSourceNode = ({ id, data }) => {
  const config = {
    title: 'Data Source',
    icon: '💾',
    variant: 'input',
    fields: [
      {
        name: 'sourceType',
        type: 'select',
        label: 'Source Type',
        defaultValue: 'database',
        options: [
          { value: 'database', label: 'Database' },
          { value: 'api', label: 'API Endpoint' },
          { value: 'file', label: 'File Upload' },
          { value: 'cloud', label: 'Cloud Storage' }
        ]
      },
      {
        name: 'connectionString',
        type: 'text',
        label: 'Connection',
        defaultValue: '',
        placeholder: 'Enter connection details...'
      },
      {
        name: 'autoRefresh',
        type: 'checkbox',
        label: 'Auto Refresh',
        defaultValue: false
      }
    ],
    handles: [
      {
        type: 'source',
        id: 'output'
      }
    ]
  };

  return <BaseNode id={id} data={data} config={config} />;
};

