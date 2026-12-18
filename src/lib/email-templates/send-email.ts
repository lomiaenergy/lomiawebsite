import * as React from 'react'
import { render } from '@react-email/render'
import nodemailer, { type Transporter } from 'nodemailer'
import { TEMPLATES } from './registry'

// Server-only: sends through the SMTP mailbox configured in the host's environment
// (SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM). Never import from client components.

const SITE_NAME = 'Lomia Energy limited'

export type SendTemplateEmailResult =
  | { sent: true }
  | { sent: false; reason: 'recipient_suppressed' }

export interface SendTemplateEmailOptions {
  templateData?: Record<string, any>
  idempotencyKey?: string
  replyTo?: string
}

let transporter: Transporter | undefined

function getTransporter() {
  if (transporter) return transporter
  const host = process.env['SMTP_HOST']
  const user = process.env['SMTP_USER']
  const pass = process.env['SMTP_PASS']
  if (!host || !user || !pass) {
    throw new Error('SMTP is not configured: set SMTP_HOST, SMTP_USER and SMTP_PASS')
  }
  const port = Number(process.env['SMTP_PORT'] ?? 465)
  transporter = nodemailer.createTransport({ host, port, secure: port === 465, auth: { user, pass } })
  return transporter
}

/** Renders a registered template and sends it through the configured SMTP mailbox. */
export async function sendTemplateEmail(
  templateName: string,
  to: string,
  options: SendTemplateEmailOptions = {}
): Promise<SendTemplateEmailResult> {
  const template = TEMPLATES[templateName]
  if (!template) {
    throw new Error(`Template '${templateName}' not found. Available: ${Object.keys(TEMPLATES).join(', ')}`)
  }

  // Template-level `to` takes precedence: notification templates always send to their fixed address.
  const recipient = template.to || to
  if (!recipient) throw new Error('Recipient is required (the template defines no fixed recipient)')

  const templateData = options.templateData ?? {}
  const element = React.createElement(template.component, templateData)
  const html = await render(element)
  const text = await render(element, { plainText: true })
  const subject = typeof template.subject === 'function' ? template.subject(templateData) : template.subject

  const fromAddress = process.env['MAIL_FROM'] ?? process.env['SMTP_USER']!
  await getTransporter().sendMail({
    from: { name: SITE_NAME, address: fromAddress },
    to: recipient,
    subject,
    html,
    text,
    ...(options.replyTo ? { replyTo: options.replyTo } : {}),
  })
  return { sent: true }
}
