import test from 'node:test';
import assert from 'node:assert/strict';
import { ARM_EXERCISES } from './arm';
import { ARM_WRESTLING_EXERCISES } from './arm_wrestling';
import { BACK_EXERCISES } from './back';
import { CORE_EXERCISES } from './core';
import { EXPLOSIVENESS_EXERCISES } from './explosiveness';
import { LEG_EXERCISES } from './leg';
import { NECK_EXERCISES } from './neck';
import { TENDON_EXERCISES } from './tendon';
import { CARDIO_EXERCISES } from './cardio';
import { SHOULDER_EXERCISES } from './shoulder';
import { CALISTHENICS_EXERCISES } from './calisthenics';
import { MASTER_EXERCISE_DATABASE, getMasterExerciseDatabaseAsync } from './exerciseFactory';
import { SuggestionEngine } from './SuggestionEngine';
import type { UserProfile } from './storage';

test('Master database has precisely 4950 unique, non-duplicated exercises (600 Back + 550 Arms + 250 Core + 750 Legs + 400 Arm Wrestling + 200 Neck Strength + 400 Tendons and Bones + 500 Explosiveness + 500 Cardio + 500 Shoulder + 300 Calisthenics)', async () => {
  assert.equal(BACK_EXERCISES.length, 600);
  assert.equal(ARM_EXERCISES.length, 550);
  assert.equal(CORE_EXERCISES.length, 250);
  assert.equal(LEG_EXERCISES.length, 750);
  assert.equal(ARM_WRESTLING_EXERCISES.length, 400);
  assert.equal(NECK_EXERCISES.length, 200);
  assert.equal(TENDON_EXERCISES.length, 400);
  assert.equal(EXPLOSIVENESS_EXERCISES.length, 500);
  assert.equal(CARDIO_EXERCISES.length, 500);
  assert.equal(SHOULDER_EXERCISES.length, 500);
  assert.equal(CALISTHENICS_EXERCISES.length, 300);
  assert.equal(MASTER_EXERCISE_DATABASE.length, 4950);
  const asyncDb = await getMasterExerciseDatabaseAsync();
  assert.equal(asyncDb.length, 4950);

  const ids = new Set(MASTER_EXERCISE_DATABASE.map((e) => e.id));
  const names = new Set(MASTER_EXERCISE_DATABASE.map((e) => e.name.toLowerCase().trim()));
  const instructions = new Set(MASTER_EXERCISE_DATABASE.map((e) => e.instructions.trim()));

  assert.equal(ids.size, 4950, 'Expected 4950 unique IDs');
  assert.equal(names.size, 4950, 'Expected 4950 unique exercise names');
  assert.equal(instructions.size, 4950, 'Expected 4950 unique descriptions');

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
  for (const ex of EXPLOSIVENESS_EXERCISES) {
    assert.equal(ex.muscleGroup, 'Explosiveness');
  }
  for (const ex of CARDIO_EXERCISES) {
    assert.equal(ex.muscleGroup, 'Cardio');
  }
  for (const ex of SHOULDER_EXERCISES) {
    assert.equal(ex.muscleGroup, 'Shoulder');
  }
  for (const ex of CALISTHENICS_EXERCISES) {
    assert.equal(ex.muscleGroup, 'Calisthenics');
  }

  const prior4650 = [
    ...BACK_EXERCISES,
    ...ARM_EXERCISES,
    ...CORE_EXERCISES,
    ...LEG_EXERCISES,
    ...ARM_WRESTLING_EXERCISES,
    ...NECK_EXERCISES,
    ...TENDON_EXERCISES,
    ...EXPLOSIVENESS_EXERCISES,
    ...CARDIO_EXERCISES,
    ...SHOULDER_EXERCISES,
  ];
  const prior4650Names = new Set(prior4650.map((e) => e.name.toLowerCase().trim()));
  const prior4650Instructions = new Set(prior4650.map((e) => e.instructions.trim()));
  for (const ex of CALISTHENICS_EXERCISES) {
    assert.equal(prior4650Names.has(ex.name.toLowerCase().trim()), false, `Calisthenics exercise name overlaps with prior 4650: ${ex.name}`);
    assert.equal(prior4650Instructions.has(ex.instructions.trim()), false, `Calisthenics exercise description overlaps with prior 4650: ${ex.id}`);
  }

  const calisthenicsBatch12 = CALISTHENICS_EXERCISES.slice(0, 200);
  const calisthenicsBatch3 = CALISTHENICS_EXERCISES.slice(200, 300);
  const calBatch12Names = new Set(calisthenicsBatch12.map((e) => e.name.toLowerCase().trim()));
  const calBatch12Instructions = new Set(calisthenicsBatch12.map((e) => e.instructions.trim()));
  for (const ex of calisthenicsBatch3) {
    assert.equal(calBatch12Names.has(ex.name.toLowerCase().trim()), false, `Calisthenics batch 3 duplicates batch 1-2 name: ${ex.name}`);
    assert.equal(calBatch12Instructions.has(ex.instructions.trim()), false, `Calisthenics batch 3 duplicates batch 1-2 instructions: ${ex.id}`);
  }
});

test('Environmental enforcement: 70% Home and 30% Gym in Calisthenics (210/90, 70/30 on Batch 3), Shoulder (350/150), Cardio (350/150), Explosiveness (350/150), Tendons and Bones (280/120), Neck Strength (140/60), Arm Wrestling (280/120), Legs (525/225), Core (175/75), Arms (385/165), Back (420/180), and all 4950 exercises (3465/1485)', () => {
  const validHomeEquip = new Set(['Bodyweight', 'Backpack-weighted', 'Resistance Bands', 'None']);
  const validGymEquip = new Set(['Barbell', 'Cable', 'Machine', 'EZ-Bar']);

  assert.equal(CALISTHENICS_EXERCISES.filter((e) => e.environment === 'Home').length, 210);
  assert.equal(CALISTHENICS_EXERCISES.filter((e) => e.environment === 'Gym').length, 90);
  assert.equal(CALISTHENICS_EXERCISES.slice(200).filter((e) => e.environment === 'Home').length, 70);
  assert.equal(CALISTHENICS_EXERCISES.slice(200).filter((e) => e.environment === 'Gym').length, 30);

  assert.equal(SHOULDER_EXERCISES.filter((e) => e.environment === 'Home').length, 350);
  assert.equal(SHOULDER_EXERCISES.filter((e) => e.environment === 'Gym').length, 150);

  assert.equal(CARDIO_EXERCISES.filter((e) => e.environment === 'Home').length, 350);
  assert.equal(CARDIO_EXERCISES.filter((e) => e.environment === 'Gym').length, 150);

  assert.equal(EXPLOSIVENESS_EXERCISES.filter((e) => e.environment === 'Home').length, 350);
  assert.equal(EXPLOSIVENESS_EXERCISES.filter((e) => e.environment === 'Gym').length, 150);

  assert.equal(TENDON_EXERCISES.filter((e) => e.environment === 'Home').length, 280);
  assert.equal(TENDON_EXERCISES.filter((e) => e.environment === 'Gym').length, 120);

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
  assert.equal(allHome.length, 3465);
  assert.equal(allGym.length, 1485);

  for (const ex of allHome) {
    assert.ok(validHomeEquip.has(ex.equipmentNeeded), `Unexpected Home equipment ${ex.equipmentNeeded} on ${ex.id}`);
  }
  for (const ex of allGym) {
    assert.ok(validGymEquip.has(ex.equipmentNeeded), `Unexpected Gym equipment ${ex.equipmentNeeded} on ${ex.id}`);
  }
});

test('Tier volumetric blueprint (66/114/75/45 in Calisthenics, 22/38/25/15 on Batch 3 with 16/6, 26/12, 17/8, 11/4 env-per-tier splits; 1089/1881/1239/741 total) and EMG score ranges', () => {
  assert.equal(CALISTHENICS_EXERCISES.filter((e) => e.difficulty === 'Beginner').length, 66);
  assert.equal(CALISTHENICS_EXERCISES.filter((e) => e.difficulty === 'Intermediate').length, 114);
  assert.equal(CALISTHENICS_EXERCISES.filter((e) => e.difficulty === 'Advanced').length, 75);
  assert.equal(CALISTHENICS_EXERCISES.filter((e) => e.difficulty === 'Elite').length, 45);

  const calBatch3 = CALISTHENICS_EXERCISES.slice(200);
  assert.equal(calBatch3.filter((e) => e.difficulty === 'Beginner').length, 22);
  assert.equal(calBatch3.filter((e) => e.difficulty === 'Intermediate').length, 38);
  assert.equal(calBatch3.filter((e) => e.difficulty === 'Advanced').length, 25);
  assert.equal(calBatch3.filter((e) => e.difficulty === 'Elite').length, 15);
  assert.equal(calBatch3.filter((e) => e.difficulty === 'Beginner' && e.environment === 'Home').length, 16);
  assert.equal(calBatch3.filter((e) => e.difficulty === 'Beginner' && e.environment === 'Gym').length, 6);
  assert.equal(calBatch3.filter((e) => e.difficulty === 'Intermediate' && e.environment === 'Home').length, 26);
  assert.equal(calBatch3.filter((e) => e.difficulty === 'Intermediate' && e.environment === 'Gym').length, 12);
  assert.equal(calBatch3.filter((e) => e.difficulty === 'Advanced' && e.environment === 'Home').length, 17);
  assert.equal(calBatch3.filter((e) => e.difficulty === 'Advanced' && e.environment === 'Gym').length, 8);
  assert.equal(calBatch3.filter((e) => e.difficulty === 'Elite' && e.environment === 'Home').length, 11);
  assert.equal(calBatch3.filter((e) => e.difficulty === 'Elite' && e.environment === 'Gym').length, 4);

  assert.equal(SHOULDER_EXERCISES.filter((e) => e.difficulty === 'Beginner').length, 110);
  assert.equal(SHOULDER_EXERCISES.filter((e) => e.difficulty === 'Intermediate').length, 190);
  assert.equal(SHOULDER_EXERCISES.filter((e) => e.difficulty === 'Advanced').length, 125);
  assert.equal(SHOULDER_EXERCISES.filter((e) => e.difficulty === 'Elite').length, 75);

  assert.equal(CARDIO_EXERCISES.filter((e) => e.difficulty === 'Beginner').length, 110);
  assert.equal(CARDIO_EXERCISES.filter((e) => e.difficulty === 'Intermediate').length, 190);
  assert.equal(CARDIO_EXERCISES.filter((e) => e.difficulty === 'Advanced').length, 125);
  assert.equal(CARDIO_EXERCISES.filter((e) => e.difficulty === 'Elite').length, 75);

  assert.equal(EXPLOSIVENESS_EXERCISES.filter((e) => e.difficulty === 'Beginner').length, 110);
  assert.equal(EXPLOSIVENESS_EXERCISES.filter((e) => e.difficulty === 'Intermediate').length, 190);
  assert.equal(EXPLOSIVENESS_EXERCISES.filter((e) => e.difficulty === 'Advanced').length, 125);
  assert.equal(EXPLOSIVENESS_EXERCISES.filter((e) => e.difficulty === 'Elite').length, 75);

  assert.equal(TENDON_EXERCISES.filter((e) => e.difficulty === 'Beginner').length, 88);
  assert.equal(TENDON_EXERCISES.filter((e) => e.difficulty === 'Intermediate').length, 152);
  assert.equal(TENDON_EXERCISES.filter((e) => e.difficulty === 'Advanced').length, 100);
  assert.equal(TENDON_EXERCISES.filter((e) => e.difficulty === 'Elite').length, 60);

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

  assert.equal(beginner.length, 1089);
  assert.equal(intermediate.length, 1881);
  assert.equal(advanced.length, 1239);
  assert.equal(elite.length, 741);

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

test('Strict 1.5 repetition protocol is implemented exclusively for Elite tier across all 4950 exercises', () => {
  for (const ex of MASTER_EXERCISE_DATABASE) {
    const has15 = ex.name.includes('1.5') || ex.instructions.includes('1.5 Protocol');
    if (ex.difficulty === 'Elite') {
      assert.ok(ex.name.includes('1.5') && ex.instructions.includes('1.5 Protocol'), `Elite exercise missing 1.5 protocol: ${ex.id}`);
    } else {
      assert.equal(has15, false, `Non-Elite exercise unexpectedly uses 1.5 protocol: ${ex.id}`);
    }
  }
});

test('SuggestionEngine recommends cleanly from the 4950-exercise database including Calisthenics', () => {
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
      ageBracket: '25-34',
      physicalConstraints: [],
      targetMuscleGroups: ['Calisthenics'],
      equipmentInventory: ['Barbell', 'Bodyweight', 'EZ-Bar', 'Cable', 'Machine', 'Resistance Bands', 'Backpack-weighted'],
    } as UserProfile,
    'Energetic',
    false
  );
  const recs = engine.generateFullBodyWorkout();
  assert.equal(recs.length, 10);
  assert.ok(recs.some((r) => r.muscleGroup === 'Calisthenics'), 'Expected Calisthenics exercise to be recommended when targeted');
});
