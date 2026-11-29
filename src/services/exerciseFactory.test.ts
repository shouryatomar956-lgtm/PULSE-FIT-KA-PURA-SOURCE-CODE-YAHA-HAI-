import test from 'node:test';
import assert from 'node:assert/strict';
import { ARM_EXERCISES } from './arm';
import { ARM_WRESTLING_EXERCISES } from './arm_wrestling';
import { BACK_EXERCISES } from './back';
import { CORE_EXERCISES } from './core';
import { LEG_EXERCISES } from './leg';
import { NECK_EXERCISES } from './neck';
import { TENDON_EXERCISES } from './tendon';
import { MASTER_EXERCISE_DATABASE, getMasterExerciseDatabaseAsync } from './exerciseFactory';
import { SuggestionEngine } from './SuggestionEngine';
import type { UserProfile } from './storage';

test('Master database has precisely 2950 unique, non-duplicated exercises (600 Back + 550 Arms + 250 Core + 750 Legs + 400 Arm Wrestling + 200 Neck Strength + 200 Tendons and Bones)', async () => {
  assert.equal(BACK_EXERCISES.length, 600);
  assert.equal(ARM_EXERCISES.length, 550);
  assert.equal(CORE_EXERCISES.length, 250);
  assert.equal(LEG_EXERCISES.length, 750);
  assert.equal(ARM_WRESTLING_EXERCISES.length, 400);
  assert.equal(NECK_EXERCISES.length, 200);
  assert.equal(TENDON_EXERCISES.length, 200);
  assert.equal(MASTER_EXERCISE_DATABASE.length, 2950);
  const asyncDb = await getMasterExerciseDatabaseAsync();
  assert.equal(asyncDb.length, 2950);

  const ids = new Set(MASTER_EXERCISE_DATABASE.map((e) => e.id));
  const names = new Set(MASTER_EXERCISE_DATABASE.map((e) => e.name.toLowerCase().trim()));
  const instructions = new Set(MASTER_EXERCISE_DATABASE.map((e) => e.instructions.trim()));

  assert.equal(ids.size, 2950, 'Expected 2950 unique IDs');
  assert.equal(names.size, 2950, 'Expected 2950 unique exercise names');
  assert.equal(instructions.size, 2950, 'Expected 2950 unique descriptions');

  for (const ex of BACK_EXERCISES) {
    assert.equal(ex.muscleGroup, 'Back');
  }
  for (const ex of ARM_EXERCISES) {
    assert.equal(ex.muscleGroup, 'Arms');
  }
  for (const ex of CORE_EXERCISES) {
    assert.equal(ex.muscleGroup, 'Core');
  }
  for (const ex of LEG_EXERCISES) {
    assert.equal(ex.muscleGroup, 'Legs');
  }
  for (const ex of ARM_WRESTLING_EXERCISES) {
    assert.equal(ex.muscleGroup, 'Arm Wrestling');
  }
  for (const ex of NECK_EXERCISES) {
    assert.equal(ex.muscleGroup, 'Neck Strength');
  }
  for (const ex of TENDON_EXERCISES) {
    assert.equal(ex.muscleGroup, 'Tendons and Bones');
  }

  const prior2750 = [...BACK_EXERCISES, ...ARM_EXERCISES, ...CORE_EXERCISES, ...LEG_EXERCISES, ...ARM_WRESTLING_EXERCISES, ...NECK_EXERCISES];
  const prior2750Names = new Set(prior2750.map((e) => e.name.toLowerCase().trim()));
  const prior2750Instructions = new Set(prior2750.map((e) => e.instructions.trim()));
  for (const ex of TENDON_EXERCISES) {
    assert.equal(prior2750Names.has(ex.name.toLowerCase().trim()), false, `Tendon exercise name overlaps with prior 2750: ${ex.name}`);
    assert.equal(prior2750Instructions.has(ex.instructions.trim()), false, `Tendon exercise description overlaps with prior 2750: ${ex.id}`);
  }

  const tendonBatch1 = TENDON_EXERCISES.slice(0, 100);
  const tendonBatch2 = TENDON_EXERCISES.slice(100, 200);
  const tendonBatch1Names = new Set(tendonBatch1.map((e) => e.name.toLowerCase().trim()));
  const tendonBatch1Instructions = new Set(tendonBatch1.map((e) => e.instructions.trim()));
  assert.equal(tendonBatch2.length, 100);
  for (const ex of tendonBatch2) {
    assert.equal(tendonBatch1Names.has(ex.name.toLowerCase().trim()), false, `Batch 2 tendon name overlaps Batch 1: ${ex.name}`);
    assert.equal(tendonBatch1Instructions.has(ex.instructions.trim()), false, `Batch 2 tendon description overlaps Batch 1: ${ex.id}`);
  }
});

test('Environmental enforcement: 70% Home and 30% Gym in Tendons and Bones (140/60; Batch 2 70/30), Neck Strength (140/60), Arm Wrestling (280/120), Legs (525/225), Core (175/75), Arms (385/165), Back (420/180), and all 2950 exercises (2065/885)', () => {
  const validHomeEquip = new Set(['Bodyweight', 'Backpack-weighted', 'Resistance Bands', 'None']);
  const validGymEquip = new Set(['Barbell', 'Cable', 'Machine', 'EZ-Bar']);

  assert.equal(TENDON_EXERCISES.filter((e) => e.environment === 'Home').length, 140);
  assert.equal(TENDON_EXERCISES.filter((e) => e.environment === 'Gym').length, 60);

  const tendonBatch2 = TENDON_EXERCISES.slice(100, 200);
  assert.equal(tendonBatch2.filter((e) => e.environment === 'Home').length, 70);
  assert.equal(tendonBatch2.filter((e) => e.environment === 'Gym').length, 30);

  assert.equal(NECK_EXERCISES.filter((e) => e.environment === 'Home').length, 140);
  assert.equal(NECK_EXERCISES.filter((e) => e.environment === 'Gym').length, 60);

  assert.equal(ARM_WRESTLING_EXERCISES.filter((e) => e.environment === 'Home').length, 280);
  assert.equal(ARM_WRESTLING_EXERCISES.filter((e) => e.environment === 'Gym').length, 120);

  assert.equal(LEG_EXERCISES.filter((e) => e.environment === 'Home').length, 525);
  assert.equal(LEG_EXERCISES.filter((e) => e.environment === 'Gym').length, 225);

  assert.equal(CORE_EXERCISES.filter((e) => e.environment === 'Home').length, 175);
  assert.equal(CORE_EXERCISES.filter((e) => e.environment === 'Gym').length, 75);

  assert.equal(ARM_EXERCISES.filter((e) => e.environment === 'Home').length, 385);
  assert.equal(ARM_EXERCISES.filter((e) => e.environment === 'Gym').length, 165);

  const allHome = MASTER_EXERCISE_DATABASE.filter((e) => e.environment === 'Home');
  const allGym = MASTER_EXERCISE_DATABASE.filter((e) => e.environment === 'Gym');
  assert.equal(allHome.length, 2065);
  assert.equal(allGym.length, 885);

  for (const ex of allHome) {
    assert.ok(validHomeEquip.has(ex.equipmentNeeded), `Unexpected Home equipment ${ex.equipmentNeeded} on ${ex.id}`);
  }
  for (const ex of allGym) {
    assert.ok(validGymEquip.has(ex.equipmentNeeded), `Unexpected Gym equipment ${ex.equipmentNeeded} on ${ex.id}`);
  }
});

test('Tier volumetric blueprint (44/76/50/30 in Tendons and Bones; Batch 2 22/38/25/15, 649/1121/739/441 total) and EMG score ranges', () => {
  assert.equal(TENDON_EXERCISES.filter((e) => e.difficulty === 'Beginner').length, 44);
  assert.equal(TENDON_EXERCISES.filter((e) => e.difficulty === 'Intermediate').length, 76);
  assert.equal(TENDON_EXERCISES.filter((e) => e.difficulty === 'Advanced').length, 50);
  assert.equal(TENDON_EXERCISES.filter((e) => e.difficulty === 'Elite').length, 30);

  assert.equal(TENDON_EXERCISES.filter((e) => e.difficulty === 'Beginner' && e.environment === 'Home').length, 32);
  assert.equal(TENDON_EXERCISES.filter((e) => e.difficulty === 'Beginner' && e.environment === 'Gym').length, 12);
  assert.equal(TENDON_EXERCISES.filter((e) => e.difficulty === 'Intermediate' && e.environment === 'Home').length, 52);
  assert.equal(TENDON_EXERCISES.filter((e) => e.difficulty === 'Intermediate' && e.environment === 'Gym').length, 24);
  assert.equal(TENDON_EXERCISES.filter((e) => e.difficulty === 'Advanced' && e.environment === 'Home').length, 34);
  assert.equal(TENDON_EXERCISES.filter((e) => e.difficulty === 'Advanced' && e.environment === 'Gym').length, 16);
  assert.equal(TENDON_EXERCISES.filter((e) => e.difficulty === 'Elite' && e.environment === 'Home').length, 22);
  assert.equal(TENDON_EXERCISES.filter((e) => e.difficulty === 'Elite' && e.environment === 'Gym').length, 8);

  const tendonBatch2 = TENDON_EXERCISES.slice(100, 200);
  assert.equal(tendonBatch2.filter((e) => e.difficulty === 'Beginner').length, 22);
  assert.equal(tendonBatch2.filter((e) => e.difficulty === 'Intermediate').length, 38);
  assert.equal(tendonBatch2.filter((e) => e.difficulty === 'Advanced').length, 25);
  assert.equal(tendonBatch2.filter((e) => e.difficulty === 'Elite').length, 15);
  assert.equal(tendonBatch2.filter((e) => e.difficulty === 'Beginner' && e.environment === 'Home').length, 16);
  assert.equal(tendonBatch2.filter((e) => e.difficulty === 'Beginner' && e.environment === 'Gym').length, 6);
  assert.equal(tendonBatch2.filter((e) => e.difficulty === 'Intermediate' && e.environment === 'Home').length, 26);
  assert.equal(tendonBatch2.filter((e) => e.difficulty === 'Intermediate' && e.environment === 'Gym').length, 12);
  assert.equal(tendonBatch2.filter((e) => e.difficulty === 'Advanced' && e.environment === 'Home').length, 17);
  assert.equal(tendonBatch2.filter((e) => e.difficulty === 'Advanced' && e.environment === 'Gym').length, 8);
  assert.equal(tendonBatch2.filter((e) => e.difficulty === 'Elite' && e.environment === 'Home').length, 11);
  assert.equal(tendonBatch2.filter((e) => e.difficulty === 'Elite' && e.environment === 'Gym').length, 4);

  assert.equal(NECK_EXERCISES.filter((e) => e.difficulty === 'Beginner').length, 44);
  assert.equal(NECK_EXERCISES.filter((e) => e.difficulty === 'Intermediate').length, 76);
  assert.equal(NECK_EXERCISES.filter((e) => e.difficulty === 'Advanced').length, 50);
  assert.equal(NECK_EXERCISES.filter((e) => e.difficulty === 'Elite').length, 30);

  assert.equal(ARM_WRESTLING_EXERCISES.filter((e) => e.difficulty === 'Beginner').length, 88);
  assert.equal(ARM_WRESTLING_EXERCISES.filter((e) => e.difficulty === 'Intermediate').length, 152);
  assert.equal(ARM_WRESTLING_EXERCISES.filter((e) => e.difficulty === 'Advanced').length, 100);
  assert.equal(ARM_WRESTLING_EXERCISES.filter((e) => e.difficulty === 'Elite').length, 60);

  assert.equal(LEG_EXERCISES.filter((e) => e.difficulty === 'Beginner').length, 165);
  assert.equal(LEG_EXERCISES.filter((e) => e.difficulty === 'Intermediate').length, 285);
  assert.equal(LEG_EXERCISES.filter((e) => e.difficulty === 'Advanced').length, 188);
  assert.equal(LEG_EXERCISES.filter((e) => e.difficulty === 'Elite').length, 112);

  assert.equal(CORE_EXERCISES.filter((e) => e.difficulty === 'Beginner').length, 55);
  assert.equal(CORE_EXERCISES.filter((e) => e.difficulty === 'Intermediate').length, 95);
  assert.equal(CORE_EXERCISES.filter((e) => e.difficulty === 'Advanced').length, 63);
  assert.equal(CORE_EXERCISES.filter((e) => e.difficulty === 'Elite').length, 37);

  const beginner = MASTER_EXERCISE_DATABASE.filter((e) => e.difficulty === 'Beginner');
  const intermediate = MASTER_EXERCISE_DATABASE.filter((e) => e.difficulty === 'Intermediate');
  const advanced = MASTER_EXERCISE_DATABASE.filter((e) => e.difficulty === 'Advanced');
  const elite = MASTER_EXERCISE_DATABASE.filter((e) => e.difficulty === 'Elite');

  assert.equal(beginner.length, 649);
  assert.equal(intermediate.length, 1121);
  assert.equal(advanced.length, 739);
  assert.equal(elite.length, 441);

  for (const ex of beginner) {
    assert.ok(ex.scientificEffectivenessScore >= 4.0 && ex.scientificEffectivenessScore <= 6.0, `Beginner score out of range on ${ex.id}: ${ex.scientificEffectivenessScore}`);
  }
  for (const ex of intermediate) {
    assert.ok(ex.scientificEffectivenessScore >= 6.1 && ex.scientificEffectivenessScore <= 8.0, `Intermediate score out of range on ${ex.id}: ${ex.scientificEffectivenessScore}`);
  }
  for (const ex of advanced) {
    assert.ok(ex.scientificEffectivenessScore >= 8.1 && ex.scientificEffectivenessScore <= 9.2, `Advanced score out of range on ${ex.id}: ${ex.scientificEffectivenessScore}`);
  }
  for (const ex of elite) {
    assert.ok(ex.scientificEffectivenessScore >= 9.3 && ex.scientificEffectivenessScore <= 10.0, `Elite score out of range on ${ex.id}: ${ex.scientificEffectivenessScore}`);
  }
});

test('Strict 1.5 repetition protocol is implemented exclusively for Elite tier across all 2950 exercises', () => {
  for (const ex of MASTER_EXERCISE_DATABASE) {
    const has15 = ex.name.includes('1.5') || ex.instructions.includes('1.5 Protocol');
    if (ex.difficulty === 'Elite') {
      assert.ok(ex.name.includes('1.5') && ex.instructions.includes('1.5 Protocol'), `Elite exercise missing 1.5 protocol: ${ex.id}`);
    } else {
      assert.equal(has15, false, `Non-Elite exercise unexpectedly uses 1.5 protocol: ${ex.id}`);
    }
  }
});

test('SuggestionEngine recommends cleanly from the 2950-exercise database including Tendons and Bones', () => {
  const engine = new SuggestionEngine(
    MASTER_EXERCISE_DATABASE,
    {
      username: 'TestAthlete',
      pin: '1234',
      experienceLevel: 'Intermediate',
      primaryGoal: 'Endurance',
      workoutLocation: 'Hybrid',
      bodyType: 'Mesomorph',
      height: '175',
      weight: '75',
      gender: 'Male',
      ageBracket: '45-54',
      physicalConstraints: [],
      targetMuscleGroups: ['Tendons and Bones'],
      equipmentInventory: ['Barbell', 'Bodyweight', 'EZ-Bar', 'Cable', 'Machine'],
    } as UserProfile,
    'Tired',
    false
  );
  const recs = engine.generateFullBodyWorkout();
  assert.equal(recs.length, 10);
  assert.ok(recs.some((r) => r.muscleGroup === 'Tendons and Bones'), 'Expected Tendons and Bones exercise to be recommended when targeted');
});

