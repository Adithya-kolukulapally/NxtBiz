import mongoose from 'mongoose';

export const Meeting = mongoose.model(
  'Meeting',
  new mongoose.Schema(
    {
      title: { type: String, required: true },
      attendees: [{ type: String }],
      startTime: Date,
      endTime: Date,
      notes: { type: String, default: '' },
      status: { type: String, default: 'scheduled' },
      customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', default: null }
    },
    { timestamps: true }
  )
);

export const Invoice = mongoose.model(
  'Invoice',
  new mongoose.Schema(
    {
      customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
      amount: { type: Number, required: true },
      dueDate: Date,
      status: { type: String, default: 'draft' },
      pdfUrl: { type: String, default: '' },
      lineItems: [{ description: String, quantity: Number, unitPrice: Number }]
    },
    { timestamps: true }
  )
);

export const Report = mongoose.model(
  'Report',
  new mongoose.Schema(
    {
      type: { type: String, required: true },
      title: { type: String, required: true },
      metrics: { type: mongoose.Schema.Types.Mixed, default: {} },
      recommendations: [{ type: String }],
      summary: { type: String, default: '' },
      pdfUrl: { type: String, default: '' },
      generatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null }
    },
    { timestamps: true }
  )
);

export const Ticket = mongoose.model(
  'Ticket',
  new mongoose.Schema(
    {
      customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', default: null },
      priority: { type: String, enum: ['low', 'medium', 'high', 'critical'], default: 'medium' },
      issue: { type: String, required: true },
      status: { type: String, default: 'open' },
      assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
      resolution: { type: String, default: '' }
    },
    { timestamps: true }
  )
);

export const Agent = mongoose.model(
  'Agent',
  new mongoose.Schema(
    {
      agentId: { type: String, required: true, unique: true },
      name: { type: String, required: true },
      status: { type: String, default: 'idle' },
      lastExecution: Date,
      logs: [{ message: String, at: Date }],
      capabilities: [{ type: String }]
    },
    { timestamps: true }
  )
);

export const AgentExecution = mongoose.model(
  'AgentExecution',
  new mongoose.Schema(
    {
      agentId: { type: String, required: true },
      eventId: { type: String, required: true },
      status: { type: String, enum: ['pending', 'running', 'completed', 'failed'], default: 'pending' },
      input: { type: mongoose.Schema.Types.Mixed, default: {} },
      output: { type: mongoose.Schema.Types.Mixed, default: {} },
      logs: [{ message: String, at: Date }],
      startedAt: Date,
      finishedAt: Date,
      error: { type: String, default: '' }
    },
    { timestamps: true }
  )
);

export const Workflow = mongoose.model(
  'Workflow',
  new mongoose.Schema(
    {
      name: { type: String, required: true },
      trigger: { type: String, required: true },
      condition: { type: String, default: '' },
      action: { type: String, default: '' },
      steps: [{ type: { type: String, enum: ['trigger', 'condition', 'action'] }, label: String, value: String }],
      enabled: { type: Boolean, default: true },
      logs: [{ status: String, message: String, at: Date }]
    },
    { timestamps: true }
  )
);

export const Notification = mongoose.model(
  'Notification',
  new mongoose.Schema(
    {
      userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
      type: { type: String, required: true },
      title: { type: String, required: true },
      message: { type: String, required: true },
      read: { type: Boolean, default: false },
      metadata: { type: mongoose.Schema.Types.Mixed, default: {} }
    },
    { timestamps: true }
  )
);

export const Memory = mongoose.model(
  'Memory',
  new mongoose.Schema(
    {
      scope: { type: String, required: true },
      customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', default: null },
      agentId: { type: String, default: '' },
      key: { type: String, required: true },
      value: { type: mongoose.Schema.Types.Mixed, default: {} },
      tags: [{ type: String }],
      source: { type: String, default: '' }
    },
    { timestamps: true }
  )
);

export const CRMActivity = mongoose.model(
  'CRMActivity',
  new mongoose.Schema(
    {
      customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
      type: { type: String, required: true },
      title: { type: String, required: true },
      body: { type: String, default: '' },
      metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
      createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null }
    },
    { timestamps: true }
  )
);
