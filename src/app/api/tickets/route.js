export async function GET() {
  const tickets = [
    {
      id: 't-1001',
      title: 'Cannot connect to VPN',
      description: 'User reports intermittent VPN connectivity errors.',
      priority: 'High',
      status: 'Open',
      assignee: 'Unassigned',
      updatedAt: '2025-10-31T14:05:00Z'
    },
    {
      id: 't-1002',
      title: 'Laptop not charging',
      description: 'Charger port seems loose, not charging properly.',
      priority: 'Medium',
      status: 'In Progress',
      assignee: 'Alex Johnson',
      updatedAt: '2025-11-01T09:15:00Z'
    },
    {
      id: 't-1003',
      title: 'Email missing attachments',
      description: 'Attachments not included when sending emails externally.',
      priority: 'Low',
      status: 'Open',
      assignee: 'Unassigned',
      updatedAt: '2025-11-02T08:20:00Z'
    },
    {
      id: 't-1004',
      title: 'Printer jam on 3rd floor',
      description: 'Paper jam persists after clearing — hardware check needed.',
      priority: 'Medium',
      status: 'On Hold',
      assignee: 'Brian Lee',
      updatedAt: '2025-10-30T12:00:00Z'
    },
    {
      id: 't-1005',
      title: 'Cannot access shared drive',
      description: 'Permission denied errors when accessing TeamShare.',
      priority: 'High',
      status: 'Open',
      assignee: 'Unassigned',
      updatedAt: '2025-11-03T11:00:00Z'
    },
    {
      id: 't-1006',
      title: 'Software install request: Photoshop',
      description: 'User needs Photoshop installed for a project.',
      priority: 'Low',
      status: 'Resolved',
      assignee: 'Dana Paul',
      updatedAt: '2025-10-28T16:45:00Z'
    },
    {
      id: 't-1007',
      title: 'Phone headset crackling',
      description: 'Headset audio crackles on outgoing calls intermittently.',
      priority: 'Medium',
      status: 'In Progress',
      assignee: 'Carmen Ruiz',
      updatedAt: '2025-11-02T13:33:00Z'
    },
    {
      id: 't-1008',
      title: 'Critical: Payment portal down',
      description: 'Payment portal returns 500 errors; customers cannot pay.',
      priority: 'Critical',
      status: 'In Progress',
      assignee: 'Ops Team',
      updatedAt: '2025-11-03T07:50:00Z'
    },
    {
      id: 't-1009',
      title: 'Slow performance after update',
      description: 'Desktop computers slow after installing security update.',
      priority: 'High',
      status: 'On Hold',
      assignee: 'IT Ops',
      updatedAt: '2025-11-01T19:22:00Z'
    },
    {
      id: 't-1010',
      title: 'VPN credentials reset',
      description: 'User forgot VPN password and cannot connect.',
      priority: 'Low',
      status: 'Resolved',
      assignee: 'Unassigned',
      updatedAt: '2025-10-29T10:10:00Z'
    },
    {
      id: 't-1011',
      title: 'Database query timing out',
      description: 'Reports of timeout when running a nightly ETL job.',
      priority: 'High',
      status: 'Open',
      assignee: 'DBA Team',
      updatedAt: '2025-11-02T21:00:00Z'
    },
    {
      id: 't-1012',
      title: 'Two-factor auth device lost',
      description: 'User lost phone used for 2FA and needs recovery.',
      priority: 'Critical',
      status: 'Open',
      assignee: 'Security',
      updatedAt: '2025-11-03T14:40:00Z'
    }
  ];

  return Response.json(tickets);
}