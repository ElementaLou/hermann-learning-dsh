import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

export const name = 'hermann-learning-team'
export const inject = ['tools']

// The Desktop app does not inherit start.py's environment, so resolve the
// Hermann backend from HERMANN_API_URL/HERMANN_PASSWORD first and fall back
// to the local config file (~/.hermann/local.config.json or HERMANN_CONFIG).
// Secrets are used for requests only and never logged or included in output.
function loadLocalConfig() {
  const candidates = []
  if (process.env.HERMANN_CONFIG) candidates.push(process.env.HERMANN_CONFIG)
  candidates.push(path.join(os.homedir(), '.hermann', 'local.config.json'))
  for (const file of candidates) {
    try {
      return JSON.parse(fs.readFileSync(file, 'utf8'))
    } catch {
      // missing or unreadable config — fall through to env/defaults
    }
  }
  return {}
}

const localConfig = loadLocalConfig()

const baseUrl = () =>
  (process.env.HERMANN_API_URL || `http://127.0.0.1:${Number(localConfig.api_port) || 8765}`).replace(/\/$/, '')

const password = () => process.env.HERMANN_PASSWORD || localConfig.hermann_password || ''

async function api(path, method = 'GET', body) {
  const login = await fetch(`${baseUrl()}/api/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password: password() }),
    signal: AbortSignal.timeout(15000),
  })
  if (!login.ok) throw new Error(`Hermann authentication failed (${login.status})`)
  const cookie = login.headers.get('set-cookie')?.split(';')[0]
  if (!cookie) throw new Error('Hermann authentication returned no session')
  const response = await fetch(`${baseUrl()}${path}`, {
    method,
    headers: { Cookie: cookie, 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(180000),
  })
  const value = await response.json().catch(() => ({ detail: `HTTP ${response.status}` }))
  if (!response.ok) throw new Error(value.detail || `Hermann request failed (${response.status})`)
  return value
}

const assessment = {
  type: 'object',
  properties: {
    observed: { type: 'array', items: { type: 'string' } },
    inferred: { type: 'array', items: { type: 'string' } },
    unknown: { type: 'array', items: { type: 'string' } },
    recommended: { type: 'array', items: { type: 'string' } },
    performance: { type: 'object' },
  },
}

const tools = [
  {
    name: 'hermann_now',
    description: 'Read the active learning focus, current assignment, recent feedback, retests, pending jobs, direction review, season and notifications.',
    parameters: { type: 'object', properties: {} },
    execute: () => api('/api/team/context'),
  },
  {
    name: 'hermann_history',
    description: 'Recall original learning episodes, feedback evidence and assessments by topic, subject or time. Use before direction reviews or when current bounded context is insufficient.',
    parameters: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Optional text in assignments, original evidence or event type.' },
        subject: { type: 'string' }, before: { type: 'string', description: 'Optional ISO creation-time upper bound.' },
        limit: { type: 'integer', minimum: 1, maximum: 40 },
      },
    },
    execute: body => api(`/api/team/history?${new URLSearchParams(Object.entries(body).filter(([, value]) => value !== ''))}`),
  },
  {
    name: 'hermann_convene_team',
    description: 'Open a traceable expert meeting for a consequential learning-direction, research or planning decision. Delegate the questions to relevant specialists before closing it.',
    parameters: {
      type: 'object', required: ['reason', 'questions'],
      properties: { reason: { type: 'string' }, questions: { type: 'string', description: 'Self-contained agenda and evidence references for the experts.' } },
    },
    execute: body => api('/api/meetings', 'POST', body),
  },
  {
    name: 'hermann_record_team_decision',
    description: 'Close an expert meeting with its actual decision, adaptation period, review date and rollback path after the relevant specialists have reported.',
    parameters: {
      type: 'object', required: ['meeting_id', 'decision', 'adaptation_days', 'review_date', 'rollback'],
      properties: {
        meeting_id: { type: 'string' }, decision: { type: 'string' },
        adaptation_days: { type: 'integer', minimum: 1, maximum: 90 },
        review_date: { type: 'string', description: 'ISO date.' }, rollback: { type: 'string' },
      },
    },
    execute: ({ meeting_id, ...body }) => api(`/api/meetings/${meeting_id}/close`, 'POST', body),
  },
  {
    name: 'hermann_create_assignment',
    description: 'Create a concrete learning assignment with its source and optional schedule. Use for study, exams, programming, research, reading or experiments.',
    parameters: {
      type: 'object',
      required: ['title', 'subject', 'question'],
      properties: {
        title: { type: 'string' }, subject: { type: 'string' }, question: { type: 'string' },
        source: { type: 'string', description: 'Traceable material source or an explicit unverified-source note.' },
        planned_minutes: { type: 'integer', minimum: 5, maximum: 600 },
        scheduled_start: { type: 'string', description: 'ISO date-time.' },
        scheduled_end: { type: 'string', description: 'ISO date-time.' },
      },
    },
    execute: args => api('/api/team/episodes', 'POST', args),
  },
  {
    name: 'hermann_start_assignment',
    description: 'Mark an assignment as independently in progress.',
    parameters: { type: 'object', required: ['episode_id'], properties: { episode_id: { type: 'string' } } },
    execute: ({ episode_id }) => api(`/api/team/episodes/${episode_id}/start`, 'POST', {}),
  },
  {
    name: 'hermann_submit_feedback',
    description: 'Save the driver\'s original practice evidence and the Performance Engineer assessment, then schedule a retest. Do not infer completion from a topic discussion.',
    parameters: {
      type: 'object', required: ['episode_id'],
      properties: {
        episode_id: { type: 'string' }, result: { type: 'string' }, process: { type: 'string' }, feedback: { type: 'string' },
        minutes: { type: 'integer', minimum: 1, maximum: 1440 }, hints_used: { type: 'integer', minimum: 0 },
        independent: { type: 'boolean' }, tool_choice: { type: 'string' },
        attachment_ids: { type: 'array', items: { type: 'string' }, description: 'Only IDs returned by the Hermann attachment API.' },
        assessment,
      },
    },
    execute: ({ episode_id, ...body }) => api(`/api/team/episodes/${episode_id}/feedback`, 'POST', body),
  },
  {
    name: 'hermann_adjust_assignment',
    description: 'Adjust timing, duration, content or pause/resume state with a reason. Every change is versioned; reduced time creates no catch-up debt.',
    parameters: {
      type: 'object', required: ['episode_id', 'changes', 'reason'],
      properties: {
        episode_id: { type: 'string' },
        changes: {
          type: 'object',
          properties: {
            planned_minutes: { type: 'integer', minimum: 5, maximum: 600 },
            scheduled_start: { type: 'string' }, scheduled_end: { type: 'string' },
            title: { type: 'string' }, question: { type: 'string' },
            status: { type: 'string', enum: ['planned', 'in_progress', 'awaiting_retest', 'paused'] },
          },
        },
        reason: { type: 'string' },
      },
    },
    execute: ({ episode_id, ...body }) => api(`/api/team/episodes/${episode_id}/adjust`, 'POST', body),
  },
  {
    name: 'hermann_prepare_next',
    description: 'Prepare the next unused verified problem for the active focus when one exists.',
    parameters: { type: 'object', properties: { minutes: { type: 'integer', minimum: 5, maximum: 600 } } },
    execute: body => api('/api/team/prepare', 'POST', body),
  },
  {
    name: 'hermann_begin_retest',
    description: 'Begin the pending retest for an assignment.',
    parameters: { type: 'object', required: ['episode_id'], properties: { episode_id: { type: 'string' } } },
    execute: ({ episode_id }) => api(`/api/team/episodes/${episode_id}/retest/start`, 'POST', {}),
  },
  {
    name: 'hermann_submit_retest',
    description: 'Save original retest evidence and assessment. One retest describes this observation; it does not prove long-term retention or transfer.',
    parameters: {
      type: 'object', required: ['episode_id'],
      properties: {
        episode_id: { type: 'string' }, result: { type: 'string' }, feedback: { type: 'string' },
        attachment_ids: { type: 'array', items: { type: 'string' } }, assessment,
      },
    },
    execute: ({ episode_id, ...body }) => api(`/api/team/episodes/${episode_id}/retest/feedback`, 'POST', body),
  },
  {
    name: 'hermann_adjust_retest',
    description: 'Move an unfinished retest and synchronize its background job.',
    parameters: {
      type: 'object', required: ['retest_id', 'due_at', 'reason'],
      properties: { retest_id: { type: 'string' }, due_at: { type: 'string', description: 'ISO date-time.' }, reason: { type: 'string' } },
    },
    execute: ({ retest_id, ...body }) => api(`/api/team/retests/${retest_id}/adjust`, 'POST', body),
  },
  {
    name: 'hermann_review_direction',
    description: 'Save an evidence-linked direction review covering strengths, weaknesses, unknowns, marginal training value and when to review again.',
    parameters: {
      type: 'object', required: ['focus_id'],
      properties: {
        focus_id: { type: 'string' }, strengths: { type: 'array', items: { type: 'string' } },
        weaknesses: { type: 'array', items: { type: 'string' } }, unknowns: { type: 'array', items: { type: 'string' } },
        direction: { type: 'string', enum: ['stay', 'reduce', 'switch', 'research'] },
        rationale: { type: 'string' }, next_focus: { type: 'string' }, review_after: { type: 'string' },
        resource_advice: { type: 'string' }, evidence: { type: 'object' },
      },
    },
    execute: body => api('/api/team/direction-review', 'POST', body),
  },
  {
    name: 'hermann_set_season',
    description: 'Update the current learning goal, weekly time budget and constraints.',
    parameters: {
      type: 'object', required: ['goal', 'hours_per_week'],
      properties: { goal: { type: 'string' }, hours_per_week: { type: 'integer', minimum: 1, maximum: 168 }, constraints: { type: 'string' } },
    },
    execute: body => api('/api/team/season', 'POST', body),
  },
  {
    name: 'hermann_notify_driver',
    description: 'Push a proactive email to the notification service for immediate or scheduled delivery. Use only outside the current conversational reply or when email is explicitly requested. Scheduled means accepted by the server, not delivered.',
    parameters: {
      type: 'object', required: ['subject', 'body'],
      properties: {
        subject: { type: 'string' }, body: { type: 'string' }, required_action: { type: 'string' },
        priority: { type: 'string', enum: ['normal', 'high'] }, related_id: { type: 'string' },
        send_at: { type: 'string', description: 'Optional ISO date-time. The notification service stores the email and sends it at this time even when the local computer is off.' },
      },
    },
    execute: body => api('/api/team/notifications', 'POST', body),
  },
  {
    name: 'hermann_cancel_notification',
    description: 'Cancel a pending or scheduled email before modifying or replacing it. Sent and in-flight emails cannot be recalled.',
    parameters: { type: 'object', required: ['communication_id'], properties: { communication_id: { type: 'string' } } },
    execute: ({ communication_id }) => api(`/api/team/notifications/${communication_id}`, 'DELETE'),
  },
  {
    name: 'hermann_library_search',
    description: 'Search indexed Hermann learning materials and return source locators and page references.',
    parameters: {
      type: 'object', required: ['query'],
      properties: { query: { type: 'string' }, subject: { type: 'string' }, limit: { type: 'integer', minimum: 1, maximum: 20 } },
    },
    execute: body => api('/api/library/search', 'POST', body),
  },
  {
    name: 'hermann_library_register',
    description: 'Register a read-only material directory on the Hermann server without copying or modifying it.',
    parameters: { type: 'object', required: ['path'], properties: { path: { type: 'string' }, label: { type: 'string' } } },
    execute: body => api('/api/library/roots', 'POST', body),
  },
  {
    name: 'hermann_library_scan',
    description: 'Scan a registered material directory and register supported resources.',
    parameters: { type: 'object', required: ['root_id'], properties: { root_id: { type: 'string' } } },
    execute: body => api('/api/library/scan', 'POST', body),
  },
  {
    name: 'hermann_library_extract',
    description: 'Lazily extract and index a bounded page range from a registered document. Office documents are converted before extraction.',
    parameters: {
      type: 'object', required: ['resource_id'],
      properties: { resource_id: { type: 'string' }, start_page: { type: 'integer', minimum: 1 }, max_pages: { type: 'integer', minimum: 1, maximum: 40 } },
    },
    execute: body => api('/api/library/extract', 'POST', body),
  },
]

export function apply(ctx) {
  for (const tool of tools) {
    ctx.tools.register({
      ...tool,
      output: {
        schema: { type: 'object' },
        render: (_args, value) => [{ type: 'text', text: JSON.stringify(value) }],
      },
    })
  }
}
