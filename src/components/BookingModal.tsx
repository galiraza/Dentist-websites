import { Calendar, CheckCircle2, X } from 'lucide-react';
import { type FormEvent, useState } from 'react';

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
  clinicName: string;
  defaultArea: string;
}

export function BookingModal({ open, onClose, clinicName, defaultArea }: BookingModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('3D Dental Implants');
  const [date, setDate] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setPhone('');
    setDate('');
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={resetAndClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={resetAndClose} aria-label="Close">
          <X size={18} />
        </button>

        {submitted ? (
          <div className="modal-success">
            <CheckCircle2 size={46} className="success-icon" />
            <h3>Appointment Request Received!</h3>
            <p>
              Thank you, <strong>{name || 'Guest'}</strong>. {clinicName} ({defaultArea}) will
              confirm your <strong>{service}</strong> slot on WhatsApp at{' '}
              <strong>{phone || 'your number'}</strong>.
            </p>
            <button type="button" className="btn-glow" onClick={resetAndClose}>
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="modal-head">
              <Calendar size={20} />
              <div>
                <h3>Book Your 3D Smile Consultation</h3>
                <p>
                  {clinicName} · {defaultArea}
                </p>
              </div>
            </div>

            <form className="booking-form" onSubmit={handleSubmit}>
              <label>
                Full Name
                <input
                  type="text"
                  required
                  placeholder="e.g. Ayesha Khan"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>

              <label>
                WhatsApp / Phone Number
                <input
                  type="tel"
                  required
                  placeholder="e.g. +92 300 1234567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </label>

              <label>
                Treatment Interest
                <select value={service} onChange={(e) => setService(e.target.value)}>
                  <option>3D Dental Implants</option>
                  <option>Invisible Clear Aligners</option>
                  <option>Porcelain Veneers & Smile Design</option>
                  <option>Laser Teeth Whitening</option>
                  <option>Pain-Free Root Canal</option>
                  <option>General Checkup & Scaling</option>
                </select>
              </label>

              <label>
                Preferred Date
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </label>

              <button type="submit" className="btn-glow full-width">
                Confirm Appointment Request
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
