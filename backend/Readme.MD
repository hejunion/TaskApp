
Account: hejunion@gmail.com 

mongodb+srv://taskiter:<db_password>@cluster0.2dfhyh0.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0

curl -X  GET http://localhost:8000/api/tasks

curl -X POST http://localhost:8000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"My Task Title","description":"Details about the task"}'


  
curl -X PUT http://localhost:8000/api/tasks/6883c15a41841b0160d3e7c7 \
  -H "Content-Type: application/json" \
  -d '{"title":"Updated Task Title","description":"Updated description","completed":true}'


curl -X  GET http://localhost:8000/api/tasks \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4ODNkYzk1YTNlYzlhZWUzNDgyM2U0OCIsImlhdCI6MTc1MzU1MzYyNywiZXhwIjoxNzUzODEyODI3fQ.icxEwJ8yb0u6TkGkcwWVoqBMzeN2i0HqwihH1C_tkzE"


curl -X POST http://localhost:8000/api/security/register \
  -H "Content-Type: application/json" \
  -d '{"name":"testuser","email":"testuser@example.com","password":"yourpassword"}'

  curl -X POST http://localhost:8000/api/security/login \
  -H "Content-Type: application/json" \
  -d '{"email":"testuser@example.com","password":"yourpassword"}'

  curl -X POST http://localhost:8000/api/security/login \
  -H "Content-Type: application/json" \
  -d '{"email":"testuser@example.com","password":"bad"}'

  curl -X GET http://localhost:8000/api/security/me \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4ODNkYzk1YTNlYzlhZWUzNDgyM2U0OCIsImlhdCI6MTc1MzU1MzYyNywiZXhwIjoxNzUzODEyODI3fQ.icxEwJ8yb0u6TkGkcwWVoqBMzeN2i0HqwihH1C_tkzE"
