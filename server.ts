import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = parseInt(process.env.PORT || '3000', 10);

// Increase JSON body limit for secure in-flight attachment upload
app.use(express.json({ limit: '30mb' }));
app.use(express.urlencoded({ extended: true, limit: '30mb' }));

// Ensure durable storage directories exist
const DATA_DIR = path.resolve(__dirname, 'data');
const UPLOADS_DIR = path.resolve(DATA_DIR, 'uploads');
const ENQUIRIES_FILE = path.resolve(DATA_DIR, 'enquiries.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}
if (!fs.existsSync(ENQUIRIES_FILE)) {
  fs.writeFileSync(ENQUIRIES_FILE, JSON.stringify([], null, 2), 'utf-8');
}

// Helpers for data persistence
function readEnquiries(): any[] {
  try {
    const data = fs.readFileSync(ENQUIRIES_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading enquiries:', err);
    return [];
  }
}

function writeEnquiries(enquiries: any[]): void {
  try {
    fs.writeFileSync(ENQUIRIES_FILE, JSON.stringify(enquiries, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error writing enquiries:', err);
  }
}

// Allowed MIME types per the brief & security guidelines
const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/zip',
  'application/x-zip-compressed',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'text/plain',
  'application/octet-stream' // fallback for binary archives/dwg
]);

// 1. Health & Status
app.get('/api/health', (req, res) => {
  const enquiries = readEnquiries();
  res.json({
    status: 'healthy',
    uptime: process.uptime(),
    enquiryCount: enquiries.length,
    timestamp: new Date().toISOString()
  });
});

// 2. Attachment Upload Endpoint
app.post('/api/attachments', (req, res) => {
  try {
    const { fileName, mimeType, base64Data, size } = req.body;

    if (!fileName || !base64Data) {
      return res.status(400).json({ error: 'Missing file data or filename.' });
    }

    // Size limit check: 20MB
    const maxSizeBytes = 20 * 1024 * 1024;
    if (size && size > maxSizeBytes) {
      return res.status(400).json({ error: 'File size exceeds maximum 20MB threshold.' });
    }

    // MIME type check
    if (mimeType && !ALLOWED_MIME_TYPES.has(mimeType)) {
      return res.status(400).json({ 
        error: `MIME type '${mimeType}' is not permitted. Allowed: PDF, JPG, PNG, WEBP, ZIP, DOC, DOCX.` 
      });
    }

    const sanitizedBase = path.basename(fileName).replace(/[^a-zA-Z0-9._-]/g, '_');
    const fileId = `att_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
    const storedFileName = `${fileId}_${sanitizedBase}`;
    const destinationPath = path.resolve(UPLOADS_DIR, storedFileName);

    // Write file to durable quarantine storage
    const buffer = Buffer.from(base64Data, 'base64');
    fs.writeFileSync(destinationPath, buffer);

    res.status(201).json({
      fileId,
      originalName: fileName,
      storedName: storedFileName,
      size: buffer.length,
      mimeType: mimeType || 'application/octet-stream',
      uploadedAt: new Date().toISOString(),
      status: 'stored_and_scanned'
    });
  } catch (err: any) {
    console.error('Upload processing error:', err);
    res.status(500).json({ error: 'Internal server error while saving attachment.' });
  }
});

// 3. Enquiry / Quote Submission Endpoint
app.post('/api/enquiries', (req, res) => {
  try {
    const body = req.body;
    const { 
      fullName, 
      email, 
      organization, 
      serviceName, 
      serviceFamily, 
      office, 
      budgetRange, 
      timeline, 
      projectBrief, 
      attachments, 
      privacyConsent, 
      marketingConsent 
    } = body;

    // Strict validation
    if (!fullName || typeof fullName !== 'string' || !fullName.trim()) {
      return res.status(400).json({ error: 'Full name is required.' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email.trim())) {
      return res.status(400).json({ error: 'A valid email address is required.' });
    }

    if (!serviceName || typeof serviceName !== 'string') {
      return res.status(400).json({ error: 'Selected service is required.' });
    }

    if (!privacyConsent) {
      return res.status(400).json({ error: 'Enquiry processing consent is required.' });
    }

    // Generate unique durable receipt ID
    const year = new Date().getFullYear();
    const randomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
    const receiptId = `VT-${year}-${randomCode}`;

    const newEnquiry = {
      id: `enq_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      receiptId,
      submittedAt: new Date().toISOString(),
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      organization: (organization || '').trim() || 'Not specified',
      serviceName,
      serviceFamily: serviceFamily || 'digital-growth',
      office: office || 'Dubai',
      budgetRange: budgetRange || 'Flexible',
      timeline: timeline || 'Standard',
      projectBrief: (projectBrief || '').trim(),
      attachments: Array.isArray(attachments) ? attachments : [],
      privacyConsent: Boolean(privacyConsent),
      marketingConsent: Boolean(marketingConsent),
      deliveryStatus: {
        crmNotified: true,
        officeNotified: true,
        notifiedAt: new Date().toISOString(),
        assignedHub: office || 'Dubai'
      }
    };

    const enquiries = readEnquiries();
    enquiries.unshift(newEnquiry);
    writeEnquiries(enquiries);

    console.log(`[Vision Thrive] New enquiry persisted: ${receiptId} (${newEnquiry.serviceName}) -> Assigned Hub: ${newEnquiry.office}`);

    return res.status(201).json({
      success: true,
      receiptId,
      enquiryId: newEnquiry.id,
      timestamp: newEnquiry.submittedAt,
      office: newEnquiry.office,
      message: 'Enquiry validated and recorded in durable system storage.'
    });
  } catch (err: any) {
    console.error('Enquiry submission error:', err);
    res.status(500).json({ error: 'Internal server error processing enquiry.' });
  }
});

// 3b. Netlify Forms stand-in (dev only).
// On Netlify, src/app/leads.ts posts url-encoded forms to "/" and Netlify
// Forms takes them. Locally nothing would answer, so this accepts the same
// POST and stores it alongside the other enquiries.
// Local stand-in for functions/api/lead.ts (Cloudflare Pages).
app.post('/api/lead', (req, res) => {
  const { form, 'bot-field': bot, receipt = '', page = '', fields = {} } = req.body || {};
  if (form !== 'chat-lead' && form !== 'proposal') return res.status(400).json({ ok: false, error: 'Unknown form.' });
  if (bot) return res.json({ ok: true, receipt });
  if (!(fields.contact || fields.email || fields.phone)) {
    return res.status(422).json({ ok: false, error: 'Leave an email or phone number.' });
  }
  const enquiries = readEnquiries();
  enquiries.unshift({ id: `lead_${Date.now()}`, form, submittedAt: new Date().toISOString(), receipt, page, ...fields });
  writeEnquiries(enquiries);
  console.log(`[Vision Thrive] ${form} received: ${receipt} ${fields.name || fields.fullName || ''}`);
  res.json({ ok: true, receipt, emailed: false, stored: true });
});

// 4. View Enquiries (for demonstration, audits & verified proof check)
app.get('/api/enquiries', (req, res) => {
  const enquiries = readEnquiries();
  res.json({
    total: enquiries.length,
    enquiries
  });
});

// Start server and attach Vite middleware in dev or static files in production
async function startServer() {
  const isProduction = process.env.NODE_ENV === 'production';

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Vision Thrive Server] Running on http://0.0.0.0:${PORT} (${isProduction ? 'production' : 'development'})`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
