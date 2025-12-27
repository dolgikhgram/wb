import React, { useEffect, useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Alert,
} from '@mui/material';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { createUser, updateUser, clearError, fetchUsers } from '../store/slices/usersSlice';
import type { User, UserFormData } from '../types/user';

interface UserModalProps {
  open: boolean;
  onClose: () => void;
  user?: User | null;
}

const UserModal: React.FC<UserModalProps> = ({ open, onClose, user }) => {
  const dispatch = useAppDispatch();
  const { loading, error, currentPage } = useAppSelector((state) => state.users);

  const [formData, setFormData] = useState<UserFormData>({
    name: '',
    email: '',
    phone: '',
    avatar: '',
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name,
        email: user.email,
        phone: user.phone,
        avatar: user.avatar || '',
      });
    } else {
      setFormData({
        name: '',
        email: '',
        phone: '',
        avatar: '',
      });
    }
    if (error) {
      dispatch(clearError());
    }
  }, [user, open, dispatch, error]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.phone) {
      return;
    }

    try {
      if (user) {
        await dispatch(updateUser({ id: user.id, userData: formData })).unwrap();
      } else {
        await dispatch(createUser(formData)).unwrap();
      }
      await dispatch(fetchUsers(currentPage)).unwrap();
      onClose();
    } catch (err) {
      console.error('Ошибка сохранения:', err);
    }
  };

  const handleClose = () => {
    dispatch(clearError());
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>{user ? 'Редактировать пользователя' : 'Создать пользователя'}</DialogTitle>
      <DialogContent>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
          <TextField
            label="Имя"
            name="name"
            value={formData.name}
            onChange={handleChange}
            fullWidth
            required
          />
          <TextField
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            fullWidth
            required
          />
          <TextField
            label="Телефон"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            fullWidth
            required
          />
          <TextField
            label="Аватар (URL)"
            name="avatar"
            value={formData.avatar}
            onChange={handleChange}
            fullWidth
          />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Отмена</Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={loading || !formData.name || !formData.email || !formData.phone}
        >
          {loading ? 'Сохранение...' : user ? 'Сохранить' : 'Создать'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default UserModal;

