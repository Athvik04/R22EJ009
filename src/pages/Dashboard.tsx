
import { useState } from 'react'
import LogForm from '../components/LogForm'
import LogHistory from '../components/LogHistory'
import { Paper, Typography } from '@mui/material'

export default function Dashboard() {
  const [items, setItems] = useState<any[]>([])
  return (
    <div className="grid">
      <LogForm onSuccess={(entry) => setItems(prev => [entry, ...prev].slice(0, 50))} />
      <div>
        <LogHistory items={items} />
        <Paper className="card" elevation={0} style={{marginTop: 16}}>
          <Typography variant="body2" color="text.secondary">
            This panel shows a rolling history of your submissions and the raw server response for evidence in screenshots.
            Capture both desktop and mobile views for your final submission.
          </Typography>
        </Paper>
      </div>
    </div>
  )
}
