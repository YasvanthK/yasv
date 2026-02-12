// Register user
document.getElementById('registerForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    localStorage.setItem('user', JSON.stringify({ email, password }));
    alert('Registration successful!');
    window.location.href = 'index.html';
  });
  
  // Login user
  document.getElementById('loginForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.email === email && user.password === password) {
      alert('Login successful!');
      localStorage.setItem('loggedIn', 'true');
      window.location.href = 'dashboard.html';
    } else {
      alert('Invalid credentials!');
    }
  });
  
  // Logout function
  function logout() {
    localStorage.removeItem('loggedIn');
    window.location.href = 'index.html';
  }
  
  // Redirect guard
  if (window.location.pathname.includes('dashboard.html')) {
    if (!localStorage.getItem('loggedIn')) {
      window.location.href = 'index.html';
    }
  }
  
  // Dark mode toggle
  function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
  }
  