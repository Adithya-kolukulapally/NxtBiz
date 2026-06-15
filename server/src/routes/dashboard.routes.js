import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import { Customer } from '../models/Customer.js';
import { Email } from '../models/Email.js';
import { Invoice, Ticket } from '../models/OperationsModels.js';

export const dashboardRouter = express.Router();

dashboardRouter.get('/', requireAuth, async (_req, res, next) => {
  try {
    const [customers, emails, tickets, invoices] = await Promise.all([
      Customer.countDocuments(),
      Email.countDocuments(),
      Ticket.countDocuments({ status: { $ne: 'closed' } }),
      Invoice.find()
    ]);

    const revenue = invoices.reduce((sum, invoice) => sum + (invoice.status === 'paid' ? invoice.amount : 0), 0);

    res.json({
      metrics: {
        customers,
        emails,
        openTickets: tickets,
        revenue,
        healthScore: 78
      },
      healthFactors: {
        customerSatisfaction: 82,
        responseTime: 74,
        invoiceCollection: 80,
        leadConversion: 70,
        ticketResolution: 76,
        meetingMomentum: 68
      }
    });
  } catch (error) {
    next(error);
  }
});
