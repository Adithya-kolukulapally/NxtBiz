import bcrypt from 'bcryptjs';
import { connectDatabase } from './config/db.js';
import { User } from './models/User.js';
import { Customer } from './models/Customer.js';
import { Agent, Workflow } from './models/OperationsModels.js';

const agents = [
  'intent-agent',
  'task-planner-agent',
  'email-agent',
  'crm-agent',
  'meeting-agent',
  'invoice-agent',
  'customer-support-agent',
  'chief-of-staff-agent'
];

async function seed() {
  await connectDatabase();

  const passwordHash = await bcrypt.hash('Admin12345', 12);
  await User.findOneAndUpdate(
    { email: 'admin@nxtbiz.local' },
    {
      name: 'NxtBiz Admin',
      email: 'admin@nxtbiz.local',
      passwordHash,
      role: 'Admin',
      active: true
    },
    { upsert: true, new: true }
  );

  const customer = await Customer.findOneAndUpdate(
    { email: 'operations@example.com' },
    {
      name: 'Avery Operations',
      email: 'operations@example.com',
      phone: '+1 555 0100',
      company: 'ExampleCo',
      tags: ['demo', 'priority'],
      notes: 'Sample customer for NxtBiz local demos.',
      healthScore: 81
    },
    { upsert: true, new: true }
  );

  await Workflow.findOneAndUpdate(
    { name: 'Negative Email Escalation' },
    {
      name: 'Negative Email Escalation',
      trigger: 'email.processed',
      condition: 'negative',
      action: 'create_ticket,notify_manager',
      steps: [
        { type: 'trigger', label: 'Email processed', value: 'email.processed' },
        { type: 'condition', label: 'Sentiment is negative', value: 'negative' },
        { type: 'action', label: 'Create ticket and notify manager', value: 'create_ticket,notify_manager' }
      ],
      enabled: true
    },
    { upsert: true, new: true }
  );

  await Promise.all(
    agents.map((agentId) =>
      Agent.findOneAndUpdate(
        { agentId },
        {
          agentId,
          name: agentId
            .split('-')
            .map((part) => part[0].toUpperCase() + part.slice(1))
            .join(' '),
          status: 'idle',
          capabilities: ['spec-driven-operations']
        },
        { upsert: true, new: true }
      )
    )
  );

  console.log(`NxtBiz seed complete for ${customer.company}. Admin: admin@nxtbiz.local / Admin12345`);
  process.exit(0);
}

seed().catch((error) => {
  console.error('NxtBiz seed failed', error);
  process.exit(1);
});
