const BASE_URL = "http://4.224.186.213/evaluation-service";
const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyM2IwMWE0NjUxQHN2ZWN3LmVkdS5pbiIsImV4cCI6MTc4MjM3ODgzMSwiaWF0IjoxNzgyMzc3OTMxLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiNmUyOWJjNjktN2I0OS00YzAzLThmMDItYTVjMjM1YjJjYzM5IiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoibWFkaHVyaW1hIHNhZGUiLCJzdWIiOiIxZWJjODBkNi0wNjQyLTRhZmUtYjJiYy0yNzI1ZTI1OGM4NjAifSwiZW1haWwiOiIyM2IwMWE0NjUxQHN2ZWN3LmVkdS5pbiIsIm5hbWUiOiJtYWRodXJpbWEgc2FkZSIsInJvbGxObyI6IjIzYjAxYTQ2NTEiLCJhY2Nlc3NDb2RlIjoiYWhYanZwIiwiY2xpZW50SUQiOiIxZWJjODBkNi0wNjQyLTRhZmUtYjJiYy0yNzI1ZTI1OGM4NjAiLCJjbGllbnRTZWNyZXQiOiJNSnhKQ3JuUnFrbnZRZHNLIn0.R26umlgMw0CwIo4qsb-Lv_h7Y-txt0x3XZx9z_Qqfr4";

export async function fetchNotifications(params = {}) {
  const query = new URLSearchParams();
  if (params.limit) query.append("limit", params.limit);
  if (params.page) query.append("page", params.page);
  if (params.notification_type) query.append("notification_type", params.notification_type);

  const url = `${BASE_URL}/notifications${query.toString() ? "?" + query.toString() : ""}`;

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${TOKEN}`,
    },
  });

  if (!response.ok) throw new Error("Failed to fetch notifications");
  return response.json();
}