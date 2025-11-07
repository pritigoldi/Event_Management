
import { useEffect, useMemo, useState } from 'react';
import api from '../api/axios.js';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Stack,
} from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import EventIcon from '@mui/icons-material/Event';
import DoneAllIcon from '@mui/icons-material/DoneAll';
import PlaylistAddCheckIcon from '@mui/icons-material/PlaylistAddCheck';
import { DataGrid } from '@mui/x-data-grid';
import { Link as RouterLink } from 'react-router-dom';

export default function AdminDashboardMUI() {
  const [stats, setStats] = useState({ totalUsers: 0, totalEvents: 0, totalRegistrations: 0, totalConfirmed: 0 });
  const [users, setUsers] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [{ data: s }, { data: u }, { data: e }] = await Promise.all([
          api.get('/admin/stats'),
          api.get('/admin/users?limit=50'),
          api.get('/admin/events?limit=50'),
        ]);
        setStats(s);
        setUsers(u.items || []);
        setEvents(e.items || []);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const userCols = useMemo(() => ([
    { field: 'name', headerName: 'Name', flex: 1 },
    { field: 'email', headerName: 'Email', flex: 1 },
    { field: 'role', headerName: 'Role', width: 120 },
    { field: 'createdAt', headerName: 'Joined', width: 180, valueGetter: (p) => new Date(p.row.createdAt).toLocaleString() },
  ]), []);

  const eventCols = useMemo(() => ([
    { field: 'title', headerName: 'Title', flex: 1 },
    { field: 'date', headerName: 'Date', width: 180, valueGetter: (p) => new Date(p.row.date).toLocaleString() },
    { field: 'location', headerName: 'Location', flex: 1 },
    { field: 'category', headerName: 'Category', width: 160 },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 220,
      renderCell: (params) => (
        <Stack direction="row" spacing={1}>
          <Button size="small" variant="outlined" component={RouterLink} to={`/admin/events/${params.row._id}/edit`}>Edit</Button>
          <Button size="small" color="error" variant="outlined" onClick={async () => {
            if (!confirm('Delete this event?')) return;
            await api.delete(`/events/${params.row._id}`);
            setEvents((prev) => prev.filter((e) => e._id !== params.row._id));
          }}>Delete</Button>
        </Stack>
      ),
    },
  ]), []);

  return (
    <Box sx={{ p: { xs: 2, md: 4 } }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Typography variant="h5" fontWeight={700}>Admin Dashboard</Typography>
        <Button variant="contained" component={RouterLink} to="/admin/events/new">Create Event</Button>
      </Stack>

      <Grid container spacing={2} sx={{ mb: 2 }}>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Stack direction="row" alignItems="center" spacing={2}>
                <PeopleIcon color="primary" />
                <Box>
                  <Typography variant="subtitle2">Users</Typography>
                  <Typography variant="h6">{stats.totalUsers}</Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Stack direction="row" alignItems="center" spacing={2}>
                <EventIcon color="primary" />
                <Box>
                  <Typography variant="subtitle2">Events</Typography>
                  <Typography variant="h6">{stats.totalEvents}</Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Stack direction="row" alignItems="center" spacing={2}>
                <PlaylistAddCheckIcon color="primary" />
                <Box>
                  <Typography variant="subtitle2">Registrations</Typography>
                  <Typography variant="h6">{stats.totalRegistrations}</Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Stack direction="row" alignItems="center" spacing={2}>
                <DoneAllIcon color="primary" />
                <Box>
                  <Typography variant="subtitle2">Confirmed</Typography>
                  <Typography variant="h6">{stats.totalConfirmed}</Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <Card sx={{ height: 420 }}>
            <CardContent sx={{ height: '100%' }}>
              <Typography variant="subtitle1" sx={{ mb: 1.5 }}>Users</Typography>
              <DataGrid
                rows={users}
                columns={userCols}
                getRowId={(r) => r._id}
                loading={loading}
                disableRowSelectionOnClick
                pageSizeOptions={[5, 10, 20]}
                initialState={{ pagination: { paginationModel: { pageSize: 5 } } }}
              />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card sx={{ height: 420 }}>
            <CardContent sx={{ height: '100%' }}>
              <Typography variant="subtitle1" sx={{ mb: 1.5 }}>Events</Typography>
              <DataGrid
                rows={events}
                columns={eventCols}
                getRowId={(r) => r._id}
                loading={loading}
                disableRowSelectionOnClick
                pageSizeOptions={[5, 10, 20]}
                initialState={{ pagination: { paginationModel: { pageSize: 5 } } }}
              />
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}


