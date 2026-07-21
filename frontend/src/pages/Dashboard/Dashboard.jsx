import React, { useEffect, useState } from 'react';
import {
  Grid, Box, Typography, Card, CardContent, Chip, Avatar,
  Skeleton, Divider, List, ListItem, ListItemAvatar, ListItemText,
} from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined';
import EventNoteIcon from '@mui/icons-material/EventNote';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import TodayIcon from '@mui/icons-material/Today';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement,
  PointElement, ArcElement, Tooltip as ChartTooltip, Legend, Filler,
} from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import api from '../../services/api';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, ChartTooltip, Legend, Filler);

const StatCard = ({ title, value, icon, color, loading }) => (
  <Card className="hover-card-raise" sx={{ height: '100%' }}>
    <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 2.5 }}>
      <Box sx={{ bgcolor: `${color}15`, borderRadius: 2, p: 1.5, display: 'flex' }}>
        <Box sx={{ color, fontSize: 28 }}>{icon}</Box>
      </Box>
      <Box>
        <Typography variant="body2" color="text.secondary" fontWeight={500}>{title}</Typography>
        {loading ? <Skeleton width={60} height={36} /> :
          <Typography variant="h4" fontWeight={700} sx={{ lineHeight: 1.2 }}>{value}</Typography>}
      </Box>
    </CardContent>
  </Card>
);

const statusColors = {
  new: '#3b82f6', contacted: '#8b5cf6', qualified: '#10b981',
  proposal: '#f59e0b', negotiation: '#f97316', won: '#10b981', lost: '#ef4444',
};

const MONTH_NAMES = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/dashboard').then(res => {
      setData(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const summary = data?.summary || {};

  const monthlyData = {
    labels: data?.charts?.monthlyLeads?.map(m => MONTH_NAMES[m.month - 1]) || [],
    datasets: [{
      label: 'New Leads',
      data: data?.charts?.monthlyLeads?.map(m => m.count) || [],
      backgroundColor: 'rgba(37,99,235,0.15)',
      borderColor: '#2563eb',
      borderWidth: 2,
      fill: true,
      tension: 0.4,
      pointBackgroundColor: '#2563eb',
    }],
  };

  const sourceData = {
    labels: data?.charts?.leadSources?.map(s => s.lead_source) || [],
    datasets: [{
      data: data?.charts?.leadSources?.map(s => s.count) || [],
      backgroundColor: ['#2563eb','#10b981','#f59e0b','#8b5cf6','#ef4444','#06b6d4','#f97316'],
      borderWidth: 0,
    }],
  };

  const statusData = {
    labels: data?.charts?.statusDistribution?.map(s => s.status?.charAt(0).toUpperCase() + s.status?.slice(1)) || [],
    datasets: [{
      data: data?.charts?.statusDistribution?.map(s => s.count) || [],
      backgroundColor: data?.charts?.statusDistribution?.map(s => statusColors[s.status]) || [],
      borderWidth: 0,
    }],
  };

  const chartOptions = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: { x: { grid: { display: false } }, y: { grid: { color: '#f1f5f9' }, beginAtZero: true } },
  };

  const doughnutOptions = {
    responsive: true,
    plugins: { 
      legend: { 
        position: 'bottom', 
        labels: { 
          font: { size: 10, weight: '500' }, 
          padding: 8,
          boxWidth: 12
        } 
      } 
    },
    cutout: '70%',
    maintainAspectRatio: false,
  };

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" fontWeight={700}>Dashboard</Typography>
        <Typography variant="body2" color="text.secondary">Welcome back! Here's your lead pipeline overview.</Typography>
      </Box>

      {/* Summary Cards */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          { title: 'Total Leads', value: summary.totalLeads, icon: <PeopleAltIcon />, color: '#2563eb' },
          { title: "Today's Leads", value: summary.todayLeads, icon: <TodayIcon />, color: '#8b5cf6' },
          { title: 'Qualified', value: summary.qualifiedLeads, icon: <TrendingUpIcon />, color: '#10b981' },
          { title: 'Won', value: summary.wonLeads, icon: <CheckCircleOutlineIcon />, color: '#10b981' },
          { title: 'Lost', value: summary.lostLeads, icon: <CancelOutlinedIcon />, color: '#ef4444' },
          { title: 'Follow Ups Due', value: summary.upcomingFollowups, icon: <EventNoteIcon />, color: '#f59e0b' },
        ].map((card, i) => (
          <Grid 
            item 
            xs={12} 
            sm={6} 
            md={4} 
            lg={2} 
            key={card.title}
            className="slide-up-fade"
            sx={{ animationDelay: `${i * 60}ms`, opacity: 0 }}
          >
            <StatCard {...card} loading={loading} />
          </Grid>
        ))}
      </Grid>

      {/* Charts Row */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {/* Line Chart */}
        <Grid item xs={12} lg={6} className="slide-up-fade" sx={{ animationDelay: '360ms', opacity: 0 }}>
          <Card className="hover-card-raise" sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="subtitle1" fontWeight={600} mb={2}>Monthly Lead Trends</Typography>
              <Box sx={{ height: 280, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {loading ? <Skeleton variant="rectangular" width="100%" height="100%" /> :
                  <Line data={monthlyData} options={{ ...chartOptions, maintainAspectRatio: false }} />}
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        {/* Lead Sources */}
        <Grid item xs={12} sm={6} lg={3} className="slide-up-fade" sx={{ animationDelay: '420ms', opacity: 0 }}>
          <Card className="hover-card-raise" sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="subtitle1" fontWeight={600} mb={2}>Lead Sources</Typography>
              <Box sx={{ height: 280, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {loading ? <Skeleton variant="rectangular" width="100%" height="100%" /> :
                  <Doughnut data={sourceData} options={doughnutOptions} />}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Pipeline Status */}
        <Grid item xs={12} sm={6} lg={3} className="slide-up-fade" sx={{ animationDelay: '480ms', opacity: 0 }}>
          <Card className="hover-card-raise" sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="subtitle1" fontWeight={600} mb={2}>Pipeline Status</Typography>
              <Box sx={{ height: 280, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {loading ? <Skeleton variant="rectangular" width="100%" height="100%" /> :
                  <Doughnut data={statusData} options={doughnutOptions} />}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Bottom Lists Row */}
      <Grid container spacing={2}>
        {/* Recent Leads */}
        <Grid item xs={12} md={7} className="slide-up-fade" sx={{ animationDelay: '540ms', opacity: 0 }}>
          <Card className="hover-card-raise" sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="subtitle1" fontWeight={600} mb={2}>Recent Leads</Typography>
              {loading ? [1,2,3,4,5].map(i => <Skeleton key={i} height={50} sx={{ mb: 1 }} />) :
                <List disablePadding>
                  {data?.recentLeads?.map((lead, i) => (
                    <React.Fragment key={lead.id}>
                      {i > 0 && <Divider />}
                      <ListItem disablePadding sx={{ py: 1.2 }}>
                        <ListItemAvatar>
                          <Avatar 
                            src={lead.assigned_user?.role?.slug ? `/avatars/${lead.assigned_user.role.slug}.png` : undefined}
                            sx={{ bgcolor: '#eff6ff', color: '#2563eb', fontSize: '0.85rem', width: 38, height: 38 }}
                          >
                            {lead.name?.[0]}
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary={<Typography variant="body2" fontWeight={600}>{lead.name}</Typography>}
                          secondary={
                            <Typography variant="caption" color="text.secondary">
                              {lead.company} · {lead.lead_source}
                            </Typography>
                          }
                        />
                        <Chip
                          label={lead.status}
                          size="small"
                          sx={{ bgcolor: `${statusColors[lead.status]}15`, color: statusColors[lead.status], fontWeight: 600, fontSize: '0.7rem' }}
                        />
                      </ListItem>
                    </React.Fragment>
                  ))}
                </List>
              }
            </CardContent>
          </Card>
        </Grid>

        {/* Upcoming Follow Ups */}
        <Grid item xs={12} md={5} className="slide-up-fade" sx={{ animationDelay: '600ms', opacity: 0 }}>
          <Card className="hover-card-raise" sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="subtitle1" fontWeight={600} mb={2}>Upcoming Follow Ups</Typography>
              {loading ? [1,2,3,4].map(i => <Skeleton key={i} height={60} sx={{ mb: 1 }} />) :
                <List disablePadding>
                  {data?.upcomingFollowups?.length === 0 ? (
                    <Typography variant="body2" color="text.secondary" sx={{ py: 4, textAlign: 'center' }}>No upcoming follow-ups.</Typography>
                  ) : (
                    data?.upcomingFollowups?.slice(0, 5).map((fu, i) => (
                      <React.Fragment key={fu.id}>
                        {i > 0 && <Divider />}
                        <ListItem disablePadding sx={{ py: 1.2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Box>
                            <Typography variant="body2" fontWeight={600}>{fu.lead?.name}</Typography>
                            <Typography variant="caption" color="text.secondary">
                              {fu.notes || 'No description notes'}
                            </Typography>
                          </Box>
                          <Box sx={{ textAlign: 'right' }}>
                            <Chip 
                              label={fu.type?.toUpperCase()} 
                              size="small" 
                              variant="outlined"
                              color={fu.type === 'call' ? 'primary' : fu.type === 'meeting' ? 'success' : 'default'}
                              sx={{ fontWeight: 700, fontSize: '0.65rem', mb: 0.5 }}
                            />
                            <Typography variant="caption" display="block" color="text.secondary">
                              {new Date(fu.scheduled_at).toLocaleDateString()}
                            </Typography>
                          </Box>
                        </ListItem>
                      </React.Fragment>
                    ))
                  )}
                </List>
              }
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
