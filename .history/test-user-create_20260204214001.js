const data = {
  name: "Test User",
  email: "test@example.com",
  role: "member"
};

fetch('http://localhost:5000/api/users', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'x-api-key': 'your_secure_api_key_here'
  },
  body: JSON.stringify(data)
})
.then(response => response.json())
.then(data => console.log('Success:', JSON.stringify(data, null, 2)))
.catch(error => console.error('Error:', error));
