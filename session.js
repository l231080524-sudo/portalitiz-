const accountLabel = document.querySelector('[data-account-link] .login-label');

supabaseClient?.auth.onAuthStateChange((_event, session) => {
  accountLabel.textContent = session ? 'Mi cuenta' : 'Iniciar sesión';
});
