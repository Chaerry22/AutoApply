(function () {
  const FIELD_MAP = {
    firstName: ['first name', 'firstname', 'given name', 'f name', 'first name *', 'first_name', 'fname'],
    lastName: ['last name', 'lastname', 'surname', 'family name', 'l name', 'last name *', 'last_name', 'lname'],
    email: ['email', 'e-mail', 'email address', 'your email', 'work email', 'contact email', 'email *', 'email_address'],
    phone: ['phone', 'telephone', 'mobile', 'cell', 'phone number', 'phone *', 'telephone number', 'mobile number', 'Mobile Number'],
    phoneType: ['phone type', 'phone device type', 'home or mobile', 'mobile or home', 'type of phone', 'phone type *', 'is this a home or mobile', 'contact phone type', 'phone kind'],
    city: ['city', 'city *', 'town', 'locality'],
    state: ['state', 'state / province', 'state/province', 'state or province', 'province', 'region', 'state *', 'state province', 'state province region', 'state/province/region', 'us state', 'state of residence', 'residence state', 'mailing state', 'address state', 'location state', 'work state', 'home state', 'state_name', 'state (us)', 'geographic state', 'province/state', 'state or region', 'province or state', 'which state', 'select state'],
    zip: ['zip', 'zip code', 'postal code', 'postcode', 'zip *', 'postal', 'postal_code'],
    country: ['country', 'country *', 'country of residence', 'nationality'],
    linkedin: ['linkedin', 'linkedin url', 'linkedin profile', 'linkedin *', 'linkedin_url'],
    portfolio: ['portfolio', 'website', 'portfolio url', 'personal website', 'portfolio *', 'website url'],
    school: ['school', 'university', 'college', 'institution', 'school name', 'university name', 'college name', 'institution name', 'name of school', 'name of college', 'name of university', 'education', 'school *', 'academic institution', 'where did you study', 'school/university', 'college/university', 'institution *'],
    degree: ['degree', 'degree type', 'type of degree', 'education level', 'degree *', 'level of education', 'highest degree', 'degree earned', 'qualification', 'bachelor', 'master', 'phd', 'associate', 'education level', 'degree level'],
    discipline: ['major', 'discipline', 'field of study', 'concentration', 'major *', 'study', 'degree field', 'course of study', 'academic major', 'specialization', 'program', 'field of study *', 'major/concentration', 'area of study', 'subject', 'focus area'],
    educationStartDate: ['start date', 'education start', 'from', 'graduation start', 'date started', 'education start date', 'date started'],
    educationEndDate: ['end date', 'graduation date', 'to', 'graduation end', 'date ended', 'education end date', 'graduation year', 'date ended'],
    educationStartMonth: ['start month', 'from month', 'graduation month', 'month started', 'education start month', 'begin month', 'start month *'],
    educationStartYear: ['start year', 'from year', 'graduation year', 'year started', 'education start year', 'begin year', 'start year *', 'from year *'],
    educationEndMonth: ['end month', 'to month', 'graduation month', 'month ended', 'education end month', 'end month *'],
    educationEndYear: ['end year', 'to year', 'graduation year', 'year ended', 'education end year', 'end year *', 'to year *', 'graduation year *'],
    gpa: ['gpa', 'grade point average', 'gpa *', 'cumulative gpa'],
    authorizedToWork: ['authorized to work', 'work authorization', 'authorized to work in the us', 'legally authorized', 'work permit', 'eligibility to work', 'authorized to work *'],
    needSponsorship: ['sponsorship', 'require sponsorship', 'need sponsorship', 'visa sponsorship', 'will you require sponsorship', 'sponsorship now or in the future', 'need sponsorship *'],
    sex: ['sex', 'gender', 'sex / gender', 'gender identity', 'sex *', 'gender *'],
    veteran: ['veteran', 'veteran status', 'protected veteran', 'veteran *', 'military veteran', 'are you a veteran'],
    disability: ['disability', 'disability status', 'have a disability', 'disability *', 'voluntary self identification of disability'],
    hispanicLatino: ['hispanic', 'latino', 'hispanic or latino', 'hispanic/latino', 'latino *', 'hispanic *', 'are you hispanic', 'hispanic or latino origin', 'latino origin', 'hispanic latino', 'hispanic ethnicity', 'spanish hispanic latino'],
    race: ['race', 'race / ethnicity', 'ethnicity', 'race *', 'racial identification', 'what is your race', 'race and ethnicity', 'what is your ethnicity', 'ethnic background', 'racial identity', 'ethnicity *', 'race ethnicity', 'eeo race', 'race/ethnicity'],
    resumeSummary: ['resume', 'about', 'summary', 'cover letter', 'additional information', 'tell us about yourself', 'description', 'bio', 'introduction']
  };

  const EXPERIENCE_FIELD_MAP = {
    experienceCompany: ['company', 'company *', 'employer', 'company name', 'employer name', 'organization', 'current company', 'previous company', 'most recent employer', 'employer *'],
    experienceTitle: ['job title', 'job title *', 'enter job title', 'title', 'position', 'current title', 'position title', 'role', 'previous title'],
    experienceLocation: ['location', 'work location', 'job location', 'employment location', 'city', 'where did you work', 'work city', 'office location', 'location *', 'city state', 'work address'],
    experienceStartDate: ['from', 'from *', 'start date', 'employment start', 'work start', 'started', 'date started', 'from date', 'begin date', 'employment start date'],
    experienceEndDate: ['to', 'to *', 'end date', 'employment end', 'work end', 'ended', 'date ended', 'to date', 'end date *', 'present', 'currently work here'],
    experienceCurrentlyWorkHere: ['i currently work here', 'currently work here', 'i currently work here *', 'still work here', 'currently employed', 'still employed here', 'this is my current job'],
    experienceDescription: ['job description', 'description', 'responsibilities', 'duties', 'key responsibilities', 'role description', 'what did you do', 'job duties', 'experience description', 'summary of responsibilities', 'description of responsibilities']
  };

  const MONTH_NAMES = ['', 'january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
  const MONTH_ABBREV = ['', 'jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

  const STATE_ABBR = { alabama: 'AL', alaska: 'AK', arizona: 'AZ', arkansas: 'AR', california: 'CA', colorado: 'CO', connecticut: 'CT', delaware: 'DE', florida: 'FL', georgia: 'GA', hawaii: 'HI', idaho: 'ID', illinois: 'IL', indiana: 'IN', iowa: 'IA', kansas: 'KS', kentucky: 'KY', louisiana: 'LA', maine: 'ME', maryland: 'MD', massachusetts: 'MA', michigan: 'MI', minnesota: 'MN', mississippi: 'MS', missouri: 'MO', montana: 'MT', nebraska: 'NE', nevada: 'NV', 'new hampshire': 'NH', 'new jersey': 'NJ', 'new mexico': 'NM', 'new york': 'NY', 'north carolina': 'NC', 'north dakota': 'ND', ohio: 'OH', oklahoma: 'OK', oregon: 'OR', pennsylvania: 'PA', 'rhode island': 'RI', 'south carolina': 'SC', 'south dakota': 'SD', tennessee: 'TN', texas: 'TX', utah: 'UT', vermont: 'VT', virginia: 'VA', washington: 'WA', 'west virginia': 'WV', wisconsin: 'WI', wyoming: 'WY', 'district of columbia': 'DC' };
  const STATE_NAME = {};
  Object.keys(STATE_ABBR).forEach(k => { STATE_NAME[STATE_ABBR[k].toLowerCase()] = k; });

  function getStateValueVariants(val) {
    if (!val || typeof val !== 'string') return [val];
    const v = val.trim().toLowerCase();
    if (STATE_ABBR[v]) return [val, STATE_ABBR[v]];
    if (STATE_NAME[v]) return [val, STATE_NAME[v].replace(/\b\w/g, c => c.toUpperCase())];
    return [val];
  }

  function normalize(s) {
    if (typeof s !== 'string') return '';
    return s.toLowerCase().replace(/\s+/g, ' ').replace(/[*_]/g, ' ').trim();
  }

  function parseDateToMonthYear(dateStr) {
    if (!dateStr || typeof dateStr !== 'string') return { month: null, year: null };
    const s = dateStr.trim();
    const slash = s.match(/^(\d{1,2})[\/\-](\d{2,4})$/);
    if (slash) {
      const m = parseInt(slash[1], 10);
      const y = parseInt(slash[2], 10);
      const year = y < 100 ? (y < 50 ? 2000 + y : 1900 + y) : y;
      return { month: m >= 1 && m <= 12 ? String(m).padStart(2, '0') : null, year: String(year) };
    }
    const yearOnly = s.match(/^(\d{4})$/);
    if (yearOnly) return { month: null, year: yearOnly[1] };
    const reversed = s.match(/^(\d{2,4})[\/\-](\d{1,2})$/);
    if (reversed) {
      const y = parseInt(reversed[1], 10);
      const m = parseInt(reversed[2], 10);
      const year = y >= 1900 && y <= 2100 ? String(y) : (m >= 1 && m <= 12 ? String(y).length <= 2 ? (y < 50 ? 2000 + y : 1900 + y) : y : null);
      return { month: m >= 1 && m <= 12 ? String(m).padStart(2, '0') : null, year: year ? String(year) : null };
    }
    return { month: null, year: null };
  }

  function getMonthMatchValues(monthStr) {
    if (!monthStr) return [];
    const m = parseInt(monthStr.replace(/^0/, ''), 10);
    if (m < 1 || m > 12) return [monthStr.toLowerCase()];
    return [
      String(m).padStart(2, '0'),
      String(m),
      MONTH_NAMES[m],
      MONTH_ABBREV[m],
      MONTH_NAMES[m].substring(0, 3)
    ].filter(Boolean);
  }

  function getFieldSignals(el) {
    const signals = [];
    const tag = (el.tagName || '').toLowerCase();
    const type = (el.getAttribute('type') || '').toLowerCase();
    const name = el.getAttribute('name');
    const id = el.getAttribute('id');
    const placeholder = el.getAttribute('placeholder');
    const ariaLabel = el.getAttribute('aria-label');
    const title = el.getAttribute('title');

    if (name) signals.push(normalize(name));
    if (id) signals.push(normalize(id));
    if (placeholder) signals.push(normalize(placeholder));
    if (ariaLabel) signals.push(normalize(ariaLabel));
    if (title) signals.push(normalize(title));

    const labelEl = el.closest('label') || (el.id ? document.querySelector(`label[for="${el.id}"]`) : null);
    if (labelEl && labelEl.textContent) signals.push(normalize(labelEl.textContent));

    const parent = el.parentElement;
    if (parent) {
      const prev = parent.previousElementSibling;
      if (prev && prev.textContent) signals.push(normalize(prev.textContent));
    }

    let node = el.parentElement;
    for (let i = 0; i < 10 && node && node !== document.body; i++) {
      const legend = node.tagName && node.tagName.toLowerCase() === 'fieldset' ? node.querySelector('legend') : null;
      if (legend && legend.textContent) signals.push(normalize(legend.textContent));
      const heading = node.querySelector ? node.querySelector('h1, h2, h3, h4, h5, h6, [role="heading"]') : null;
      if (heading && heading.textContent) signals.push(normalize(heading.textContent));
      const aria = node.getAttribute && node.getAttribute('aria-label');
      if (aria) signals.push(normalize(aria));
      const cls = node.getAttribute && node.getAttribute('class');
      if (cls) signals.push(normalize(cls));
      const dataLabel = node.getAttribute && node.getAttribute('data-label');
      if (dataLabel) signals.push(normalize(dataLabel));
      node = node.parentElement;
    }

    if (tag === 'input' && type) signals.push(type);
    return signals;
  }

  function scoreMatch(signals, keywords) {
    const text = signals.join(' ');
    for (const kw of keywords) {
      if (text === kw) return 100;
      if (text.includes(kw)) return 50;
    }
    return 0;
  }

  function findBestElement(elements, profileKey) {
    const keywords = FIELD_MAP[profileKey];
    if (!keywords || !elements.length) return null;

    let best = null;
    let bestScore = 0;

    for (const el of elements) {
      if (el.disabled || el.readOnly) continue;
      const signals = getFieldSignals(el);
      const score = scoreMatch(signals, keywords);
      if (score > bestScore) {
        bestScore = score;
        best = el;
      }
    }
    return best;
  }

  function findAllMatchingElements(doc, experienceKey) {
    const keywords = EXPERIENCE_FIELD_MAP[experienceKey];
    if (!keywords) return [];
    const all = Array.from(doc.querySelectorAll('input:not([type="hidden"]):not([type="submit"]):not([type="button"]):not([type="reset"]), textarea, select'));
    const scored = all
      .filter(el => !el.disabled && !el.readOnly)
      .map(el => ({ el, score: scoreMatch(getFieldSignals(el), keywords) }))
      .filter(p => p.score > 0)
      .sort((a, b) => (a.el.compareDocumentPosition(b.el) & 2) ? 1 : -1);
    return scored.map(p => p.el);
  }

  const CHOICE_FIELDS = ['authorizedToWork', 'needSponsorship', 'phoneType', 'sex', 'veteran', 'disability', 'hispanicLatino', 'race'];

  function getFieldsetOrLabelText(el) {
    const fieldset = el.closest('fieldset');
    if (fieldset) {
      const legend = fieldset.querySelector('legend');
      if (legend && legend.textContent) return normalize(legend.textContent);
    }
    let node = el.parentElement;
    for (let i = 0; i < 5 && node; i++) {
      const label = node.querySelector('label');
      if (label && label.textContent) return normalize(label.textContent);
      if (node.getAttribute('role') === 'group' && node.getAttribute('aria-label')) return normalize(node.getAttribute('aria-label'));
      node = node.parentElement;
    }
    return '';
  }

  function setInputValue(el, value) {
    if (!value || !el) return false;
    const tag = (el.tagName || '').toLowerCase();
    const type = (el.getAttribute('type') || '').toLowerCase();

    if (el.getAttribute('contenteditable') === 'true') {
      el.textContent = value;
      el.dispatchEvent(new Event('input', { bubbles: true }));
      return true;
    }

    if (tag === 'select') {
      const options = Array.from(el.options);
      const val = value.toLowerCase().trim();
      const valStem = val.replace(/'s$/, '').split(/\s/)[0];
      const valNoApostrophe = val.replace(/'/g, '');

      const num = parseInt(val.replace(/^0/, ''), 10);
      const monthVals = (val.length <= 2 && num >= 1 && num <= 12) ? getMonthMatchValues(val) : null;

      for (const opt of options) {
        const optText = normalize(opt.text);
        const optVal = normalize(opt.value);
        let match = optText.includes(val) || optVal.includes(val) ||
          optText.includes(valNoApostrophe) || optVal.includes(valNoApostrophe) ||
          (valStem && (optText.includes(valStem) || optVal.includes(valStem)));

        if (!match && monthVals && monthVals.length) {
          match = monthVals.some(mv => optText.includes(mv) || optVal.includes(mv) || optText === mv || optVal === mv);
        }
        if (!match && val === 'no') {
          match = (optText.includes('not hispanic') || optText.includes('non hispanic') || optText.includes('non-hispanic') || optText === 'no' || optVal === 'no') && !optText.includes('yes');
        }
        if (match) {
          opt.selected = true;
          el.dispatchEvent(new Event('change', { bubbles: true }));
          return true;
        }
      }
      if (el.value !== undefined) {
        el.value = value;
        el.dispatchEvent(new Event('change', { bubbles: true }));
        return true;
      }
      return false;
    }

    if (type === 'radio' || type === 'checkbox') {
      const doc = el.ownerDocument;
      const group = doc.querySelectorAll(`input[type="${type}"][name="${el.name}"]`);
      const val = value.toLowerCase();
      for (const r of group) {
        const labelEl = r.closest('label') || doc.querySelector(`label[for="${r.id}"]`);
        const labelText = labelEl ? normalize(labelEl.textContent) : '';
        const rVal = normalize((r.value || ''));
        if (rVal.includes(val) || labelText.includes(val) || val.includes(rVal)) {
          r.checked = true;
          r.dispatchEvent(new Event('change', { bubbles: true }));
          r.dispatchEvent(new Event('click', { bubbles: true }));
          return true;
        }
      }
      return false;
    }

    el.focus();
    el.value = value;
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
    el.dispatchEvent(new Event('blur', { bubbles: true }));
    return true;
  }

  function findBestRadioGroup(doc, profileKey) {
    const keywords = FIELD_MAP[profileKey];
    if (!keywords) return null;
    const radios = Array.from(doc.querySelectorAll('input[type="radio"], input[type="checkbox"]'));
    const byName = new Map();
    for (const r of radios) {
      const name = r.getAttribute('name');
      if (!name) continue;
      if (!byName.has(name)) byName.set(name, []);
      byName.get(name).push(r);
    }
    let bestGroup = null;
    let bestScore = 0;
    for (const [, group] of byName) {
      const first = group[0];
      const signals = [getFieldSignals(first), getFieldsetOrLabelText(first)].join(' ');
      const score = scoreMatch([signals], keywords);
      if (score > bestScore) {
        bestScore = score;
        bestGroup = group;
      }
    }
    return bestScore > 0 ? bestGroup : null;
  }

  function fillForm(doc) {
    const profile = window.__jobAppFillerProfile || {};
    if (profile.educationStartDate && (!profile.educationStartMonth || !profile.educationStartYear)) {
      const start = parseDateToMonthYear(profile.educationStartDate);
      if (start.month) profile.educationStartMonth = profile.educationStartMonth || start.month;
      if (start.year) profile.educationStartYear = profile.educationStartYear || start.year;
    }
    if (profile.educationEndDate && (!profile.educationEndMonth || !profile.educationEndYear)) {
      const end = parseDateToMonthYear(profile.educationEndDate);
      if (end.month) profile.educationEndMonth = profile.educationEndMonth || end.month;
      if (end.year) profile.educationEndYear = profile.educationEndYear || end.year;
    }

    const allControls = doc.querySelectorAll('input:not([type="hidden"]):not([type="submit"]):not([type="button"]):not([type="reset"]), textarea, select');
    const filled = new Set();

    for (const key of Object.keys(FIELD_MAP)) {
      const value = profile[key];
      if (!value) continue;

      const el = findBestElement(Array.from(allControls), key);
      if (el && !filled.has(el)) {
        const valuesToTry = (key === 'state') ? getStateValueVariants(value) : [value];
        let didFill = false;
        for (const v of valuesToTry) {
          if (setInputValue(el, v)) {
            filled.add(el);
            didFill = true;
            break;
          }
        }
        if (didFill && (el.type === 'radio' || el.type === 'checkbox')) {
          const name = el.getAttribute('name');
          doc.querySelectorAll(`input[name="${name}"]`).forEach(r => filled.add(r));
        }
      }
    }

    for (const key of CHOICE_FIELDS) {
      const value = profile[key];
      if (!value) continue;
      const group = findBestRadioGroup(doc, key);
      if (group && !group.some(r => filled.has(r))) {
        const val = value.toLowerCase();
        for (const r of group) {
          const labelEl = r.closest('label') || doc.querySelector(`label[for="${r.id}"]`);
          const labelText = labelEl ? normalize(labelEl.textContent) : '';
          const rVal = normalize((r.value || ''));
          if (rVal.includes(val) || labelText.includes(val) || val.includes(rVal)) {
            r.checked = true;
            r.dispatchEvent(new Event('change', { bubbles: true }));
            r.dispatchEvent(new Event('click', { bubbles: true }));
            filled.add(r);
            group.forEach(x => filled.add(x));
            break;
          }
        }
      }
    }

    const experiences = profile.jobExperiences || [];
    if (experiences.length > 0) {
      const companyEls = findAllMatchingElements(doc, 'experienceCompany');
      const titleEls = findAllMatchingElements(doc, 'experienceTitle');
      const locationEls = findAllMatchingElements(doc, 'experienceLocation');
      const startEls = findAllMatchingElements(doc, 'experienceStartDate');
      const endEls = findAllMatchingElements(doc, 'experienceEndDate');
      const currentlyWorkEls = findAllMatchingElements(doc, 'experienceCurrentlyWorkHere');
      const descriptionEls = findAllMatchingElements(doc, 'experienceDescription');
      const maxN = Math.max(companyEls.length, titleEls.length, locationEls.length, startEls.length, endEls.length, currentlyWorkEls.length, descriptionEls.length, experiences.length);
      for (let i = 0; i < maxN && i < experiences.length; i++) {
        const exp = experiences[i];
        const endVal = (exp.isCurrent || (exp.endDate && /present|current|now/i.test(exp.endDate))) ? 'Present' : (exp.endDate || '');
        if (titleEls[i] && !filled.has(titleEls[i]) && exp.title && setInputValue(titleEls[i], exp.title)) filled.add(titleEls[i]);
        if (companyEls[i] && !filled.has(companyEls[i]) && exp.company && setInputValue(companyEls[i], exp.company)) filled.add(companyEls[i]);
        if (locationEls[i] && !filled.has(locationEls[i]) && exp.location && setInputValue(locationEls[i], exp.location)) filled.add(locationEls[i]);
        if (startEls[i] && !filled.has(startEls[i]) && exp.startDate && setInputValue(startEls[i], exp.startDate)) filled.add(startEls[i]);
        if (endEls[i] && !filled.has(endEls[i]) && endVal && setInputValue(endEls[i], endVal)) filled.add(endEls[i]);
        if (currentlyWorkEls[i] && !filled.has(currentlyWorkEls[i]) && exp.isCurrent && setInputValue(currentlyWorkEls[i], 'currently work here')) filled.add(currentlyWorkEls[i]);
        if (descriptionEls[i] && !filled.has(descriptionEls[i]) && exp.description && setInputValue(descriptionEls[i], exp.description)) filled.add(descriptionEls[i]);
      }
    }

    if (profile.resumeSummary) {
      const textareas = doc.querySelectorAll('textarea');
      for (const ta of textareas) {
        if (filled.has(ta)) continue;
        const signals = getFieldSignals(ta);
        if (scoreMatch(signals, FIELD_MAP.resumeSummary) > 0 && setInputValue(ta, profile.resumeSummary)) {
          filled.add(ta);
        }
      }
    }

    return filled.size;
  }

  const RESUME_FILE_KEYWORDS = ['resume', 'cv', 'curriculum vitae', 'upload resume', 'resume upload', 'attach resume', 'resume *', 'cover letter', 'attachment'];

  function isResumeFileInput(el) {
    if (!el || el.type !== 'file') return false;
    const signals = getFieldSignals(el).join(' ');
    return RESUME_FILE_KEYWORDS.some(kw => signals.includes(kw) || signals.includes(kw.replace(' *', '')));
  }

  function tryAttachResume(doc, resumeData, filled) {
    if (!resumeData || !resumeData.data || !resumeData.name) return 0;
    let attached = 0;
    try {
      const binary = atob(resumeData.data);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      const file = new File([bytes], resumeData.name, { type: resumeData.type || 'application/pdf' });
      const fileInputs = doc.querySelectorAll('input[type="file"]');
      for (const input of fileInputs) {
        if (filled.has(input) || !isResumeFileInput(input)) continue;
        const accept = (input.getAttribute('accept') || '').toLowerCase();
        if (accept && !accept.includes('pdf') && !accept.includes('*') && !accept.includes('document') && !accept.includes('.doc')) continue;
        try {
          const dt = new DataTransfer();
          dt.items.add(file);
          input.files = dt.files;
          input.dispatchEvent(new Event('input', { bubbles: true }));
          input.dispatchEvent(new Event('change', { bubbles: true }));
          filled.add(input);
          attached++;
        } catch (_) {}
      }
    } catch (_) {}
    return attached;
  }

  function isJobApplicationPage(doc) {
    const url = (doc.defaultView?.location?.href || '').toLowerCase();
    if (/\/apply\/?(\?|$)|application|job-apply|apply-to-job/.test(url)) return true;
    const fileInputs = doc.querySelectorAll('input[type="file"]');
    for (const el of fileInputs) {
      if (isResumeFileInput(el)) return true;
    }
    const inputs = doc.querySelectorAll('input:not([type="hidden"]), textarea');
    let score = 0;
    for (const el of inputs) {
      const signals = getFieldSignals(el).join(' ');
      if (/\bemail\b/.test(signals)) score++;
      if (/\bphone\b|telephone|mobile/.test(signals)) score++;
      if (/\bfirst\s*name\b|firstname/.test(signals)) score++;
      if (/\bresume\b|cv\b|upload/.test(signals)) score++;
    }
    return score >= 2;
  }

  function showFloatingButton(doc) {
    if (doc.getElementById('job-app-filler-float-btn')) return;
    const btn = doc.createElement('button');
    btn.id = 'job-app-filler-float-btn';
    btn.textContent = 'Fill with Job App Filler';
    btn.setAttribute('aria-label', 'Fill form with saved profile');
    Object.assign(btn.style, {
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      zIndex: '2147483647',
      padding: '10px 16px',
      fontSize: '14px',
      fontWeight: '600',
      color: '#fff',
      background: '#2563eb',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
      fontFamily: 'system-ui, sans-serif'
    });
    btn.addEventListener('click', () => {
      chrome.storage.sync.get(['profile'], (syncResult) => {
        chrome.storage.local.get(['resume'], (localResult) => {
          const profile = syncResult.profile || {};
          window.__jobAppFillerProfile = profile;
          const count = fillForm(doc);
          const resumeCount = tryAttachResume(doc, localResult.resume, new Set());
          if (count > 0 || resumeCount > 0) {
            btn.textContent = 'Filled ' + (count + resumeCount) + ' field(s)';
            btn.style.background = '#059669';
            setTimeout(() => { btn.textContent = 'Fill with Job App Filler'; btn.style.background = '#2563eb'; }, 2000);
          }
        });
      });
    });
    doc.body.appendChild(btn);
  }

  function init() {
    const doc = document;
    if (isJobApplicationPage(doc)) showFloatingButton(doc);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
    if (msg.action === 'showButton') {
      showFloatingButton(document);
      sendResponse({ ok: true });
      return true;
    }
    if (msg.action !== 'fillForm') {
      sendResponse({});
      return;
    }

    chrome.storage.sync.get(['profile'], (syncResult) => {
      chrome.storage.local.get(['resume'], (localResult) => {
        const profile = syncResult.profile || {};
        window.__jobAppFillerProfile = profile;
        const filled = new Set();
        const count = fillForm(document);
        const resumeCount = tryAttachResume(document, localResult.resume, filled);
        sendResponse({ filled: count + resumeCount, fieldsFilled: count, resumeAttached: resumeCount });
      });
    });

    return true;
  });
})();
