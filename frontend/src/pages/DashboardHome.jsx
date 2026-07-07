import React from 'react';
import { Typography, Grid, Paper, Box } from '@mui/material';
import InventoryIcon from '@mui/icons-material/Inventory';
import CategoryIcon from '@mui/icons-material/Category';

const DashboardHome = () => {
  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }}>
        Dashboard Overview
      </Typography>
      
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={4}>
          <Paper elevation={2} sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2, borderRadius: 2 }}>
            <Box sx={{ bgcolor: 'primary.light', p: 2, borderRadius: '50%', display: 'flex' }}>
              <InventoryIcon sx={{ color: 'primary.main', fontSize: 32 }} />
            </Box>
            <Box>
              <Typography color="text.secondary" variant="subtitle2">Total Products</Typography>
              <Typography variant="h4" fontWeight="bold">--</Typography>
            </Box>
          </Paper>
        </Grid>
        
        <Grid item xs={12} sm={6} md={4}>
          <Paper elevation={2} sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2, borderRadius: 2 }}>
            <Box sx={{ bgcolor: '#ffebee', p: 2, borderRadius: '50%', display: 'flex' }}>
              <CategoryIcon sx={{ color: '#d32f2f', fontSize: 32 }} />
            </Box>
            <Box>
              <Typography color="text.secondary" variant="subtitle2">Total Categories</Typography>
              <Typography variant="h4" fontWeight="bold">--</Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default DashboardHome;
