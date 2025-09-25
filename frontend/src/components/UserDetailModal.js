import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Avatar,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon
} from '@mui/material';
import {
  Email,
  Phone,
  VerifiedUser,
  Block,
  AccessTime,
  PersonAdd,
  Security
} from '@mui/icons-material';
import { format } from 'date-fns';

const UserDetailModal = ({ user, open, onClose }) => {
  if (!user) return null;

  const formatDate = (timestamp) => {
    if (!timestamp) return 'N/A';
    try {
      return format(new Date(timestamp), 'MMM dd, yyyy HH:mm:ss');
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

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Avatar
            src={user.photo_url}
            alt={user.display_name || user.email}
            sx={{ mr: 2, width: 56, height: 56 }}
          >
            {(user.display_name || user.email || 'U')[0].toUpperCase()}
          </Avatar>
          <Box>
            <Typography variant="h6">
              {user.display_name || 'No Display Name'}
            </Typography>
            <Typography variant="body2" color="textSecondary">
              User ID: {user.uid}
            </Typography>
          </Box>
        </Box>
      </DialogTitle>
      
      <DialogContent>
        <Box sx={{ mb: 3 }}>
          <Chip
            label={getStatusText(user)}
            color={getStatusColor(user)}
            icon={
              user.disabled ? (
                <Block />
              ) : user.email_verified ? (
                <VerifiedUser />
              ) : null
            }
          />
        </Box>

        <Typography variant="h6" gutterBottom>
          Contact Information
        </Typography>
        <List dense>
          <ListItem>
            <ListItemIcon>
              <Email />
            </ListItemIcon>
            <ListItemText
              primary="Email"
              secondary={user.email || 'No email provided'}
            />
          </ListItem>
          {user.phone_number && (
            <ListItem>
              <ListItemIcon>
                <Phone />
              </ListItemIcon>
              <ListItemText
                primary="Phone Number"
                secondary={user.phone_number}
              />
            </ListItem>
          )}
        </List>

        <Divider sx={{ my: 2 }} />

        <Typography variant="h6" gutterBottom>
          Account Information
        </Typography>
        <List dense>
          <ListItem>
            <ListItemIcon>
              <PersonAdd />
            </ListItemIcon>
            <ListItemText
              primary="Account Created"
              secondary={formatDate(user.creation_time)}
            />
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <AccessTime />
            </ListItemIcon>
            <ListItemText
              primary="Last Sign In"
              secondary={formatDate(user.last_sign_in)}
            />
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <VerifiedUser />
            </ListItemIcon>
            <ListItemText
              primary="Email Verified"
              secondary={user.email_verified ? 'Yes' : 'No'}
            />
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <Block />
            </ListItemIcon>
            <ListItemText
              primary="Account Status"
              secondary={user.disabled ? 'Disabled' : 'Active'}
            />
          </ListItem>
        </List>

        {user.provider_data && user.provider_data.length > 0 && (
          <>
            <Divider sx={{ my: 2 }} />
            <Typography variant="h6" gutterBottom>
              Authentication Providers
            </Typography>
            <List dense>
              {user.provider_data.map((provider, index) => (
                <ListItem key={index}>
                  <ListItemIcon>
                    <Security />
                  </ListItemIcon>
                  <ListItemText
                    primary={provider.provider_id}
                    secondary={`Provider UID: ${provider.uid}`}
                  />
                </ListItem>
              ))}
            </List>
          </>
        )}
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} color="primary">
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default UserDetailModal;