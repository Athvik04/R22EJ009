
import { Paper, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material'

export default function LogHistory({ items }: { items: any[] }) {
  return (
    <Paper className="card" elevation={0}>
      <Typography variant="h6" gutterBottom>Recent Log Submissions</Typography>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Time</TableCell>
            <TableCell>Stack</TableCell>
            <TableCell>Level</TableCell>
            <TableCell>Package</TableCell>
            <TableCell>Message</TableCell>
            <TableCell>Server Response</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {items.map((it, idx) => (
            <TableRow key={idx}>
              <TableCell>{new Date(it.time).toLocaleString()}</TableCell>
              <TableCell>{it.stack}</TableCell>
              <TableCell>{it.level}</TableCell>
              <TableCell>{it.package}</TableCell>
              <TableCell>{it.message}</TableCell>
              <TableCell style={{maxWidth: 320, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>
                {typeof it.server === 'string' ? it.server : JSON.stringify(it.server)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  )
}
