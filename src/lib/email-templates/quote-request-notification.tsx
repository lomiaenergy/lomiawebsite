import React from 'react'
import { Body, Container, Head, Heading, Hr, Html, Preview, Section, Text } from '@react-email/components'
import type { TemplateEntry } from './registry'

interface Props {
  name?: string
  contact?: string
  location?: string | null
  projectType?: string
  details?: string | null
}

const Row = ({ label, value }: { label: string; value?: string | null | undefined }) => (
  <Text style={row}><strong style={lbl}>{label}:</strong> {value || '—'}</Text>
)

const Email = ({ name, contact, location, projectType, details }: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>New quote request from {name || 'a customer'}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={brand}>LOMIA ENERGY</Text>
        <Heading style={h1}>New quote request</Heading>
        <Section style={card}>
          <Row label="Name" value={name} />
          <Row label="Phone / email" value={contact} />
          <Row label="Location" value={location} />
          <Row label="Project type" value={projectType} />
        </Section>
        <Hr style={hr} />
        <Text style={lbl}>Details</Text>
        <Text style={body}>{details || 'No details provided.'}</Text>
        <Text style={foot}>Sent from the quote form on lomiaenergy.com.</Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: Email,
  subject: (d: Record<string, any>) => `New quote request: ${d['name'] ?? 'Customer'} — ${d['projectType'] ?? 'Enquiry'}`,
  displayName: 'Quote request (to Lomia)',
  to: 'info@lomiaenergy.com',
  previewData: { name: 'Jane Ekai', contact: '+254 700 000 000', location: 'Lodwar, Turkana', projectType: 'Home solar system', details: 'Need power for lights, TV and a fridge.' },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Arial, sans-serif' }
const container = { padding: '24px 28px', maxWidth: '560px' }
const brand = { color: '#f28c18', fontWeight: 700, letterSpacing: '2px', fontSize: '12px' }
const h1 = { color: '#13294b', fontSize: '22px', margin: '8px 0 16px' }
const card = { backgroundColor: '#f5f7fa', borderRadius: '10px', padding: '12px 16px' }
const row = { margin: '4px 0', fontSize: '14px', color: '#1f2937' }
const lbl = { color: '#13294b', fontSize: '14px', fontWeight: 700 }
const body = { fontSize: '14px', color: '#1f2937', whiteSpace: 'pre-wrap' as const }
const hr = { borderColor: '#e5e7eb', margin: '20px 0' }
const foot = { fontSize: '12px', color: '#6b7280', marginTop: '24px' }
