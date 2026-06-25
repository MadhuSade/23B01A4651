const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyM2IwMWE0NjUxQHN2ZWN3LmVkdS5pbiIsImV4cCI6MTc4MjM4MDE0NCwiaWF0IjoxNzgyMzc5MjQ0LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiNTAxZTYwYmMtNjlmYi00YjRkLTgxNmQtZDUyMjk1NmNlNjhkIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoibWFkaHVyaW1hIHNhZGUiLCJzdWIiOiIxZWJjODBkNi0wNjQyLTRhZmUtYjJiYy0yNzI1ZTI1OGM4NjAifSwiZW1haWwiOiIyM2IwMWE0NjUxQHN2ZWN3LmVkdS5pbiIsIm5hbWUiOiJtYWRodXJpbWEgc2FkZSIsInJvbGxObyI6IjIzYjAxYTQ2NTEiLCJhY2Nlc3NDb2RlIjoiYWhYanZwIiwiY2xpZW50SUQiOiIxZWJjODBkNi0wNjQyLTRhZmUtYjJiYy0yNzI1ZTI1OGM4NjAiLCJjbGllbnRTZWNyZXQiOiJNSnhKQ3JuUnFrbnZRZHNLIn0.n_s_Dop9N_6DRnqWQKxpHfwnbXT_YDCwceSeYuYw9Js";

const BASE_URL = "http://4.224.186.213/evaluation-service";

const PRIORITY_WEIGHT = { Placement: 3, Result: 2, Event: 1 };

fetch(`${BASE_URL}/notifications`, {
  headers: { Authorization: `Bearer ${TOKEN}` },
})
  .then((r) => r.json())
  .then((data) => {
    const notifications = data.notifications ?? [];
    const top10 = notifications
      .sort((a, b) => {
        const w = (PRIORITY_WEIGHT[b.Type] ?? 0) - (PRIORITY_WEIGHT[a.Type] ?? 0);
        if (w !== 0) return w;
        return new Date(b.Timestamp) - new Date(a.Timestamp);
      })
      .slice(0, 10);

    console.log("Top 10 Priority Notifications:");
    console.log("================================");
    top10.forEach((n, i) => {
      console.log(`${i + 1}. [${n.Type}] ${n.Message} - ${n.Timestamp}`);
    });
  })
  .catch(console.error);