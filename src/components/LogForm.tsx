
import { useState } from 'react'
import { TextField, MenuItem, Button, Stack, Paper, Typography } from '@mui/material'
import { sendLog, LogPayload } from '../api/logging'

type Props = {
  onSuccess: (entry: any) => void
}

export default function LogForm({ onSuccess }: Props) {
  const [form, setForm] = useState<LogPayload>({
    stack: 'backend',
    level: 'info',
    package: 'handler',
    message: 'hello from frontend'
  })
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (k: keyof LogPayload) => (e: any) => {
    setForm(prev => ({ ...prev, [k]: e.target.value }))
  }

  const quickExamples = [
    { stack: 'backend', level: 'error', package: 'handler', message: 'received string, expected bool' },
    { stack: 'backend', level: 'fatal', package: 'db', message: 'Critical database connection failure.' },
    { stack: 'frontend', level: 'warn', package: 'ui', message: 'Button disabled due to invalid input.' },
  ]

  const submit = async () => {
    setSubmitting(true)
    try {
      const data = await sendLog(form)
      onSuccess({ ...form, time: new Date().toISOString(), server: data })
      setForm({ ...form, message: '' })
    } catch (e: any) {
      onSuccess({ ...form, time: new Date().toISOString(), server: { error: e?.message || 'Failed' } })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Paper className="card" elevation={0}>
      <Stack spacing={2}>
        <Typography variant="h6">Send a Log</Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <TextField select fullWidth label="Stack" value={form.stack} onChange={handleChange('stack')}>
            <MenuItem value="backend">backend</MenuItem>
            <MenuItem value="frontend">frontend</MenuItem>
          </TextField>
          <TextField select fullWidth label="Level" value={form.level} onChange={handleChange('level')}>
            {['debug','info','warn','error','fatal'].map(l => <MenuItem key={l} value={l}>{l}</MenuItem>)}
          </TextField>
          <TextField fullWidth label="Package" value={form.package} onChange={handleChange('package')} />
        </Stack>
        <TextField fullWidth multiline minRows={3} label="Message" value={form.message} onChange={handleChange('message')} />
        <Stack direction="row" spacing={2}>
          <Button variant="contained" onClick={submit} disabled={submitting}>Send</Button>
          {quickExamples.map((ex, i) => (
            <Button key={i} onClick={() => setForm(ex as any)}>{ex.level} • {ex.package}</Button>
          ))}
        </Stack>
      </Stack>
    </Paper>
  )
}
