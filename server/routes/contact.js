import { Router } from 'express';
import { saveLead } from '../storage/leadStore.js';
import { sendLeadNotification } from '../services/mailer.js';

const router = Router();

const ALLOWED_SERVICES = new Set([
  'Digital Marketing',
  'Website Design & Development',
  'SEO & Local SEO',
  'Social Media Marketing',
  'Google Ads',
  'Meta Ads',
  'Google My Business',
  'Free Consultation / General Inquiry',
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_DIGIT_REGEX = /^\+?[\d\s\-()]{7,20}$/;

function clean(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function validateLead(body) {
  const errors = {};
  const fullName = clean(body?.fullName);
  const businessName = clean(body?.businessName);
  const email = clean(body?.email);
  const phone = clean(body?.phone);
  const service = clean(body?.service);
  const projectDetails = clean(body?.projectDetails);
  const source = clean(body?.source) || 'contact-page';

  if (fullName.length < 2 || fullName.length > 120) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  if (businessName.length > 160) {
    errors.businessName = 'Business name must be 160 characters or fewer.';
  }

  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    errors.email = 'Please enter a valid email address.';
  }

  const digitCount = phone.replace(/\D/g, '').length;
  if (!PHONE_DIGIT_REGEX.test(phone) || digitCount < 8 || digitCount > 15) {
    errors.phone = 'Please enter a valid phone number (8 to 15 digits).';
  }

  if (!service || !ALLOWED_SERVICES.has(service)) {
    errors.service = 'Please select a service you are interested in.';
  }

  if (projectDetails.length < 10 || projectDetails.length > 3000) {
    errors.projectDetails = 'Please share a brief overview of your project (at least 10 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    data: {
      fullName,
      businessName,
      email,
      phone,
      service,
      projectDetails,
      source,
    },
  };
}

router.post('/', async (req, res) => {
  try {
    const validation = validateLead(req.body);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Please correct the highlighted fields and try again.',
        errors: validation.errors,
      });
    }

    const saved = await saveLead(validation.data);

    try {
      await sendLeadNotification(saved);
    } catch (mailError) {
      console.error('Email notification failed (lead was still saved):', mailError.message);
    }

    return res.status(201).json({
      success: true,
      referenceId: saved.referenceId,
      submittedAt: saved.submittedAt,
      message:
        'Thank you for reaching out to Dashy Digital Marketing Agency. Your inquiry has been recorded and our team will respond shortly.',
    });
  } catch (error) {
    console.error('Failed to store contact lead:', error);
    return res.status(500).json({
      success: false,
      message:
        'We encountered a server error while saving your inquiry. Please contact us directly on +91 85278 83894 or WhatsApp.',
    });
  }
});

export default router;
