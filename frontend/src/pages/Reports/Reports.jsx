import React, { useEffect, useState } from 'react';
import {
  Box, Typography, Card, CardContent, Grid, TextField, Button,
  FormControl, InputLabel, Select, MenuItem, Skeleton,
} from '@mui/material';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement,
  PointElement, ArcElement, Tooltip, Legend, Filler,
} from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import api from '../../services/api';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Tooltip, Legend, Filler);

const COLORS = ['#2563eb','#10b981','#f59e0b','#8b5cf6','#ef4444','#06b6d4','#f97316','#64748b'];

export default function Reports() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dateFrom, setDateFrom] = useState(new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0]);
  const [dateTo, setDateTo] = useState(new Date().toISOString().split('T')[0]);

  const fetchReports = async () => {
    setLoading(true);
    try {
      const res = await api.get('/reports', { params: { date_from: dateFrom, date_to: dateTo } });
      setData(res.data);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchReports(); }, [dateFrom, dateTo]);

  const lineData = {
    labels: data?.leadsOverTime?.map(d => d.date) || [],
    datasets: [{
      label: 'Leads Created',
      data: data?.leadsOverTime?.map(d => d.count) || [],
      borderColor: '#2563eb', backgroundColor: 'rgba(37,99,235,0.1)',
      fill: true, tension: 0.4,
    }],
  };

  const sourceData = {
    labels: data?.leadsBySource?.map(s => s.lead_source) || [],
    datasets: [{ data: data?.leadsBySource?.map(s => s.total) || [], backgroundColor: COLORS, borderWidth: 0 }],
  };

  const performanceData = {
    labels: data?.executivePerformance?.map(e => e.name) || [],
    datasets: [
      { label: 'Total Leads', data: data?.executivePerformance?.map(e => e.total_leads) || [], backgroundColor: '#3b82f680' },
      { label: 'Won', data: data?.executivePerformance?.map(e => e.won_leads) || [], backgroundColor: '#10b98180' },
      { label: 'Lost', data: data?.executivePerformance?.map(e => e.lost_leads) || [], backgroundColor: '#ef444480' },
    ],
  };

  const chartOpts = { responsive: true, plugins: { legend: { position: 'top' } }, scales: { x: { grid: { display: false } }, y: { beginAtZero: true, grid: { color: '#f1f5f9' } } } };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>Reports & Analytics</Typography>
          <Typography variant="body2" color="text.secondary">Track performance and lead pipeline health</Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <TextField size="small" label="From" type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} InputLabelProps={{ shrink: true }} />
          <TextField size="small" label="To" type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} InputLabelProps={{ shrink: true }} />
        </Box>
      </Box>

      {/* KPI Summary */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          { label: 'Total Leads', value: data?.conversion?.totalLeads, color: '#2563eb' },
          { label: 'Won Leads', value: data?.conversion?.wonLeads, color: '#10b981' },
          { label: 'Lost Leads', value: data?.conversion?.lostLeads, color: '#ef4444' },
          { label: 'Conversion Rate', value: data?.conversion?.conversionRate ? `${data.conversion.conversionRate}%` : '0%', color: '#f59e0b' },
        ].map(kpi => (
          <Grid item xs={6} md={3} key={kpi.label}>
            <Card>
              <CardContent>
                <Typography variant="caption" color="text.secondary" fontWeight={600}>{kpi.label}</Typography>
                {loading ? <Skeleton width={60} height={40} /> :
                  <Typography variant="h4" fontWeight={800} sx={{ color: kpi.color }}>{kpi.value ?? 0}</Typography>}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Charts */}
      <Grid container spacing={2} sx={{ mb: 2 }}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="subtitle1" fontWeight={700} mb={2}>Leads Over Time</Typography>
              {loading ? <Skeleton variant="rectangular" height={260} /> : <Line data={lineData} options={chartOpts} />}
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="subtitle1" fontWeight={700} mb={2}>Lead Sources</Typography>
              {loading ? <Skeleton variant="rectangular" height={260} /> :
                <Doughnut data={sourceData} options={{ ...chartOpts, plugins: { legend: { position: 'right' } }, cutout: '60%' }} />}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="subtitle1" fontWeight={700} mb={2}>Executive Performance</Typography>
              {loading ? <Skeleton variant="rectangular" height={280} /> : <Bar data={performanceData} options={chartOpts} />}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
