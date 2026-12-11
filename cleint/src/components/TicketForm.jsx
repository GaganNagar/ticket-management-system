import { useState } from 'react';

const EMAIL_REGEX = /^\S+@\S+\.\S+$/;

const TicketForm = ({ onSubmit, onCancel, submitting }) => {
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    subject: '',
    description: '',
    priority: 'Medium',
  });
  const [validationError, setValidationError] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setValidationError('');

    const { customerName, customerEmail, subject, description, priority } = formData;

    if (!customerName.trim() || !customerEmail.trim() || !subject.trim() || !description.trim()) {
      setValidationError('All fields are required.');
      return;
    }

    if (!EMAIL_REGEX.test(customerEmail.trim())) {
      setValidationError('Please enter a valid customer email address.');
      return;
    }

    const ok = await onSubmit({
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim(),
      subject: subject.trim(),
      description: description.trim(),
      priority,
    });

    if (ok) {
      setFormData({
        customerName: '',
        customerEmail: '',
        subject: '',
        description: '',
        priority: 'Medium',
      });
    }
  }

  return (
    <div className="panel">
      <div className="panel-header">
        <h2>Create New Ticket</h2>
        <button type="button" className="btn btn-secondary btn-sm" onClick={onCancel}>
          Close
        </button>
      </div>

      {validationError && <div className="alert alert-error">{validationError}</div>}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="customerName">Customer Name</label>
            <input
              id="customerName"
              name="customerName"
              type="text"
              value={formData.customerName}
              onChange={handleChange}
              placeholder="Jane Doe"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="customerEmail">Customer Email</label>
            <input
              id="customerEmail"
              name="customerEmail"
              type="email"
              value={formData.customerEmail}
              onChange={handleChange}
              placeholder="jane@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject</label>
            <input
              id="subject"
              name="subject"
              type="text"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Unable to access account"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="priority">Priority</label>
            <select
              id="priority"
              name="priority"
              value={formData.priority}
              onChange={handleChange}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            rows="3"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe the issue..."
            required
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Creating...' : 'Submit Ticket'}
          </button>
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default TicketForm;
