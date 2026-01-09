// toolbar.js

import { useState } from 'react';
import { DraggableNode } from './draggableNode';
import './toolbar.css';

export const PipelineToolbar = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [collapsedCategories, setCollapsedCategories] = useState({});

    const nodeCategories = [
        {
            id: 'basic',
            title: 'Basic Nodes',
            nodes: [
                { type: 'customInput', label: 'Input', icon: '📥' },
                { type: 'customOutput', label: 'Output', icon: '📤' },
                { type: 'text', label: 'Text', icon: '📝' },
                { type: 'llm', label: 'LLM', icon: '🤖' }
            ]
        },
        {
            id: 'data',
            title: 'Data & Processing',
            nodes: [
                { type: 'dataSource', label: 'Data Source', icon: '💾' },
                { type: 'format', label: 'Format', icon: '🎨' },
                { type: 'cache', label: 'Cache', icon: '⚡' }
            ]
        },
        {
            id: 'automation',
            title: 'Automation',
            nodes: [
                { type: 'schedule', label: 'Schedule', icon: '📅' },
                { type: 'notification', label: 'Notification', icon: '🔔' }
            ]
        }
    ];

    const toggleCategory = (categoryId) => {
        setCollapsedCategories(prev => ({
            ...prev,
            [categoryId]: !prev[categoryId]
        }));
    };

    const filteredCategories = nodeCategories.map(category => ({
        ...category,
        nodes: category.nodes.filter(node =>
            node.label.toLowerCase().includes(searchTerm.toLowerCase())
        )
    })).filter(category => category.nodes.length > 0);

    return (
        <div className="toolbar-container">
            <div className="toolbar-header">
                <div className="toolbar-title">
                    <span className="toolbar-title-icon">🧩</span>
                    <span>Components</span>
                </div>
                <div className="toolbar-search">
                    <span className="toolbar-search-icon">🔍</span>
                    <input
                        type="text"
                        placeholder="Search nodes..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="toolbar-content">
                {filteredCategories.map(category => (
                    <div key={category.id} className="node-category">
                        <div
                            className="category-header"
                            onClick={() => toggleCategory(category.id)}
                        >
                            <div className="category-title">
                                <span className={`category-toggle ${collapsedCategories[category.id] ? 'collapsed' : ''}`}>
                                    ▼
                                </span>
                                {category.title}
                            </div>
                            <span className="category-count">{category.nodes.length}</span>
                        </div>
                        <div className={`category-nodes ${collapsedCategories[category.id] ? 'collapsed' : ''}`}>
                            {category.nodes.map(node => (
                                <DraggableNode
                                    key={node.type}
                                    type={node.type}
                                    label={node.label}
                                    icon={node.icon}
                                />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
