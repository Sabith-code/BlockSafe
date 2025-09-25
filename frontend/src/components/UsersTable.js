import React, { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Avatar,
  Chip,
  IconButton,
  Tooltip,
  TextField,
  Box,
  TablePagination,
  Typography
} from '@mui/material';
import {
  Visibility,
  Email,
  Phone,
  VerifiedUser,
  Block
} from '@mui/icons-material';
import { format } from 'date-fns';

const UsersTable = ({ users, loading, onUserClick }) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');

  // Filter users based on search term
  const filteredUsers = users.filter(user =>
    user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.display_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.uid?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Paginate users
  const paginatedUsers = filteredUsers.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'N/A';
    try {
      return format(new Date(timestamp), 'MMM dd, yyyy HH:mm');
    } catch (error) {
      return 'Invalid date';
    }
  };

  const getStatusColor = (user) => {
    if (user.disabled) return 'error';
    if (user.email_verified) return 'success';
    return 'warning';
  };

  const getStatusText = (user) => {
    if (user.disabled) return 'Disabled';
    if (user.email_verified) return 'Verified';
    return 'Unverified';
  };

  if (loading) {
    return (
      <div className="loading-container">
        <Typography>Loading users...</Typography>
      </div>
    );
  }

  return (
    <div className="users-table-container">
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h5" component="h2">
          Users ({filteredUsers.length})
        </Typography>
        <TextField
          label="Search users"
          variant="outlined"
          size="small"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          sx={{ minWidth: 250 }}
        />
      </Box>

      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="users table">
          <TableHead>
            <TableRow>
              <TableCell>User</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Created</TableCell>
              <TableCell>Last Sign In</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedUsers.map((user) => (
              <TableRow
                key={user.uid}
                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Avatar
                      src={user.photo_url}
                      alt={user.display_name || user.email}
                      sx={{ mr: 2 }}
                    >
                      {(user.display_name || user.email || 'U')[0].toUpperCase()}
                    </Avatar>
                    <Box>
                      <Typography variant="body1" fontWeight="medium">
                        {user.display_name || 'No name'}
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        {user.uid}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Email sx={{ mr: 1, color: 'action.active', fontSize: 16 }} />
                    {user.email || 'No email'}
                  </Box>
                  {user.phone_number && (
                    <Box sx={{ display: 'flex', alignItems: 'center', mt: 0.5 }}>
                      <Phone sx={{ mr: 1, color: 'action.active', fontSize: 16 }} />
                      {user.phone_number}
                    </Box>
                  )}
                </TableCell>
                <TableCell>
                  <Chip
                    label={getStatusText(user)}
                    color={getStatusColor(user)}
                    size="small"
                    icon={
                      user.disabled ? (
                        <Block />
                      ) : user.email_verified ? (
                        <VerifiedUser />
                      ) : null
                    }
                  />
                </TableCell>
                <TableCell>{formatDate(user.creation_time)}</TableCell>
                <TableCell>{formatDate(user.last_sign_in)}</TableCell>
                <TableCell>
                  <Tooltip title="View Details">
                    <IconButton
                      size="small"
                      onClick={() => onUserClick && onUserClick(user)}
                    >
                      <Visibility />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        rowsPerPageOptions={[5, 10, 25, 50]}
        component="div"
        count={filteredUsers.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </div>
  );
};

export default UsersTable;