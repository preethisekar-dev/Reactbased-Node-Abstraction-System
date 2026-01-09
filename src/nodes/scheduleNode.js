// scheduleNode.js
// A node for scheduling and triggering pipeline execution

import { BaseNode } from './BaseNode';

export const ScheduleNode = ({ id, data }) => {
  const config = {
    title: 'Schedule',
    icon: '📅',
    variant: 'input',
    fields: [
      {
        name: 'scheduleType',
        type: 'select',
        label: 'Schedule Type',
        defaultValue: 'cron',
        options: [
          { value: 'cron', label: 'Cron Expression' },
          { value: 'interval', label: 'Interval' },
          { value: 'once', label: 'One-time' },
          { value: 'manual', label: 'Manual Trigger' }
        ]
      },
      {
        name: 'cronExpression',
        type: 'text',
        label: 'Cron Expression',
        defaultValue: '0 0 * * *',
        placeholder: 'e.g., 0 0 * * * (daily at midnight)'
      },
      {
        name: 'interval',
        type: 'number',
        label: 'Interval (minutes)',
        defaultValue: 60,
        min: 1,
        max: 1440
      },
      {
        name: 'enabled',
        type: 'checkbox',
        label: 'Enabled',
        defaultValue: true
      },
      {
        name: 'timezone',
        type: 'select',
        label: 'Timezone',
        defaultValue: 'UTC',
        options: [
          { value: 'UTC', label: 'UTC' },
          { value: 'America/New_York', label: 'Eastern Time' },
          { value: 'America/Chicago', label: 'Central Time' },
          { value: 'America/Los_Angeles', label: 'Pacific Time' },
          { value: 'Europe/London', label: 'London' },
          { value: 'Asia/Tokyo', label: 'Tokyo' }
        ]
      }
    ],
    handles: [
      {
        type: 'source',
        id: 'trigger'
      }
    ]
  };

  return <BaseNode id={id} data={data} config={config} />;
};

