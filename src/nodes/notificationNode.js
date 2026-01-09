// notificationNode.js
// A node for sending notifications via various channels

import { BaseNode } from './BaseNode';

export const NotificationNode = ({ id, data }) => {
  const config = {
    title: 'Notification',
    icon: '🔔',
    variant: 'output',
    fields: [
      {
        name: 'channel',
        type: 'select',
        label: 'Channel',
        defaultValue: 'email',
        options: [
          { value: 'email', label: 'Email' },
          { value: 'sms', label: 'SMS' },
          { value: 'slack', label: 'Slack' },
          { value: 'webhook', label: 'Webhook' },
          { value: 'push', label: 'Push Notification' }
        ]
      },
      {
        name: 'recipient',
        type: 'text',
        label: 'Recipient',
        defaultValue: '',
        placeholder: 'Email, phone, or channel ID...'
      },
      {
        name: 'subject',
        type: 'text',
        label: 'Subject/Title',
        defaultValue: '',
        placeholder: 'Notification subject...'
      },
      {
        name: 'priority',
        type: 'select',
        label: 'Priority',
        defaultValue: 'normal',
        options: [
          { value: 'low', label: 'Low' },
          { value: 'normal', label: 'Normal' },
          { value: 'high', label: 'High' },
          { value: 'urgent', label: 'Urgent' }
        ]
      }
    ],
    handles: [
      {
        type: 'target',
        id: 'input'
      },
      {
        type: 'source',
        id: 'success'
      }
    ]
  };

  return <BaseNode id={id} data={data} config={config} />;
};

