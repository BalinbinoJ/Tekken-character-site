const API_URL = '/api/fighters';
const AUTH_URL = '/api/auth';
let currentUser = null;

async function requestJson(url, options) {
  const response = await fetch(url, options);
  const result = response.status === 204 ? null : await response.json();

  if (!response.ok) {
    throw new Error(result?.error || `Request failed (${response.status})`);
  }

  return result;
}

function makeFighterCard(fighter) {
  const card = document.createElement('article');
  card.className = 'fighter-card';

  const detailsLink = document.createElement('a');
  detailsLink.className = 'fighter-card-link';
  detailsLink.href = `/fighter.html?id=${encodeURIComponent(fighter.id)}`;

  const name = document.createElement('h3');
  name.textContent = fighter.name;
  const fightingStyle = document.createElement('p');
  fightingStyle.className = 'fighter-fighting-style';
  fightingStyle.textContent = `Fighting Style: ${fighter.fightingStyle}`;
  const country = document.createElement('p');
  country.className = 'fighter-country';
  country.textContent = `Country: ${fighter.country}`;
  detailsLink.append(name, fightingStyle, country);

  const footer = document.createElement('div');
  footer.className = 'fighter-card-footer';
  if (currentUser) {
    const deleteButton = document.createElement('button');
    deleteButton.className = 'text-button';
    deleteButton.type = 'button';
    deleteButton.textContent = 'Delete';
    deleteButton.setAttribute('aria-label', `Delete ${fighter.name}`);
    deleteButton.addEventListener('click', () => deleteFighter(fighter.id, fighter.name));
    footer.append(deleteButton);
  }

  card.append(detailsLink, footer);
  return card;
}

async function makeReview() {
  const form = document.querySelector('#create-fighter-form');
  if (!form) return;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const message = document.querySelector('#form-message');
    const fields = new FormData(form);
    const review = {
      fighter_id: fields.get('fighter_id').trim()
    };

    try {
      await requestJson('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(review)
      });
      form.reset();
      message.classList.remove('notice-error');
      message.textContent = 'Review added.';
    } catch (error) {
      message.textContent = `Could not add the review: ${error.message}`;
      message.classList.add('notice-error');
    }
  });
}

async function loadReviews() {
  //const list = document.querySelector('#review-list');
  const list = document.querySelector('#fighter-list');
  if (!list) return;

  try {
    const reviews = await requestJson('/api/reviews');
    list.replaceChildren();
    reviews.forEach((review) => {
      const reviewItem = document.createElement('p');
      reviewItem.textContent = `Fighter ID: ${review.fighter_id}`;
      list.append(reviewItem);
    });
  } catch (error) {
    console.error(`Could not load reviews: ${error.message}`);
  }
}

async function deleteReview(id) {
  if (!window.confirm(`Delete this review?`)) {
    return;
  }

  const message = document.querySelector('#review-form-message');
  try {
    await requestJson(`/api/reviews/${encodeURIComponent(id)}`, { method: 'DELETE' });
    await loadReviews();
    message.classList.remove('notice-error');
    message.textContent = 'Review deleted.';
  } catch (error) {
    message.textContent = `Could not delete the review: ${error.message}`;
    message.classList.add('notice-error');
  }
}

async function loadFighters() {
  const list = document.querySelector('#fighter-list');
  if (!list) return;

  const count = document.querySelector('#fighter-count');
  const message = document.querySelector('#gallery-message');

  try {
    const fighters = await requestJson(API_URL);
    list.replaceChildren();
    count.textContent = `${fighters.length} ${fighters.length === 1 ? 'fighter' : 'fighters'}`;

    if (fighters.length === 0) {
      message.textContent = 'Your roster is ready for its first fighter.';
      return;
    }

    message.textContent = '';
    fighters.forEach((fighter) => list.append(makeFighterCard(fighter)));
  } catch (error) {
    count.textContent = 'Unavailable';
    message.textContent = `Could not load your fighters: ${error.message}`;
    message.classList.add('notice-error');
  }
}

async function deleteFighter(id, name) {
  if (!window.confirm(`Delete "${name}" from the roster?`)) {
    return;
  }

  const message = document.querySelector('#gallery-message');
  try {
    await requestJson(`${API_URL}/${encodeURIComponent(id)}`, { method: 'DELETE' });
    await loadFighters();
    message.classList.remove('notice-error');
    message.textContent = `"${name}" was deleted.`;
  } catch (error) {
    message.textContent = `Could not delete the fighter: ${error.message}`;
    message.classList.add('notice-error');
  }
}

function setupCreateForm() {
  const form = document.querySelector('#create-fighter-form');
  if (!form) return;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const message = document.querySelector('#form-message');
    const fields = new FormData(form);
    const fighter = {
      name: fields.get('name').trim(),
      fightingStyle: fields.get('fightingStyle').trim(),
      country: fields.get('country').trim(),
      description: fields.get('description').trim()
    };

    try {
      await requestJson(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fighter)
      });
      form.reset();
      message.classList.remove('notice-error');
      message.textContent = 'Fighter added to your roster.';
      await loadFighters();
    } catch (error) {
      message.textContent = `Could not add the fighter: ${error.message}`;
      message.classList.add('notice-error');
    }
  });
}

function updateAuthUi() {
  const authPanel = document.querySelector('#auth-panel');
  const signedInPanel = document.querySelector('#signed-in-panel');
  const createFighterSection = document.querySelector('#create-fighter-section');
  const accountMessage = document.querySelector('#account-message');
  const detailDeleteButton = document.querySelector('#delete-fighter');

  if (authPanel) authPanel.hidden = Boolean(currentUser);
  if (signedInPanel) signedInPanel.hidden = !currentUser;
  if (createFighterSection) createFighterSection.hidden = !currentUser;
  if (detailDeleteButton) detailDeleteButton.hidden = !currentUser;
  if (currentUser && accountMessage) {
    accountMessage.textContent = `Logged in as ${currentUser.username}.`;
  }
}

async function initializeAuth() {
  const message = document.querySelector('#auth-message');
  try {
    const result = await requestJson(`${AUTH_URL}/me`);
    currentUser = result.user;
    if (message) {
      message.textContent = '';
      message.classList.remove('notice-error');
    }
  } catch (error) {
    currentUser = null;
    if (message) {
      message.textContent = `Could not check your login status: ${error.message}`;
      message.classList.add('notice-error');
    }
  }
  updateAuthUi();
}

function setupAuthForms() {
  for (const [formId, endpoint] of [['login-form', 'login'], ['signup-form', 'signup']]) {
    const form = document.querySelector(`#${formId}`);
    if (!form) continue;

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const message = document.querySelector('#auth-message');
      const fields = new FormData(form);
      try {
        await requestJson(`${AUTH_URL}/${endpoint}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            username: fields.get('username'),
            password: fields.get('password')
          })
        });
        form.reset();
        await initializeAuth();
        await loadFighters();
        message.classList.remove('notice-error');
        message.textContent = endpoint === 'signup' ? 'Your account was created.' : 'You are logged in.';
      } catch (error) {
        message.textContent = `Could not ${endpoint === 'signup' ? 'sign up' : 'log in'}: ${error.message}`;
        message.classList.add('notice-error');
      }
    });
  }

  const logoutButton = document.querySelector('#logout-button');
  if (logoutButton) {
    logoutButton.addEventListener('click', async () => {
      const message = document.querySelector('#auth-message');
      try {
        await requestJson(`${AUTH_URL}/logout`, { method: 'POST' });
        await initializeAuth();
        await loadFighters();
        message.textContent = 'You are logged out.';
      } catch (error) {
        message.textContent = `Could not log out: ${error.message}`;
        message.classList.add('notice-error');
      }
    });
  }
}

async function setupFighterDetails() {
  const form = document.querySelector('#edit-fighter-form');
  if (!form) return;

  const message = document.querySelector('#detail-message');
  const heading = document.querySelector('#detail-heading');
  const id = new URLSearchParams(window.location.search).get('id');
  if (!id) {
    heading.textContent = 'Fighter not found';
    message.textContent = 'Choose a fighter from your roster to see its details.';
    return;
  }

  const url = `${API_URL}/${encodeURIComponent(id)}`;
  let fighter;
  try {
    fighter = await requestJson(url);
  } catch (error) {
    heading.textContent = 'Could not load fighter';
    message.textContent = error.message;
    message.classList.add('notice-error');
    return;
  }

  document.title = `${fighter.name} | Fighter Roster`;
  heading.textContent = fighter.name;
  form.elements.name.value = fighter.name;
  form.elements.description.value = fighter.description;
  form.elements['fighting-style'].value = fighter.fightingStyle;
  form.elements.country.value = fighter.country;
  form.hidden = !currentUser;
  if (!currentUser) {
    message.textContent = 'Log in from the roster page to edit this fighter.';
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const fields = new FormData(form);
    const updatedFighter = {
      name: fields.get('name').trim(),
      description: fields.get('description').trim(),
      fightingStyle: fields.get('fighting-style').trim(),
      country: fields.get('country').trim()
    };

    try {
      fighter = await requestJson(url, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedFighter)
      });
      heading.textContent = fighter.name;
      document.title = `${fighter.name} | Fighter Roster`;
      message.classList.remove('notice-error');
      message.textContent = 'Your changes have been saved.';
    } catch (error) {
      message.textContent = `Could not save your changes: ${error.message}`;
      message.classList.add('notice-error');
    }
  });

  document.querySelector('#delete-fighter').addEventListener('click', async () => {
    if (!window.confirm(`Delete "${fighter.name}" from your roster?`)) {
      return;
    }

    try {
      await requestJson(url, { method: 'DELETE' });
      window.location.assign('/');
    } catch (error) {
      message.textContent = `Could not delete the fighter: ${error.message}`;
      message.classList.add('notice-error');
    }
  });
}

async function startApp() {
  await initializeAuth();
  setupAuthForms();
  setupCreateForm();
  await loadFighters();
  await setupFighterDetails();
  await loadReviews();
}

startApp();
