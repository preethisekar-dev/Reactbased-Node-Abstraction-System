// ui.js
// Displays the drag-and-drop UI
// --------------------------------------------------

import { useState, useRef, useCallback, useEffect } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import { InputNode } from './nodes/inputNode';
import { LLMNode } from './nodes/llmNode';
import { OutputNode } from './nodes/outputNode';
import { TextNode } from './nodes/textNode';
import { DataSourceNode } from './nodes/dataSourceNode';
import { FormatNode } from './nodes/formatNode';
import { CacheNode } from './nodes/cacheNode';
import { NotificationNode } from './nodes/notificationNode';
import { ScheduleNode } from './nodes/scheduleNode';

import 'reactflow/dist/style.css';

const gridSize = 20;
const proOptions = { hideAttribution: true };
const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  dataSource: DataSourceNode,
  format: FormatNode,
  cache: CacheNode,
  notification: NotificationNode,
  schedule: ScheduleNode,
};

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
});

export const PipelineUI = ({ onStatsChange }) => {
    const reactFlowWrapper = useRef(null);
    const [reactFlowInstance, setReactFlowInstance] = useState(null);
    const {
      nodes,
      edges,
      getNodeID,
      addNode,
      onNodesChange,
      onEdgesChange,
      onConnect
    } = useStore(selector, shallow);

    // Update stats when nodes or edges change
    useEffect(() => {
      if (onStatsChange) {
        onStatsChange(nodes.length, edges.length);
      }
    }, [nodes, edges, onStatsChange]);

    const getInitNodeData = (nodeID, type) => {
      let nodeData = { id: nodeID, nodeType: `${type}` };
      return nodeData;
    }

    const onDrop = useCallback(
        (event) => {
          event.preventDefault();
    
          const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
          if (event?.dataTransfer?.getData('application/reactflow')) {
            const appData = JSON.parse(event.dataTransfer.getData('application/reactflow'));
            const type = appData?.nodeType;
      
            // check if the dropped element is valid
            if (typeof type === 'undefined' || !type) {
              return;
            }
      
            const position = reactFlowInstance.project({
              x: event.clientX - reactFlowBounds.left,
              y: event.clientY - reactFlowBounds.top,
            });

            const nodeID = getNodeID(type);
            const newNode = {
              id: nodeID,
              type,
              position,
              data: getInitNodeData(nodeID, type),
            };
      
            addNode(newNode);
          }
        },
        [reactFlowInstance]
    );

    const onDragOver = useCallback((event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    return (
        <div ref={reactFlowWrapper} style={{width: '100%', height: '100%'}}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onDrop={onDrop}
                onDragOver={onDragOver}
                onInit={setReactFlowInstance}
                nodeTypes={nodeTypes}
                proOptions={proOptions}
                snapGrid={[gridSize, gridSize]}
                snapToGrid={true}
                connectionLineType='smoothstep'
                defaultEdgeOptions={{
                  type: 'smoothstep',
                  animated: true,
                  style: { stroke: '#6366f1', strokeWidth: 2 }
                }}
                fitView
            >
                <Background
                  color="#cbd5e1"
                  gap={gridSize}
                  size={1}
                  style={{ backgroundColor: '#f8fafc' }}
                />
                <Controls
                  style={{
                    button: {
                      backgroundColor: 'var(--color-bg-primary)',
                      borderColor: 'var(--color-border-medium)',
                      color: 'var(--color-text-primary)'
                    }
                  }}
                />
                <MiniMap
                  nodeColor={(node) => {
                    switch (node.type) {
                      case 'customInput': return '#3b82f6';
                      case 'customOutput': return '#10b981';
                      case 'llm': return '#8b5cf6';
                      case 'conditional': return '#ef4444';
                      case 'api': return '#06b6d4';
                      default: return '#f59e0b';
                    }
                  }}
                  maskColor="rgba(0, 0, 0, 0.05)"
                  style={{
                    backgroundColor: 'var(--color-bg-primary)',
                    border: '1px solid var(--color-border-light)',
                    borderRadius: 'var(--radius-md)'
                  }}
                />
            </ReactFlow>
        </div>
    )
}
