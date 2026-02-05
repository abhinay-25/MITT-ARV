const userId = '69836fbf3497952cf4a37c9f'; // Use the actual user ID from your database
const data = {
  title: "Test Website Design",
  description: "Create a responsive website",
  assignedTo: userId
  // Note: currentStage is NOT provided - it should default to 'Backlog'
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
.then(data => {
  console.log('Response:', JSON.stringify(data, null, 2));
  if (data.success) {
    console.log('\n✅ SUCCESS! Task created successfully!');
    console.log('Task ID:', data.data._id);
    console.log('Current Stage:', data.data.currentStage);
  } else {
    console.log('\n❌ ERROR:', data.message);
  }
})
.catch(error => console.error('❌ Network Error:', error));
