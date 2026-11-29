const EARTH = 6378137;
const FEET = 0.3048;
const BASE_PPM = 8;
const ZOOM_START = 0.42;
const PASS_SPAN = 10;
const LOOK_AHEAD_S = 1;
const AERIAL_CACHE = 'fieldnav-aerial';
const EXTERNAL_FIX_NOISE_M = 1;
const COURSE_MOVE_MPS = 1.3;
const BUFFER = 2048;
const BUFFER_CENTER = BUFFER / 2;
const COVERAGE_PPM = 4;
const MAX_SEGMENTS = 200000;
const PROCESS_ACCEL = 0.5;
const NO_SLEEP_SRC = 'data:video/mp4;base64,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';

const $ = (id) => document.getElementById(id);

const state = {
  mode: 'idle',
  running: false,
  boomM: 20 * FEET,
  audio: true,
  volume: 0.25,
  guide: 'ab',
  aHeading: null,
  nextPoints: [],
  rowPoints: [],
  turn: null,
  mount: 0,
  deadbandM: 8 * FEET,
  externalGps: false,
  aerial: false,
  recordGps: false,
  tally: true,
  appliedM2: 0,
  passes: {},
  passTravel: {},
  gaps: [],
  coverageFull: false,
  fieldBoomM: null,
  gpsDegraded: false,
  lastRawFixTs: 0,
  rawAgree: [],
  zoom: ZOOM_START,
  nudgeM: 0,
  passLock: null,
  applying: false,
  awake: false,
  wakeNote: '',
  origin: null,
  a: null,
  b: null,
  aGeo: null,
  bGeo: null,
  segments: [],
  lastPaint: null,
  stable: null,
  fix: null,
  gpsError: '',
  sensorGps: 'off',
  sensorCompass: 'off',
  sensorMotion: 'off',
  compass: null,
  compassTs: 0,
  compassAcc: null,
  compassBias: 0,
  compassRejects: 0,
  eventCompassTs: 0,
  heading: null,
  headingTarget: null,
  headingSource: 'No heading',
  gyroZ: 0,
  yawRate: 0,
  yawTs: 0,
  up: null,
  biasDirty: false,
  biasSaved: 0,
  biasSavedAt: 0,
  accelTs: 0,
  steerView: 0,
  steerBand: 'none',
  beepFlash: 0,
  beepCount: 0,
  rough: false
};

const demo = { x: 0, y: 0, heading: 0, speed: 3.15 };
const gpsTrail = [];
const coverage = { canvas: null, ctx: null, ox: 0, oy: 0 };
const sensors = {
  watchId: null,
  orientationOn: false,
  motionOn: false,
  absSensor: null
};

let liveHold = null;
let wakeLock = null;
let wantWake = false;
let motionFilter = createMotionFilter();
let guidancePausedAt = 0;
let noSleepVideo = null;
let wantNoSleep = false;
let lastDrawAt = 0;
let lastVisSig = '';
let gpsLogTimer = 0;
let swRegistration = null;
let acceptedUpdate = false;
let audioCtx = null;
let lastBeep = 0;
let gpsRestartAt = 0;
let courseSmooth = null;
let sensorHeading = null;
let headingLock = null;
let alignSince = 0;
let lockYaw = 0;
let aPlusSince = 0;
let aPlusHold = null;
let wakeToken = 0;
let rafId = 0;
let lastFrame = 0;
let barSig = '';
let saveTimer = 0;
let pendingConfirm = null;
let deferredInstall = null;
let dbPromise = null;

const els = {};

function normDeg(value) {
  value %= 360;
  if (value < 0) value += 360;
  return value;
}

function angleDelta(from, to) {
  return ((to - from + 540) % 360) - 180;
}

function lerpAngle(from, to, t) {
  return normDeg(from + angleDelta(from, to) * t);
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function createMotionFilter() {
  return {
    x: 0, y: 0, vx: 0, vy: 0,
    px: 25, cx: 0, pvx: 4,
    py: 25, cy: 0, pvy: 4,
    ready: false
  };
}

function growAxis(p, c, v, dt) {
  const dt2 = dt * dt;
  const dt3 = dt2 * dt;
  const dt4 = dt2 * dt2;
  const q = PROCESS_ACCEL * PROCESS_ACCEL;
  return [
    Math.min(1e6, p + 2 * dt * c + dt2 * v + q * dt4 / 4),
    c + dt * v + q * dt3 / 2,
    Math.min(1e6, v + q * dt2)
  ];
}

function updateAxis(pos, vel, p, c, v, measured, accuracy) {
  const r = Math.max(accuracy, 0.5) ** 2;
  const s = p + r;
  const k0 = p / s;
  const k1 = c / s;
  const innov = measured - pos;
  const cOld = c;
  return {
    pos: pos + k0 * innov,
    vel: vel + k1 * innov,
    p: Math.max(1e-6, (1 - k0) * p),
    c: (1 - k0) * cOld,
    v: Math.max(1e-6, v - k1 * cOld)
  };
}

function resetMotionFilter(filter, x, y, accuracy) {
  const r = Math.max(Number.isFinite(accuracy) ? accuracy : 3, 0.5) ** 2;
  filter.x = x;
  filter.y = y;
  filter.vx = 0;
  filter.vy = 0;
  filter.px = r;
  filter.cx = 0;
  filter.pvx = 4;
  filter.py = r;
  filter.cy = 0;
  filter.pvy = 4;
  filter.ready = true;
  return filter;
}

function predictFilter(filter, dt, headingDeg, speed) {
  if (!filter.ready || !(dt > 0)) return filter;
  if (headingDeg != null && Number.isFinite(speed)) {
    const rad = headingDeg * Math.PI / 180;
    const spd = Math.max(0, speed);
    filter.vx = Math.sin(rad) * spd;
    filter.vy = Math.cos(rad) * spd;
  }
  filter.x += filter.vx * dt;
  filter.y += filter.vy * dt;
  const grownX = growAxis(filter.px, filter.cx, filter.pvx, dt);
  const grownY = growAxis(filter.py, filter.cy, filter.pvy, dt);
  filter.px = grownX[0];
  filter.cx = grownX[1];
  filter.pvx = grownX[2];
  filter.py = grownY[0];
  filter.cy = grownY[1];
  filter.pvy = grownY[2];
  return filter;
}

function updateFilter(filter, zx, zy, accuracy) {
  if (!filter.ready) return resetMotionFilter(filter, zx, zy, accuracy);
  const acc = Number.isFinite(accuracy) ? accuracy : 30;
  const x = updateAxis(filter.x, filter.vx, filter.px, filter.cx, filter.pvx, zx, acc);
  const y = updateAxis(filter.y, filter.vy, filter.py, filter.cy, filter.pvy, zy, acc);
  filter.x = x.pos;
  filter.vx = x.vel;
  filter.px = x.p;
  filter.cx = x.c;
  filter.pvx = x.v;
  filter.y = y.pos;
  filter.vy = y.vel;
  filter.py = y.p;
  filter.cy = y.c;
  filter.pvy = y.v;
  return filter;
}

function segmentHeadingDeg(x1, y1, x2, y2) {
  return Math.atan2(x2 - x1, y2 - y1) * 180 / Math.PI;
}

function canMergeSegments(last, next) {
  if (!last || !next) return false;
  if (!Number.isFinite(last.w) || !Number.isFinite(next.w)) return false;
  if (Math.abs(last.w - next.w) > 0.001) return false;
  if (Math.hypot(next.x1 - last.x2, next.y1 - last.y2) > 0.5) return false;
  const h1 = segmentHeadingDeg(last.x1, last.y1, last.x2, last.y2);
  const h2 = segmentHeadingDeg(next.x1, next.y1, next.x2, next.y2);
  return Math.abs(angleDelta(h1, h2)) < 2;
}

function appendSegmentList(segments, segment, limit) {
  const cap = limit == null ? MAX_SEGMENTS : limit;
  const last = segments[segments.length - 1];
  if (last && canMergeSegments(last, segment)) {
    last.x2 = segment.x2;
    last.y2 = segment.y2;
    return 'merged';
  }
  if (segments.length >= cap) return 'full';
  segments.push({
    x1: segment.x1,
    y1: segment.y1,
    x2: segment.x2,
    y2: segment.y2,
    w: segment.w,
    t: segment.t
  });
  return 'added';
}

function readLocationAccuracy(value) {
  return Number.isFinite(value) && value >= 0 ? value : null;
}

function readLocationCourse(value) {
  if (!Number.isFinite(value) || value < 0 || value > 360) return null;
  return value === 360 ? 0 : value;
}

function externalHeadingChoice(input) {
  const course = input && Number.isFinite(input.course) ? input.course : null;
  const age = input && Number.isFinite(input.courseAge) ? input.courseAge : 99;
  const courseFresh = course != null && age < 2.5;
  const speed = input && Number.isFinite(input.speed) ? input.speed : 0;
  const moving = speed >= COURSE_MOVE_MPS;
  const compass = input && Number.isFinite(input.compass) ? input.compass : null;
  if (moving && courseFresh) return { heading: course, source: 'GPS course' };
  if (moving) return { heading: null, source: 'Gyro' };
  if (!courseFresh && compass != null) return { heading: compass, source: 'Compass' };
  if (courseFresh) return { heading: course, source: 'GPS course' };
  return { heading: null, source: 'No heading' };
}

function fixesAgree(samples) {
  if (!samples || samples.length < 3) return false;
  const last = samples.slice(-3);
  const agree = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) <= Math.max(a.acc, b.acc);
  return agree(last[0], last[1]) && agree(last[1], last[2]) && agree(last[0], last[2]);
}

function alignedWithLine(headingDeg, frame) {
  if (headingDeg == null || !frame || !Number.isFinite(headingDeg)) return false;
  const lineHeading = normDeg(Math.atan2(frame.ux, frame.uy) * 180 / Math.PI);
  const delta = Math.abs(angleDelta(headingDeg, lineHeading));
  const opposite = Math.abs(angleDelta(headingDeg, normDeg(lineHeading + 180)));
  return Math.min(delta, opposite) <= 20;
}

function accumulatePass(travel, pass, dist, aligned) {
  const key = pass == null || !Number.isFinite(pass) ? null : String(pass);
  Object.keys(travel).forEach((other) => {
    if (other !== key && travel[other] < 15) delete travel[other];
  });
  if (key == null || !aligned || !(dist > 0)) return false;
  travel[key] = (travel[key] || 0) + dist;
  return travel[key] >= 15;
}

function projectAheadPoint(pos, headingDeg, speed, seconds) {
  if (!pos || !(seconds > 0) || headingDeg == null || !Number.isFinite(speed) || speed <= 0) return pos;
  const rad = headingDeg * Math.PI / 180;
  return {
    x: pos.x + Math.sin(rad) * speed * seconds,
    y: pos.y + Math.cos(rad) * speed * seconds
  };
}

function advanceTurn(turn, heading, dot, now) {
  const next = {
    phase: turn.phase,
    sign: turn.sign,
    accum: turn.accum,
    last: turn.last,
    since: turn.since
  };
  if (next.phase === 'turning' && now - next.since > 20000) {
    next.phase = 'seek';
    return { turn: next, finished: null };
  }
  if (next.phase === 'seek') {
    if (Math.abs(dot) > 0.75) {
      next.phase = 'straight';
      next.sign = dot > 0 ? 1 : -1;
      next.last = heading;
    }
    return { turn: next, finished: null };
  }
  if (next.phase === 'straight') {
    if (Math.abs(dot) < 0.45) {
      next.phase = 'turning';
      next.accum = 0;
      next.last = heading;
      next.since = now;
    } else {
      next.sign = dot > 0 ? 1 : -1;
      next.last = heading;
    }
    return { turn: next, finished: null };
  }
  const step = angleDelta(next.last, heading);
  if (Math.abs(step) > 40) {
    next.last = heading;
    return { turn: next, finished: null };
  }
  next.accum += step;
  next.last = heading;
  if (Math.abs(dot) > 0.75 && Math.sign(dot) === -next.sign && Math.abs(next.accum) > 150 && now - next.since > 1800) {
    return { turn: { ...next, phase: 'seek' }, finished: { right: next.accum > 0, sign: next.sign } };
  }
  if (Math.abs(dot) > 0.85 && Math.sign(dot) === next.sign) next.phase = 'straight';
  return { turn: next, finished: null };
}

function applySavedSettings(saved) {
  const out = {};
  if (!saved || typeof saved !== 'object') return out;
  if (Number.isFinite(saved.boomM)) out.boomM = clamp(saved.boomM, 2 * FEET, 200 * FEET);
  if (Number.isFinite(saved.volume)) out.volume = clamp(saved.volume, 0, 1);
  if (saved.mount === 0 || saved.mount === 90 || saved.mount === 270) out.mount = saved.mount;
  if (Number.isFinite(saved.deadbandM)) out.deadbandM = clamp(saved.deadbandM / FEET, 1, 20) * FEET;
  if (Number.isFinite(saved.zoom) && saved.zoom > 0) {
    out.zoom = Math.abs(saved.zoom - 0.78) < 0.02 ? ZOOM_START : saved.zoom;
  }
  if (saved.tally === false) out.tally = false;
  if (Number.isFinite(saved.compassBias)) out.compassBias = clamp(saved.compassBias, -40, 40);
  out.externalGps = saved.externalGps === true;
  out.aerial = saved.aerial === true;
  out.recordGps = saved.recordGps === true;
  return out;
}

function migrateFieldRecord(field, fallbackBoomM) {
  const fallback = Number.isFinite(fallbackBoomM) ? fallbackBoomM : 20 * FEET;
  const source = field && typeof field === 'object' ? field : {};
  const legacyW = Number.isFinite(source.boomM) ? source.boomM : fallback;
  const segments = (Array.isArray(source.segments) ? source.segments : []).map((segment) => ({
    x1: segment.x1,
    y1: segment.y1,
    x2: segment.x2,
    y2: segment.y2,
    w: Number.isFinite(segment.w) ? segment.w : legacyW,
    t: Number.isFinite(segment.t) ? segment.t : 0
  }));
  let nextPoints = Array.isArray(source.nextPoints)
    ? source.nextPoints.map((point) => ({ x: point.x, y: point.y }))
    : [];
  const oldContour = Array.isArray(source.contourPoints)
    ? source.contourPoints.map((point) => ({ x: point.x, y: point.y }))
    : [];
  if (nextPoints.length < 2 && oldContour.length >= 2) nextPoints = oldContour;
  let guide = 'ab';
  if ((source.guide === 'next' || source.guide === 'saved') && nextPoints.length >= 2) guide = 'next';
  const gaps = Array.isArray(source.gaps)
    ? source.gaps.filter((gap) => Number.isFinite(gap.x) && Number.isFinite(gap.y)).map((gap) => ({
      x: gap.x,
      y: gap.y,
      t: gap.t || 0
    }))
    : [];
  const passTravel = source.passTravel && typeof source.passTravel === 'object' ? { ...source.passTravel } : {};
  return {
    nudgeM: Number.isFinite(source.nudgeM) ? source.nudgeM : 0,
    segments,
    appliedM2: Number.isFinite(source.appliedM2) ? source.appliedM2 : 0,
    passes: source.passes && typeof source.passes === 'object' ? source.passes : {},
    guide,
    aHeading: Number.isFinite(source.aHeading) ? source.aHeading : null,
    nextPoints,
    boomM: legacyW,
    gaps,
    passTravel
  };
}

function toLocal(lat, lon, origin) {
  const lat0 = origin.lat * Math.PI / 180;
  const x = (lon - origin.lon) * Math.PI / 180 * Math.cos(lat0) * EARTH;
  const y = (lat - origin.lat) * Math.PI / 180 * EARTH;
  return { x, y };
}

function lineFrame(a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  if (len < 0.5) return null;
  return { ux: dx / len, uy: dy / len, lx: -dy / len, ly: dx / len, len };
}

function computeSteer(veh, headingDeg, a, b, boomM, nudgeM, passLock) {
  const frame = lineFrame(a, b);
  if (!frame || !veh || headingDeg == null || !Number.isFinite(headingDeg)) return null;
  const signedLeft = (veh.x - a.x) * frame.lx + (veh.y - a.y) * frame.ly;
  const nearest = clamp(passLock == null ? Math.round((signedLeft - nudgeM) / boomM) : passLock, -PASS_SPAN, PASS_SPAN);
  const lineOffset = nearest * boomM + nudgeM;
  const px = a.x + frame.lx * lineOffset;
  const py = a.y + frame.ly * lineOffset;
  const along = (veh.x - px) * frame.ux + (veh.y - py) * frame.uy;
  const closestX = px + frame.ux * along;
  const closestY = py + frame.uy * along;
  const heading = headingDeg * Math.PI / 180;
  const rightX = Math.cos(heading);
  const rightY = -Math.sin(heading);
  const steer = (closestX - veh.x) * rightX + (closestY - veh.y) * rightY;
  return { steer, pass: nearest, frame, lineOffset };
}

function runSelfTest() {
  const north = computeSteer({ x: 2, y: 50 }, 0, { x: 0, y: 0 }, { x: 0, y: 100 }, 10, 0, null);
  const south = computeSteer({ x: 2, y: 50 }, 180, { x: 0, y: 0 }, { x: 0, y: 100 }, 10, 0, null);
  const origin = { lat: 41, lon: -93 };
  const back = toLocal(origin.lat + 0.001, origin.lon, origin);
  return Boolean(
    north && Math.abs(north.steer + 2) < 0.02 && north.pass === 0 &&
    south && Math.abs(south.steer - 2) < 0.02 &&
    Math.abs(back.y - 111.2) < 2
  );
}

function shownFeet(meters) {
  const feet = meters * 3.280839895;
  return feet < 30 ? Number(feet.toFixed(0)) : Math.round(feet);
}

function gpsPillView(input) {
  const source = input || {};
  if (source.demo) return { text: 'DEMO', tone: 'ok' };
  if (source.external) {
    if (source.error || source.degraded || source.stale) return { text: 'Poor', tone: 'poor' };
    if (!source.fix) return { text: 'Search', tone: 'fair' };
    return { text: 'Live', tone: 'ok' };
  }
  if (source.degraded) return { text: 'GPS poor', tone: 'poor' };
  if (!source.fix || source.stale) return { text: source.error || 'GPS …', tone: 'poor' };
  if (!Number.isFinite(source.acc)) return { text: '± —', tone: 'fair' };
  const feet = shownFeet(source.acc);
  const tone = feet <= 20 ? 'ok' : feet <= 40 ? 'fair' : 'poor';
  return { text: `± ${feet} ft`, tone };
}

function formatSpeed(mps) {
  if (mps == null || !Number.isFinite(mps)) return '— mph';
  return `${(mps * 2.2369362921).toFixed(1)} mph`;
}

function formatAcres(squareMeters) {
  const acres = squareMeters / 4046.8564224;
  if (acres < 10) return `${acres.toFixed(1)} acres`;
  return `${Math.round(acres)} acres`;
}

function boomFeet() {
  return Math.round(state.boomM / FEET);
}

function formatPass(pass) {
  if (pass === 0) return 'AB pass';
  const sign = pass > 0 ? '+' : '−';
  return `Pass ${sign}${Math.abs(pass)}`;
}

function setText(el, text) {
  if (el && el.textContent !== text) el.textContent = text;
}

function toast(message) {
  const el = els.toast;
  el.textContent = message;
  el.hidden = false;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => { el.hidden = true; }, 2800);
}

function askConfirm(message, yesLabel, action) {
  pendingConfirm = action;
  setText(els.confirmText, message);
  setText(els.confirmYes, yesLabel);
  if (!els.confirm.open) els.confirm.showModal();
}

function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem('fieldnav-settings-v2') || 'null');
    if (!saved) return;
    const next = applySavedSettings(saved);
    if (Number.isFinite(next.boomM)) state.boomM = next.boomM;
    if (Number.isFinite(next.volume)) state.volume = next.volume;
    state.audio = state.volume > 0;
    if (next.mount != null) state.mount = next.mount;
    if (Number.isFinite(next.deadbandM)) state.deadbandM = next.deadbandM;
    if (Number.isFinite(next.zoom)) state.zoom = next.zoom;
    if (next.tally === false) state.tally = false;
    if (Number.isFinite(next.compassBias)) state.compassBias = next.compassBias;
    state.biasSaved = state.compassBias;
    state.externalGps = next.externalGps === true;
    state.aerial = next.aerial === true;
    state.recordGps = next.recordGps;
  } catch (error) {
    // Keep defaults if storage is blocked.
  }
}

function saveSettings() {
  const payload = {
    boomM: state.boomM,
    audio: state.audio,
    volume: state.volume,
    mount: state.mount,
    deadbandM: state.deadbandM,
    zoom: state.zoom,
    tally: state.tally,
    compassBias: state.compassBias,
    externalGps: state.externalGps,
    aerial: state.aerial,
    recordGps: state.recordGps
  };
  try { localStorage.setItem('fieldnav-settings-v2', JSON.stringify(payload)); } catch (error) {}
}

function openDb() {
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const request = indexedDB.open('fieldnav', 2);
      let settled = false;
      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        dbPromise = null;
        reject(new Error('storage busy'));
      }, 2500);
      const finish = (error, db) => {
        if (settled) {
          if (db) db.close();
          return;
        }
        settled = true;
        clearTimeout(timer);
        if (error) {
          dbPromise = null;
          reject(error);
          return;
        }
        db.onversionchange = () => {
          db.close();
          dbPromise = null;
        };
        resolve(db);
      };
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains('kv')) db.createObjectStore('kv');
        if (!db.objectStoreNames.contains('gpslog')) db.createObjectStore('gpslog', { autoIncrement: true });
      };
      request.onsuccess = () => finish(null, request.result);
      request.onerror = () => finish(request.error);
    });
  }
  return dbPromise;
}

async function idbGet(key) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const request = db.transaction('kv', 'readonly').objectStore('kv').get(key);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function idbSet(key, value) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const request = db.transaction('kv', 'readwrite').objectStore('kv').put(value, key);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

function queueGpsLog(sample) {
  if (!state.recordGps) return;
  logGpsSample({
    t: Date.now(),
    compass: state.compass,
    gyro: state.gyroZ,
    ...sample
  });
}

function maybeLogSensor(kind) {
  if (!state.recordGps) return;
  const now = performance.now();
  if (now - gpsLogTimer < 250) return;
  gpsLogTimer = now;
  queueGpsLog({ kind, heading: state.heading });
}

async function logGpsSample(sample) {
  try {
    const db = await openDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction('gpslog', 'readwrite');
      tx.objectStore('gpslog').add(sample);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch (error) {}
}

async function exportGpsLog() {
  try {
    const db = await openDb();
    const rows = await new Promise((resolve, reject) => {
      const request = db.transaction('gpslog', 'readonly').objectStore('gpslog').getAll();
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });
    if (!rows.length) {
      toast('No GPS log yet');
      return;
    }
    const blob = new Blob([JSON.stringify(rows)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'fieldnav-gps-log.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch (error) {
    toast('Could not export the GPS log');
  }
}

function fieldRecord() {
  return {
    origin: state.origin,
    aGeo: state.aGeo,
    bGeo: state.bGeo,
    nudgeM: state.nudgeM,
    segments: state.segments,
    appliedM2: state.appliedM2,
    passes: state.passes,
    passTravel: state.passTravel,
    gaps: state.gaps,
    guide: state.guide === 'next' ? 'next' : 'ab',
    aHeading: state.aHeading,
    nextPoints: state.nextPoints,
    boomM: state.boomM
  };
}

function saveFieldSoon() {
  if (state.mode !== 'live') return;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(saveFieldNow, 2000);
}

async function saveFieldNow() {
  if (state.mode === 'demo') return;
  clearTimeout(saveTimer);
  try { await idbSet('field', fieldRecord()); } catch (error) {}
}

async function loadField() {
  try {
    const field = await idbGet('field');
    if (!field) return;
    const migrated = migrateFieldRecord(field, state.boomM);
    const needsStamp = Array.isArray(field.segments) && field.segments.some((segment) => !Number.isFinite(segment.w));
    const needsGuide = field.guide === 'saved' || (Array.isArray(field.contourPoints) && field.contourPoints.length >= 2 && (!Array.isArray(field.nextPoints) || field.nextPoints.length < 2));
    state.origin = field.origin || null;
    state.aGeo = field.aGeo || null;
    state.bGeo = field.bGeo || null;
    state.nudgeM = migrated.nudgeM;
    state.segments = migrated.segments;
    state.appliedM2 = migrated.appliedM2;
    state.passes = migrated.passes;
    state.passTravel = migrated.passTravel;
    state.gaps = migrated.gaps;
    state.nextPoints = migrated.nextPoints;
    state.aHeading = migrated.aHeading;
    state.guide = migrated.guide;
    state.fieldBoomM = migrated.boomM;
    state.rowPoints = [];
    state.turn = null;
    if (state.origin && state.aGeo) state.a = toLocal(state.aGeo.lat, state.aGeo.lon, state.origin);
    if (state.origin && state.bGeo) state.b = toLocal(state.bGeo.lat, state.bGeo.lon, state.origin);
    rebuildCoverage();
    if (needsStamp || needsGuide) saveFieldNow();
  } catch (error) {
    // The cab still runs if storage is unavailable.
  }
}

function snapshotLive() {
  return {
    origin: state.origin,
    a: state.a ? { ...state.a } : null,
    b: state.b ? { ...state.b } : null,
    aGeo: state.aGeo ? { ...state.aGeo } : null,
    bGeo: state.bGeo ? { ...state.bGeo } : null,
    segments: state.segments.slice(),
    nudgeM: state.nudgeM,
    passLock: state.passLock,
    appliedM2: state.appliedM2,
    passes: { ...state.passes },
    passTravel: { ...state.passTravel },
    gaps: state.gaps.map((gap) => ({ x: gap.x, y: gap.y, t: gap.t })),
    fieldBoomM: state.fieldBoomM,
    coverageFull: state.coverageFull,
    guide: state.guide,
    aHeading: state.aHeading,
    nextPoints: state.nextPoints.map((point) => ({ x: point.x, y: point.y })),
    rowPoints: [],
    turn: null,
    lastPaint: state.lastPaint ? { ...state.lastPaint } : null
  };
}

function ensureBuffer() {
  if (coverage.canvas) return;
  const canvas = document.createElement('canvas');
  canvas.width = BUFFER;
  canvas.height = BUFFER;
  coverage.canvas = canvas;
  coverage.ctx = canvas.getContext('2d');
}

function bufferPoint(x, y) {
  return {
    x: BUFFER_CENTER + (x - coverage.ox) * COVERAGE_PPM,
    y: BUFFER_CENTER - (y - coverage.oy) * COVERAGE_PPM
  };
}

function recenterCoverage(pos) {
  if (!pos) return;
  if (Math.abs(pos.x - coverage.ox) < 200 && Math.abs(pos.y - coverage.oy) < 200) return;
  coverage.ox = pos.x;
  coverage.oy = pos.y;
  rebuildCoverage();
}

function segmentWidth(segment) {
  if (segment && Number.isFinite(segment.w)) return segment.w;
  if (Number.isFinite(state.fieldBoomM)) return state.fieldBoomM;
  return state.boomM;
}

function strokeSegment(x1, y1, x2, y2, widthM) {
  ensureBuffer();
  const start = bufferPoint(x1, y1);
  const end = bufferPoint(x2, y2);
  const inside = (point) => point.x > -80 && point.y > -80 && point.x < BUFFER + 80 && point.y < BUFFER + 80;
  if (!inside(start) && !inside(end)) return;
  const width = Math.max(1, (Number.isFinite(widthM) ? widthM : state.boomM) * COVERAGE_PPM);
  const ctx = coverage.ctx;
  ctx.lineCap = 'butt';
  ctx.lineJoin = 'round';
  ctx.globalCompositeOperation = 'source-over';
  ctx.beginPath();
  ctx.moveTo(start.x, start.y);
  ctx.lineTo(end.x, end.y);
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.28)';
  ctx.lineWidth = width + COVERAGE_PPM * 0.9;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(47, 148, 58, 0.92)';
  ctx.lineWidth = width;
  ctx.stroke();
}

function rebuildCoverage() {
  ensureBuffer();
  coverage.ctx.clearRect(0, 0, BUFFER, BUFFER);
  state.segments.forEach((segment) => strokeSegment(segment.x1, segment.y1, segment.x2, segment.y2, segmentWidth(segment)));
}

function maybePaint(pos) {
  if (!state.applying || !pos) return;
  if (state.gpsDegraded) return;
  if (state.mode === 'live' && accuracyBlocksWork()) return;
  if (state.mode === 'live') {
    const speed = state.fix && state.fix.speed;
    const moving = (speed != null && speed > 0.45) || performance.now() - state.accelTs < 1500;
    if (!moving) return;
  }
  if (!state.lastPaint) {
    state.lastPaint = { x: pos.x, y: pos.y };
    return;
  }
  const dist = Math.hypot(pos.x - state.lastPaint.x, pos.y - state.lastPaint.y);
  if (dist < 0.7) return;
  if (dist > 12) {
    state.lastPaint = { x: pos.x, y: pos.y };
    return;
  }
  state.appliedM2 += dist * state.boomM;
  const segment = {
    x1: state.lastPaint.x,
    y1: state.lastPaint.y,
    x2: pos.x,
    y2: pos.y,
    w: state.boomM,
    t: Date.now()
  };
  const status = appendSegmentList(state.segments, segment, MAX_SEGMENTS);
  if (status === 'full') {
    if (!state.coverageFull) {
      state.coverageFull = true;
      toast('Coverage recording is full. Older coverage stays on the map.');
    }
  } else {
    strokeSegment(segment.x1, segment.y1, segment.x2, segment.y2, segment.w);
  }
  const counted = rowGuidance(pos, currentHeading());
  let along = 0;
  let onRow = false;
  if (counted && counted.frame) {
    const movedX = pos.x - state.lastPaint.x;
    const movedY = pos.y - state.lastPaint.y;
    along = Math.abs(movedX * counted.frame.ux + movedY * counted.frame.uy);
    const across = Math.abs(movedX * counted.frame.lx + movedY * counted.frame.ly);
    onRow = along > 0 && along >= across && alignedWithLine(currentHeading(), counted.frame);
  }
  if (accumulatePass(state.passTravel, counted && counted.pass, along, onRow)) {
    state.passes[counted.pass] = 1;
  }
  state.lastPaint = { x: pos.x, y: pos.y };
  saveFieldSoon();
}

function vehicle() {
  if (state.mode === 'demo') return { x: demo.x, y: demo.y };
  return state.stable;
}

function currentHeading() {
  if (state.mode === 'demo') return demo.heading;
  return state.heading;
}

function abPair() {
  if (state.a && state.b) return { a: state.a, b: state.b };
  if (state.a && state.aHeading != null) {
    const rad = state.aHeading * Math.PI / 180;
    return {
      a: state.a,
      b: { x: state.a.x + Math.sin(rad) * 100, y: state.a.y + Math.cos(rad) * 100 }
    };
  }
  return null;
}

function lineAccuracyM() {
  if (state.mode === 'live' && state.fix && Number.isFinite(state.fix.acc)) return state.fix.acc;
  return 4;
}

function lineReady(distance) {
  return distance >= Math.max(55, lineAccuracyM() * 12);
}

function courseReady() {
  if (state.mode === 'demo') return demo.speed > 1.3;
  const fix = state.fix;
  if (!fix || state.heading == null || turningNow()) return false;
  if (fix.speed == null || fix.speed < 1.3) return false;
  const fresh = Number.isFinite(fix.course) && performance.now() - fix.localTs < 2500;
  return fresh || state.headingSource === 'GPS course' || state.headingSource === 'GPS + compass';
}

function courseHeading() {
  if (state.mode === 'demo') return demo.heading;
  const fix = state.fix;
  if (fix && Number.isFinite(fix.course) && performance.now() - fix.localTs < 2500) return fix.course;
  return state.heading;
}

function clearHeadingLock() {
  headingLock = null;
  alignSince = 0;
  lockYaw = 0;
}

function clearAPlusSettle() {
  aPlusSince = 0;
  aPlusHold = null;
}

function headingAgreement() {
  if (turningNow()) return null;
  if (state.mode === 'demo') return demo.speed > 1.3 ? demo.heading : null;
  const fix = state.fix;
  if (!fix || fix.speed == null || fix.speed < 1.3) return null;
  if (performance.now() - fix.localTs > 2500) return null;
  const course = Number.isFinite(fix.course) ? fix.course : null;
  if (state.externalGps) return course;
  const compassFresh = state.compass != null && performance.now() - state.compassTs < 1200;
  const compass = compassFresh ? normDeg(state.compass + state.compassBias) : null;
  if (compass != null && course != null) {
    if (Math.abs(angleDelta(compass, course)) > 12) return null;
    return lerpAngle(compass, course, 0.5);
  }
  return course;
}

function activeCurve() {
  if (state.guide === 'next' && state.nextPoints.length >= 2) return state.nextPoints;
  return null;
}

function tightBend(points) {
  for (let i = 1; i < points.length - 1; i += 1) {
    const a = points[i - 1];
    const b = points[i];
    const c = points[i + 1];
    const h1 = Math.atan2(b.x - a.x, b.y - a.y) * 180 / Math.PI;
    const h2 = Math.atan2(c.x - b.x, c.y - b.y) * 180 / Math.PI;
    const turn = Math.abs(angleDelta(h1, h2)) * Math.PI / 180;
    const span = Math.hypot(c.x - a.x, c.y - a.y) / 2;
    if (turn > 0.35 && span / turn < state.boomM) return true;
  }
  return false;
}

function polylineLength(points) {
  let length = 0;
  for (let i = 1; i < points.length; i += 1) {
    length += Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
  }
  return length;
}

function smoothContour(points) {
  const spaced = [];
  points.forEach((point) => {
    const prev = spaced[spaced.length - 1];
    if (!prev || Math.hypot(point.x - prev.x, point.y - prev.y) >= 4) spaced.push({ x: point.x, y: point.y });
  });
  const last = points[points.length - 1];
  const tail = spaced[spaced.length - 1];
  if (last && tail && Math.hypot(last.x - tail.x, last.y - tail.y) > 1) spaced.push({ x: last.x, y: last.y });
  if (spaced.length < 3) return spaced;
  let current = spaced;
  for (let pass = 0; pass < 2; pass += 1) {
    const next = [current[0]];
    for (let i = 1; i < current.length - 1; i += 1) {
      next.push({
        x: current[i - 1].x * 0.2 + current[i].x * 0.6 + current[i + 1].x * 0.2,
        y: current[i - 1].y * 0.2 + current[i].y * 0.6 + current[i + 1].y * 0.2
      });
    }
    next.push(current[current.length - 1]);
    current = next;
  }
  return current;
}

function pathHeading(points, fromEnd, meters) {
  if (!points || points.length < 2) return null;
  const origin = fromEnd ? points[points.length - 1] : points[0];
  let reached = origin;
  let walked = 0;
  if (fromEnd) {
    for (let i = points.length - 1; i > 0; i -= 1) {
      walked += Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
      reached = points[i - 1];
      if (walked >= meters) break;
    }
    const len = Math.hypot(origin.x - reached.x, origin.y - reached.y);
    if (len < 1) return null;
    return { x: origin.x, y: origin.y, ux: (origin.x - reached.x) / len, uy: (origin.y - reached.y) / len };
  }
  for (let i = 0; i < points.length - 1; i += 1) {
    walked += Math.hypot(points[i + 1].x - points[i].x, points[i + 1].y - points[i].y);
    reached = points[i + 1];
    if (walked >= meters) break;
  }
  const len = Math.hypot(reached.x - origin.x, reached.y - origin.y);
  if (len < 1) return null;
  return { x: origin.x, y: origin.y, ux: (reached.x - origin.x) / len, uy: (reached.y - origin.y) / len };
}

function closestOnPolyline(points, veh) {
  let best = null;
  const consider = (start, end, t) => {
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const len = Math.hypot(dx, dy);
    if (len < 1e-6) return;
    const px = start.x + dx * t;
    const py = start.y + dy * t;
    const dist2 = (veh.x - px) ** 2 + (veh.y - py) ** 2;
    if (best && dist2 >= best.dist2) return;
    const lx = -dy / len;
    const ly = dx / len;
    best = {
      dist2,
      px,
      py,
      lx,
      ly,
      ux: dx / len,
      uy: dy / len,
      signedLeft: (veh.x - px) * lx + (veh.y - py) * ly
    };
  };
  const last = points.length - 2;
  for (let i = 0; i <= last; i += 1) {
    const start = points[i];
    const end = points[i + 1];
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const len2 = dx * dx + dy * dy;
    if (len2 < 1e-6) continue;
    const t = ((veh.x - start.x) * dx + (veh.y - start.y) * dy) / len2;
    if (t >= 0 && t <= 1) consider(start, end, t);
  }
  const projectRay = (ray, sign) => {
    if (!ray) return;
    const along = ((veh.x - ray.x) * ray.ux + (veh.y - ray.y) * ray.uy) * sign;
    if (along <= 0) return;
    const px = ray.x + ray.ux * sign * along;
    const py = ray.y + ray.uy * sign * along;
    const end = { x: ray.x + ray.ux * sign, y: ray.y + ray.uy * sign };
    consider(ray, end, along);
  };
  projectRay(pathHeading(points, false, 25), -1);
  projectRay(pathHeading(points, true, 25), 1);
  return best;
}

function computeContourSteer(veh, headingDeg, points, boomM, nudgeM, passLock) {
  const hit = closestOnPolyline(points, veh);
  if (!hit || headingDeg == null || !Number.isFinite(headingDeg)) return null;
  const nearest = clamp(passLock == null ? Math.round((hit.signedLeft - nudgeM) / boomM) : passLock, -PASS_SPAN, PASS_SPAN);
  const lineOffset = nearest * boomM + nudgeM;
  const heading = headingDeg * Math.PI / 180;
  const rightX = Math.cos(heading);
  const rightY = -Math.sin(heading);
  const steer = (hit.px + hit.lx * lineOffset - veh.x) * rightX + (hit.py + hit.ly * lineOffset - veh.y) * rightY;
  return { steer, pass: nearest, frame: { ux: hit.ux, uy: hit.uy, lx: hit.lx, ly: hit.ly }, lineOffset, contour: true };
}

function guidanceFrom(pos, heading) {
  if (!pos || heading == null) return null;
  const curve = activeCurve();
  if (curve) return computeContourSteer(pos, heading, curve, state.boomM, state.nudgeM, state.passLock);
  if (state.guide !== 'ab') return null;
  const pair = abPair();
  if (!pair) return null;
  return computeSteer(pos, heading, pair.a, pair.b, state.boomM, state.nudgeM, state.passLock);
}

function rowGuidance(pos, heading) {
  if (!pos || heading == null) return null;
  const curve = activeCurve();
  if (curve) return computeContourSteer(pos, heading, curve, state.boomM, state.nudgeM, null);
  if (state.guide !== 'ab') return null;
  const pair = abPair();
  if (!pair) return null;
  return computeSteer(pos, heading, pair.a, pair.b, state.boomM, state.nudgeM, null);
}

function guidanceNow() {
  const pos = vehicle();
  const heading = currentHeading();
  if (!pos || heading == null) return null;
  const speed = travelSpeed();
  const ahead = projectAheadPoint(pos, heading, speed == null ? 0 : speed, LOOK_AHEAD_S);
  return guidanceFrom(ahead, heading);
}

function sampleRow() {
  if (state.guide !== 'next' || !state.applying) return;
  if (state.turn && state.turn.phase === 'turning') return;
  if (turningNow()) return;
  if (state.gpsDegraded) return;
  if (state.mode === 'live') {
    if (!state.fix || accuracyBlocksWork()) return;
    if (state.fix.speed != null && state.fix.speed < 0.45) return;
  }
  const pos = vehicle();
  if (!pos) return;
  const last = state.rowPoints[state.rowPoints.length - 1];
  if (last) {
    const gap = Math.hypot(pos.x - last.x, pos.y - last.y);
    if (gap < 2) return;
    if (gap > 30) {
      state.rowHold = (state.rowHold || 0) + 1;
      if (state.rowHold < 3) return;
    } else state.rowHold = 0;
  }
  state.rowPoints.push({ x: pos.x, y: pos.y });
  if (state.rowPoints.length > 2400) {
    const thinned = smoothContour(state.rowPoints);
    if (thinned.length >= 2) state.rowPoints = thinned;
  }
}

function trimTurnTail(points) {
  const cut = points.slice();
  while (cut.length >= 4) {
    const n = cut.length;
    const h1 = Math.atan2(cut[n - 2].x - cut[n - 3].x, cut[n - 2].y - cut[n - 3].y) * 180 / Math.PI;
    const h2 = Math.atan2(cut[n - 1].x - cut[n - 2].x, cut[n - 1].y - cut[n - 2].y) * 180 / Math.PI;
    if (Math.abs(angleDelta(h1, h2)) < 35) break;
    cut.pop();
  }
  return cut;
}

function finishRow(side) {
  const points = trimTurnTail(state.rowPoints);
  if (points.length < 2 || polylineLength(points) < 8) {
    state.rowPoints = [];
    return false;
  }
  const smoothed = smoothContour(points);
  state.nextPoints = smoothed;
  state.rowPoints = [];
  state.passLock = side || null;
  state.turn = null;
  saveFieldSoon();
  toast(tightBend(smoothed)
    ? 'Contour set. A bend is tighter than the boom, so the next pass may pinch.'
    : 'Contour set. The return pass is one boom over.');
  paintToggles();
  return true;
}

function travelSpeed() {
  if (state.mode === 'demo') return demo.speed;
  return state.fix && state.fix.speed;
}

function watchTurn() {
  if (headingLock != null) return;
  const speed = travelSpeed();
  if (speed == null || speed < 0.8) return;
  const heading = currentHeading();
  if (heading == null) return;
  let frame = null;
  if (state.guide === 'next' && state.rowPoints.length >= 2) {
    const n = state.rowPoints.length;
    frame = lineFrame(state.rowPoints[n - 2], state.rowPoints[n - 1]);
  }
  if (!frame) {
    const guide = guidanceFrom(vehicle(), heading);
    frame = guide && guide.frame;
  }
  if (!frame) return;
  const rad = heading * Math.PI / 180;
  const dot = Math.sin(rad) * frame.ux + Math.cos(rad) * frame.uy;
  if (!state.turn) state.turn = { phase: 'seek', sign: 1, accum: 0, last: heading, since: 0 };
  const step = advanceTurn(state.turn, heading, dot, performance.now());
  state.turn = step.turn;
  if (!step.finished) return;
  const guide = guidanceFrom(vehicle(), heading);
  const base = state.passLock == null && guide ? guide.pass : (state.passLock || 0);
  if (state.guide === 'next' && state.rowPoints.length >= 2) finishRow(step.finished.right ? -1 : 1);
  else state.passLock = clamp(base + (step.finished.right ? -1 : 1) * step.finished.sign, -PASS_SPAN, PASS_SPAN);
  paintPass();
}

function stepDemo(dt) {
  const previousX = demo.x;
  const previousY = demo.y;
  demo.y += demo.speed * dt;
  demo.x = Math.sin(demo.y / 24) * state.boomM * 0.28;
  const dx = demo.x - previousX;
  const dy = demo.y - previousY;
  if (dx || dy) {
    let heading = Math.atan2(dx, dy) * 180 / Math.PI;
    if (heading < 0) heading += 360;
    demo.heading = heading;
  }
}

function resetDemoPath() {
  state.a = { x: 0, y: 0 };
  state.b = { x: 0, y: 420 };
  state.aGeo = null;
  state.bGeo = null;
  state.nudgeM = 0;
  state.passLock = null;
  state.segments = [];
  state.lastPaint = null;
  state.appliedM2 = 0;
  state.passes = {};
  state.passTravel = {};
  state.gaps = [];
  state.coverageFull = false;
  state.nextPoints = [];
  state.rowPoints = [];
  state.aHeading = null;
  state.guide = 'ab';
  state.turn = null;
  state.applying = true;
  demo.x = 0;
  demo.y = 0;
  demo.heading = 0;
  rebuildCoverage();
  for (let i = 0; i < 460; i += 1) {
    stepDemo(0.1);
    maybePaint(vehicle());
  }
}

function turningNow() {
  return Math.abs(state.yawRate) > 8 && performance.now() - state.yawTs < 500;
}

function accuracyBlocksWork() {
  if (state.externalGps) return false;
  if (!state.fix || !Number.isFinite(state.fix.acc)) return true;
  return shownFeet(state.fix.acc) > 40;
}

function updateHeadingTarget() {
  const now = performance.now();
  if (state.externalGps) {
    const fix = state.fix;
    const choice = externalHeadingChoice({
      course: fix && Number.isFinite(fix.course) ? fix.course : null,
      courseAge: fix ? (now - fix.localTs) / 1000 : 99,
      speed: fix && fix.speed != null ? fix.speed : 0,
      compass: state.compass != null && now - state.compassTs < 1200 ? normDeg(state.compass + state.compassBias) : null
    });
    state.headingTarget = choice.heading;
    state.headingSource = choice.source;
    return;
  }
  const compassFresh = state.compass != null && now - state.compassTs < 1200;
  const compass = compassFresh ? normDeg(state.compass + state.compassBias) : null;
  const fix = state.fix;
  const course = fix && Number.isFinite(fix.course) ? fix.course : null;
  const speed = fix && fix.speed != null ? fix.speed : 0;
  const courseFresh = course != null && now - fix.localTs < 2500;
  const turning = turningNow();
  if (compass != null && (!courseFresh || speed < 1.3 || turning)) {
    state.headingTarget = compass;
    state.headingSource = turning ? 'Compass + gyro' : 'Compass';
    return;
  }
  if (compass != null && courseFresh) {
    let trust = clamp((speed - 1.3) / 4.5, 0, 0.86);
    if (state.compassAcc != null && state.compassAcc > 20) {
      trust = clamp(trust + (state.compassAcc - 20) / 80, 0, 0.92);
    }
    state.headingTarget = lerpAngle(compass, course, trust);
    state.headingSource = trust >= 0.45 ? 'GPS + compass' : 'Compass + GPS';
    return;
  }
  if (courseFresh && speed >= 1.3) {
    state.headingTarget = course;
    state.headingSource = 'GPS course';
    return;
  }
  if (!compassFresh && state.headingTarget == null) state.headingSource = 'No heading';
}

function learnCompassBias(dt) {
  if (state.compass == null || !state.fix) return;
  const course = state.fix.course;
  const speed = state.fix.speed;
  const now = performance.now();
  if (course == null || speed == null || speed < 2) return;
  if (now - state.compassTs > 1200 || now - state.fix.localTs > 2000) return;
  if (turningNow()) return;
  const err = angleDelta(state.compass, course);
  if (Math.abs(err) > 35) return;
  const next = state.compassBias + angleDelta(state.compassBias, err) * (1 - Math.exp(-0.12 * dt));
  state.compassBias = clamp(next, -40, 40);
  if (Math.abs(state.compassBias - state.biasSaved) >= 0.4) state.biasDirty = true;
}

function rememberBias() {
  if (!state.biasDirty) return;
  const now = performance.now();
  if (now - state.biasSavedAt < 5000) return;
  state.biasSaved = state.compassBias;
  state.biasSavedAt = now;
  state.biasDirty = false;
  saveSettings();
}

function noteCompass(degrees, accuracy, via) {
  if (!Number.isFinite(degrees)) return;
  if (accuracy != null && accuracy < 0 && via !== 'quaternion') return;
  const adjusted = normDeg(degrees - state.mount);
  if (state.compass != null) {
    const jump = Math.abs(angleDelta(state.compass, adjusted));
    if (jump > 45 && !turningNow()) {
      state.compassRejects += 1;
      if (state.compassRejects < 3) return;
    }
  }
  state.compassRejects = 0;
  state.compassRaw = degrees;
  state.compass = adjusted;
  state.compassTs = performance.now();
  if (via !== 'quaternion') state.eventCompassTs = state.compassTs;
  if (accuracy != null && accuracy >= 0) state.compassAcc = accuracy;
  state.sensorCompass = 'live';
  updateHeadingTarget();
  maybeLogSensor('compass');
}

function fuseFromGps() {
  updateHeadingTarget();
}

function smoothHeading(dt) {
  if (state.mode === 'demo') {
    state.heading = demo.heading;
    sensorHeading = demo.heading;
    state.headingSource = 'Demo path';
    clearHeadingLock();
    return;
  }
  const yawFresh = performance.now() - state.yawTs < 400 && Number.isFinite(state.yawRate);
  if (sensorHeading != null && yawFresh) sensorHeading = normDeg(sensorHeading + state.yawRate * dt);
  learnCompassBias(dt);
  if (state.externalGps && state.headingSource === 'GPS course' && state.headingTarget != null) {
    const fixAge = state.fix ? performance.now() - state.fix.localTs : 9999;
    if (sensorHeading == null || fixAge < 80) sensorHeading = state.headingTarget;
    state.heading = sensorHeading;
    applyHeadingLock(dt);
    return;
  }
  if (state.headingTarget == null) {
    state.heading = sensorHeading;
    state.headingSource = sensorHeading == null ? 'No heading' : (yawFresh ? 'Gyro' : 'No heading');
  } else {
    if (sensorHeading == null) sensorHeading = state.headingTarget;
    else {
      const gpsLed = state.headingSource === 'GPS + compass' || state.headingSource === 'GPS course' || state.headingSource === 'Line lock';
      const rate = turningNow() ? 0.85 : gpsLed ? 2.4 : 1.15;
      sensorHeading = lerpAngle(sensorHeading, state.headingTarget, 1 - Math.exp(-rate * dt));
    }
    state.heading = sensorHeading;
  }
  applyHeadingLock(dt);
}

function applyHeadingLock(dt) {
  if (state.guide !== 'ab' || activeCurve()) {
    clearHeadingLock();
    return;
  }
  const pair = abPair();
  const frame = pair && lineFrame(pair.a, pair.b);
  if (!frame) {
    clearHeadingLock();
    return;
  }
  const lineHeading = normDeg(Math.atan2(frame.ux, frame.uy) * 180 / Math.PI);
  const yawFresh = performance.now() - state.yawTs < 400 && Number.isFinite(state.yawRate);
  if (headingLock != null) {
    if (yawFresh) lockYaw += state.yawRate * dt;
    const turned = Math.abs(lockYaw) > 28 || (turningNow() && Math.abs(lockYaw) > 12);
    if (turned) {
      const broke = lockYaw;
      const nose = state.heading;
      if (!state.turn) state.turn = { phase: 'seek', sign: 1, accum: 0, last: nose, since: 0 };
      state.turn.phase = 'turning';
      state.turn.accum = broke;
      state.turn.last = nose == null ? headingLock : nose;
      state.turn.since = performance.now();
      clearHeadingLock();
      return;
    }
    state.heading = headingLock;
    state.headingSource = 'Line lock';
    return;
  }
  const nose = state.heading;
  const speed = travelSpeed();
  const travel = nose == null ? null : (Math.abs(angleDelta(nose, lineHeading)) > 90 ? normDeg(lineHeading + 180) : lineHeading);
  const aligned = travel != null && speed != null && speed > 1.3 && !turningNow() && Math.abs(angleDelta(nose, travel)) < 12;
  if (!aligned) {
    alignSince = 0;
    return;
  }
  if (!alignSince) alignSince = performance.now();
  if (performance.now() - alignSince < 1000) return;
  headingLock = travel;
  lockYaw = 0;
  if (!state.turn) state.turn = { phase: 'straight', sign: 1, accum: 0, last: travel, since: 0 };
  state.turn.phase = 'straight';
  state.turn.sign = Math.abs(angleDelta(travel, lineHeading)) < 90 ? 1 : -1;
  state.turn.last = travel;
  state.turn.accum = 0;
  state.heading = travel;
  state.headingSource = 'Line lock';
}

function headingFromOrientationEvent(event) {
  if (typeof event.webkitCompassHeading === 'number' && Number.isFinite(event.webkitCompassHeading)) {
    return event.webkitCompassHeading;
  }
  if (event.absolute === true && typeof event.alpha === 'number' && Number.isFinite(event.alpha)) {
    return (360 - event.alpha) % 360;
  }
  return null;
}

function rotateVector(q, v) {
  const [x, y, z, w] = q;
  const [vx, vy, vz] = v;
  const ix = w * vx + y * vz - z * vy;
  const iy = w * vy + z * vx - x * vz;
  const iz = w * vz + x * vy - y * vx;
  const iw = -x * vx - y * vy - z * vz;
  return [
    ix * w + iw * -x + iy * -z - iz * -y,
    iy * w + iw * -y + iz * -x - ix * -z,
    iz * w + iw * -z + ix * -y - iy * -x
  ];
}

function headingFromQuaternion(q) {
  if (!q || q.length < 4) return null;
  const top = rotateVector(q, [0, 1, 0]);
  if (Math.hypot(top[0], top[1]) < 0.2) return null;
  let heading = Math.atan2(top[0], top[1]) * 180 / Math.PI;
  if (heading < 0) heading += 360;
  return heading;
}

function onOrientation(event) {
  const heading = headingFromOrientationEvent(event);
  if (heading == null) return;
  const accuracy = typeof event.webkitCompassAccuracy === 'number' ? event.webkitCompassAccuracy : null;
  noteCompass(heading, accuracy, 'event');
}

function yawFromMotion(event) {
  const rate = event.rotationRate;
  if (!rate) return null;
  const gx = rate.beta;
  const gy = rate.gamma;
  const gz = rate.alpha;
  if (!Number.isFinite(gx) || !Number.isFinite(gy) || !Number.isFinite(gz)) return null;
  const gravity = event.accelerationIncludingGravity;
  if (gravity && Number.isFinite(gravity.x) && Number.isFinite(gravity.y) && Number.isFinite(gravity.z)) {
    const mag = Math.hypot(gravity.x, gravity.y, gravity.z);
    if (mag > 6 && mag < 14) state.up = { x: -gravity.x / mag, y: -gravity.y / mag, z: -gravity.z / mag };
  }
  if (!state.up) return -gz;
  return -(gx * state.up.x + gy * state.up.y + gz * state.up.z);
}

function onMotion(event) {
  state.sensorMotion = 'live';
  const yaw = yawFromMotion(event);
  if (yaw != null) {
    state.yawRate = yaw;
    state.gyroZ = yaw;
    state.yawTs = performance.now();
  }
  const linear = event.acceleration;
  if (linear && linear.x != null) {
    const magnitude = Math.hypot(linear.x || 0, linear.y || 0, linear.z || 0);
    if (magnitude > 0.55) state.accelTs = performance.now();
    maybeLogSensor('motion');
    return;
  }
  const gravity = event.accelerationIncludingGravity;
  if (!gravity || gravity.x == null) return;
  if (!onMotion.grav) onMotion.grav = { x: gravity.x, y: gravity.y, z: gravity.z };
  const grav = onMotion.grav;
  grav.x = grav.x * 0.9 + gravity.x * 0.1;
  grav.y = grav.y * 0.9 + gravity.y * 0.1;
  grav.z = grav.z * 0.9 + gravity.z * 0.1;
  const magnitude = Math.hypot(gravity.x - grav.x, gravity.y - grav.y, gravity.z - grav.z);
  if (magnitude > 0.45) state.accelTs = performance.now();
  maybeLogSensor('motion');
}

function onFix(position) {
  const coords = position.coords;
  const reportedAcc = readLocationAccuracy(coords.accuracy);
  const accuracy = reportedAcc == null ? 30 : reportedAcc;
  const reportedCourse = readLocationCourse(coords.heading);
  state.gpsError = '';
  const timestamp = position.timestamp || Date.now();
  const now = performance.now();
  const gap = state.lastRawFixTs ? (now - state.lastRawFixTs) / 1000 : 0;
  state.lastRawFixTs = now;
  const interrupted = gap > 6;
  if (!state.origin) state.origin = { lat: coords.latitude, lon: coords.longitude };
  const local = toLocal(coords.latitude, coords.longitude, state.origin);
  queueGpsLog({
    kind: 'fix',
    lat: coords.latitude,
    lon: coords.longitude,
    acc: reportedAcc,
    speed: coords.speed,
    course: reportedCourse,
    x: local.x,
    y: local.y,
    gpsTs: timestamp
  });
  const weak = !state.externalGps && accuracy > 45;
  const filterAcc = state.externalGps ? EXTERNAL_FIX_NOISE_M : accuracy;
  let jump = false;
  if (!interrupted && state.stable && state.fix) {
    const dist = Math.hypot(local.x - state.stable.x, local.y - state.stable.y);
    const dt = Math.max(0.2, (now - state.fix.localTs) / 1000);
    const limit = Math.max(12, (state.fix.speed || 0) * dt * 4 + filterAcc);
    if (dist > limit && dist > 8) jump = true;
  }
  state.rawAgree.push({ x: local.x, y: local.y, acc: filterAcc });
  if (state.rawAgree.length > 3) state.rawAgree.shift();
  const agreed = fixesAgree(state.rawAgree);
  const recovered = !weak && !jump;
  if (state.stable && !recovered && !(state.gpsDegraded && agreed)) {
    state.gpsDegraded = true;
    state.sensorGps = weak ? 'weak' : 'reject';
    state.rough = true;
    return;
  }
  const previous = state.stable ? { x: state.stable.x, y: state.stable.y } : null;
  const speed = coords.speed == null || coords.speed < 0 ? null : coords.speed;
  let travel = speed;
  if (travel == null && state.fix && state.stable && !interrupted) {
    const step = Math.max(0.3, (timestamp - state.fix.ts) / 1000);
    const derived = Math.hypot(local.x - state.stable.x, local.y - state.stable.y) / step;
    if (derived >= 0.3 && derived < 12) travel = derived;
  }
  const snap = !motionFilter.ready || interrupted || (agreed && !recovered);
  if (snap) resetMotionFilter(motionFilter, local.x, local.y, filterAcc);
  else updateFilter(motionFilter, local.x, local.y, filterAcc);
  state.stable = { x: motionFilter.x, y: motionFilter.y };
  state.gpsDegraded = false;
  state.rawAgree = [];
  if (interrupted) {
    state.lastPaint = null;
    state.turn = null;
  }
  gpsTrail.push({ x: local.x, y: local.y, acc: accuracy, ts: now });
  const trailCutoff = now - 2500;
  while (gpsTrail.length && gpsTrail[0].ts < trailCutoff) gpsTrail.shift();
  if (gpsTrail.length > 12) gpsTrail.splice(0, gpsTrail.length - 12);
  const displayAcc = state.externalGps ? reportedAcc : accuracy;
  const feet = Number.isFinite(displayAcc) ? shownFeet(displayAcc) : null;
  state.rough = state.externalGps ? false : feet > 40;
  const moving = (travel != null && travel > 0.45) || now - state.accelTs < 1500;
  let course = reportedCourse;
  if (course == null && previous && travel != null && travel > 0.8) {
    const dx = local.x - previous.x;
    const dy = local.y - previous.y;
    if (Math.hypot(dx, dy) > 1) {
      let bearing = Math.atan2(dx, dy) * 180 / Math.PI;
      if (bearing < 0) bearing += 360;
      course = bearing;
    }
  }
  if (interrupted) courseSmooth = course;
  else if (course != null) courseSmooth = courseSmooth == null ? course : lerpAngle(courseSmooth, course, (travel || 0) > 2 ? 0.4 : 0.18);
  state.fix = {
    acc: displayAcc,
    speed: travel,
    course: courseSmooth,
    lat: coords.latitude,
    lon: coords.longitude,
    ts: timestamp,
    localTs: now,
    held: !moving
  };
  state.sensorGps = feet == null ? 'fair' : feet <= 20 ? 'good' : feet <= 40 ? 'fair' : 'poor';
  fuseFromGps();
}

function coastPosition(dt) {
  if (state.mode !== 'live' || !state.stable || !motionFilter.ready) return;
  const sinceAccept = state.fix ? (performance.now() - state.fix.localTs) / 1000 : 999;
  const limit = state.gpsDegraded ? 10 : 6;
  if (sinceAccept < 0.05 || sinceAccept > limit) return;
  if (state.fix && state.fix.held && !state.gpsDegraded) return;
  const speed = state.fix && state.fix.speed != null ? state.fix.speed : 0;
  predictFilter(motionFilter, dt, state.heading, speed);
  state.stable.x = motionFilter.x;
  state.stable.y = motionFilter.y;
}

function markFix() {
  if (state.mode !== 'live') return vehicle();
  const now = performance.now();
  const fresh = gpsTrail.filter((point) => now - point.ts < 2000 && (state.externalGps || shownFeet(point.acc) <= 40));
  if (fresh.length < 2) return vehicle();
  let weightSum = 0;
  let x = 0;
  let y = 0;
  fresh.forEach((point) => {
    const noise = state.externalGps ? EXTERNAL_FIX_NOISE_M : point.acc;
    const weight = 1 / Math.max(20 * FEET, noise);
    weightSum += weight;
    x += point.x * weight;
    y += point.y * weight;
  });
  return { x: x / weightSum, y: y / weightSum };
}

function onFixError(error) {
  state.sensorGps = 'error';
  state.gpsError = error && error.code === 1 ? 'Location permission denied' : 'GPS unavailable';
}

function startLiveSensors() {
  if (state.mode !== 'live' || document.visibilityState !== 'visible') return;
  gpsRestartAt = performance.now();
  if (navigator.geolocation && sensors.watchId == null) {
    sensors.watchId = navigator.geolocation.watchPosition(onFix, onFixError, {
      enableHighAccuracy: true,
      maximumAge: 0,
      timeout: 15000
    });
    state.sensorGps = 'searching';
  } else if (!navigator.geolocation) {
    state.sensorGps = 'unavailable';
  }
  if (!sensors.orientationOn) {
    window.addEventListener('deviceorientationabsolute', onOrientation, true);
    window.addEventListener('deviceorientation', onOrientation, true);
    sensors.orientationOn = true;
  }
  if (!sensors.motionOn) {
    window.addEventListener('devicemotion', onMotion);
    sensors.motionOn = true;
  }
  startAbsoluteSensor();
}

function stopLiveSensors() {
  if (sensors.watchId != null && navigator.geolocation) {
    navigator.geolocation.clearWatch(sensors.watchId);
    sensors.watchId = null;
  }
  if (sensors.orientationOn) {
    window.removeEventListener('deviceorientationabsolute', onOrientation, true);
    window.removeEventListener('deviceorientation', onOrientation, true);
    sensors.orientationOn = false;
  }
  if (sensors.motionOn) {
    window.removeEventListener('devicemotion', onMotion);
    sensors.motionOn = false;
  }
  if (sensors.absSensor) {
    try { sensors.absSensor.stop(); } catch (error) {}
    sensors.absSensor = null;
  }
  if (state.mode === 'live' && document.visibilityState === 'hidden') {
    state.sensorGps = 'paused';
    state.sensorCompass = 'paused';
    state.sensorMotion = 'paused';
  }
}

function startAbsoluteSensor() {
  if (sensors.absSensor || typeof AbsoluteOrientationSensor !== 'function') return;
  try {
    const sensor = new AbsoluteOrientationSensor({ frequency: 20 });
    sensor.onreading = () => {
      if (performance.now() - state.eventCompassTs < 400) return;
      const heading = headingFromQuaternion(sensor.quaternion);
      if (heading == null) return;
      noteCompass(heading, null, 'quaternion');
    };
    sensor.onerror = () => {
      if (state.sensorCompass !== 'live') state.sensorCompass = 'blocked';
    };
    sensor.start();
    sensors.absSensor = sensor;
  } catch (error) {
    if (state.sensorCompass !== 'live') state.sensorCompass = 'unavailable';
  }
}

async function requestSensorPermissions() {
  const jobs = [];
  try {
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
      jobs.push(DeviceOrientationEvent.requestPermission());
    }
    if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
      jobs.push(DeviceMotionEvent.requestPermission());
    }
    if (!jobs.length) return true;
    const results = await Promise.all(jobs);
    const granted = results.every((result) => result === 'granted');
    if (!granted) state.sensorCompass = 'denied';
    return granted;
  } catch (error) {
    state.sensorCompass = 'denied';
    return false;
  }
}

function pageFocused() {
  return typeof document !== 'undefined'
    && document.visibilityState === 'visible'
    && document.hasFocus();
}

function onWakeRelease(event) {
  if (event && event.target && event.target !== wakeLock) return;
  wakeLock = null;
  state.awake = false;
  paintWake();
  if (wantWake && pageFocused()) holdWake(true);
}

function ensureNoSleepVideo() {
  if (noSleepVideo) return noSleepVideo;
  const video = document.createElement('video');
  video.setAttribute('playsinline', '');
  video.setAttribute('webkit-playsinline', '');
  video.muted = true;
  video.defaultMuted = true;
  video.loop = true;
  video.src = NO_SLEEP_SRC;
  video.setAttribute('aria-hidden', 'true');
  video.tabIndex = -1;
  video.style.cssText = 'position:fixed;width:1px;height:1px;left:0;bottom:0;opacity:0.01;pointer-events:none;';
  document.body.appendChild(video);
  noSleepVideo = video;
  return video;
}

function noSleepPlaying() {
  return Boolean(noSleepVideo && !noSleepVideo.paused && wantNoSleep);
}

function armNoSleep() {
  if (!pageFocused()) return;
  wantNoSleep = true;
  const video = ensureNoSleepVideo();
  video.muted = true;
  const pending = video.play();
  if (pending && pending.catch) pending.catch(() => {});
}

function stopNoSleep() {
  wantNoSleep = false;
  if (noSleepVideo) noSleepVideo.pause();
}

async function holdWake(on) {
  const token = ++wakeToken;
  const allow = Boolean(on) && pageFocused();
  wantWake = allow;
  if (!allow) {
    const lock = wakeLock;
    wakeLock = null;
    if (lock) {
      try { await lock.release(); } catch (error) {}
    }
    stopNoSleep();
    if (token !== wakeToken) return;
    state.awake = false;
    state.wakeNote = '';
    paintWake();
    return;
  }
  if (wakeLock) {
    stopNoSleep();
    state.awake = true;
    state.wakeNote = '';
    paintWake();
    return;
  }
  if (!navigator.wakeLock) {
    state.awake = noSleepPlaying();
    state.wakeNote = state.awake ? 'Holding the screen with a silent video' : 'Tap the screen once to keep it awake';
    paintWake();
    return;
  }
  try {
    const lock = await navigator.wakeLock.request('screen');
    if (token !== wakeToken || !wantWake) {
      try { await lock.release(); } catch (error) {}
      return;
    }
    wakeLock = lock;
    wakeLock.addEventListener('release', onWakeRelease);
    stopNoSleep();
    state.awake = true;
    state.wakeNote = '';
  } catch (error) {
    if (token !== wakeToken) return;
    state.awake = noSleepPlaying();
    state.wakeNote = state.awake ? 'Holding the screen with a silent video' : 'Tap the screen once to keep it awake';
  }
  paintWake();
}

function paintWake() {
  document.documentElement.dataset.awake = state.awake ? 'yes' : 'no';
  if (els.wakeDot) els.wakeDot.classList.toggle('on', state.awake);
  if (els.wakeState) {
    const text = document.visibilityState !== 'visible'
      ? 'Resting while Field Nav is in the background'
      : state.awake
        ? 'Screen awake while Field Nav is open'
        : (state.wakeNote || 'Requesting screen wake');
    setText(els.wakeState, text);
  }
}

function audioNeedsResume() {
  return audioCtx && audioCtx.state !== 'running' && audioCtx.state !== 'closed';
}

function ensureAudio() {
  try {
    if (navigator.audioSession) navigator.audioSession.type = 'playback';
  } catch (error) {}
  const Context = window.AudioContext || window.webkitAudioContext;
  if (!Context) return null;
  if (!audioCtx) {
    audioCtx = new Context();
    audioCtx.addEventListener('statechange', () => {
      if (document.visibilityState === 'visible' && state.running && state.audio && audioNeedsResume()) {
        audioCtx.resume().catch(() => {});
      }
    });
  }
  if (audioNeedsResume()) audioCtx.resume().catch(() => {});
  return audioCtx;
}

function tone(frequency, panValue) {
  const ctx = audioCtx;
  if (!ctx || ctx.state !== 'running') return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'square';
  osc.frequency.value = frequency;
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.001, 0.2 * state.volume), now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
  let node = gain;
  if (ctx.createStereoPanner) {
    const pan = ctx.createStereoPanner();
    pan.pan.value = panValue;
    gain.connect(pan);
    node = pan;
  }
  osc.connect(gain);
  node.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.13);
  state.beepFlash = performance.now();
  state.beepCount += 1;
}

function serviceAudio(steer) {
  if (!state.audio || !state.running || document.visibilityState !== 'visible') return;
  if (!steer || steer.steer == null) return;
  const magnitude = Math.abs(steer.steer);
  if (magnitude < state.deadbandM) return;
  const span = clamp((magnitude - state.deadbandM) / 2.5, 0, 1);
  const interval = 760 - span * 600;
  const now = performance.now();
  if (now - lastBeep < interval) return;
  lastBeep = now;
  if (!ensureAudio()) return;
  tone(steer.steer > 0 ? 784 : 494, steer.steer > 0 ? 0.9 : -0.9);
}

function pauseField() {
  if (state.running && !guidancePausedAt) {
    guidancePausedAt = performance.now();
    const pos = vehicle();
    if (pos) {
      state.gaps.push({ x: pos.x, y: pos.y, t: Date.now() });
      saveFieldSoon();
    }
  }
  state.turn = null;
  state.lastPaint = null;
  clearHeadingLock();
  clearAPlusSettle();
  if (audioCtx && audioCtx.state === 'running') audioCtx.suspend();
  stopLiveSensors();
  stopLoop();
  stopNoSleep();
  holdWake(false);
}

function syncSession() {
  const visible = document.visibilityState === 'visible';
  if (!visible) {
    pauseField();
    paintWake();
    return;
  }
  if (guidancePausedAt && state.running) {
    const elapsed = (performance.now() - guidancePausedAt) / 1000;
    guidancePausedAt = 0;
    if (elapsed >= 0.5) {
      const seconds = Math.max(1, Math.round(elapsed));
      toast(`Guidance was paused for ${seconds} s. Coverage may have a gap.`);
    }
  } else guidancePausedAt = 0;
  holdWake(true);
  if (!state.running) {
    stopLiveSensors();
    stopLoop();
    if (audioCtx && audioCtx.state === 'running') audioCtx.suspend();
    paintWake();
    return;
  }
  if (state.mode === 'live') startLiveSensors();
  if (state.audio) ensureAudio();
  startLoop();
  paintWake();
}

function reviveGps() {
  if (state.mode !== 'live' || !state.running || document.visibilityState !== 'visible') return;
  if (state.gpsError === 'Location permission denied') return;
  const age = state.lastRawFixTs ? (performance.now() - state.lastRawFixTs) / 1000 : (state.fix ? (performance.now() - state.fix.localTs) / 1000 : 999);
  if (age < 8 || performance.now() - gpsRestartAt < 8000) return;
  gpsRestartAt = performance.now();
  if (sensors.watchId != null && navigator.geolocation) {
    navigator.geolocation.clearWatch(sensors.watchId);
    sensors.watchId = null;
  }
  state.sensorGps = 'searching';
  startLiveSensors();
}

function showSplash() {
  if (state.mode === 'demo') {
    Object.assign(state, liveHold || {});
    liveHold = null;
    state.applying = false;
    state.lastPaint = null;
    rebuildCoverage();
  }
  state.mode = 'idle';
  state.running = false;
  els.splash.hidden = false;
  els.cab.hidden = true;
  document.body.dataset.steer = 'none';
  syncSession();
}

function showCab() {
  els.splash.hidden = true;
  els.cab.hidden = false;
  resizeCanvas();
  paintStatic();
}

function enterDemo() {
  if (state.mode !== 'demo') liveHold = snapshotLive();
  state.mode = 'demo';
  state.running = true;
  resetDemoPath();
  showCab();
  syncSession();
}

async function enterLive() {
  if (state.mode === 'demo' && liveHold) {
    Object.assign(state, liveHold);
    liveHold = null;
    rebuildCoverage();
    if (state.stable) resetMotionFilter(motionFilter, state.stable.x, state.stable.y, (state.fix && state.fix.acc) || 4);
  }
  state.mode = 'live';
  state.running = true;
  state.applying = false;
  state.lastPaint = null;
  showCab();
  syncSession();
}

function useStraightLine() {
  if (state.guide === 'ab' || !abPair()) return false;
  state.guide = 'ab';
  state.passLock = null;
  state.turn = null;
  state.rowPoints = [];
  toast(state.b ? 'Guiding on A-B' : 'Guiding on A+');
  paintToggles();
  return true;
}

function markA() {
  if (useStraightLine()) return;
  if (state.a && state.b) {
    toast('Clear the line in settings to mark a new A');
    return;
  }
  const pos = markFix();
  if (!pos) {
    toast('Waiting for a GPS fix');
    return;
  }
  state.a = { x: pos.x, y: pos.y };
  state.b = null;
  state.aHeading = null;
  state.guide = 'ab';
  state.passLock = null;
  state.turn = null;
  clearHeadingLock();
  clearAPlusSettle();
  if (state.mode === 'live' && state.fix && state.origin) {
    state.aGeo = toGeo(pos.x, pos.y);
    state.bGeo = null;
    saveFieldSoon();
  }
  const rough = state.mode === 'live' && accuracyBlocksWork();
  toast(rough
    ? 'A marked. GPS is wider than 40 ft, so this point may be off.'
    : 'A marked. Drive straight to set the A+ heading.');
  state.applying = true;
  state.lastPaint = null;
  paintStatic();
}

function lockAPlus() {
  if (state.guide !== 'ab' || !state.a || state.b || state.aHeading != null) {
    clearAPlusSettle();
    return;
  }
  const sample = headingAgreement();
  if (sample == null || (aPlusHold != null && Math.abs(angleDelta(aPlusHold, sample)) > 8)) {
    aPlusSince = 0;
    aPlusHold = sample;
    return;
  }
  if (!aPlusSince) aPlusSince = performance.now();
  aPlusHold = sample;
  if (performance.now() - aPlusSince < 1000) return;
  state.aHeading = sample;
  clearAPlusSettle();
  saveFieldSoon();
  toast('A+ set. The line follows your heading through A.');
}

function toGeo(x, y) {
  const lat0 = state.origin.lat * Math.PI / 180;
  return {
    lat: state.origin.lat + (y / EARTH) * 180 / Math.PI,
    lon: state.origin.lon + (x / (EARTH * Math.cos(lat0))) * 180 / Math.PI
  };
}

function markB() {
  if (!state.a) {
    toast('Mark A first');
    return;
  }
  if (state.b) {
    if (useStraightLine()) return;
    toast('B is already set');
    return;
  }
  const pos = markFix();
  if (!pos) {
    toast('Waiting for a GPS fix');
    return;
  }
  const distance = Math.hypot(pos.x - state.a.x, pos.y - state.a.y);
  if (distance < 8) {
    toast('Drive a bit farther down the row');
    return;
  }
  state.aHeading = null;
  state.b = { x: pos.x, y: pos.y };
  state.guide = 'ab';
  clearHeadingLock();
  clearAPlusSettle();
  if (state.mode === 'live' && state.origin) {
    state.bGeo = toGeo(pos.x, pos.y);
    saveFieldSoon();
  }
  const rough = state.mode === 'live' && accuracyBlocksWork();
  const loose = !lineReady(distance);
  if (rough) toast('B marked. GPS is wider than 40 ft, so this point may be off.');
  else if (loose) toast('B marked. The line is still short, so the heading can wander.');
  else toast('B marked. Apply is on.');
  state.applying = true;
  state.lastPaint = null;
  paintStatic();
}

function setApplying(on) {
  state.applying = on;
  state.lastPaint = null;
  paintToggles();
}

function clearContour() {
  state.nextPoints = [];
  state.rowPoints = [];
  state.turn = null;
  if (state.guide !== 'ab') state.guide = 'ab';
  saveFieldSoon();
  toast('Contour line cleared');
  paintStatic();
}

function curveReady() {
  return state.nextPoints.length >= 2;
}

function contourRecording() {
  return state.guide === 'next' && state.nextPoints.length < 2;
}

function toggleNext() {
  if (contourRecording()) {
    if (!state.applying) {
      state.applying = true;
      state.lastPaint = null;
      toast('Recording contour. Drive the row.');
      paintStatic();
      return;
    }
    if (state.rowPoints.length >= 2 && polylineLength(state.rowPoints) >= 8) {
      finishRow(null);
      return;
    }
    toast('Drive the contour, then tap Recording again');
    return;
  }
  if (curveReady()) {
    if (state.guide === 'ab') {
      state.guide = 'next';
      state.passLock = null;
      state.turn = null;
      clearHeadingLock();
      clearAPlusSettle();
      state.rowPoints = [];
      state.applying = true;
      state.lastPaint = null;
      toast('Guiding on contour');
      paintStatic();
      return;
    }
    toast('Contour is set. Clear it in settings to record a new one.');
    return;
  }
  const pos = vehicle();
  if (!pos) {
    toast('Waiting for a GPS fix');
    return;
  }
  state.guide = 'next';
  state.passLock = null;
  state.turn = null;
  clearHeadingLock();
  clearAPlusSettle();
  state.rowPoints = [];
  state.applying = true;
  state.lastPaint = null;
  saveFieldSoon();
  toast('Recording contour. Drive the row.');
  paintStatic();
}

function clearLine() {
  state.a = null;
  state.b = null;
  state.aGeo = null;
  state.bGeo = null;
  state.aHeading = null;
  state.nudgeM = 0;
  state.passLock = null;
  state.turn = null;
  saveFieldSoon();
  toast('A-B line cleared');
  paintStatic();
}

function newField() {
  state.origin = null;
  state.a = null;
  state.b = null;
  state.aGeo = null;
  state.bGeo = null;
  state.segments = [];
  state.nudgeM = 0;
  state.passLock = null;
  state.appliedM2 = 0;
  state.passes = {};
  state.passTravel = {};
  state.gaps = [];
  state.coverageFull = false;
  state.fieldBoomM = state.boomM;
  state.gpsDegraded = false;
  state.rawAgree = [];
  motionFilter = createMotionFilter();
  state.nextPoints = [];
  state.rowPoints = [];
  state.aHeading = null;
  state.guide = 'ab';
  state.turn = null;
  clearHeadingLock();
  clearAPlusSettle();
  state.stable = null;
  state.fix = null;
  state.lastPaint = null;
  gpsTrail.length = 0;
  coverage.ox = 0;
  coverage.oy = 0;
  rebuildCoverage();
  if (state.mode === 'demo') {
    demo.x = 0;
    demo.y = 0;
    demo.heading = 0;
  } else saveFieldNow();
  toast('Field cleared');
  paintStatic();
}

function currentPassNumber() {
  const guide = guidanceFrom(vehicle(), currentHeading());
  if (guide) return guide.pass;
  return state.passLock || 0;
}

function screenAnchor() {
  return { cx: els.map.width / 2, cy: els.map.height * 0.64 };
}

function setZoom(next) {
  if (!Number.isFinite(next) || next <= 0) return false;
  state.zoom = next;
  return true;
}

function pixelsPerMeter() {
  return BASE_PPM * state.zoom * (els.map.width / Math.max(1, els.map.getBoundingClientRect().width));
}

function applyWorldTransform(headingDeg, pos, ctx) {
  const ppm = pixelsPerMeter();
  const heading = headingDeg * Math.PI / 180;
  const cos = Math.cos(heading);
  const sin = Math.sin(heading);
  const anchor = screenAnchor();
  const target = ctx || els.ctx;
  target.setTransform(
    ppm * cos, -ppm * sin,
    -ppm * sin, -ppm * cos,
    anchor.cx - pos.x * ppm * cos + pos.y * ppm * sin,
    anchor.cy + pos.x * ppm * sin + pos.y * ppm * cos
  );
  return ppm;
}

function resizeCanvas() {
  const rect = els.map.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.max(1, Math.round(rect.width * dpr));
  const height = Math.max(1, Math.round(rect.height * dpr));
  if (els.map.width !== width || els.map.height !== height) {
    els.map.width = width;
    els.map.height = height;
  }
}

function drawGrid(ctx, pos, ppm) {
  const step = 20;
  const range = Math.max(els.map.width, els.map.height) / Math.max(ppm, 0.01);
  const x0 = Math.floor((pos.x - range) / step) * step;
  const y0 = Math.floor((pos.y - range) / step) * step;
  ctx.beginPath();
  ctx.strokeStyle = 'rgba(232, 228, 222, 0.07)';
  ctx.lineWidth = 1 / ppm;
  for (let x = x0; x <= pos.x + range; x += step) {
    ctx.moveTo(x, pos.y - range);
    ctx.lineTo(x, pos.y + range);
  }
  for (let y = y0; y <= pos.y + range; y += step) {
    ctx.moveTo(pos.x - range, y);
    ctx.lineTo(pos.x + range, y);
  }
  ctx.stroke();
}

function offsetPolyline(points, distance) {
  return points.map((point, index) => {
    let lx = 0;
    let ly = 0;
    if (index < points.length - 1) {
      const dx = points[index + 1].x - point.x;
      const dy = points[index + 1].y - point.y;
      const len = Math.hypot(dx, dy) || 1;
      lx += -dy / len;
      ly += dx / len;
    }
    if (index > 0) {
      const dx = point.x - points[index - 1].x;
      const dy = point.y - points[index - 1].y;
      const len = Math.hypot(dx, dy) || 1;
      lx += -dy / len;
      ly += dx / len;
    }
    const len = Math.hypot(lx, ly) || 1;
    return { x: point.x + (lx / len) * distance, y: point.y + (ly / len) * distance };
  });
}

function strokeWithShade(ctx, ppm, color, widthPx) {
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.34)';
  ctx.lineWidth = (widthPx + 2.2) / ppm;
  ctx.stroke();
  ctx.strokeStyle = color;
  ctx.lineWidth = widthPx / ppm;
  ctx.stroke();
}

function drawPolyline(ctx, ppm, path, active) {
  if (path.length < 2) return;
  ctx.beginPath();
  path.forEach((point, index) => {
    if (index) ctx.lineTo(point.x, point.y);
    else ctx.moveTo(point.x, point.y);
  });
  strokeWithShade(ctx, ppm, active ? 'rgba(194, 59, 85, 0.96)' : 'rgba(61, 126, 224, 0.55)', active ? 2.5 : 1.2);
}

function extendPath(points, distance) {
  if (points.length < 2) return points;
  const head = pathHeading(points, false, 25);
  const tail = pathHeading(points, true, 25);
  if (!head || !tail) return points;
  return [
    { x: head.x - head.ux * distance, y: head.y - head.uy * distance },
    ...points,
    { x: tail.x + tail.ux * distance, y: tail.y + tail.uy * distance }
  ];
}

function visiblePassCount() {
  return PASS_SPAN;
}

function drawFaintLine(ctx, ppm, a, b) {
  const frame = lineFrame(a, b);
  if (!frame) return;
  ctx.beginPath();
  ctx.moveTo(a.x - frame.ux * 4000, a.y - frame.uy * 4000);
  ctx.lineTo(a.x + frame.ux * 4000, a.y + frame.uy * 4000);
  strokeWithShade(ctx, ppm, 'rgba(232, 228, 222, 0.55)', 1.2);
}

function drawContour(ctx, ppm, guide, points) {
  const path = extendPath(points, 2000);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (!guide || !guide.contour) {
    drawPolyline(ctx, ppm, path, true);
    return;
  }
  const count = visiblePassCount(ppm);
  for (let offset = -count; offset <= count; offset += 1) {
    const lineOffset = (guide.pass + offset) * state.boomM + state.nudgeM;
    drawPolyline(ctx, ppm, offsetPolyline(path, lineOffset), offset === 0);
  }
}

function swathColor(offset, pass) {
  if (offset === 0) return 'rgba(194, 59, 85, 0.96)';
  if (pass === 0) return 'rgba(232, 228, 222, 0.72)';
  return Math.abs(offset) === 1 ? 'rgba(61, 126, 224, 0.8)' : 'rgba(61, 126, 224, 0.4)';
}

function drawSwaths(ctx, pos, ppm, guide) {
  if (!guide || guide.contour) return;
  const { frame } = guide;
  ctx.lineCap = 'butt';
  const count = visiblePassCount(ppm);
  for (let offset = -count; offset <= count; offset += 1) {
    const pass = guide.pass + offset;
    const lineOffset = pass * state.boomM + state.nudgeM;
    const px = state.a.x + frame.lx * lineOffset;
    const py = state.a.y + frame.ly * lineOffset;
    ctx.beginPath();
    ctx.moveTo(px - frame.ux * 4000, py - frame.uy * 4000);
    ctx.lineTo(px + frame.ux * 4000, py + frame.uy * 4000);
    strokeWithShade(ctx, ppm, swathColor(offset, pass), offset === 0 ? 2.5 : 1.2);
  }
}

function iconScale() {
  return els.map.width / Math.max(1, els.map.clientWidth || els.map.width);
}

function boomAnchor(pos, headingDeg, ppm) {
  const heading = headingDeg * Math.PI / 180;
  const back = 14 * iconScale() / ppm;
  return {
    x: pos.x - Math.sin(heading) * back,
    y: pos.y - Math.cos(heading) * back,
    heading
  };
}

function drawBoom(ctx, pos, headingDeg, ppm) {
  const heading = headingDeg * Math.PI / 180;
  const forwardX = Math.sin(heading);
  const forwardY = Math.cos(heading);
  const leftX = -forwardY;
  const leftY = forwardX;
  const scale = iconScale();
  const back = 15 * scale / ppm;
  const thick = 7 * scale / ppm;
  const half = state.boomM / 2;
  const cx = pos.x - forwardX * back;
  const cy = pos.y - forwardY * back;
  const alongX = forwardX * (thick / 2);
  const alongY = forwardY * (thick / 2);
  const sideX = leftX * half;
  const sideY = leftY * half;
  ctx.beginPath();
  ctx.moveTo(cx + alongX + sideX, cy + alongY + sideY);
  ctx.lineTo(cx + alongX - sideX, cy + alongY - sideY);
  ctx.lineTo(cx - alongX - sideX, cy - alongY - sideY);
  ctx.lineTo(cx - alongX + sideX, cy - alongY + sideY);
  ctx.closePath();
  ctx.fillStyle = state.applying ? '#3dce55' : '#8d948c';
  ctx.fill();
}

function drawVehicleArrow(ctx, pos, headingDeg) {
  const heading = headingDeg * Math.PI / 180;
  const fx = Math.sin(heading);
  const fy = Math.cos(heading);
  const rx = Math.cos(heading);
  const ry = -Math.sin(heading);
  const nose = 2.6;
  const tail = 1.6;
  const half = 1.35;
  ctx.beginPath();
  ctx.moveTo(pos.x + fx * nose, pos.y + fy * nose);
  ctx.lineTo(pos.x - fx * tail + rx * half, pos.y - fy * tail + ry * half);
  ctx.lineTo(pos.x - fx * tail - rx * half, pos.y - fy * tail - ry * half);
  ctx.closePath();
  ctx.fillStyle = '#e6b325';
  ctx.fill();
  ctx.lineJoin = 'round';
  ctx.lineWidth = 0.16;
  ctx.strokeStyle = '#3a2a08';
  ctx.stroke();
}

function drawMarker(ctx, point, ppm, color) {
  ctx.beginPath();
  ctx.arc(point.x, point.y, 5 / ppm, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

function drawGapHatches(ctx, ppm) {
  if (!state.gaps.length || !(ppm > 0)) return;
  state.gaps.forEach((gap) => {
    const s = 7 / ppm;
    ctx.save();
    ctx.beginPath();
    ctx.rect(gap.x - s, gap.y - s, s * 2, s * 2);
    ctx.clip();
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(232, 180, 60, 0.95)';
    ctx.lineWidth = 1.4 / ppm;
    for (let i = -3; i <= 3; i += 1) {
      ctx.moveTo(gap.x - s + i * s * 0.7, gap.y - s);
      ctx.lineTo(gap.x - s + i * s * 0.7 + s * 2, gap.y + s);
    }
    ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = 'rgba(232, 180, 60, 0.95)';
    ctx.lineWidth = 1.6 / ppm;
    ctx.strokeRect(gap.x - s, gap.y - s, s * 2, s * 2);
  });
}

function drawCoverage(ctx, pos, ppm) {
  if (!coverage.canvas || !pos || !(ppm > 0)) return;
  const canvas = els.map;
  const anchor = screenAnchor();
  const far = Math.hypot(
    Math.max(anchor.cx, canvas.width - anchor.cx),
    Math.max(anchor.cy, canvas.height - anchor.cy)
  ) / ppm + state.boomM + 8;
  const minX = pos.x - far;
  const maxX = pos.x + far;
  const minY = pos.y - far;
  const maxY = pos.y + far;
  const spanX = (maxX - minX) * COVERAGE_PPM;
  const spanY = (maxY - minY) * COVERAGE_PPM;
  const sx = BUFFER_CENTER + (minX - coverage.ox) * COVERAGE_PPM;
  const sy = BUFFER_CENTER - (maxY - coverage.oy) * COVERAGE_PPM;
  const x0 = Math.max(0, Math.floor(sx));
  const y0 = Math.max(0, Math.floor(sy));
  const x1 = Math.min(BUFFER, Math.ceil(sx + spanX));
  const y1 = Math.min(BUFFER, Math.ceil(sy + spanY));
  if (x1 - x0 < 1 || y1 - y0 < 1) return;
  const srcW = x1 - x0;
  const srcH = y1 - y0;
  const worldW = srcW / COVERAGE_PPM;
  const worldH = srcH / COVERAGE_PPM;
  const place = boomAnchor(pos, currentHeading() || 0, ppm);
  const worldX = coverage.ox + (x0 - BUFFER_CENTER) / COVERAGE_PPM + (place.x - pos.x);
  const northY = coverage.oy + (BUFFER_CENTER - y0) / COVERAGE_PPM + (place.y - pos.y);
  const southY = northY - worldH;
  const midY = (northY + southY) / 2;
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.translate(worldX, midY);
  ctx.scale(1, -1);
  ctx.translate(-worldX, -midY);
  ctx.drawImage(coverage.canvas, x0, y0, srcW, srcH, worldX, southY, worldW, worldH);
  ctx.restore();
}

const aerialImages = new Map();
let aerialEpoch = 0;
let mapFrame = null;
let mapFrameCtx = null;

function mercatorTile(lat, lon, z) {
  const n = 2 ** z;
  const x = Math.floor((lon + 180) / 360 * n);
  const latRad = lat * Math.PI / 180;
  const y = Math.floor((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2 * n);
  return { x: clamp(x, 0, n - 1), y: clamp(y, 0, n - 1), z };
}

function tileLatLon(x, y, z) {
  const n = 2 ** z;
  return {
    west: x / n * 360 - 180,
    east: (x + 1) / n * 360 - 180,
    north: Math.atan(Math.sinh(Math.PI * (1 - 2 * y / n))) * 180 / Math.PI,
    south: Math.atan(Math.sinh(Math.PI * (1 - 2 * (y + 1) / n))) * 180 / Math.PI
  };
}

function aerialLevel(lat, ppm) {
  const metersPerPixel = 1 / Math.max(ppm, 0.25);
  const cos = Math.max(0.2, Math.cos(lat * Math.PI / 180));
  return clamp(Math.round(Math.log2((156543.03392 * cos) / metersPerPixel)), 14, 16);
}

function screenToWorld(sx, sy, pos, headingDeg, ppm) {
  const heading = headingDeg * Math.PI / 180;
  const cos = Math.cos(heading);
  const sin = Math.sin(heading);
  const anchor = screenAnchor();
  const dx = sx - anchor.cx;
  const dy = sy - anchor.cy;
  const a = ppm * cos;
  const b = -ppm * sin;
  const c = -ppm * sin;
  const d = -ppm * cos;
  const det = a * d - c * b;
  return {
    x: pos.x + (d * dx - c * dy) / det,
    y: pos.y + (-b * dx + a * dy) / det
  };
}

function tilesForView(pos, headingDeg, ppm) {
  if (!state.origin || !els.map) return [];
  const z = aerialLevel(state.origin.lat, ppm);
  const corners = [[0, 0], [els.map.width, 0], [els.map.width, els.map.height], [0, els.map.height]];
  const tiles = corners.map(([sx, sy]) => {
    const world = screenToWorld(sx, sy, pos, headingDeg, ppm);
    const geo = toGeo(world.x, world.y);
    return mercatorTile(geo.lat, geo.lon, z);
  });
  let minX = Math.min(...tiles.map((tile) => tile.x));
  let maxX = Math.max(...tiles.map((tile) => tile.x));
  let minY = Math.min(...tiles.map((tile) => tile.y));
  let maxY = Math.max(...tiles.map((tile) => tile.y));
  if (maxX - minX > 4) {
    const mid = Math.round((minX + maxX) / 2);
    minX = mid - 2;
    maxX = mid + 2;
  }
  if (maxY - minY > 4) {
    const mid = Math.round((minY + maxY) / 2);
    minY = mid - 2;
    maxY = mid + 2;
  }
  const list = [];
  for (let x = minX; x <= maxX; x += 1) {
    for (let y = minY; y <= maxY; y += 1) list.push({ x, y, z });
  }
  return list;
}

function aerialUrl(tile) {
  return `https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/tile/${tile.z}/${tile.y}/${tile.x}`;
}

function imageFromBlob(blob) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(blob);
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('tile'));
    };
    img.src = objectUrl;
  });
}

function imageFromUrl(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('tile'));
    img.src = url;
  });
}

async function readAerialBlob(url) {
  if (typeof caches === 'undefined') {
    const response = await fetch(url);
    if (!response.ok) throw new Error('tile');
    return response.blob();
  }
  const cache = await caches.open(AERIAL_CACHE);
  const cached = await cache.match(url);
  if (cached && cached.ok) return cached.blob();
  const response = await fetch(url);
  if (!response.ok) throw new Error('tile');
  try { await cache.put(url, response.clone()); } catch (error) {}
  return response.blob();
}

function loadAerialTile(tile) {
  const key = `${tile.z}/${tile.x}/${tile.y}`;
  const existing = aerialImages.get(key);
  if (existing && (existing.status === 'loading' || existing.status === 'ready')) return;
  if (existing && existing.status === 'error' && existing.retryAt > Date.now()) return;
  const attempts = existing && existing.attempts ? existing.attempts : 0;
  aerialImages.set(key, { status: 'loading', img: null, attempts, retryAt: 0 });
  const url = aerialUrl(tile);
  const fail = () => {
    const wait = Math.min(30000, 2000 * (2 ** Math.min(attempts, 4)));
    aerialImages.set(key, { status: 'error', img: null, attempts: attempts + 1, retryAt: Date.now() + wait });
  };
  const ready = (img) => {
    aerialImages.set(key, { status: 'ready', img, attempts: 0, retryAt: 0 });
    aerialEpoch += 1;
  };
  readAerialBlob(url).then(imageFromBlob).then(ready).catch(() => {
    imageFromUrl(url).then(ready).catch(fail);
  });
  if (aerialImages.size > 80) {
    const drop = aerialImages.keys().next().value;
    if (drop && drop !== key) aerialImages.delete(drop);
  }
}

function paintAerialTile(ctx, tile, img, ppm) {
  const bounds = tileLatLon(tile.x, tile.y, tile.z);
  const nw = toLocal(bounds.north, bounds.west, state.origin);
  const se = toLocal(bounds.south, bounds.east, state.origin);
  const width = se.x - nw.x;
  const height = nw.y - se.y;
  if (!(width > 0) || !(height > 0) || !img.width || !img.height) return;
  const bleed = 2 / Math.max(ppm, 0.01);
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.translate(nw.x - bleed, nw.y + bleed);
  ctx.scale((width + bleed * 2) / img.width, -(height + bleed * 2) / img.height);
  ctx.drawImage(img, 0, 0);
  ctx.restore();
}

function drawAerial(ctx, pos, headingDeg, ppm) {
  if (!state.aerial || !state.origin) return;
  const now = Date.now();
  tilesForView(pos, headingDeg, ppm).forEach((tile) => {
    const entry = aerialImages.get(`${tile.z}/${tile.x}/${tile.y}`);
    if (!entry || (entry.status === 'error' && entry.retryAt <= now)) loadAerialTile(tile);
    else if (entry.status === 'ready' && entry.img) paintAerialTile(ctx, tile, entry.img, ppm);
  });
}

function frameContext() {
  const canvas = els.map;
  if (!mapFrame || mapFrame.width !== canvas.width || mapFrame.height !== canvas.height) {
    mapFrame = document.createElement('canvas');
    mapFrame.width = canvas.width;
    mapFrame.height = canvas.height;
    mapFrameCtx = mapFrame.getContext('2d', { alpha: false });
  }
  return mapFrameCtx || els.ctx;
}

function presentMap(ctx) {
  if (ctx !== els.ctx && mapFrame) {
    els.ctx.setTransform(1, 0, 0, 1, 0, 0);
    els.ctx.drawImage(mapFrame, 0, 0);
  }
}

function draw() {
  const canvas = els.map;
  const ctx = frameContext();
  const width = canvas.width;
  const height = canvas.height;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#101410';
  ctx.fillRect(0, 0, width, height);
  const pos = vehicle();
  if (!pos) {
    ctx.fillStyle = '#a8b5a6';
    ctx.font = `${16 * Math.min(window.devicePixelRatio || 1, 2)}px Segoe UI, sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('Waiting for a satellite fix', width / 2, height / 2);
    presentMap(ctx);
    return;
  }
  const heading = currentHeading();
  const headingDeg = heading == null ? 0 : heading;
  const ppm = applyWorldTransform(headingDeg, pos, ctx);
  drawAerial(ctx, pos, headingDeg, ppm);
  recenterCoverage(pos);
  drawCoverage(ctx, pos, ppm);
  drawGrid(ctx, pos, ppm);
  const guide = guidanceNow();
  const curve = activeCurve();
  if (curve) {
    drawContour(ctx, ppm, guide, curve);
    const pair = abPair();
    if (pair) drawFaintLine(ctx, ppm, pair.a, pair.b);
  } else drawSwaths(ctx, pos, ppm, guide);
  if (state.guide === 'ab' && state.nextPoints.length >= 2) drawPolyline(ctx, ppm, state.nextPoints, false);
  if (state.rowPoints.length >= 2) drawPolyline(ctx, ppm, state.rowPoints, true);
  if (state.a) drawMarker(ctx, state.a, ppm, '#2f9a45');
  if (state.b) drawMarker(ctx, state.b, ppm, '#d23b3b');
  drawBoom(ctx, pos, headingDeg, ppm);
  drawVehicleArrow(ctx, pos, headingDeg);
  drawGapHatches(ctx, ppm);

  if (els.rose) els.rose.style.setProperty('--deg', `${-headingDeg}deg`);
  presentMap(ctx);
}

function paintLightbar(guide) {
  let mode = 'none';
  let lights = 0;
  if (guide) {
    const magnitude = Math.abs(guide.steer);
    if (magnitude < state.deadbandM) mode = 'on';
    else {
      mode = guide.steer > 0 ? 'right' : 'left';
      lights = clamp(Math.round((magnitude - state.deadbandM) / 0.1524), 1, 8);
    }
  }
  const signature = `${mode}:${lights}`;
  if (signature === barSig) return;
  barSig = signature;
  const peg = lights >= 8;
  Array.from(els.lightbar.children).forEach((led, index) => {
    const dist = index - 8;
    led.className = `led${index === 8 ? ' center' : ''}`;
    if (mode === 'on' && Math.abs(dist) <= 1) led.classList.add('on-line');
    if (mode === 'right' && dist > 0 && dist <= lights) led.classList.add('on-right');
    if (mode === 'left' && dist < 0 && -dist <= lights) led.classList.add('on-left');
    if (peg && ((mode === 'right' && index === 16) || (mode === 'left' && index === 0))) led.classList.add('peg');
  });
}

function updateBand(steer) {
  if (steer == null) {
    state.steerBand = 'none';
    return;
  }
  const magnitude = Math.abs(steer);
  if (state.steerBand === 'on' || state.steerBand === 'none') {
    if (magnitude > state.deadbandM + 0.05) state.steerBand = steer > 0 ? 'right' : 'left';
    else state.steerBand = 'on';
  } else if (magnitude < state.deadbandM - 0.03) state.steerBand = 'on';
  else state.steerBand = steer > 0 ? 'right' : 'left';
}

function updateReadout(guide) {
  const steer = guide ? guide.steer : null;
  if (steer == null) state.steerView = 0;
  else state.steerView += (steer - state.steerView) * 0.22;
  updateBand(steer);
  const recordingContour = contourRecording() && state.applying;
  document.body.dataset.steer = guide ? state.steerBand : 'none';
  const waiting = state.mode === 'live' && !vehicle();
  const idle = !recordingContour && !guide;
  const rawAge = state.lastRawFixTs ? (performance.now() - state.lastRawFixTs) / 1000 : 999;
  const gpsStale = state.mode === 'live' && rawAge > 15;
  els.steerDir.classList.toggle('prompt', (idle || recordingContour) && !waiting && !gpsStale);
  if (gpsStale || (waiting && !guide)) {
    setText(els.steerDir, 'WAITING FOR GPS');
  } else if (recordingContour) {
    setText(els.steerDir, 'Recording contour');
  } else if (idle) {
    setText(els.steerDir, 'set mark');
  } else if (steer == null) {
    setText(els.steerDir, 'NO HEADING');
  } else {
    setText(els.steerDir, state.steerBand === 'on' ? 'CENTER' : state.steerBand === 'right' ? 'RIGHT' : 'LEFT');
  }

  if (state.mode === 'demo') {
    setText(els.speedRead, formatSpeed(demo.speed));
    setText(els.headRead, `${Math.round(demo.heading)}°`);
  } else {
    setText(els.speedRead, formatSpeed(state.fix && state.fix.speed));
    setText(els.headRead, state.heading == null ? '—' : `${Math.round(state.heading)}°`);
  }
  paintGps();
  paintLightbar(guide);
  paintStatus(guide);
  paintToggles();
  paintWork();
}

function formatUsaCoord(value) {
  return `${value.toFixed(5)}°`;
}

function fillGpsCard() {
  const fix = state.fix;
  const live = state.mode !== 'demo' && fix && Number.isFinite(fix.lat) && Number.isFinite(fix.lon);
  els.gpsLon.hidden = false;
  setText(els.gpsLat, live ? formatUsaCoord(fix.lat) : '—');
  setText(els.gpsLon, live ? formatUsaCoord(fix.lon) : '—');
}

function gpsQuiet() {
  return !state.lastRawFixTs || performance.now() - state.lastRawFixTs > 8000;
}

function paintGps() {
  const pill = els.gpsPill;
  const view = gpsPillView({
    demo: state.mode === 'demo',
    external: state.externalGps,
    degraded: state.gpsDegraded,
    stale: state.mode !== 'demo' && gpsQuiet(),
    fix: !!state.fix,
    error: state.gpsError,
    acc: state.fix ? state.fix.acc : null
  });
  pill.className = `pill ${view.tone}`;
  setText(pill, view.text);
  if (els.gpsCard && els.gpsCard.open) fillGpsCard();
}

function patternName() {
  if (state.guide === 'next') return 'Guiding on contour';
  if (state.aHeading != null && !state.b) return 'Guiding on A+';
  return 'Guiding on A-B';
}

function paintStatus(guide) {
  if (contourRecording() && state.applying) {
    setText(els.statusLine, 'Recording contour');
    return;
  }
  if (contourRecording()) {
    setText(els.statusLine, 'set mark');
    return;
  }
  if (state.guide === 'ab' && state.a && !state.b && state.aHeading == null) {
    setText(els.statusLine, 'Drive straight to set the A+ heading');
    return;
  }
  if (!guide && state.guide === 'ab' && !abPair()) {
    setText(els.statusLine, state.mode === 'live' && !state.stable
      ? (state.gpsError || 'Waiting for a satellite fix')
      : 'Mark A at the start of a row');
    return;
  }
  let name = patternName();
  if (state.guide === 'ab' && state.a && !state.b && state.aHeading != null) {
    const pos = vehicle();
    if (pos) {
      const distance = Math.hypot(pos.x - state.a.x, pos.y - state.a.y);
      if (distance >= 8 && !lineReady(distance)) name = 'Guiding on A+ · line still loose';
      else if (lineReady(distance)) name = 'Guiding on A+ · line ready';
    }
  }
  const mode = state.passLock == null ? 'auto' : 'held';
  const pass = !guide ? '' : (guide.contour && guide.pass === 0 ? 'this row' : formatPass(guide.pass));
  setText(els.statusLine, `${name}${pass ? ` · ${pass} ${mode}` : ''}`);
}

function paintToggles() {
  els.applyBtn.classList.toggle('is-on', state.applying);
  els.applyBtn.setAttribute('aria-pressed', state.applying ? 'true' : 'false');
  setText(els.applyBtn, state.applying ? 'Applying' : 'Apply');
  const recording = contourRecording() && state.applying;
  const ready = curveReady();
  els.contourBtn.classList.toggle('is-on', recording);
  els.contourBtn.classList.toggle('is-set', ready && !recording);
  els.contourBtn.setAttribute('aria-pressed', recording || ready ? 'true' : 'false');
  setText(els.contourBtn, recording ? 'Recording' : ready ? 'Contour set' : 'Mark Contour');
  const aSet = Boolean(state.a);
  const bSet = Boolean(state.b);
  els.markA.classList.toggle('is-set', aSet);
  els.markB.classList.toggle('is-set', bSet);
  setText(els.markA, aSet && bSet ? 'A set' : aSet ? 'Reset A' : 'Mark A');
  setText(els.markB, bSet ? 'B set' : 'Mark B');
  paintPass();
}

function paintWidth() {
  setText(els.boomNum, String(boomFeet()));
}

let offsetDraft = '';
let offsetReplace = true;

function openOffsetPad() {
  offsetDraft = String(boomFeet());
  offsetReplace = true;
  setText(els.offsetEntry, offsetDraft);
  if (!els.offsetPad.open) els.offsetPad.showModal();
  const park = () => {
    if (els.offsetPad.open && document.activeElement !== els.offsetPad) els.offsetPad.focus();
  };
  park();
  requestAnimationFrame(park);
}

function showOffsetDraft() {
  setText(els.offsetEntry, offsetDraft || '0');
}

function pushOffsetDigit(digit) {
  if (offsetReplace) {
    offsetDraft = digit;
    offsetReplace = false;
  } else if (offsetDraft.length < 3) offsetDraft += digit;
  offsetDraft = offsetDraft.replace(/^0+(\d)/, '$1');
  showOffsetDraft();
}

function commitOffset() {
  if (!offsetDraft) {
    els.offsetPad.close();
    return;
  }
  const value = Number(offsetDraft);
  if (!Number.isFinite(value)) {
    els.offsetPad.close();
    return;
  }
  const feet = clamp(Math.round(value), 2, 200);
  state.boomM = feet * FEET;
  rebuildCoverage();
  saveSettings();
  paintWidth();
  els.offsetPad.close();
  if (feet !== Math.round(value)) toast(`Offset set to ${feet} ft`);
}

function paintWork() {
  const count = Object.keys(state.passes).length;
  setText(els.passChip, `${count} ${count === 1 ? 'row' : 'rows'}`);
  setText(els.acreChip, formatAcres(state.appliedM2));
  els.passChip.hidden = !state.tally;
  els.acreChip.hidden = !state.tally;
}

function paintMount() {
  document.querySelectorAll('[data-mount]').forEach((button) => {
    button.setAttribute('aria-pressed', Number(button.dataset.mount) === state.mount ? 'true' : 'false');
  });
}

function paintPass() {
  const locked = state.passLock != null;
  const label = locked ? (state.passLock === 0 ? 'AB' : `${state.passLock > 0 ? '+' : '−'}${Math.abs(state.passLock)}`) : 'Auto';
  setText(els.dockPassMode, label);
  if (els.dockPassAuto) els.dockPassAuto.setAttribute('aria-pressed', locked ? 'false' : 'true');
}

function shiftPass(direction) {
  const base = state.passLock == null ? currentPassNumber() : state.passLock;
  state.passLock = clamp(base + direction, -PASS_SPAN, PASS_SPAN);
  paintPass();
}

function setPassAuto() {
  state.passLock = null;
  paintPass();
}

function syncSheet() {
  const feet = clamp(Math.round(state.deadbandM / FEET), 1, 20);
  els.deadband.value = String(feet);
  setText(els.deadbandRead, `${feet} ft`);
  els.volume.value = String(Math.round(state.volume * 100));
  setText(els.volumeRead, `${els.volume.value}%`);
  els.tallyToggle.checked = state.tally;
  if (els.gpsLogToggle) els.gpsLogToggle.checked = state.recordGps;
  if (els.externalGps) els.externalGps.checked = state.externalGps;
  if (els.aerialToggle) els.aerialToggle.checked = state.aerial;
  paintMount();
  paintPass();
}

function paintStatic() {
  paintWidth();
  paintToggles();
  const guide = guidanceNow();
  updateReadout(guide);
}

function visibleSignature(guide) {
  const pos = vehicle();
  const fix = state.fix;
  return [
    state.mode,
    pos ? pos.x.toFixed(2) : '',
    pos ? pos.y.toFixed(2) : '',
    state.heading == null ? '' : state.heading.toFixed(1),
    guide ? guide.steer.toFixed(2) : '',
    guide ? guide.pass : '',
    state.passLock == null ? 'auto' : state.passLock,
    state.applying ? 1 : 0,
    state.steerBand,
    state.zoom.toFixed(3),
    state.deadbandM.toFixed(3),
    state.segments.length,
    state.gaps.length,
    state.nudgeM.toFixed(3),
    state.gpsDegraded ? 1 : 0,
    state.externalGps ? 1 : 0,
    state.aerial ? 1 : 0,
    aerialEpoch,
    gpsQuiet() ? 'stale' : 'fresh',
    fix ? shownFeet(fix.acc) : '',
    fix && fix.speed != null ? fix.speed.toFixed(2) : '',
    state.boomM.toFixed(3),
    els.map ? els.map.width : 0,
    els.map ? els.map.height : 0,
    state.a ? 1 : 0,
    state.b ? 1 : 0,
    state.guide,
    state.nextPoints.length,
    state.rowPoints.length,
    Object.keys(state.passes).length
  ].join('|');
}

function loop(timestamp) {
  if (!state.running || document.visibilityState !== 'visible') {
    rafId = 0;
    return;
  }
  if (!lastFrame) lastFrame = timestamp;
  const dt = Math.min(0.1, (timestamp - lastFrame) / 1000);
  lastFrame = timestamp;
  try {
    if (state.mode === 'demo') stepDemo(dt);
    else reviveGps();
    smoothHeading(dt);
    coastPosition(dt);
    rememberBias();
    sampleRow();
    watchTurn();
    lockAPlus();
    const rawAge = state.lastRawFixTs ? (performance.now() - state.lastRawFixTs) / 1000 : 999;
    const gpsStale = state.mode === 'live' && rawAge > 15;
    const guide = gpsStale ? null : guidanceNow();
    serviceAudio(guide);
    maybePaint(vehicle());
    if (timestamp - lastDrawAt >= 50) {
      const sig = visibleSignature(guide);
      if (sig !== lastVisSig) {
        lastVisSig = sig;
        draw();
        updateReadout(guide);
      }
      lastDrawAt = timestamp;
    }
  } catch (error) {
    console.error(error);
  }
  rafId = requestAnimationFrame(loop);
}

function startLoop() {
  if (rafId) cancelAnimationFrame(rafId);
  rafId = 0;
  lastFrame = 0;
  lastDrawAt = 0;
  lastVisSig = '';
  rafId = requestAnimationFrame(loop);
}

function stopLoop() {
  if (rafId) cancelAnimationFrame(rafId);
  rafId = 0;
  lastFrame = 0;
}

function bind() {
  const ids = [
    'splash', 'cab', 'startBtn', 'demoBtn', 'installBtn', 'installHint',
    'gpsPill', 'gpsCard', 'gpsLat', 'gpsLon', 'gpsClose', 'compassBtn', 'steerDir', 'speedRead',
    'headRead', 'lightbar', 'markA', 'markB', 'applyBtn',
    'contourBtn', 'dockPassMinus', 'dockPassAuto', 'dockPassMode', 'dockPassPlus',
    'boomChip', 'boomNum', 'offsetBtn', 'offsetPad', 'offsetEntry', 'offsetCancel', 'offsetDone', 'passChip', 'acreChip', 'map', 'rose', 'sheet', 'closeSheet',
    'deadband', 'deadbandRead', 'externalGps', 'aerialToggle', 'volume', 'volumeRead',
    'tallyToggle', 'gpsLogToggle', 'gpsLogExport', 'clearLine', 'clearContour', 'newField', 'backBtn', 'toast', 'updateBtn',
    'confirm', 'confirmText', 'confirmNo', 'confirmYes'
  ];
  ids.forEach((id) => { els[id] = $(id); });
  els.ctx = els.map.getContext('2d');
  for (let i = 0; i < 17; i += 1) {
    const led = document.createElement('span');
    led.className = `led${i === 8 ? ' center' : ''}`;
    els.lightbar.appendChild(led);
  }

  els.startBtn.addEventListener('click', async () => {
    armNoSleep();
    holdWake(true);
    ensureAudio();
    const permission = requestSensorPermissions();
    await bootPromise;
    await permission;
    enterLive();
  });
  els.demoBtn.addEventListener('click', async () => {
    armNoSleep();
    holdWake(true);
    ensureAudio();
    await bootPromise;
    enterDemo();
  });
  els.installBtn.addEventListener('click', async () => {
    if (!deferredInstall) return;
    deferredInstall.prompt();
    await deferredInstall.userChoice;
    deferredInstall = null;
    els.installBtn.hidden = true;
  });
  els.gpsPill.addEventListener('click', () => {
    fillGpsCard();
    if (!els.gpsCard.open) els.gpsCard.showModal();
  });
  els.gpsClose.addEventListener('click', () => els.gpsCard.close());
  els.compassBtn.addEventListener('click', () => {
    syncSheet();
    els.sheet.showModal();
  });
  els.closeSheet.addEventListener('click', () => els.sheet.close());
  els.markA.addEventListener('click', markA);
  els.markB.addEventListener('click', markB);
  els.applyBtn.addEventListener('click', () => setApplying(!state.applying));
  els.contourBtn.addEventListener('click', toggleNext);
  els.offsetBtn.addEventListener('click', openOffsetPad);
  els.offsetPad.addEventListener('click', (event) => {
    const digit = event.target.closest('[data-digit]');
    if (digit) pushOffsetDigit(digit.dataset.digit);
    else if (event.target.closest('[data-back]')) {
      offsetDraft = offsetReplace ? '' : offsetDraft.slice(0, -1);
      offsetReplace = false;
      showOffsetDraft();
    } else if (event.target.closest('[data-clear]')) {
      offsetDraft = '';
      offsetReplace = false;
      showOffsetDraft();
    }
  });
  els.offsetCancel.addEventListener('click', () => els.offsetPad.close());
  els.offsetDone.addEventListener('click', commitOffset);
  els.dockPassMinus.addEventListener('click', () => shiftPass(-1));
  els.dockPassPlus.addEventListener('click', () => shiftPass(1));
  els.dockPassAuto.addEventListener('click', setPassAuto);
  const pinchPoints = new Map();
  let pinchDistance = 0;
  let pinchZoom = state.zoom;
  let pinchChanged = false;
  const pinchSpread = () => {
    const points = [...pinchPoints.values()];
    return Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y);
  };
  els.map.addEventListener('pointerdown', (event) => {
    pinchPoints.set(event.pointerId, { x: event.clientX, y: event.clientY });
    try { els.map.setPointerCapture(event.pointerId); } catch (error) {}
    if (pinchPoints.size === 2) {
      pinchDistance = pinchSpread();
      pinchZoom = state.zoom;
      pinchChanged = false;
    }
  });
  els.map.addEventListener('pointermove', (event) => {
    if (!pinchPoints.has(event.pointerId)) return;
    pinchPoints.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pinchPoints.size < 2 || !(pinchDistance > 0)) return;
    const next = pinchZoom * pinchSpread() / pinchDistance;
    if (!setZoom(next)) return;
    pinchChanged = true;
  });
  const endPinch = (event) => {
    if (!pinchPoints.has(event.pointerId)) return;
    pinchPoints.delete(event.pointerId);
    if (pinchPoints.size >= 2) {
      pinchDistance = pinchSpread();
      pinchZoom = state.zoom;
      return;
    }
    if (pinchChanged) saveSettings();
    pinchChanged = false;
    pinchDistance = 0;
  };
  els.map.addEventListener('pointerup', endPinch);
  els.map.addEventListener('pointercancel', endPinch);
  els.map.addEventListener('wheel', (event) => {
    event.preventDefault();
    if (!setZoom(state.zoom * (event.deltaY < 0 ? 1.08 : 1 / 1.08))) return;
    saveSettings();
  }, { passive: false });
  ['gesturestart', 'gesturechange'].forEach((type) => {
    els.map.addEventListener(type, (event) => event.preventDefault());
  });
  document.querySelectorAll('[data-mount]').forEach((button) => {
    button.addEventListener('click', () => {
      state.mount = Number(button.dataset.mount);
      state.compassBias = 0;
      state.biasSaved = 0;
      state.biasDirty = false;
      saveSettings();
      paintMount();
      if (state.compassRaw != null) noteCompass(state.compassRaw, null, 'event');
    });
  });
  els.externalGps.addEventListener('change', () => {
    state.externalGps = els.externalGps.checked;
    saveSettings();
    updateHeadingTarget();
  });
  els.deadband.addEventListener('input', () => {
    state.deadbandM = clamp(Number(els.deadband.value), 1, 20) * FEET;
    setText(els.deadbandRead, `${els.deadband.value} ft`);
    saveSettings();
  });
  els.volume.addEventListener('input', () => {
    state.volume = clamp(Number(els.volume.value) / 100, 0, 1);
    state.audio = state.volume > 0;
    setText(els.volumeRead, `${Math.round(state.volume * 100)}%`);
    saveSettings();
  });
  els.tallyToggle.addEventListener('change', () => {
    state.tally = els.tallyToggle.checked;
    saveSettings();
    paintWork();
  });
  els.aerialToggle.addEventListener('change', () => {
    state.aerial = els.aerialToggle.checked;
    saveSettings();
    lastVisSig = '';
  });
  els.gpsLogToggle.addEventListener('change', () => {
    state.recordGps = els.gpsLogToggle.checked;
    saveSettings();
  });
  els.gpsLogExport.addEventListener('click', () => exportGpsLog());
  els.updateBtn.addEventListener('click', acceptUpdate);
  els.clearLine.addEventListener('click', () => askConfirm('Clear the A-B line?', 'Clear', clearLine));
  els.clearContour.addEventListener('click', () => askConfirm('Clear the contour line?', 'Clear', clearContour));
  els.newField.addEventListener('click', () => askConfirm('Start a new field? This clears the line, curves, and coverage.', 'New field', newField));
  els.confirmNo.addEventListener('click', () => {
    pendingConfirm = null;
    els.confirm.close();
  });
  els.confirmYes.addEventListener('click', () => {
    const action = pendingConfirm;
    pendingConfirm = null;
    els.confirm.close();
    if (action) action();
  });
  els.confirm.addEventListener('close', () => { pendingConfirm = null; });
  els.backBtn.addEventListener('click', () => {
    els.sheet.close();
    showSplash();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') saveFieldNow();
    syncSession();
  });
  window.addEventListener('focus', () => {
    if (pageFocused()) holdWake(true);
  });
  window.addEventListener('blur', () => holdWake(false));
  document.addEventListener('pointerdown', () => {
    if (!pageFocused()) return;
    armNoSleep();
    holdWake(true);
    if (state.audio) ensureAudio();
  }, { passive: true });
  window.addEventListener('pagehide', () => {
    saveFieldNow();
    pauseField();
  });
  window.addEventListener('pageshow', () => syncSession());
  document.addEventListener('freeze', () => {
    saveFieldNow();
    pauseField();
  });
  document.addEventListener('resume', () => syncSession());
  new ResizeObserver(() => resizeCanvas()).observe(els.map.parentElement);
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredInstall = event;
    els.installBtn.hidden = false;
  });
}

function paintInstallHint() {
  const standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
  if (!window.isSecureContext) {
    els.installHint.textContent = 'Open Field Nav over HTTPS to use GPS and the compass.';
    return;
  }
  if (standalone) {
    els.installHint.textContent = 'Installed on this device. Allow Location and Motion & Orientation when you start Guidance.';
    return;
  }
  els.installHint.textContent = 'On iPhone, open this page in Safari. Tap Share, then Add to Home Screen. When you start Guidance, allow Location and Motion & Orientation.';
}

function showUpdateReady() {
  if (els.updateBtn) els.updateBtn.hidden = false;
}

function watchForUpdate(reg) {
  swRegistration = reg;
  const announce = (worker) => {
    if (!worker) return;
    if (worker.state === 'installed' && navigator.serviceWorker.controller) showUpdateReady();
    worker.addEventListener('statechange', () => {
      if (worker.state === 'installed' && navigator.serviceWorker.controller) showUpdateReady();
    });
  };
  announce(reg.installing);
  announce(reg.waiting);
  reg.addEventListener('updatefound', () => announce(reg.installing));
}

function acceptUpdate() {
  const reg = swRegistration;
  const worker = reg && (reg.waiting || reg.installing);
  if (!worker) return;
  acceptedUpdate = true;
  worker.postMessage({ type: 'SKIP_WAITING' });
}

const bootPromise = typeof document === 'undefined' ? Promise.resolve() : (async function boot() {
  bind();
  loadSettings();
  paintWidth();
  paintInstallHint();
  await loadField();
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').then(watchForUpdate).catch(() => {});
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (acceptedUpdate) window.location.reload();
    });
  }
  window.addEventListener('online', paintInstallHint);
  holdWake(true);
})();

if (typeof window !== 'undefined') {
  window.fieldnav = {
    selfTest: runSelfTest,
    getState: () => ({
      awake: state.awake,
      mode: state.mode,
      steer: state.steerView,
      band: state.steerBand,
      beepCount: state.beepCount,
      heading: state.heading,
      applying: state.applying,
      segments: state.segments.length,
      audio: state.audio,
      wakeNote: state.wakeNote
    })
  };
}

const fieldnavApi = {
  computeSteer,
  computeContourSteer,
  closestOnPolyline,
  lineFrame,
  angleDelta,
  normDeg,
  createMotionFilter,
  resetMotionFilter,
  predictFilter,
  updateFilter,
  canMergeSegments,
  appendSegmentList,
  advanceTurn,
  applySavedSettings,
  migrateFieldRecord,
  alignedWithLine,
  projectAheadPoint,
  accumulatePass,
  fixesAgree,
  readLocationAccuracy,
  readLocationCourse,
  externalHeadingChoice,
  gpsPillView,
  aerialLevel
};

if (typeof module !== 'undefined' && module.exports) module.exports = fieldnavApi;

if (typeof document !== 'undefined' && !runSelfTest()) console.warn('Field Nav guidance self-test failed');
