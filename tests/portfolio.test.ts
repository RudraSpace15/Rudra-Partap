import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  INTRO_STORAGE_KEY,
  INTRO_SKIP_ONCE_KEY,
  SFX_STORAGE_KEY,
  INTRO_ROLE_TEXT,
  OWNER_NAME,
  OWNER_EMAIL,
  OWNER_PHONE,
  PROJECTS,
  CERTIFICATIONS,
  MESSAGE_MAX_LENGTH,
  isHomePathname,
  shouldPlayIntro,
  computeScrambleFrame,
  validateContactForm,
  buildMailtoHref,
  formatCopyableMessage,
  getSoundProfile,
  classifySoundTarget,
  getNextTypingState,
  computeCardTilt,
  computeScrollProgress,
  shouldShowBackToTop,
  matchesFilter,
  getCopyrightYear,
} from '../script.js';

test('owner identity and contact constants match specifications', () => {
  assert.equal(OWNER_NAME, 'Rudra Partap');
  assert.equal(INTRO_STORAGE_KEY, 'rp_intro_seen_v1');
  assert.equal(INTRO_SKIP_ONCE_KEY, 'rp_intro_skip_once_v1');
  assert.equal(
    INTRO_ROLE_TEXT,
    'Data Science Enthusiast | Python Developer | AI/ML Explorer'
  );
  assert.equal(OWNER_EMAIL, 'rudrapartaap37@gmail.com');
  assert.equal(OWNER_PHONE, '8837853243');
});

test('projects list contains FitCoach as project 1 and preserves StayEase GitHub URL', () => {
  assert.deepEqual(Object.keys(PROJECTS), ['fitcoach', 'messmate', 'stayease']);
  assert.equal(PROJECTS.fitcoach.title, 'FitCoach – Fitness Coaching App');
  assert.equal(
    PROJECTS.fitcoach.githubUrl,
    'https://github.com/RudraSpace15/FitCoach-React'
  );
  assert.equal(fs.existsSync('assets/fitcoach.png'), true);
  assert.equal(fs.existsSync('assets/fitcoach.webp'), true);
  assert.equal(PROJECTS.messmate.title, 'MessMate – Real-Time Crowd Monitoring');
  assert.equal(PROJECTS.stayease.title, 'StayEase – Hotel Booking Website');
  assert.equal(
    PROJECTS.stayease.githubUrl,
    'https://github.com/RudraSpace15/StayEase-Hotel-Room-booking-Management-System'
  );
});

test('certifications contain the exact 7 verified credentials with existing image assets', () => {
  assert.equal(CERTIFICATIONS.length, 7);
  assert.deepEqual(
    CERTIFICATIONS.map((c) => c.file),
    [
      './assets/certificates/acmegrade-training.png',
      './assets/certificates/acmegrade-internship.png',
      './assets/certificates/infosys-pyspark.png',
      './assets/certificates/infosys-machine-learning.png',
      './assets/certificates/infosys-iot.png',
      './assets/certificates/infosys-data-science.png',
      './assets/certificates/be10x-ai-workshop.png',
    ]
  );

  for (const cert of CERTIFICATIONS) {
    const localPath = cert.file.replace(/^\.\//, '');
    assert.equal(fs.existsSync(localPath), true, `Missing certificate image: ${localPath}`);
  }

  assert.equal(CERTIFICATIONS[0].date, '7 July 2026 – 7 August 2026');
  assert.equal(CERTIFICATIONS[1].date, '7 July 2026 – 7 September 2026');

  const serialized = JSON.stringify(CERTIFICATIONS).toLowerCase();
  assert.equal(serialized.includes('npt' + 'el'), false);
  assert.equal(serialized.includes('pra' + 'tap'), false);
});

test('shouldPlayIntro plays on visit/reload, skips one-shot internal nav and back_forward, and honors explicit replay/skip', () => {
  assert.equal(shouldPlayIntro({ search: '', skipOnce: false, navType: 'navigate', reducedMotion: false }), true);
  assert.equal(shouldPlayIntro({ search: '', skipOnce: false, navType: 'reload', reducedMotion: false }), true);
  assert.equal(shouldPlayIntro({ search: '', skipOnce: true, navType: 'navigate', reducedMotion: false }), false);
  assert.equal(shouldPlayIntro({ search: '', skipOnce: false, navType: 'back_forward', reducedMotion: false }), false);
  assert.equal(shouldPlayIntro({ search: '?intro=1', skipOnce: true, navType: 'navigate', reducedMotion: false }), true);
  assert.equal(shouldPlayIntro({ search: '?intro=1', skipOnce: false, navType: 'navigate', reducedMotion: true }), true);
  assert.equal(shouldPlayIntro({ search: '?skip-intro=1', skipOnce: false, navType: 'navigate', reducedMotion: false }), false);
  assert.equal(shouldPlayIntro({ search: '?autostart=1', skipOnce: false, navType: 'navigate', reducedMotion: false }), false);
  assert.equal(shouldPlayIntro({ search: '', skipOnce: false, navType: 'navigate', reducedMotion: true }), false);

  assert.equal(isHomePathname('/'), true);
  assert.equal(isHomePathname('/index.html'), true);
  assert.equal(isHomePathname('/portfolio/'), true);
  assert.equal(isHomePathname('/portfolio/index.html'), true);
  assert.equal(isHomePathname('/certifications.html'), false);
  assert.equal(isHomePathname('/about.html'), false);
});

test('validateContactForm rejects empty or invalid inputs and accepts valid submissions', () => {
  const empty = validateContactForm({ name: '', email: '', subject: '', message: '' });
  assert.equal(empty.valid, false);
  assert.equal(Object.keys(empty.errors).length, 4);

  const badEmail = validateContactForm({
    name: 'Aarav Sharma',
    email: 'not-an-email',
    subject: 'Internship Inquiry',
    message: 'Hi Rudra, would love to discuss a data science internship role.',
  });
  assert.equal(badEmail.valid, false);
  assert.ok(badEmail.errors.email);

  const tooLong = validateContactForm({
    name: 'Aarav Sharma',
    email: 'aarav@example.com',
    subject: 'Hello there',
    message: 'x'.repeat(MESSAGE_MAX_LENGTH + 1),
  });
  assert.equal(tooLong.valid, false);
  assert.ok(tooLong.errors.message);

  const valid = validateContactForm({
    name: '  Aarav Sharma ',
    email: ' aarav@example.com ',
    subject: ' Internship ',
    message: ' Looking forward to connecting about Python and analytics. ',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
  assert.equal(valid.values.name, 'Aarav Sharma');
});

test('buildMailtoHref and formatCopyableMessage include recipient, Rudra Partap greeting, and sender', () => {
  const values = {
    name: 'Priya Verma',
    email: 'priya@company.com',
    subject: 'Data Science Project',
    message: 'Interested in reviewing your portfolio work.',
  };
  const href = buildMailtoHref(values);
  assert.ok(href.startsWith(`mailto:${OWNER_EMAIL}?subject=`));
  assert.ok(decodeURIComponent(href).includes('Hi Rudra Partap,'));
  assert.ok(decodeURIComponent(href).includes('[Portfolio] Data Science Project'));
  assert.ok(decodeURIComponent(href).includes('priya@company.com'));

  const draft = formatCopyableMessage(values);
  assert.ok(draft.includes(`To: ${OWNER_EMAIL}`));
  assert.ok(draft.includes('From: Priya Verma <priya@company.com>'));
});

test('getNextTypingState advances typing, pauses, deletes, and cycles cleanly', () => {
  const titles = ['Python', 'AI'];
  let state = { titleIndex: 0, charIndex: 0, isDeleting: false, text: '', delay: 0 };

  for (let i = 0; i < 6; i += 1) {
    state = getNextTypingState(state, titles);
  }
  assert.equal(state.text, 'Python');
  assert.equal(state.isDeleting, true);
  assert.equal(state.delay, 2100);

  for (let i = 0; i < 6; i += 1) {
    state = getNextTypingState(state, titles);
  }
  assert.equal(state.text, '');
  assert.equal(state.isDeleting, false);
  assert.equal(state.titleIndex, 1);
});

test('computeCardTilt, computeScrollProgress, shouldShowBackToTop, matchesFilter, and getCopyrightYear behave predictably', () => {
  const rect = { left: 100, top: 200, width: 200, height: 100 };
  assert.deepEqual(
    computeCardTilt({ clientX: 200, clientY: 250, rect, maxTilt: 5 }),
    { rotateX: 0, rotateY: 0, spotX: 50, spotY: 50 }
  );
  assert.deepEqual(
    computeCardTilt({ clientX: 999, clientY: -50, rect, maxTilt: 5 }),
    { rotateX: 5, rotateY: 5, spotX: 100, spotY: 0 }
  );

  assert.equal(computeScrollProgress(0, 2000, 1000), 0);
  assert.equal(computeScrollProgress(500, 2000, 1000), 0.5);
  assert.equal(computeScrollProgress(9999, 2000, 1000), 1);

  assert.equal(shouldShowBackToTop(419), false);
  assert.equal(shouldShowBackToTop(420), true);

  assert.equal(matchesFilter('acmegrade', 'all'), true);
  assert.equal(matchesFilter('acmegrade', 'acmegrade'), true);
  assert.equal(matchesFilter('infosys', 'acmegrade'), false);

  assert.equal(getCopyrightYear(new Date('2024-01-01')), 2026);
  assert.equal(getCopyrightYear(new Date('2027-06-15')), 2027);
});

test('computeScrambleFrame preserves spaces, decodes deterministically, and locks to exact text', () => {
  const start = computeScrambleFrame('RUDRA PARTAP', 0, 1);
  assert.equal(start.length, 'RUDRA PARTAP'.length);
  assert.equal(start[5], ' ');
  assert.equal(start, computeScrambleFrame('RUDRA PARTAP', 0, 1));

  const mid = computeScrambleFrame('RUDRA PARTAP', 0.5, 4);
  assert.equal(mid.slice(0, 6), 'RUDRA ');

  assert.equal(computeScrambleFrame('RUDRA PARTAP', 1, 9), 'RUDRA PARTAP');
  assert.equal(computeScrambleFrame('RUDRA PARTAP', 1.5, 9), 'RUDRA PARTAP');
});

test('touch sound classifier and profiles map every interaction cleanly', () => {
  assert.equal(SFX_STORAGE_KEY, 'rp_sound_sfx_v1');
  assert.equal(classifySoundTarget({ tagName: 'BUTTON', className: 'btn btn-primary' }), 'primary');
  assert.equal(classifySoundTarget({ tagName: 'BUTTON', hasDataOpen: true }), 'primary');
  assert.equal(classifySoundTarget({ tagName: 'BUTTON', hasDataFilter: true }), 'filter');
  assert.equal(classifySoundTarget({ tagName: 'BUTTON', hasDataClose: true }), 'close');
  assert.equal(classifySoundTarget({ tagName: 'BUTTON', hasDataToggle: true }), 'toggle');
  assert.equal(classifySoundTarget({ tagName: 'A', isHref: true }), 'nav');
  assert.equal(classifySoundTarget({ tagName: 'INPUT', isInput: true }), 'input');
  assert.equal(classifySoundTarget({ tagName: 'DIV' }), 'tap');

  for (const kind of ['primary', 'nav', 'filter', 'toggle', 'close', 'input', 'hover', 'tap']) {
    const profile = getSoundProfile(kind);
    assert.ok(profile.freq > 0);
    assert.ok(profile.duration > 0);
    assert.ok(profile.gain > 0 && profile.gain < 0.2);
  }
  assert.deepEqual(getSoundProfile('unknown'), getSoundProfile('tap'));
});
