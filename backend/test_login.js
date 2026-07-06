const testLogin = async () => {
  try {
    const res = await fetch('http://localhost:5000/api/users/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'john@example.com',
        password: 'password123'
      })
    });
    const data = await res.json();
    if (res.ok) {
      console.log('Login Success:', data.email);
    } else {
      console.log('Login Failed:', data);
    }
  } catch (error) {
    console.log('Error:', error.message);
  }
};

testLogin();
