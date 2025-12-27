import React, { useState, useEffect } from 'react';
import { Container, Typography, Button, Box } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import UsersTable from '../components/UsersTable';
import UserModal from '../components/UserModal';
import type { User } from '../types/user';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchUsers } from '../store/slices/usersSlice';

const UsersListPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { currentPage } = useAppSelector((state) => state.users);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  useEffect(() => {
    if (!modalOpen) {
      dispatch(fetchUsers(currentPage));
    }
  }, [modalOpen, dispatch, currentPage]);

  const handleOpenModal = () => {
    setEditingUser(null);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingUser(null);
  };

  const handleEditUser = (user: User) => {
    setEditingUser(user);
    setModalOpen(true);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" component="h1">
          Список пользователей
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleOpenModal}
        >
          Добавить пользователя
        </Button>
      </Box>
      <UsersTable onEditUser={handleEditUser} />
      <UserModal
        open={modalOpen}
        onClose={handleCloseModal}
        user={editingUser}
      />
    </Container>
  );
};

export default UsersListPage;

