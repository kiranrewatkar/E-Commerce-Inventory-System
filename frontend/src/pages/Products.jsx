import React, { useState, useEffect, useCallback } from 'react';
import { 
  Box, Typography, Button, IconButton, Dialog, DialogTitle, 
  DialogContent, DialogActions, TextField, MenuItem, InputAdornment
} from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon, Search as SearchIcon, Visibility as ViewIcon } from '@mui/icons-material';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import axiosClient from '../api/axiosClient';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [totalElements, setTotalElements] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 });
  const [sortModel, setSortModel] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const [categories, setCategories] = useState([]);

  const [openForm, setOpenForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  
  const [openDelete, setOpenDelete] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);

  const [openView, setOpenView] = useState(false);
  const [viewProduct, setViewProduct] = useState(null);

  const { register, handleSubmit, reset, formState: { errors }, setValue } = useForm();

  const fetchCategories = async () => {
    try {
      const response = await axiosClient.get('/categories');
      setCategories(response.data);
    } catch (error) {
      toast.error('Failed to load categories');
    }
  };

  const fetchProducts = useCallback(async () => {
    setIsLoading(true);
    try {
      if (searchQuery) {
        const response = await axiosClient.get(`/products/search?name=${searchQuery}`);
        setProducts(response.data);
        setTotalElements(response.data.length);
      } else {
        let url = `/products?page=${paginationModel.page}&size=${paginationModel.pageSize}`;
        if (sortModel.length > 0) {
          url += `&sortBy=${sortModel[0].field}&direction=${sortModel[0].sort}`;
        } else {
          url += `&sortBy=id&direction=desc`;
        }
        const response = await axiosClient.get(url);
        setProducts(response.data.content);
        setTotalElements(response.data.totalElements);
      }
    } catch (error) {
      toast.error('Failed to load products');
    } finally {
      setIsLoading(false);
    }
  }, [paginationModel, sortModel, searchQuery]);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setPaginationModel({ page: 0, pageSize: 10 });
  };

  const handleOpenAdd = () => {
    reset({ name: '', description: '', sku: '', price: '', quantity: '', categoryId: '' });
    setEditingProduct(null);
    setOpenForm(true);
  };

  const handleOpenEdit = (product) => {
    setEditingProduct(product);
    setValue('name', product.name);
    setValue('description', product.description || '');
    setValue('sku', product.sku);
    setValue('price', product.price);
    setValue('quantity', product.quantity);
    setValue('categoryId', product.categoryId);
    setOpenForm(true);
  };

  const handleCloseForm = () => {
    setOpenForm(false);
    reset();
  };

  const onSubmitForm = async (data) => {
    try {
      if (editingProduct) {
        await axiosClient.put(`/products/${editingProduct.id}`, data);
        toast.success('Product updated successfully');
      } else {
        await axiosClient.post('/products', data);
        toast.success('Product created successfully');
      }
      handleCloseForm();
      fetchProducts();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Operation failed');
    }
  };

  const handleOpenDelete = (product) => {
    setProductToDelete(product);
    setOpenDelete(true);
  };

  const confirmDelete = async () => {
    try {
      await axiosClient.delete(`/products/${productToDelete.id}`);
      toast.success('Product deleted successfully');
      setOpenDelete(false);
      fetchProducts();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to delete product');
    }
  };

  const handleOpenView = (product) => {
    setViewProduct(product);
    setOpenView(true);
  };

  const columns = [
    { field: 'id', headerName: 'ID', width: 70 },
    { field: 'name', headerName: 'Name', flex: 1 },
    { field: 'sku', headerName: 'SKU', width: 130 },
    { field: 'price', headerName: 'Price ($)', type: 'number', width: 110 },
    { field: 'quantity', headerName: 'Qty', type: 'number', width: 90 },
    { 
      field: 'categoryId', 
      headerName: 'Category', 
      width: 150,
      valueGetter: (params) => {
        const cat = categories.find(c => c.id === params.row.categoryId);
        return cat ? cat.name : 'Unknown';
      }
    },
    {
      field: 'actions',
      headerName: 'Actions',
      sortable: false,
      width: 150,
      renderCell: (params) => (
        <Box>
          <IconButton size="small" color="info" onClick={() => handleOpenView(params.row)}>
            <ViewIcon fontSize="small" />
          </IconButton>
          <IconButton size="small" color="primary" onClick={() => handleOpenEdit(params.row)}>
            <EditIcon fontSize="small" />
          </IconButton>
          <IconButton size="small" color="error" onClick={() => handleOpenDelete(params.row)}>
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Box>
      )
    }
  ];

  return (
    <Box sx={{ height: '100%', width: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" fontWeight="bold">Products</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={handleOpenAdd}>
          Add Product
        </Button>
      </Box>

      <Box sx={{ mb: 3 }}>
        <TextField
          label="Search by name"
          variant="outlined"
          size="small"
          value={searchQuery}
          onChange={handleSearchChange}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
          sx={{ width: 300 }}
        />
      </Box>

      <Box sx={{ flexGrow: 1, bgcolor: 'background.paper', borderRadius: 1, boxShadow: 1, overflow: 'hidden' }}>
        <DataGrid
          rows={products}
          columns={columns}
          rowCount={totalElements}
          loading={isLoading}
          paginationModel={paginationModel}
          onPaginationModelChange={setPaginationModel}
          paginationMode={searchQuery ? "client" : "server"}
          sortModel={sortModel}
          onSortModelChange={setSortModel}
          sortingMode={searchQuery ? "client" : "server"}
          pageSizeOptions={[5, 10, 25, 50]}
          disableRowSelectionOnClick
          autoHeight={false}
          sx={{ height: 600 }}
        />
      </Box>

      {/* Add/Edit Dialog */}
      <Dialog open={openForm} onClose={handleCloseForm} fullWidth maxWidth="sm">
        <DialogTitle>{editingProduct ? 'Edit Product' : 'Add New Product'}</DialogTitle>
        <form onSubmit={handleSubmit(onSubmitForm)}>
          <DialogContent>
            <TextField margin="dense" label="Name" fullWidth {...register('name', { required: 'Required' })} error={!!errors.name} helperText={errors.name?.message} />
            <TextField margin="dense" label="SKU" fullWidth {...register('sku', { required: 'Required' })} error={!!errors.sku} helperText={errors.sku?.message} />
            <TextField margin="dense" label="Price" type="number" inputProps={{ step: "0.01" }} fullWidth {...register('price', { required: 'Required' })} error={!!errors.price} helperText={errors.price?.message} />
            <TextField margin="dense" label="Quantity" type="number" fullWidth {...register('quantity', { required: 'Required' })} error={!!errors.quantity} helperText={errors.quantity?.message} />
            
            <TextField 
              select 
              margin="dense" 
              label="Category" 
              fullWidth 
              defaultValue={editingProduct?.categoryId || ""}
              {...register('categoryId', { required: 'Required' })} 
              error={!!errors.categoryId} 
              helperText={errors.categoryId?.message}
            >
              {categories.map((cat) => (
                <MenuItem key={cat.id} value={cat.id}>{cat.name}</MenuItem>
              ))}
            </TextField>

            <TextField margin="dense" label="Description" multiline rows={3} fullWidth {...register('description')} sx={{ mt: 2 }} />
          </DialogContent>
          <DialogActions sx={{ p: 2, pt: 0 }}>
            <Button onClick={handleCloseForm} color="inherit">Cancel</Button>
            <Button type="submit" variant="contained">{editingProduct ? 'Update' : 'Create'}</Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog open={openDelete} onClose={() => setOpenDelete(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography>Delete product "{productToDelete?.name}"? This action is irreversible.</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDelete(false)} color="inherit">Cancel</Button>
          <Button onClick={confirmDelete} color="error" variant="contained">Delete</Button>
        </DialogActions>
      </Dialog>

      {/* View Dialog */}
      <Dialog open={openView} onClose={() => setOpenView(false)} fullWidth maxWidth="sm">
        <DialogTitle>Product Details</DialogTitle>
        <DialogContent dividers>
          {viewProduct && (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Typography><strong>ID:</strong> {viewProduct.id}</Typography>
              <Typography><strong>Name:</strong> {viewProduct.name}</Typography>
              <Typography><strong>SKU:</strong> {viewProduct.sku}</Typography>
              <Typography><strong>Price:</strong> ${viewProduct.price}</Typography>
              <Typography><strong>Quantity:</strong> {viewProduct.quantity}</Typography>
              <Typography>
                <strong>Category:</strong> {categories.find(c => c.id === viewProduct.categoryId)?.name || 'Unknown'}
              </Typography>
              <Typography><strong>Description:</strong> {viewProduct.description || 'N/A'}</Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenView(false)} variant="contained">Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Products;
