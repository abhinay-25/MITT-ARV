const userId = '69836fbf3497952cf4a37c9f';
const data = {
  title: "Implement Login Feature",
  description: "Create user authentication system",
  assignedTo: userId
};

fetch('http://localhost:5000/api/tasks', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'x-api-key': 'your_secure_api_key_here'
  },
  body: JSON.stringify(data)
})
.then(response => response.json())
.then(data => console.log('Task Created:', JSON.stringify(data, null, 2)))
.catch(error => console.error('Error:', error));
