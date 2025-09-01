
import { Route, Routes, Navigate, Link } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import { useAuth } from './context/AuthContext'
import { AppBar, Toolbar, Button, Typography } from '@mui/material'

function ProtectedRoute({ children }: { children: JSX.Element }) {
  const { token } = useAuth()
  if (!token) return <Navigate to="/login" replace />;
  return children
}

export default function App() {
  const { token, logout } = useAuth()
  return (
    <>
      <AppBar position="static" color="transparent" elevation={0}>
        <Toolbar className="container header">
          <Typography variant="h6" className="brand">
            Affordmed • Logging Middleware
          </Typography>
          <div>
            {token ? (
              <Button variant="outlined" onClick={logout}>Logout</Button>
            ) : (
              <Button variant="outlined" component={Link} to="/login">Login</Button>
            )}
          </div>
        </Toolbar>
      </AppBar>
      <div className="container">
        <Routes>
          <Route path="/" element={<Navigate to={token ? '/app' : '/login'} />} />
          <Route path="/login" element={<Login />} />
          <Route path="/app" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </>
  )
}
