import { useState, useEffect } from 'react';
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Phone,
  MessageCircle,
} from 'lucide-react';
import { SERVICES } from '../data/services';
import { BRAND } from '../data/brand';

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  'Free Consultation / General Inquiry',
];

const INITIAL_STATE = {
  fullName: '',
  businessName: '',
  email: '',
  phone: '',
  service: '',
  projectDetails: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^\+?[\d\s\-()]{7,20}$/;

function validateClient(values) {
  const errors = {};
  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }
  if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  const digits = values.phone.replace(/\D/g, '');
  if (!PHONE_REGEX.test(values.phone.trim()) || digits.length < 8 || digits.length > 15) {
    errors.phone = 'Please enter a valid phone number (8 to 15 digits).';
  }
  if (!values.service) {
    errors.service = 'Please select the service you are interested in.';
  }
  if (values.projectDetails.trim().length < 10) {
    errors.projectDetails = 'Please describe your goals or project details (at least 10 characters).';
  }
  return errors;
}

export default function ContactForm({ preselectedService = '', source = 'contact-page' }) {
  const [formData, setFormData] = useState({
    ...INITIAL_STATE,
    service: preselectedService && SERVICE_OPTIONS.includes(preselectedService)
      ? preselectedService
      : '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [serverResponse, setServerResponse] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (preselectedService && SERVICE_OPTIONS.includes(preselectedService)) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    const clientErrors = validateClient(formData);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setStatus('idle');
      return;
    }

    setStatus('loading');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, source }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error(
          'The inquiry server is currently unavailable. Please contact us directly by phone, email, or WhatsApp.'
        );
      }

      const payload = await response.json();

      if (!response.ok || !payload.success) {
        if (payload.errors) {
          setErrors(payload.errors);
        }
        setStatus('error');
        setErrorMessage(
          payload.message ||
            'Unable to submit your inquiry right now. Please try again or reach us via WhatsApp.'
        );
        return;
      }

      setStatus('success');
      setServerResponse(payload);
      setFormData(INITIAL_STATE);
      setErrors({});
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        err?.message ||
          'Could not connect to the backend server. Please reach out directly via WhatsApp, phone, or email.'
      );
    }
  };

  if (status === 'success' && serverResponse) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-8 text-center space-y-4"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </div>
        <h3 className="font-display text-2xl font-bold text-[#17143D]">
          Inquiry Received
        </h3>
        <p className="text-sm sm:text-base text-[#20202A] max-w-md mx-auto">
          {serverResponse.message}
        </p>
        <div className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-[#24117F] border border-emerald-200">
          <span>Reference ID:</span>
          <span className="font-mono">{serverResponse.referenceId}</span>
        </div>
        <div className="pt-3 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              setStatus('idle');
              setServerResponse(null);
            }}
            className="rounded-xl border border-[#24117F]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#24117F] hover:bg-[#F1EEFF] transition-colors"
          >
            Submit Another Inquiry
          </button>
          <a
            href={BRAND.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#24117F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#17143D] transition-colors"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Message on WhatsApp</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {status === 'error' && errorMessage && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900 space-y-3"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="h-5 w-5 shrink-0 text-red-600 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold">Submission Failed</p>
              <p className="mt-0.5 text-red-800">{errorMessage}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 pl-7">
            <a
              href={BRAND.phoneHref}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-[#17143D] border border-red-200 hover:bg-red-100/50"
            >
              <Phone className="h-3.5 w-3.5 text-[#24117F]" aria-hidden="true" />
              <span>Call {BRAND.phoneDisplay}</span>
            </a>
            <a
              href={BRAND.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#24117F] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#17143D]"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="block text-sm font-semibold text-[#17143D] mb-1.5">
            Full Name <span className="text-[#24117F]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.fullName)}
            className={`w-full rounded-xl border px-4 py-3 text-sm text-[#20202A] bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#24117F]/25 ${
              errors.fullName
                ? 'border-red-400 focus:border-red-500'
                : 'border-[#DCD6FA] focus:border-[#24117F]'
            }`}
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs font-medium text-red-600">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="businessName" className="block text-sm font-semibold text-[#17143D] mb-1.5">
            Business Name
          </label>
          <input
            id="businessName"
            name="businessName"
            type="text"
            autoComplete="organization"
            value={formData.businessName}
            onChange={handleChange}
            placeholder="Your company or brand"
            aria-invalid={Boolean(errors.businessName)}
            className="w-full rounded-xl border border-[#DCD6FA] px-4 py-3 text-sm text-[#20202A] bg-white transition-colors focus:border-[#24117F] focus:outline-none focus:ring-2 focus:ring-[#24117F]/25"
          />
          {errors.businessName && (
            <p className="mt-1.5 text-xs font-medium text-red-600">{errors.businessName}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-[#17143D] mb-1.5">
            Email <span className="text-[#24117F]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            className={`w-full rounded-xl border px-4 py-3 text-sm text-[#20202A] bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#24117F]/25 ${
              errors.email
                ? 'border-red-400 focus:border-red-500'
                : 'border-[#DCD6FA] focus:border-[#24117F]'
            }`}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs font-medium text-red-600">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-[#17143D] mb-1.5">
            Phone Number <span className="text-[#24117F]">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+91 98XXX XXXXX"
            aria-invalid={Boolean(errors.phone)}
            className={`w-full rounded-xl border px-4 py-3 text-sm text-[#20202A] bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#24117F]/25 ${
              errors.phone
                ? 'border-red-400 focus:border-red-500'
                : 'border-[#DCD6FA] focus:border-[#24117F]'
            }`}
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs font-medium text-red-600">{errors.phone}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="service" className="block text-sm font-semibold text-[#17143D] mb-1.5">
          Service Interested In <span className="text-[#24117F]">*</span>
        </label>
        <select
          id="service"
          name="service"
          required
          value={formData.service}
          onChange={handleChange}
          aria-invalid={Boolean(errors.service)}
          className={`w-full rounded-xl border px-4 py-3 text-sm text-[#20202A] bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#24117F]/25 ${
            errors.service
              ? 'border-red-400 focus:border-red-500'
              : 'border-[#DCD6FA] focus:border-[#24117F]'
          }`}
        >
          <option value="">Select a service...</option>
          {SERVICE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.service && (
          <p className="mt-1.5 text-xs font-medium text-red-600">{errors.service}</p>
        )}
      </div>

      <div>
        <label htmlFor="projectDetails" className="block text-sm font-semibold text-[#17143D] mb-1.5">
          Project Details <span className="text-[#24117F]">*</span>
        </label>
        <textarea
          id="projectDetails"
          name="projectDetails"
          rows={4}
          required
          value={formData.projectDetails}
          onChange={handleChange}
          placeholder="Tell us about your business, goals, and timeline..."
          aria-invalid={Boolean(errors.projectDetails)}
          className={`w-full rounded-xl border px-4 py-3 text-sm text-[#20202A] bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#24117F]/25 ${
            errors.projectDetails
              ? 'border-red-400 focus:border-red-500'
              : 'border-[#DCD6FA] focus:border-[#24117F]'
          }`}
        />
        {errors.projectDetails && (
          <p className="mt-1.5 text-xs font-medium text-red-600">{errors.projectDetails}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#24117F] px-6 py-4 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(36,17,127,0.25)] transition-all duration-200 hover:bg-[#17143D] disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
      >
        {status === 'loading' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Sending Inquiry...</span>
          </>
        ) : (
          <>
            <span>Send Inquiry</span>
            <Send className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
