const testSignupLogin = async () => {
  try {
    const email = `test_${Date.now()}@test.com`;
    const password = 'testpassword';
    
    // 1. Signup
    const signupRes = await fetch('http://localhost:5000/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test User',
        email: email,
        password: password
      })
    });
    const signupData = await signupRes.json();
    console.log('Signup Status:', signupRes.status);
    
    // 2. Login
    const loginRes = await fetch('http://localhost:5000/api/users/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: email,
        password: password
      })
    });
    const loginData = await loginRes.json();
    if (loginRes.ok) {
      console.log('Login Success after signup');
    } else {
      console.log('Login Failed after signup:', loginData);
    }
  } catch (error) {
    console.log('Error:', error.message);
  }
};

testSignupLogin();
