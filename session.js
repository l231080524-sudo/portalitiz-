const accountLink = document.querySelector('[data-account-link]');

supabaseClient?.auth.onAuthStateChange((_event, session) => {
  if (!accountLink) return;
  accountLink.href = session ? 'cuenta.html' : 'login.html';
  accountLink.querySelector('.login-label').textContent = session ? 'Mi cuenta' : 'Iniciar sesión';
});
