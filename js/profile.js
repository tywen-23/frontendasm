document.addEventListener('DOMContentLoaded', () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const avatarDiv = document.getElementById('profile-avatar');
  const usernameP = document.getElementById('profile-username');
  const loginLogoutBtn = document.getElementById('login-logout-btn');
  const toggleAvatarBtn = document.getElementById('toggle-avatar-btn');
  const toggleUsernameBtn = document.getElementById('toggle-username-btn');

  // Load user data
  if (user) {
    usernameP.textContent = user.username;
    if (user.avatar) {
      avatarDiv.innerHTML = `<img src="${user.avatar}" class="w-full h-full rounded-full object-cover">`;
    } else {
      avatarDiv.textContent = user.username.charAt(0).toUpperCase();
    }
    loginLogoutBtn.textContent = "Log Out";
  } else {
    usernameP.textContent = "Guest";
    avatarDiv.textContent = "G";
    loginLogoutBtn.textContent = "Log In";
  }

  // Avatar button
  if (toggleAvatarBtn) {
    toggleAvatarBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeAllPopovers();
      togglePopover('avatar-popover');
    });
  }

  // Username button
  if (toggleUsernameBtn) {
    toggleUsernameBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeAllPopovers();
      togglePopover('username-popover');
    });
  }

  // Close popovers if clicking outside
  document.addEventListener('click', () => {
    closeAllPopovers();
  });
});

// Toggle helper
function togglePopover(id) {
  const popover = document.getElementById(id);
  popover?.classList.toggle("hidden");
}

// Close all
function closeAllPopovers() {
  document.querySelectorAll('[id$="-popover"]').forEach(pop => pop.classList.add("hidden"));
}

// Username update
function saveUsername() {
  const newUsername = document.getElementById('edit-username').value.trim();
  if (!newUsername) return;

  let user = JSON.parse(localStorage.getItem('user')) || {};
  user.username = newUsername;
  localStorage.setItem('user', JSON.stringify(user));

  document.getElementById('profile-username').textContent = newUsername;
  
  if (!user.avatar) {
    document.getElementById('profile-avatar').textContent = newUsername.charAt(0).toUpperCase();
  }

  closeAllPopovers();
}

// Avatar update
function saveAvatar() {
  const file = document.getElementById('edit-avatar').files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    let user = JSON.parse(localStorage.getItem('user')) || {};
    user.avatar = e.target.result;
    localStorage.setItem('user', JSON.stringify(user));

    document.getElementById('profile-avatar').innerHTML =
      `<img src="${e.target.result}" class="w-full h-full rounded-full object-cover">`;

    closeAllPopovers();
  };
  reader.readAsDataURL(file);
}

// Auth button
function handleAuthAction() {
  const user = JSON.parse(localStorage.getItem('user'));
  if (user) {
    localStorage.removeItem('user');
    window.location.reload();
  } else {
    window.location.href = "login/login.html"; // adjust if path differs
  }
}
