const allowedServices = new Set([
  'Web development', 'Mobile app development', 'UI/UX design', 'Digital marketing',
  'Search engine optimization', 'Lead generation', 'E-commerce solutions',
  'Virtual assistance', 'Not sure yet', 'Something else',
]);

// Homepage proposal forms use the service names shown on the homepage.
const proposalServices = new Map([
  ['Web Development', 'Web development'], ['Mobile App Development', 'Mobile app development'],
  ['UI/UX Design', 'UI/UX design'], ['SEO', 'Search engine optimization'],
  ['Digital Marketing', 'Digital marketing'], ['Lead Generation', 'Lead generation'],
  ['eCommerce', 'E-commerce solutions'], ['Graphic Design', 'Graphic design'],
  ['Virtual Assistance', 'Virtual assistance'],
]);
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const websitePattern = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/\S*)?$/i;

function text(value, max) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function reply(response, status, payload) {
  response.status(status).setHeader('Content-Type', 'application/json; charset=utf-8');
  response.setHeader('Cache-Control', 'no-store');
  response.end(JSON.stringify(payload));
}

export default async function handler(request, response) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    return reply(response, 405, { message: 'Method not allowed.' });
  }
  let body;
  try { body = typeof request.body === 'string' ? JSON.parse(request.body || '{}') : (request.body || {}); }
  catch { return reply(response, 400, { message: 'Invalid request.' }); }
  if (text(body.website, 200)) return reply(response, 200, { ok: true });

  if (body.formType === 'proposal') return proposal(body, response);

  const name = text(body.name, 100);
  const email = text(body.email, 254).toLowerCase();
  const company = text(body.company, 120);
  const service = text(body.service, 80);
  const message = text(body.message, 3000);
  const sourcePath = text(body.sourcePath, 200) || '/contact/';
  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !allowedServices.has(service) || message.length < 20 || body.consent !== true) {
    return reply(response, 400, { message: 'Please complete every required field with valid information.' });
  }

  return store(response, { full_name: name, email, company: company || null, service_interest: service, message, source_path: sourcePath });
}

/**
 * Homepage free-proposal forms. The hero form sends one field (a website or an email);
 * the closing form sends name, email, service and budget range.
 */
function proposal(body, response) {
  const variant = body.variant === 'hero' ? 'hero' : 'full';
  const sourcePath = text(body.sourcePath, 200) || '/';
  const budget = text(body.budget, 80);
  let name = text(body.name, 100);
  let email = text(body.email, 254).toLowerCase();
  let siteUrl = '';
  let service = 'Not sure yet';

  if (variant === 'hero') {
    const contact = text(body.contact, 254);
    if (emailPattern.test(contact)) email = contact.toLowerCase();
    else if (websitePattern.test(contact)) siteUrl = contact;
    else return reply(response, 400, { message: 'Please enter a valid website or email address.' });
    name = 'Homepage visitor';
  } else {
    service = proposalServices.get(text(body.service, 80));
    if (name.length < 2 || !emailPattern.test(email) || !service) {
      return reply(response, 400, { message: 'Please complete every required field with valid information.' });
    }
  }

  const message = [
    `Free proposal request from the homepage (${variant === 'hero' ? 'hero form' : 'closing form'}).`,
    siteUrl && `Website: ${siteUrl}.`,
    budget && `Budget range: ${budget}.`,
  ].filter(Boolean).join(' ');
  const row = { full_name: name, email: email || null, company: null, service_interest: service, message, source_path: sourcePath };
  // The website column is sent only when it is the sole contact detail (see the 20261207 migration).
  if (siteUrl && !email) row.website = siteUrl;
  return store(response, row);
}

async function store(response, row) {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;
  if (!supabaseUrl || !supabaseKey) return reply(response, 503, { message: 'The contact service is temporarily unavailable. Please try again later.' });

  try {
    const result = await fetch(`${supabaseUrl.replace(/\/$/, '')}/rest/v1/contact_submissions`, {
      method: 'POST',
      headers: { apikey: supabaseKey, Authorization: `Bearer ${supabaseKey}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify(row),
      signal: AbortSignal.timeout(10000),
    });
    if (!result.ok) throw new Error(`CONTACT_STORAGE_${result.status}`);
    return reply(response, 200, { ok: true });
  } catch (error) {
    console.error(error instanceof Error ? error.message : 'CONTACT_STORAGE_FAILED');
    return reply(response, 503, { message: 'Your enquiry could not be sent right now. Please try again later.' });
  }
}
