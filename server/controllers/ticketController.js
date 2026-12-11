const mongoose = require('mongoose');
const Ticket = require('../models/Ticket');

const ALLOWED_STATUSES = ['Open', 'In Progress', 'Resolved'];
const ALLOWED_PRIORITIES = ['Low', 'Medium', 'High'];
const EMAIL_REGEX = /^\S+@\S+\.\S+$/;

function isValidTicketId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}


async function createTicket(req, res) {
  try {
    const { customerName, customerEmail, subject, description, priority } = req.body;

    if (
      !customerName?.trim() ||
      !customerEmail?.trim() ||
      !subject?.trim() ||
      !description?.trim()
    ) {
      return res.status(400).json({
        message: 'Customer name, email, subject, and description are required',
      });
    }

    if (!EMAIL_REGEX.test(customerEmail.trim())) {
      return res.status(400).json({
        message: 'Please provide a valid email address',
      });
    }

    if (priority && !ALLOWED_PRIORITIES.includes(priority)) {
      return res.status(400).json({
        message: 'Priority must be Low, Medium, or High',
      });
    }

    const ticket = await Ticket.create({
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim(),
      subject: subject.trim(),
      description: description.trim(),
      priority: priority || 'Medium',
      status: 'Open',
      userId: req.user.id,
    });

    return res.status(201).json({
      message: 'Ticket created successfully',
      ticket,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to create ticket' });
  }
}

async function getTickets(req, res) {
  try {
    const { status } = req.query;
    const filter = { userId: req.user.id };

    if (status && status !== 'All') {
      if (!ALLOWED_STATUSES.includes(status)) {
        return res.status(400).json({
          message: 'Invalid status filter',
        });
      }

      filter.status = status;
    }

    const tickets = await Ticket.find(filter).sort({ createdAt: -1 });
    return res.status(200).json({
      message : 'Tickets fetched successfully',
      tickets
      });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch tickets' });
  }
}

async function getTicketById(req, res) {
  try {
    const { id } = req.params;

    if (!isValidTicketId(id)) {
      return res.status(400).json({ message: 'Invalid ticket ID' });
    }

    const ticket = await Ticket.findOne({ _id: id, userId: req.user.id });
    if (!ticket) {
      return res.status(404).json({ message: 'Ticket not found' });
    }

    return res.status(200).json({ 
      message: 'Ticket fetched successfully',
      ticket 
    });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch ticket details' });
  }
}

async function updateTicket(req, res) {
  try {
    const { id } = req.params;

    if (!isValidTicketId(id)) {
      return res.status(400).json({ message: 'Invalid ticket ID' });
    }

    const updates = {};
    const allowedFields = [
      'customerName',
      'customerEmail',
      'subject',
      'description',
      'priority',
      'status',
    ];

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: 'No valid fields provided for update',
      });
    }

    if (updates.priority && !ALLOWED_PRIORITIES.includes(updates.priority)) {
      return res.status(400).json({
        message: 'Priority must be Low, Medium, or High',
      });
    }

    if (updates.status && !ALLOWED_STATUSES.includes(updates.status)) {
      return res.status(400).json({
        message: 'Status must be Open, In Progress, or Resolved',
      });
    }

    if (updates.customerEmail !== undefined) {
      if (!updates.customerEmail?.trim() || !EMAIL_REGEX.test(updates.customerEmail.trim())) {
        return res.status(400).json({
          message: 'Please provide a valid email address',
        });
      }
      updates.customerEmail = updates.customerEmail.trim();
    }

    for (const field of ['customerName', 'subject', 'description']) {
      if (updates[field] !== undefined) {
        if (!updates[field]?.trim()) {
          return res.status(400).json({
            message: `${field} is required`,
          });
        }
        updates[field] = updates[field].trim();
      }
    }

    const ticket = await Ticket.findOneAndUpdate(
      { _id: id, userId: req.user.id },
      updates,
      { new: true, runValidators: true }
    );

    if (!ticket) {
      return res.status(404).json({ message: 'Ticket not found' });
    }

    return res.status(200).json({
      message: 'Ticket updated successfully',
      ticket,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: getValidationError(error) });
    }

    return res.status(500).json({ message: 'Failed to update ticket' });
  }
}

async function deleteTicket(req, res) {
  try {
    const { id } = req.params;

    if (!isValidTicketId(id)) {
      return res.status(400).json({ message: 'Invalid ticket ID' });
    }

    const ticket = await Ticket.findOneAndDelete({ _id: id, userId: req.user.id });
    if (!ticket) {
      return res.status(404).json({ message: 'Ticket not found' });
    }

    return res.status(200).json({ message: 'Ticket deleted successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to delete ticket' });
  }
}

module.exports = {
  createTicket,
  getTickets,
  getTicketById,
  updateTicket,
  deleteTicket,
};
