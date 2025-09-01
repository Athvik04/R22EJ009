
import { useState } from 'react'
import { TextField, Button, Paper, Stack, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

type Form = {
  email: string
  name: string
  rollNo: string
  accessCode: string
  clientID: string
  clientSecret: string
}

export default function Login() {
  const [form, setForm] = useState<Form>({ email:'', name:'', rollNo:'', accessCode:'', clientID:'', clientSecret:'' })
  const { login, loading } = useAuth()
  const nav = useNavigate()

  const handle = (k: keyof Form) => (e: any) => setForm(prev => ({ ...prev, [k]: e.target.value }))

  const submit = async () => {
    await login({
      email: form.email,
      name: form.name,
      rollNo: form.rollNo,
      accessCode: form.accessCode,
      clientID: form.clientID,
      clientSecret: form.clientSecret
    })
    nav('/app')
  }

  return (
    <div className="grid">
      <Paper className="card" elevation={0}>
        <Stack spacing={2}>
          <Typography variant="h5">Authenticate with Test Server</Typography>
          <Typography variant="body2" color="text.secondary">
            Submit the same <b>email</b> and <b>rollNo</b> used during registration, along with your provided
            <b> accessCode</b>, <b>clientID</b> and <b>clientSecret</b>. Your token is stored locally.
          </Typography>
          <TextField label="Email" fullWidth value={form.email} onChange={handle('email')} />
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField label="Name" fullWidth value={form.name} onChange={handle('name')} />
            <TextField label="Roll No" fullWidth value={form.rollNo} onChange={handle('rollNo')} />
          </Stack>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField label="accessCode" fullWidth value={form.accessCode} onChange={handle('accessCode')} />
            <TextField label="clientID" fullWidth value={form.clientID} onChange={handle('clientID')} />
            <TextField label="clientSecret" fullWidth value={form.clientSecret} onChange={handle('clientSecret')} />
          </Stack>
          <Button variant="contained" onClick={submit} disabled={loading}>
            {loading ? 'Authenticating…' : 'Get Token'}
          </Button>
        </Stack>
      </Paper>
      <Paper className="card" elevation={0}>
        <Typography variant="h6" gutterBottom>Tips</Typography>
        <ul>
          <li>Keep your <b>clientID</b> and <b>clientSecret</b> safe. They can’t be retrieved again.</li>
          <li>If a request fails, verify the API base at <code>VITE_API_BASE</code> in <code>.env</code>.</li>
          <li>After success you’ll be redirected to the dashboard.</li>
        </ul>
      </Paper>
    </div>
  )
}
