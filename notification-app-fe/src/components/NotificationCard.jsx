import { Box, Chip, Paper, Typography } from "@mui/material";

const typeColors = {
  Placement: "success",
  Result: "warning",
  Event: "info",
};

export function NotificationCard({ notification, isRead, onClick }) {
  return (
    <Paper
      elevation={isRead ? 1 : 3}
      onClick={() => onClick(notification.ID)}
      sx={{
        p: 2,
        cursor: "pointer",
        borderLeft: isRead ? "4px solid #ccc" : "4px solid #1976d2",
        backgroundColor: isRead ? "#f9f9f9" : "#fff",
      }}
    >
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Typography fontWeight={isRead ? 400 : 700} fontSize={15}>
          {notification.Message}
        </Typography>
        <Chip
          label={notification.Type}
          color={typeColors[notification.Type] || "default"}
          size="small"
        />
      </Box>
      <Typography variant="caption" color="text.secondary" mt={0.5}>
        {new Date(notification.Timestamp).toLocaleString()}
      </Typography>
    </Paper>
  );
}