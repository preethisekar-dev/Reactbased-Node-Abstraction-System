// cacheNode.js
// A node for caching data to improve performance

import { BaseNode } from './BaseNode';

export const CacheNode = ({ id, data }) => {
  const config = {
    title: 'Cache',
    icon: '⚡',
    variant: 'processing',
    fields: [
      {
        name: 'ttl',
        type: 'number',
        label: 'TTL (seconds)',
        defaultValue: 300,
        min: 0,
        max: 86400,
        step: 60
      },
      {
        name: 'cacheKey',
        type: 'text',
        label: 'Cache Key',
        defaultValue: 'auto',
        placeholder: 'Auto-generated or custom key...'
      },
      {
        name: 'strategy',
        type: 'select',
        label: 'Strategy',
        defaultValue: 'lru',
        options: [
          { value: 'lru', label: 'LRU (Least Recently Used)' },
          { value: 'lfu', label: 'LFU (Least Frequently Used)' },
          { value: 'fifo', label: 'FIFO (First In First Out)' }
        ]
      },
      {
        name: 'enabled',
        type: 'checkbox',
        label: 'Enable Cache',
        defaultValue: true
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

