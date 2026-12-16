import fs from 'fs'
import path from 'path'
import { promisify } from 'util'
import nodemailer from 'nodemailer'

const writeFile = promisify(fs.writeFile)
const readFile = promisify(fs.readFile)

async function saveLead(lead) {
    const dataDir = path.join(process.cwd(), 'data')
    const file = path.join(dataDir, 'leads.json')
    if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true })
    let arr = []
    try {
        const raw = await readFile(file, 'utf8')
        arr = JSON.parse(raw || '[]')
    } catch (e) { arr = [] }
    arr.push({ ...lead, receivedAt: new Date().toISOString() })
    await writeFile(file, JSON.stringify(arr, null, 2), 'utf8')
}

async function sendEmail(lead) {
    const host = process.env.SMTP_HOST
    if (!host) return
    const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: process.env.SMTP_PORT || 587,
        secure: false,
        auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
    })
    const admin = process.env.ADMIN_EMAIL || 'tapasdevlabs@gmail.com'
    const html = `<p>New lead from website:</p>
  <ul>
    <li><strong>Name:</strong> ${lead.name}</li>
    <li><strong>Email:</strong> ${lead.email}</li>
    <li><strong>Phone:</strong> ${lead.phone}</li>
    <li><strong>Tier:</strong> ${lead.tier}</li>
    <li><strong>City:</strong> ${lead.city || '—'} (Gujarat)</li>
    <li><strong>Budget:</strong> ${lead.budget || '—'}</li>
    <li><strong>Preferred contact:</strong> ${lead.preferredContact || '—'}</li>
    <li><strong>Message:</strong> ${lead.message}</li>
  </ul>`
    const sender = process.env.SMTP_USER || admin
    await transporter.sendMail({ from: sender, to: admin, subject: 'New lead — Tapas Devlabs', html })
}

export default async function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
    try {
        const body = req.body
        if (!body || !body.name || !body.email) return res.status(400).json({ error: 'Missing required fields' })
        const lead = {
            name: String(body.name).slice(0, 200),
            email: String(body.email).slice(0, 200),
            phone: String(body.phone || '').slice(0, 50),
            company: String(body.company || '').slice(0, 200),
            tier: String(body.tier || ''),
            city: String(body.city || '').slice(0, 100),
            budget: String(body.budget || '').slice(0, 100),
            preferredContact: String(body.preferredContact || '').slice(0, 50),
            message: String(body.message || '').slice(0, 2000)
        }
        // try save locally (will fail silently on read-only serverless filesystems like Vercel)
        try {
            await saveLead(lead)
        } catch (e) {
            console.error('Local lead saving skipped (read-only filesystem):', e)
        }
        // try send email if SMTP configured
        try { 
            await sendEmail(lead) 
        } catch (e) { 
            console.error('SMTP Email sending failed:', e)
        }
        // try send webhook notification if webhook URL configured
        if (process.env.LEAD_WEBHOOK_URL) {
            try {
                await fetch(process.env.LEAD_WEBHOOK_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        content: `🔔 **New Gujarat Lead — Tapas Devlabs!**\n\n👤 **Name:** ${lead.name}\n✉️ **Email:** ${lead.email}\n📞 **Phone:** ${lead.phone || 'N/A'}\n🏢 **Company:** ${lead.company || 'N/A'}\n📍 **City:** ${lead.city || 'N/A'}\n💰 **Budget:** ${lead.budget || 'N/A'}\n💬 **Preferred:** ${lead.preferredContact || 'N/A'}\n🏷️ **Tier:** ${lead.tier}\n📝 **Message:** ${lead.message}`
                    })
                })
            } catch (e) { /* non-fatal */ }
        }
        return res.status(200).json({ ok: true })
    } catch (err) {
        console.error(err)
        return res.status(500).json({ error: 'Server error' })
    }
}
