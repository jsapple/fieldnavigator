const test = require('node:test');
const assert = require('node:assert/strict');
const nav = require('../app.js');

const FEET = 0.3048;

test('computeSteer puts a line on the vehicle right as positive', () => {
  const north = nav.computeSteer({ x: 2, y: 50 }, 0, { x: 0, y: 0 }, { x: 0, y: 100 }, 10, 0, null);
  const south = nav.computeSteer({ x: 2, y: 50 }, 180, { x: 0, y: 0 }, { x: 0, y: 100 }, 10, 0, null);
  assert.ok(north);
  assert.ok(Math.abs(north.steer + 2) < 0.02);
  assert.ok(north.pass === 0);
  assert.ok(south);
  assert.ok(Math.abs(south.steer - 2) < 0.02);
});

test('contour steer uses the same right-positive sign', () => {
  const points = [{ x: 0, y: 0 }, { x: 0, y: 100 }];
  const eastOfLine = nav.computeContourSteer({ x: 2, y: 50 }, 0, points, 10, 0, null);
  const westOfLine = nav.computeContourSteer({ x: -2, y: 50 }, 0, points, 10, 0, null);
  assert.ok(Math.abs(eastOfLine.steer + 2) < 0.02);
  assert.ok(Math.abs(westOfLine.steer - 2) < 0.02);
  assert.ok(eastOfLine.pass === 0);
});

test('locked pass stays on that swath', () => {
  const locked = nav.computeSteer({ x: 12, y: 40 }, 0, { x: 0, y: 0 }, { x: 0, y: 80 }, 10, 0, 0);
  assert.equal(locked.pass, 0);
  assert.ok(locked.steer < -5);
});

test('Kalman predict keeps sideways offset and follows heading', () => {
  const north = nav.createMotionFilter();
  nav.resetMotionFilter(north, 3, 0, 2);
  nav.predictFilter(north, 1, 0, 4);
  assert.ok(Math.abs(north.x - 3) < 1e-6);
  assert.ok(Math.abs(north.y - 4) < 1e-6);
  const east = nav.createMotionFilter();
  nav.resetMotionFilter(east, 0, 0, 2);
  nav.predictFilter(east, 1.5, 90, 2);
  assert.ok(Math.abs(east.x - 3) < 1e-6);
  assert.ok(Math.abs(east.y) < 1e-6);
});

test('precise GPS moves the filter more than a weak fix', () => {
  const noisy = nav.createMotionFilter();
  nav.resetMotionFilter(noisy, 0, 0, 1);
  nav.updateFilter(noisy, 10, 0, 30);
  const precise = nav.createMotionFilter();
  nav.resetMotionFilter(precise, 0, 0, 1);
  nav.updateFilter(precise, 10, 0, 1);
  assert.ok(noisy.x > 0);
  assert.ok(precise.x > noisy.x);
  assert.ok(precise.x < 10);
});

test('turn detector finishes a reverse heading', () => {
  let turn = { phase: 'seek', sign: 1, accum: 0, last: 0, since: 0 };
  let step = nav.advanceTurn(turn, 0, 0.9, 1000);
  assert.equal(step.turn.phase, 'straight');
  step = nav.advanceTurn(step.turn, 10, 0.2, 2000);
  assert.equal(step.turn.phase, 'turning');
  turn = step.turn;
  let now = 4000;
  let finished = null;
  for (let heading = 20; heading <= 200; heading += 20) {
    const dot = heading < 80 ? 0.2 : -0.9;
    step = nav.advanceTurn(turn, heading, dot, now);
    turn = step.turn;
    now += 200;
    if (step.finished) {
      finished = step.finished;
      break;
    }
  }
  assert.ok(finished);
  assert.equal(finished.right, true);
});

test('straight coverage merges and a kink or gap does not', () => {
  const segments = [];
  assert.equal(nav.appendSegmentList(segments, { x1: 0, y1: 0, x2: 0, y2: 10, w: 6, t: 1 }), 'added');
  assert.equal(nav.appendSegmentList(segments, { x1: 0, y1: 10, x2: 0, y2: 30, w: 6, t: 2 }), 'merged');
  assert.equal(segments.length, 1);
  assert.equal(segments[0].y2, 30);
  assert.equal(segments[0].t, 1);
  assert.equal(nav.appendSegmentList(segments, { x1: 0, y1: 30, x2: 10, y2: 30, w: 6, t: 3 }), 'added');
  assert.equal(segments.length, 2);
  assert.equal(nav.appendSegmentList(segments, { x1: 0, y1: 50, x2: 0, y2: 60, w: 6, t: 4 }), 'added');
  assert.equal(nav.appendSegmentList(segments, { x1: 0, y1: 60, x2: 0, y2: 70, w: 12, t: 5 }), 'added');
  assert.equal(segments.length, 4);
});

test('a full coverage list is not deleted', () => {
  const segments = [{ x1: 0, y1: 0, x2: 1, y2: 0, w: 6, t: 1 }];
  assert.equal(nav.appendSegmentList(segments, { x1: 5, y1: 5, x2: 6, y2: 5, w: 6, t: 2 }, 1), 'full');
  assert.equal(segments.length, 1);
  assert.equal(segments[0].x2, 1);
});

test('Core Location invalid course and accuracy are dropped', () => {
  assert.equal(nav.readLocationCourse(-1), null);
  assert.equal(nav.readLocationCourse(90), 90);
  assert.equal(nav.readLocationCourse(360), 0);
  assert.equal(nav.readLocationAccuracy(-1), null);
  assert.equal(nav.readLocationAccuracy(5), 5);
});

test('external GPS follows course while moving and compass only when stopped', () => {
  const moving = nav.externalHeadingChoice({ course: 40, courseAge: 0.2, speed: 3, compass: 10 });
  assert.equal(moving.source, 'GPS course');
  assert.equal(moving.heading, 40);
  const gap = nav.externalHeadingChoice({ course: null, courseAge: 9, speed: 3, compass: 10 });
  assert.equal(gap.source, 'Gyro');
  assert.equal(gap.heading, null);
  const stopped = nav.externalHeadingChoice({ course: null, courseAge: 9, speed: 0, compass: 275 });
  assert.equal(stopped.source, 'Compass');
  assert.equal(stopped.heading, 275);
  const held = nav.externalHeadingChoice({ course: 180, courseAge: 0.4, speed: 0, compass: 90 });
  assert.equal(held.source, 'GPS course');
  assert.equal(held.heading, 180);
});

test('aerial photos stay within the published USGS zoom', () => {
  assert.ok(nav.aerialLevel(41, 20) <= 16);
  assert.ok(nav.aerialLevel(41, 20) >= 14);
  assert.ok(nav.aerialLevel(41, 0.3) <= 16);
  assert.ok(nav.aerialLevel(41, 0.3) >= 14);
});

test('GPS pill uses fix health for an external receiver and feet for the phone', () => {
  assert.deepEqual(nav.gpsPillView({ external: true, fix: true }), { text: 'Live', tone: 'ok' });
  assert.deepEqual(nav.gpsPillView({ external: true, fix: false }), { text: 'Search', tone: 'fair' });
  assert.deepEqual(nav.gpsPillView({ external: true, fix: true, stale: true }), { text: 'Poor', tone: 'poor' });
  assert.deepEqual(nav.gpsPillView({ external: true, degraded: true, fix: true }), { text: 'Poor', tone: 'poor' });
  assert.deepEqual(nav.gpsPillView({ fix: true, acc: 4 }), { text: '± 13 ft', tone: 'ok' });
  assert.deepEqual(nav.gpsPillView({ fix: true, acc: 9 }), { text: '± 30 ft', tone: 'fair' });
  assert.deepEqual(nav.gpsPillView({ fix: true, acc: 20 }), { text: '± 66 ft', tone: 'poor' });
  assert.deepEqual(nav.gpsPillView({ fix: false }), { text: 'GPS …', tone: 'poor' });
});

test('settings migration keeps the on-line window and a saved volume', () => {
  const migrated = nav.applySavedSettings({
    boomM: 500,
    volume: 0.75,
    deadbandM: 8 * FEET,
    zoom: 0.78,
    lookAheadS: 2,
    nudgeInches: 2,
    keepAwake: false
  });
  assert.equal(migrated.boomM, 200 * FEET);
  assert.equal(migrated.volume, 0.75);
  assert.ok(Math.abs(migrated.deadbandM - 8 * FEET) < 1e-9);
  assert.equal(migrated.lookAheadS, undefined);
  assert.equal(migrated.nudgeStepM, undefined);
  assert.equal(migrated.keepAwake, undefined);
  assert.equal(migrated.externalGps, false);
  const external = nav.applySavedSettings({ externalGps: true });
  assert.equal(external.externalGps, true);
  const wide = nav.applySavedSettings({ deadbandM: 20 * FEET, lookAheadS: 9, nudgeInches: 12, keepAwake: false });
  assert.ok(Math.abs(wide.deadbandM - 20 * FEET) < 1e-9);
  assert.equal(wide.lookAheadS, undefined);
  assert.equal(wide.keepAwake, undefined);
});

test('field migration keeps old widths and folds a saved contour into nextPoints', () => {
  const field = nav.migrateFieldRecord({
    guide: 'saved',
    boomM: 6,
    contourTracking: true,
    contourPoints: [{ x: 0, y: 0 }, { x: 0, y: 40 }],
    segments: [
      { x1: 0, y1: 0, x2: 0, y2: 10 },
      { x1: 1, y1: 0, x2: 1, y2: 10, w: 12, t: 5 }
    ],
    appliedM2: 40,
    nudgeM: -0.1524
  }, 20 * FEET);
  assert.equal(field.guide, 'next');
  assert.equal(field.nextPoints.length, 2);
  assert.equal(field.segments[0].w, 6);
  assert.equal(field.segments[1].w, 12);
  assert.equal(field.appliedM2, 40);
  assert.equal(field.nudgeM, -0.1524);
  assert.equal(field.contourTracking, undefined);
  const alongside = nav.migrateFieldRecord({
    guide: 'ab',
    contourPoints: [{ x: 2, y: 0 }, { x: 2, y: 8 }],
    nextPoints: []
  }, 6);
  assert.equal(alongside.guide, 'ab');
  assert.equal(alongside.nextPoints.length, 2);
  assert.equal(alongside.segments[0], undefined);
});

test('a pass counts only after 15 m while aligned', () => {
  const travel = {};
  assert.equal(nav.accumulatePass(travel, 1, 10, true), false);
  assert.equal(nav.accumulatePass(travel, 1, 5, true), true);
  assert.equal(nav.accumulatePass(travel, 2, 20, false), false);
  assert.equal(travel['2'], undefined);
  const wandered = {};
  assert.equal(nav.accumulatePass(wandered, 1, 10, true), false);
  assert.equal(nav.accumulatePass(wandered, 0, 4, true), false);
  assert.equal(wandered['1'], undefined);
  assert.equal(wandered['0'], 4);
  assert.equal(nav.accumulatePass(wandered, 0, 11, true), true);
  const north = { ux: 0, uy: 1 };
  assert.equal(nav.alignedWithLine(0, north), true);
  assert.equal(nav.alignedWithLine(180, north), true);
  assert.equal(nav.alignedWithLine(25, north), false);
});

test('guidance stays within ten swaths either side of the line', () => {
  const far = nav.computeSteer({ x: -150, y: 40 }, 0, { x: 0, y: 0 }, { x: 0, y: 80 }, 10, 0, null);
  assert.equal(far.pass, 10);
  const locked = nav.computeSteer({ x: 0, y: 40 }, 0, { x: 0, y: 0 }, { x: 0, y: 80 }, 10, 0, 14);
  assert.equal(locked.pass, 10);
  const other = nav.computeSteer({ x: 150, y: 40 }, 0, { x: 0, y: 0 }, { x: 0, y: 80 }, 10, 0, null);
  assert.equal(other.pass, -10);
});

test('saved zoom is not forced into a fixed range', () => {
  assert.equal(nav.applySavedSettings({ zoom: 5 }).zoom, 5);
  assert.equal(nav.applySavedSettings({ zoom: 0.02 }).zoom, 0.02);
  assert.equal(nav.applySavedSettings({ zoom: 0 }).zoom, undefined);
  assert.equal(nav.applySavedSettings({ zoom: 0.78 }).zoom, 0.42);
});

test('look-ahead is distance along heading for one second', () => {
  const ahead = nav.projectAheadPoint({ x: 1, y: 2 }, 0, 3, 1);
  assert.ok(Math.abs(ahead.x - 1) < 1e-9);
  assert.ok(Math.abs(ahead.y - 5) < 1e-9);
  const same = nav.projectAheadPoint({ x: 1, y: 2 }, 90, 3, 0);
  assert.equal(same.x, 1);
});

test('three fixes inside their accuracy can agree', () => {
  assert.equal(nav.fixesAgree([
    { x: 0, y: 0, acc: 8 },
    { x: 3, y: 1, acc: 8 },
    { x: 1, y: 2, acc: 8 }
  ]), true);
  assert.equal(nav.fixesAgree([
    { x: 0, y: 0, acc: 4 },
    { x: 30, y: 0, acc: 4 },
    { x: 1, y: 0, acc: 4 }
  ]), false);
});
