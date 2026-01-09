// llmNode.js

import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  const config = {
    title: 'LLM',
    icon: '🤖',
    variant: 'llm',
    content: 'Large Language Model',
    handles: [
      {
        type: 'target',
        id: 'system',
        style: { top: `${100/3}%` }
      },
      {
        type: 'target',
        id: 'prompt',
        style: { top: `${200/3}%` }
      },
      {
        type: 'source',
        id: 'response'
      }
    ]
  };

  return <BaseNode id={id} data={data} config={config} />;
}
