import React, { useState, useEffect } from 'react';
import { Typography, Grid, Paper, Box, Skeleton } from '@mui/material';
import { Inventory, Category, MonetizationOn } from '@mui/icons-material';
import axiosClient from '../api/axiosClient';

const StatCard = ({ title, value, icon, color, loading }) => (
  <Paper elevation={1} sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 3, borderRadius: 2 }}>
    <Box sx={{ bgcolor: `${color}.light`, color: `${color}.main`, p: 2, borderRadius: '50%', display: 'flex', opacity: 0.8 }}>
      {icon}
    </Box>
    <Box>
      <Typography color="text.secondary" variant="body2" fontWeight="500">{title}</Typography>
      {loading ? <Skeleton width={60} height={40} /> : <Typography variant="h4" fontWeight="bold">{value}</Typography>}
    </Box>
  </Paper>
);

const DashboardHome = () => {
  const [stats, setStats] = useState({ products: 0, categories: 0, totalValue: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          axiosClient.get('/products?size=1'),
          axiosClient.get('/categories')
        ]);
        setStats({
          products: prodRes.data.totalElements || 0,
          categories: catRes.data.length || 0,
          totalValue: 'N/A' 
        });
      } catch (error) {
        console.error("Failed to load stats");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <Box sx={{ pt: 2 }}>
      <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }}>Dashboard Overview</Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard title="Total Products" value={stats.products} icon={<Inventory fontSize="large" />} color="primary" loading={loading} />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard title="Total Categories" value={stats.categories} icon={<Category fontSize="large" />} color="secondary" loading={loading} />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard title="System Status" value={"Online"} icon={<MonetizationOn fontSize="large" />} color="success" loading={false} />
        </Grid>
      </Grid>
    </Box>
  );
};

export default DashboardHome;
