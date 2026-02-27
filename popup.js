const PROFILE_KEYS = [
  'firstName', 'lastName', 'email', 'phone', 'phoneType',
  'city', 'state', 'zip', 'country',
  'linkedin', 'portfolio',
  'school', 'degree', 'discipline',
  'educationStartDate', 'educationEndDate',
  'educationStartMonth', 'educationStartYear', 'educationEndMonth', 'educationEndYear',
  'gpa',
  'authorizedToWork', 'needSponsorship',
  'sex', 'veteran', 'disability', 'hispanicLatino', 'race',
  'resumeSummary'
];

const inputs = {};
PROFILE_KEYS.forEach(key => {
  const el = document.getElementById(key);
  if (el) inputs[key] = el;
});

function showStatus(message, type = 'info') {
  const status = document.getElementById('status');
  status.textContent = message;
  status.className = 'status show ' + type;
}

function getExperienceFromItem(item) {
  return {
    company: (item.querySelector('[name="exp_company"]') || {}).value?.trim() || '',
    title: (item.querySelector('[name="exp_title"]') || {}).value?.trim() || '',
    location: (item.querySelector('[name="exp_location"]') || {}).value?.trim() || '',
    startDate: (item.querySelector('[name="exp_start"]') || {}).value?.trim() || '',
    endDate: (item.querySelector('[name="exp_end"]') || {}).value?.trim() || '',
    isCurrent: (item.querySelector('[name="exp_current"]') || {}).checked || false,
    description: (item.querySelector('[name="exp_description"]') || {}).value?.trim() || ''
  };
}

function buildExperienceItem(data, index) {
  const div = document.createElement('div');
  div.className = 'experience-item';
  div.dataset.index = index;
  div.innerHTML =
    '<div class="experience-item-header"><span class="section-title">Experience ' + (index + 1) + '</span><button type="button" class="btn-remove-experience" aria-label="Remove">Remove</button></div>' +
    '<label>Company</label><input type="text" name="exp_company" placeholder="Company name">' +
    '<label>Job title</label><input type="text" name="exp_title" placeholder="Job title">' +
    '<label>Location</label><input type="text" name="exp_location" placeholder="e.g. City, State or Remote">' +
    '<div class="row"><div><label>Start date</label><input type="text" name="exp_start" placeholder="e.g. 01/2020"></div><div><label>End date</label><input type="text" name="exp_end" placeholder="e.g. Present or 06/2023"></div></div>' +
    '<label style="display:flex;align-items:center;gap:6px;margin-top:4px;"><input type="checkbox" name="exp_current"> I currently work here</label>' +
    '<label>Job description</label><textarea name="exp_description" placeholder="Responsibilities, key achievements..."></textarea>';
  const company = div.querySelector('[name="exp_company"]');
  const title = div.querySelector('[name="exp_title"]');
  const location = div.querySelector('[name="exp_location"]');
  const start = div.querySelector('[name="exp_start"]');
  const end = div.querySelector('[name="exp_end"]');
  const current = div.querySelector('[name="exp_current"]');
  const description = div.querySelector('[name="exp_description"]');
  if (data) {
    if (data.company) company.value = data.company;
    if (data.title) title.value = data.title;
    if (data.location) location.value = data.location;
    if (data.startDate) start.value = data.startDate;
    if (data.endDate) end.value = data.endDate;
    if (data.isCurrent) current.checked = true;
    if (data.description) description.value = data.description;
  }
  div.querySelector('.btn-remove-experience').addEventListener('click', () => {
    div.remove();
    reindexExperiences();
  });
  return div;
}

function reindexExperiences() {
  document.querySelectorAll('#experienceList .experience-item').forEach((el, i) => {
    el.querySelector('.section-title').textContent = 'Experience ' + (i + 1);
    el.dataset.index = i;
  });
}

function addExperience(data) {
  const list = document.getElementById('experienceList');
  list.appendChild(buildExperienceItem(data || null, list.children.length));
}

function loadProfile() {
  chrome.storage.sync.get(['profile'], (result) => {
    const profile = result.profile || {};
    PROFILE_KEYS.forEach(key => {
      if (inputs[key] && profile[key] != null) {
        inputs[key].value = profile[key];
      }
    });
    const list = document.getElementById('experienceList');
    list.innerHTML = '';
    const experiences = profile.jobExperiences || [];
    if (experiences.length === 0) addExperience(null);
    else experiences.forEach(exp => addExperience(exp));
  });
}

function saveProfile() {
  const profile = {};
  PROFILE_KEYS.forEach(key => {
    if (inputs[key]) {
      const v = inputs[key].value;
      profile[key] = typeof v === 'string' ? v.trim() : v;
    }
  });
  const items = document.querySelectorAll('#experienceList .experience-item');
  const jobExperiences = [];
  items.forEach(item => jobExperiences.push(getExperienceFromItem(item)));
  profile.jobExperiences = jobExperiences.filter(exp => exp.company || exp.title);
  chrome.storage.sync.set({ profile }, () => {
    showStatus('Profile saved.', 'success');
    setTimeout(() => document.getElementById('status').classList.remove('show'), 2000);
  });
}

async function fillIn() {
  const fillBtn = document.getElementById('fill');
  fillBtn.disabled = true;
  showStatus('Filling…', 'info');

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.id) {
      showStatus('No active tab found.', 'error');
      return;
    }
    if (tab.url?.startsWith('chrome://') || tab.url?.startsWith('edge://') || tab.url?.startsWith('about:')) {
      showStatus('Cannot run on this page. Open a job application page first.', 'error');
      return;
    }

    await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ['content.js'] });
    const response = await chrome.tabs.sendMessage(tab.id, { action: 'fillForm' });

    if (response?.filled !== undefined) {
      let msg = response.filled > 0 ? `Filled ${response.filled} field(s).` : 'No matching fields found on this page.';
      if (response.resumeAttached > 0) msg = `Filled ${response.filled} field(s), attached resume to ${response.resumeAttached} upload.`;
      showStatus(msg, response.filled > 0 ? 'success' : 'info');
    } else {
      showStatus('Fill completed. Check the page.', 'success');
    }
  } catch (e) {
    showStatus('Error: ' + (e.message || 'Could not fill. Try refreshing the page and click Fill in again.'), 'error');
  } finally {
    fillBtn.disabled = false;
  }
}

async function injectAndShowButton() {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (tab?.id && tab.url && !tab.url.startsWith('chrome://') && !tab.url.startsWith('edge://') && !tab.url.startsWith('about:')) {
      await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ['content.js'] });
      await chrome.tabs.sendMessage(tab.id, { action: 'showButton' });
    }
  } catch (_) {}
}

function loadResumeStatus() {
  chrome.storage.local.get(['resume'], (result) => {
    const status = document.getElementById('resumeStatus');
    if (result.resume?.name) {
      status.textContent = 'Saved: ' + result.resume.name;
    } else {
      status.textContent = '';
    }
  });
}

document.getElementById('addExperience').addEventListener('click', () => addExperience(null));

document.getElementById('save').addEventListener('click', saveProfile);
document.getElementById('fill').addEventListener('click', fillIn);

document.getElementById('resumeFile').addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const base64 = btoa(String.fromCharCode.apply(null, new Uint8Array(reader.result)));
    chrome.storage.local.set({ resume: { name: file.name, type: file.type, data: base64 } }, () => {
      document.getElementById('resumeStatus').textContent = 'Saved: ' + file.name;
    });
  };
  reader.readAsArrayBuffer(file);
});

loadProfile();
loadResumeStatus();
injectAndShowButton();
