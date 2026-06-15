import express from 'express';
import { requireAuth, requireRoles } from '../middleware/auth.js';

export const specRouter = express.Router();

function phaseStub(moduleName, nextPhase) {
  return (_req, res) => {
    res.status(202).json({
      module: moduleName,
      status: 'planned',
      message: `${moduleName} is registered in NxtBiz and scheduled for ${nextPhase}.`
    });
  };
}

specRouter.use(requireAuth);

specRouter.get('/customers', phaseStub('Customer Management', 'Phase 2'));
specRouter.get('/customers/:id', phaseStub('Customer 360', 'Phase 2'));
specRouter.post('/customers', phaseStub('Customer Creation', 'Phase 2'));
specRouter.put('/customers/:id', phaseStub('Customer Update', 'Phase 2'));
specRouter.delete('/customers/:id', requireRoles('Admin', 'Manager'), phaseStub('Customer Delete', 'Phase 2'));

specRouter.post('/emails/process', phaseStub('Email Intelligence', 'Phase 3'));
specRouter.get('/emails', phaseStub('Email Dashboard', 'Phase 3'));
specRouter.get('/emails/:id', phaseStub('Email Detail', 'Phase 3'));

specRouter.get('/crm', phaseStub('CRM Timeline', 'Phase 2'));
specRouter.post('/crm/note', phaseStub('CRM Note', 'Phase 2'));
specRouter.post('/crm/activity', phaseStub('CRM Activity', 'Phase 2'));

specRouter.get('/meetings', phaseStub('Meetings', 'Phase 4'));
specRouter.post('/meetings', phaseStub('Meeting Creation', 'Phase 4'));
specRouter.put('/meetings/:id', phaseStub('Meeting Update', 'Phase 4'));
specRouter.delete('/meetings/:id', phaseStub('Meeting Delete', 'Phase 4'));

specRouter.get('/invoices', phaseStub('Invoices', 'Phase 5'));
specRouter.post('/invoices', phaseStub('Invoice Creation', 'Phase 5'));
specRouter.get('/invoices/:id', phaseStub('Invoice Detail', 'Phase 5'));
specRouter.get('/invoices/:id/download', phaseStub('Invoice PDF Download', 'Phase 5'));
specRouter.put('/invoices/:id', phaseStub('Invoice Update', 'Phase 5'));
specRouter.delete('/invoices/:id', phaseStub('Invoice Delete', 'Phase 5'));

specRouter.get('/tickets', phaseStub('Tickets', 'Phase 4'));
specRouter.post('/tickets', phaseStub('Ticket Creation', 'Phase 4'));
specRouter.put('/tickets/:id', phaseStub('Ticket Update', 'Phase 4'));
specRouter.delete('/tickets/:id', phaseStub('Ticket Delete', 'Phase 4'));

specRouter.post('/reports/generate', phaseStub('Report Generation', 'Phase 5'));
specRouter.get('/reports', phaseStub('Reports', 'Phase 5'));
specRouter.get('/reports/:id', phaseStub('Report Detail', 'Phase 5'));

specRouter.get('/agents', phaseStub('Agent Registry', 'Phase 3'));
specRouter.get('/agents/executions', phaseStub('Agent Execution History', 'Phase 3'));
specRouter.post('/agents/run', requireRoles('Admin', 'Manager'), phaseStub('Manual Agent Run', 'Phase 3'));

specRouter.get('/workflows', phaseStub('Workflows', 'Phase 6'));
specRouter.post('/workflows', phaseStub('Workflow Creation', 'Phase 6'));
specRouter.get('/workflows/:id', phaseStub('Workflow Detail', 'Phase 6'));
specRouter.put('/workflows/:id', phaseStub('Workflow Update', 'Phase 6'));
specRouter.delete('/workflows/:id', phaseStub('Workflow Delete', 'Phase 6'));
specRouter.post('/workflows/:id/execute', phaseStub('Workflow Execution', 'Phase 6'));

specRouter.get('/memory/search', phaseStub('Memory Search', 'Phase 6'));

specRouter.get('/notifications', phaseStub('Notifications', 'Phase 4'));
specRouter.put('/notifications/:id', phaseStub('Notification Update', 'Phase 4'));
