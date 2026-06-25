# Notification System Design
# Stage 1

## Approach

### Priority Inbox Design

Notifications are fetched from the API and sorted using a weighted priority system combined with recency.

### Priority Weights
- Placement: 3 (highest)
- Result: 2
- Event: 1 (lowest)

### Algorithm
1. Fetch all notifications from the API
2. Sort by priority weight (descending)
3. For same priority type, sort by Timestamp (most recent first)
4. Return top N notifications (default 10)

### Efficiency for New Notifications
As new notifications arrive, the same sorting logic applies. Since we always fetch fresh data and sort in memory, the top 10 updates dynamically without any database storage needed.