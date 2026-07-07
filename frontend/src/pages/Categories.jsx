import React, { useState, useEffect } from 'react';
import { 
  Box, Typography, Button, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, Paper, IconButton, 
  Dialog, DialogTitle, DialogContent, DialogActions, TextField, 
  Skeleton, Stack
} from '@mui/material';
import { Add, Edit, Delete, Inbox } from '@mui/icons-material';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import axiosClient from '../api/axiosClient';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const [openForm, setOpenForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  
  const [openDelete, setOpenDelete] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState(null);

  const { register, handleSubmit, reset, formState: { errors }, setValue } = useForm();

  const fetchCategories = async () => {
    setIsLoading(true);
    try {
      const response = await axiosClient.get('/categories');
      setCategories(response.data);
    } catch (error) {
      toast.error('Failed to load categories');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { fetchCategories(); }, []);

  const handleOpenAdd = () => { reset(); setEditingCategory(null); setOpenForm(true); };
  const handleOpenEdit = (category) => { setEditingCategory(category); setValue('name', category.name); setValue('description', category.description || ''); setOpenForm(true); };
  const handleCloseForm = () => { setOpenForm(false); reset(); };

  const onSubmitForm = async (data) => {
    try {
      if (editingCategory) {
        await axiosClient.put(`/categories/${editingCategory.id}`, data);
        toast.success('Category updated successfully');
      } else {
        await axiosClient.post('/categories', data);
        toast.success('Category created successfully');
      }
      handleCloseForm();
      fetchCategories();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Operation failed');
    }
  };

  const handleOpenDelete = (category) => { setCategoryToDelete(category); setOpenDelete(true); };
  const handleCloseDelete = () => { setOpenDelete(false); setCategoryToDelete(null); };

  const confirmDelete = async () => {
    try {
      await axiosClient.delete(`/categories/${categoryToDelete.id}`);
      toast.success('Category deleted');
      handleCloseDelete();
      fetchCategories();
    } catch (error) {
      toast.error('Failed to delete category');
    }
  };

  return (
    <Box sx={{ pt: 2 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={4}>
        <Typography variant="h4" fontWeight="bold">Categories</Typography>
        <Button variant="contained" startIcon={<Add />} onClick={handleOpenAdd}>Add Category</Button>
      </Stack>

      <TableContainer component={Paper} elevation={1} sx={{ borderRadius: 2 }}>
        <Table>
          <TableHead sx={{ bgcolor: 'action.hover' }}>
            <TableRow>
              <TableCell fontWeight="bold">ID</TableCell>
              <TableCell fontWeight="bold">Name</TableCell>
              <TableCell fontWeight="bold">Description</TableCell>
              <TableCell align="right" fontWeight="bold">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {isLoading ? (
              Array.from(new Array(3)).map((_, index) => (
                <TableRow key={index}>
                  <TableCell><Skeleton animation="wave" /></TableCell>
                  <TableCell><Skeleton animation="wave" /></TableCell>
                  <TableCell><Skeleton animation="wave" /></TableCell>
                  <TableCell><Skeleton animation="wave" /></TableCell>
                </TableRow>
              ))
            ) : categories.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4}>
                  <Stack alignItems="center" justifyContent="center" spacing={2} py={6} color="text.secondary">
                    <Inbox sx={{ fontSize: 48, opacity: 0.5 }} />
                    <Typography variant="h6">No categories found</Typography>
                  </Stack>
                </TableCell>
              </TableRow>
            ) : (
              categories.map((row) => (
                <TableRow key={row.id} hover>
                  <TableCell>{row.id}</TableCell>
                  <TableCell fontWeight="500">{row.name}</TableCell>
                  <TableCell color="text.secondary">{row.description || '-'}</TableCell>
                  <TableCell align="right">
                    <IconButton color="primary" onClick={() => handleOpenEdit(row)} size="small"><Edit /></IconButton>
                    <IconButton color="error" onClick={() => handleOpenDelete(row)} size="small"><Delete /></IconButton>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={openForm} onClose={handleCloseForm} fullWidth maxWidth="sm">
        <DialogTitle>{editingCategory ? 'Edit Category' : 'Add New Category'}</DialogTitle>
        <form onSubmit={handleSubmit(onSubmitForm)}>
          <DialogContent dividers>
            <Stack spacing={2}>
              <TextField label="Category Name" fullWidth {...register('name', { required: 'Name is required' })} error={!!errors.name} helperText={errors.name?.message} />
              <TextField label="Description" fullWidth multiline rows={3} {...register('description')} />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button onClick={handleCloseForm} color="inherit">Cancel</Button>
            <Button type="submit" variant="contained">{editingCategory ? 'Update' : 'Create'}</Button>
          </DialogActions>
        </form>
      </Dialog>

      <Dialog open={openDelete} onClose={handleCloseDelete}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent dividers>
          <Typography>Are you sure you want to delete <b>{categoryToDelete?.name}</b>? This action cannot be undone.</Typography>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={handleCloseDelete} color="inherit">Cancel</Button>
          <Button onClick={confirmDelete} color="error" variant="contained">Delete</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Categories;
