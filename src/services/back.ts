import { ExerciseEntity } from './types';

export const BACK_EXERCISES: ExerciseEntity[] = [
  // ============================================================================
  // BEGINNER TIER — 22 EXERCISES (16 HOME, 6 GYM) | EMG SCORE: 4.0 – 6.0
  // Initial training age: 1–1.5 months | Low axial loading, max structural support
  // ============================================================================
  {
    id: 'back_001',
    name: 'Wall-Supported Scapular Retraction',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.0,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids | Params: 3 Sets × 12-15 Reps • Tempo 3-2-1-0 • 60s Rest. Stand with heels and spine braced against a wall, arms at 90° abduction, and pinch shoulder blades into the wall without elevating the upper traps (Cools et al. low-UT scapular motor control).'
  },
  {
    id: 'back_002',
    name: 'Wall Slide Scapular Upward Rotation',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.1,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Lower Trapezius, Serratus Anterior | Params: 3 Sets × 10-12 Reps • Tempo 3-1-2-0 • 60s Rest. Press forearms against a smooth wall and glide overhead while maintaining posterior pelvic tilt and zero upper-trap shrugging (<20% UT MVIC per Cools scapular kinematics).'
  },
  {
    id: 'back_003',
    name: 'Prone Floor Scapular Squeeze',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Rhomboids, Middle Trapezius | Params: 3 Sets × 12-15 Reps • Tempo 2-2-2-0 • 60s Rest. Lie prone with forehead resting on a folded towel, arms at sides, and retract/depress scapulae for a controlled 2-second peak isometric pause.'
  },
  {
    id: 'back_004',
    name: 'Quadruped Scapular Push-Up Retraction',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Rhomboids, Middle Trapezius | Params: 3 Sets × 12 Reps • Tempo 3-1-1-1 • 60s Rest. From an all-fours tabletop position with locked elbows, slowly sink the ribcage to glide scapulae together, then press cleanly away.'
  },
  {
    id: 'back_005',
    name: 'Seated Assisted Band Row',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Mid Traps | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Sit upright with band anchored around feet or low anchor, pull handles toward the lower ribs while keeping lumbar spine supported and neutral.'
  },
  {
    id: 'back_006',
    name: 'Door-Anchored Light Band Pull-Down',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.0,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Kneel facing a high door-anchored resistance band, depress scapulae first, and drive elbows smoothly toward the iliac crest.'
  },
  {
    id: 'back_007',
    name: 'Supinated Band Pull-Apart',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.7,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids, Teres Minor | Params: 3 Sets × 15 Reps • Tempo 3-1-1-0 • 45s Rest. Hold a light band at shoulder height with palms facing upward to bias external rotation and mid-trap EMG over upper-trap dominance.'
  },
  {
    id: 'back_008',
    name: 'Pronated Band Pull-Apart',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.6,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Rhomboids, Middle Trapezius | Params: 3 Sets × 15 Reps • Tempo 3-1-1-0 • 45s Rest. With palms facing downward and arms straight, horizontally abduct the band across the sternum under controlled 3-second eccentric return.'
  },
  {
    id: 'back_009',
    name: 'Supported Band Face Pull',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Mid Traps, Teres Minor, Rhomboids | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Anchor band at eye level in a split stance, pull toward the nose while keeping elbows at shoulder height and externally rotating wrists.'
  },
  {
    id: 'back_010',
    name: 'Prone Floor Superman Hold',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Erector Spinae | Params: 3 Sets × 10 Reps (3s Hold) • Tempo 2-3-2-0 • 60s Rest. Lie prone and gently lift chest and thighs a few inches off the floor—an established EMG MVIC reference posture for lumbar extensors.'
  },
  {
    id: 'back_011',
    name: 'Quadruped Bird-Dog Extension',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Thoracic & Lumbar Erector Spinae | Params: 3 Sets × 10 Reps/Side • Tempo 3-2-2-0 • 45s Rest. Extend opposite arm and leg horizontally while bracing the trunk to activate lumbar paraspinals with minimal spinal compressive shear.'
  },
  {
    id: 'back_012',
    name: 'High-Incline Table Inverted Row',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Mid Traps | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Position torso at ~60° incline under a sturdy bar or table edge to reduce bodyweight load while preserving Fenwick low-lumbar-shear pulling mechanics.'
  },
  {
    id: 'back_013',
    name: 'Doorway Towel Assisted Row',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 60s Rest. Loop a thick towel around a secure vertical post or doorframe, lean back slightly at a gentle angle, and row chest forward cleanly.'
  },
  {
    id: 'back_014',
    name: 'Prone Band Straight-Arm Pullover',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.1,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Lie supine or stand leaning slightly forward with band anchored high; sweep straight arms from overhead down to hips through pure shoulder extension.'
  },
  {
    id: 'back_015',
    name: 'Incline-Bench Supported Backpack Row',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Rhomboids, Latissimus Dorsi, Mid Traps | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 60s Rest. Brace chest firmly on an angled chair or couch back to eliminate axial lumbar strain while rowing a lightly loaded backpack.'
  },
  {
    id: 'back_016',
    name: 'Bent-Knee Prone Cobra Hold',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Lower Trapezius, Erector Spinae | Params: 3 Sets × 10 Reps (2s Hold) • Tempo 2-2-2-0 • 45s Rest. Lie prone with hands beside hips, thumbs rotated outward, lifting the thoracic spine gently while depressing scapulae away from ears.'
  },
  {
    id: 'back_017',
    name: 'Light Anterior Lat Pulldown',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.8,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Traps | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 75s Rest. Pull the cable bar down in front of the neck to upper-chest height using a shoulder-width pronated grip, matching optimal anterior EMG bar-path safety.'
  },
  {
    id: 'back_018',
    name: 'Chest-Supported Machine Row',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.9,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids, Latissimus Dorsi | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 75s Rest. Anchor sternum against the commercial machine pad to remove lumbar stabilization demands while retracting handles smoothly.'
  },
  {
    id: 'back_019',
    name: 'Machine-Assisted Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 6.0,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Lower Trapezius, Teres Major | Params: 3 Sets × 8-12 Reps • Tempo 3-1-1-0 • 90s Rest. Use counterweight knee-pad assistance to learn full scapular depression and vertical elbow drive through complete range of motion.'
  },
  {
    id: 'back_020',
    name: 'Seated Neutral Cable Row',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.7,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Rhomboids, Middle Trapezius, Latissimus Dorsi | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 75s Rest. Sit tall on the cable bench with knees slightly flexed and pull the V-attachment to the navel without rocking the lumbar spine.'
  },
  {
    id: 'back_021',
    name: 'Light Rope Cable Face Pull',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.3,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Teres Minor, Rhomboids | Params: 3 Sets × 15 Reps • Tempo 3-1-1-0 • 60s Rest. Set pulley at upper-chest height and pull rope ends beside ears with elbows aligned at shoulder level to avoid upper-trap shrugging.'
  },
  {
    id: 'back_022',
    name: 'Standing Straight-Arm Cable Pulldown',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.6,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. With a soft elbow bend and braced torso, sweep straight bar from eye level to upper thighs to isolate shoulder extension.'
  },

  // ============================================================================
  // INTERMEDIATE TIER — 38 EXERCISES (26 HOME, 12 GYM) | EMG SCORE: 6.1 – 8.0
  // Training age: 3–4 months | Unassisted bodyweight control & compound lifts
  // ============================================================================
  {
    id: 'back_023',
    name: 'Standard Pronated Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Lower Trapezius, Teres Major | Params: 4 Sets × 6-10 Reps • Tempo 2-1-1-1 • 90s Rest. Pronated grip just outside shoulder width; yields 117–130% MVIC in latissimus dorsi and peak lower trapezius recruitment (Youdas et al.).'
  },
  {
    id: 'back_024',
    name: 'Standard Supinated Chin-Up',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 4 Sets × 6-10 Reps • Tempo 2-1-1-1 • 90s Rest. Underhand shoulder-width grip pulling sternum to the bar under full unassisted bodyweight control and zero kipping momentum.'
  },
  {
    id: 'back_025',
    name: 'Neutral-Grip Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Lower Trapezius, Teres Major | Params: 4 Sets × 8-10 Reps • Tempo 2-1-1-1 • 90s Rest. Parallel palms-facing grip aligning the humerus smoothly in the scapular plane for joint-friendly vertical adduction.'
  },
  {
    id: 'back_026',
    name: 'Wide-Grip Pronated Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 3 Sets × 6-8 Reps • Tempo 2-1-1-1 • 90s Rest. Grip 1.5× biacromial width; emphasizes frontal-plane shoulder adduction and teres major recruitment without behind-the-neck impingement.'
  },
  {
    id: 'back_027',
    name: 'Close-Grip Parallel Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Rhomboids | Params: 3 Sets × 8-10 Reps • Tempo 2-1-1-1 • 90s Rest. Narrow hand placement maximizing sagittal shoulder extension range from full overhead stretch to sternum touch.'
  },
  {
    id: 'back_028',
    name: 'Commando Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Mid Traps | Params: 3 Sets × 8-10 Reps • Tempo 2-1-1-1 • 90s Rest. Staggered inline grip along a single bar, pulling alternating shoulders cleanly up to bar height with controlled descent.'
  },
  {
    id: 'back_029',
    name: 'Scapular Pull-Up Depression',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Lower Trapezius, Latissimus Dorsi | Params: 3 Sets × 10-12 Reps • Tempo 2-2-2-0 • 60s Rest. From a full passive dead hang with locked elbows, depress and upwardly rotate scapulae to elevate the body 5–8 cm.'
  },
  {
    id: 'back_030',
    name: 'Horizontal Inverted Body Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Mid Traps | Params: 4 Sets × 10-12 Reps • Tempo 2-1-1-1 • 75s Rest. Body parallel to the floor beneath a low bar; produces high upper-back EMG with minimal lumbar spine shear (Fenwick et al.).'
  },
  {
    id: 'back_031',
    name: 'Feet-Elevated Inverted Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids, Latissimus Dorsi | Params: 4 Sets × 8-12 Reps • Tempo 2-1-1-1 • 90s Rest. Elevate heels onto a bench or chair to shift greater percentage of bodyweight load onto the scapular retractors.'
  },
  {
    id: 'back_032',
    name: 'Underhand Supinated Inverted Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids | Params: 3 Sets × 10-12 Reps • Tempo 2-1-1-1 • 75s Rest. Supinated shoulder-width grip pulling lower sternum to bar while keeping elbows tucked tightly along the ribcage.'
  },
  {
    id: 'back_033',
    name: 'Wide-Grip Pronated Inverted Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids, Teres Minor | Params: 3 Sets × 10-12 Reps • Tempo 2-1-1-1 • 75s Rest. Wide overhand grip with ~60° elbow flare to emphasize horizontal abduction and scapular retraction.'
  },
  {
    id: 'back_034',
    name: 'Eccentric-Slow 5s Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 3 Sets × 5-6 Reps • Tempo 5-1-1-0 • 90s Rest. Pull smoothly to chin-over-bar and execute a strict 5-second controlled lowering phase to full elbow extension.'
  },
  {
    id: 'back_035',
    name: 'Prone Thoracic Y-Raise',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Lower Trapezius, Middle Trapezius | Params: 3 Sets × 12 Reps • Tempo 2-2-2-0 • 60s Rest. Lie prone with thumbs pointed up at a 135° overhead Y-angle; elicits peak lower-trapezius MVIC while minimizing upper-trap firing.'
  },
  {
    id: 'back_036',
    name: 'Prone Horizontal T-Raise',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids | Params: 3 Sets × 12-15 Reps • Tempo 2-2-2-0 • 60s Rest. Lie prone with arms abducted 90° and thumbs up; squeeze shoulder blades firmly toward the spine at peak contraction.'
  },
  {
    id: 'back_037',
    name: 'Prone External-Rotation W-Raise',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Middle & Lower Trapezius, Teres Minor | Params: 3 Sets × 12 Reps • Tempo 2-2-2-0 • 60s Rest. Form a W-shape with elbows bent 90°, retracting and externally rotating shoulders while keeping ribs anchored to the floor.'
  },
  {
    id: 'back_038',
    name: 'Prone Reverse Snow Angel',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Lower Trapezius, Rhomboids, Erector Spinae | Params: 3 Sets × 10 Reps • Tempo 3-1-3-0 • 60s Rest. Sweep hovered arms smoothly from hips to overhead in a prone arc, maintaining continuous thoracic extension and scapular depression.'
  },
  {
    id: 'back_039',
    name: 'Heavy Resistance Band Bent-Over Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 4 Sets × 12 Reps • Tempo 2-1-1-1 • 75s Rest. Stand on a heavy resistance band in a 45° hip hinge and row elbows back to the hips under accommodating elastic tension.'
  },
  {
    id: 'back_040',
    name: 'Standing Banded High-to-Low Pulldown',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.6,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 3 Sets × 12-15 Reps • Tempo 2-1-1-1 • 60s Rest. Anchor heavy band overhead and pull handles diagonally down toward the pockets while stabilizing trunk anti-extension.'
  },
  {
    id: 'back_041',
    name: 'Split-Stance Single-Arm Band Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 3 Sets × 12 Reps/Side • Tempo 2-1-1-1 • 60s Rest. Anchor band at chest height and row unilaterally without torso rotation, engaging spinal rotators and lats.'
  },
  {
    id: 'back_042',
    name: 'Banded Low-to-High Scapular Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.5,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Middle & Lower Trapezius, Rhomboids | Params: 3 Sets × 12-15 Reps • Tempo 2-1-1-1 • 60s Rest. Anchor band near floor level and row upward toward the lower chest while depressing the shoulder girdle.'
  },
  {
    id: 'back_043',
    name: 'Banded Good Morning Hinge',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.7,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Erector Spinae | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 75s Rest. Loop a heavy band under feet and across upper traps; hinge cleanly at the hips with neutral spine to load thoracic and lumbar erectors.'
  },
  {
    id: 'back_044',
    name: 'Backpack Bent-Over Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 4 Sets × 10-12 Reps • Tempo 2-1-1-1 • 75s Rest. Hinge 45° at the hips and row a loaded backpack to the navel while maintaining rigid lumbar erector spinae bracing.'
  },
  {
    id: 'back_045',
    name: 'Single-Arm Tripod Backpack Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 3 Sets × 10-12 Reps/Side • Tempo 2-1-1-1 • 60s Rest. Brace free hand on a sturdy bench to offload lumbar shear and drive the weighted pack elbow smoothly toward the hip.'
  },
  {
    id: 'back_046',
    name: 'Backpack Romanian Deadlift',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Erector Spinae, Latissimus Dorsi | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Hold loaded pack tightly against thighs with active lat engagement and hinge hips backward until hamstrings and erectors reach full tension.'
  },
  {
    id: 'back_047',
    name: 'Backpack Good Morning',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Erector Spinae | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 75s Rest. Wear a snug chest-strapped weighted backpack high on the upper back to lengthen the spinal moment arm during controlled hip hinges.'
  },
  {
    id: 'back_048',
    name: 'Prone Thoracic Hyperextension Pulse',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Erector Spinae, Lower Trapezius | Params: 3 Sets × 15 Reps • Tempo 2-1-2-0 • 60s Rest. With hands behind the head and elbows flared, extend the upper thoracic spine off the floor while keeping feet planted.'
  },
  {
    id: 'back_049',
    name: 'Barbell Bent-Over Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 8.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Mid Traps, Erector Spinae | Params: 4 Sets × 8-10 Reps • Tempo 2-1-1-1 • 120s Rest. Hinge 45° and row Olympic barbell to lower sternum; produces maximal combined upper-back and erector spinae EMG (Fenwick et al.).'
  },
  {
    id: 'back_050',
    name: 'Underhand Barbell Yates Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Mid Traps | Params: 4 Sets × 8-10 Reps • Tempo 2-1-1-1 • 90s Rest. Maintain a more upright ~65° torso angle with supinated barbell grip, pulling straight along the thighs into the lower abdomen.'
  },
  {
    id: 'back_051',
    name: 'Barbell Pendlay Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 4 Sets × 6-8 Reps • Tempo 2-0-X-1 • 120s Rest. Torso parallel to floor with each repetition reset to a dead stop on the platform, eliminating stretch-shortening elastic rebound.'
  },
  {
    id: 'back_052',
    name: 'Plate-Loaded T-Bar Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids, Latissimus Dorsi | Params: 4 Sets × 8-12 Reps • Tempo 2-1-1-1 • 90s Rest. Straddle a landmine-anchored Olympic barbell with a close V-handle and pull plates cleanly to the xiphoid process.'
  },
  {
    id: 'back_053',
    name: 'Wide-Grip Front Lat Pulldown',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Traps | Params: 4 Sets × 10-12 Reps • Tempo 2-1-1-1 • 90s Rest. Pull wide bar anteriorly to the clavicle with chest proud and zero posterior torso swing.'
  },
  {
    id: 'back_054',
    name: 'Close-Grip V-Bar Lat Pulldown',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 4 Sets × 10-12 Reps • Tempo 2-1-1-1 • 90s Rest. Neutral narrow attachment encouraging deep overhead scapular elevation on the eccentric and full depression at peak contraction.'
  },
  {
    id: 'back_055',
    name: 'Reverse-Grip Lat Pulldown',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi | Params: 3 Sets × 10-12 Reps • Tempo 2-1-1-1 • 75s Rest. Supinated shoulder-width grip pulling down anteriorly to upper sternum while keeping elbows tracked forward.'
  },
  {
    id: 'back_056',
    name: 'Seated Wide-Grip Cable Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids | Params: 3 Sets × 10-12 Reps • Tempo 2-1-1-1 • 75s Rest. Pull a straight lat bar with pronated grip toward mid-chest, flaring elbows ~60° to target mid-scapular retractors.'
  },
  {
    id: 'back_057',
    name: 'Conventional Barbell Deadlift',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 8.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Latissimus Dorsi, Trapezius | Params: 3 Sets × 5-6 Reps • Tempo 2-0-1-1 • 150s Rest. Peak erector spinae isometric bracing at lift-off (Martín-Fuentes et al.) paired with strong lat engagement to keep bar against shins.'
  },
  {
    id: 'back_058',
    name: 'Power Rack Knee-Height Rack Pull',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Middle & Lower Trapezius | Params: 3 Sets × 6-8 Reps • Tempo 2-1-1-1 • 120s Rest. Elevate Olympic barbell onto power rack safety pins at patella height to overload upper-back isometric stability and hip lockout.'
  },
  {
    id: 'back_059',
    name: 'Barbell Good Morning',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Thoracic & Lumbar Erector Spinae | Params: 3 Sets × 8-10 Reps • Tempo 3-1-1-0 • 120s Rest. Bar resting across posterior deltoids inside a power rack; hinge smoothly with neutral spine to induce high erector spinae torque (Vigotsky et al.).'
  },
  {
    id: 'back_060',
    name: 'Chest-Supported T-Bar Machine Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Rhomboids, Middle Trapezius, Latissimus Dorsi | Params: 3 Sets × 10-12 Reps • Tempo 2-1-1-1 • 90s Rest. Prone chest pad eliminates lower-back fatigue, permitting strict scapular protraction and full-range retraction.'
  },

  // ============================================================================
  // ADVANCED TIER — 25 EXERCISES (17 HOME, 8 GYM) | EMG SCORE: 8.1 – 9.2
  // Training age: 3–4 years | High mechanical disadvantage & strict alignment
  // ============================================================================
  {
    id: 'back_061',
    name: 'Archer Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 4-6 Reps/Side • Tempo 3-1-1-1 • 120s Rest. Wide grip pulling chest toward one hand while keeping the opposite assisting arm fully straight under high unilateral torque.'
  },
  {
    id: 'back_062',
    name: 'Typewriter Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 3 Sets × 4-6 Traversals • Tempo 2-1-2-1 • 120s Rest. Hold chin at bar height and glide horizontally from left hand to right hand under continuous isometric lat tension.'
  },
  {
    id: 'back_063',
    name: 'Explosive Chest-to-Bar Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 6-8 Reps • Tempo 2-0-X-1 • 120s Rest. Accelerate concentrically from a dead hang until the mid-sternum strikes the bar, demanding high rate of force development.'
  },
  {
    id: 'back_064',
    name: 'Strict L-Sit Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Lower Trapezius | Params: 4 Sets × 6-8 Reps • Tempo 2-1-1-1 • 120s Rest. Legs locked horizontally at 90° hip flexion throughout every rep, eliminating lumbar hyperextension and kipping compensation.'
  },
  {
    id: 'back_065',
    name: 'Wide-Grip Sternum Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Rhomboids, Mid Traps | Params: 4 Sets × 5-8 Reps • Tempo 2-1-1-1 • 120s Rest. Lean torso back ~30° at the top of a wide pull-up to draw the lower sternum directly to the bar.'
  },
  {
    id: 'back_066',
    name: 'Tuck Front Lever Static Hold',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 12-20s Hold • Tempo Isometric • 120s Rest. Suspend torso parallel to ground with knees tucked tight, arms locked straight, and scapulae depressed against gravity.'
  },
  {
    id: 'back_067',
    name: 'Tuck Front Lever Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Middle Trapezius | Params: 4 Sets × 6-8 Reps • Tempo 2-1-1-1 • 120s Rest. Maintain a horizontal tucked torso beneath the bar and row hips up until shins touch the bar.'
  },
  {
    id: 'back_068',
    name: 'Advanced Tuck Front Lever Hold',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Erector Spinae | Params: 4 Sets × 8-15s Hold • Tempo Isometric • 150s Rest. Open hip angle to 90° with a flat neutral spine in the front lever, substantially lengthening the external moment arm on the lats.'
  },
  {
    id: 'back_069',
    name: 'Single-Arm Inverted Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 3 Sets × 6-8 Reps/Side • Tempo 2-1-1-1 • 90s Rest. Row body horizontally using a single arm while resisting anti-rotation torque across the thoracic and lumbar spine.'
  },
  {
    id: 'back_070',
    name: 'Archer Inverted Body Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids, Latissimus Dorsi | Params: 3 Sets × 6-8 Reps/Side • Tempo 2-1-1-1 • 90s Rest. Wide horizontal inverted row shifting torso toward one hand while keeping the opposite arm straight.'
  },
  {
    id: 'back_071',
    name: 'Weighted Backpack Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Lower Trapezius, Teres Major | Params: 4 Sets × 5-8 Reps • Tempo 2-1-1-1 • 120s Rest. Secure a 10–15kg weighted backpack tightly to the torso and execute strict full-ROM pronated pull-ups.'
  },
  {
    id: 'back_072',
    name: 'Weighted Backpack Chin-Up',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 4 Sets × 6-8 Reps • Tempo 2-1-1-1 • 120s Rest. Load a snug weighted pack and perform strict underhand chin-ups from full dead hang to chest-to-bar.'
  },
  {
    id: 'back_073',
    name: 'Towel-Grip Weighted Backpack Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 3 Sets × 5-6 Reps • Tempo 2-1-1-1 • 120s Rest. Drape two thick towels over the bar for vertical neutral grip, amplifying irradiation from grip through lats under pack load.'
  },
  {
    id: 'back_074',
    name: 'Single-Arm Heavy Backpack Kroc Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Mid Traps | Params: 3 Sets × 12-15 Reps/Side • Tempo 1-0-X-1 • 120s Rest. High-load unilateral backpack rows braced on a bench, driving full scapular stretch at bottom and forceful retraction at top.'
  },
  {
    id: 'back_075',
    name: 'Heavy Backpack Pendlay Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.2,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 4 Sets × 8-10 Reps • Tempo 2-0-X-1 • 90s Rest. Torso horizontal to floor, pulling heavy weighted pack explosively from a dead stop each rep.'
  },
  {
    id: 'back_076',
    name: 'Deficit Heavy Backpack Stiff-Leg Deadlift',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.1,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Erector Spinae | Params: 3 Sets × 8-10 Reps • Tempo 3-1-1-0 • 120s Rest. Stand on a raised platform holding a heavy weighted pack to increase hip-hinge excursion and thoracic/lumbar erector loading.'
  },
  {
    id: 'back_077',
    name: 'Explosive Single-Arm Band Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.2,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 3 Sets × 8-10 Reps/Side • Tempo 3-0-X-1 • 90s Rest. Heavy stacked resistance band anchored low; accelerate concentrically with strict anti-rotation trunk bracing.'
  },
  {
    id: 'back_078',
    name: 'Single-Arm Standing Cable Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 4 Sets × 8-10 Reps/Side • Tempo 2-1-1-1 • 90s Rest. Unilateral standing cable row challenging torsional spinal stiffness and peak unilateral lat recruitment (Fenwick et al.).'
  },
  {
    id: 'back_079',
    name: 'Single-Arm Kneeling High-Cable Lat Pulldown',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 4 Sets × 10 Reps/Side • Tempo 2-1-1-1 • 90s Rest. Half-kneeling stance aligning cable directly with lower-lat fiber orientation from full overhead flexion to iliac crest.'
  },
  {
    id: 'back_080',
    name: 'Barbell Seal Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Rhomboids, Middle Trapezius, Latissimus Dorsi | Params: 4 Sets × 8-10 Reps • Tempo 2-1-1-1 • 120s Rest. Lie completely prone on an elevated flat bench over an Olympic barbell, removing all lower-body momentum for pure upper-back tension.'
  },
  {
    id: 'back_081',
    name: 'Meadows Landmine Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 8-10 Reps/Side • Tempo 2-1-1-1 • 90s Rest. Stand perpendicular to a landmine-loaded barbell end, gripping the thick collar to maximize scapular stretch and lat sweep.'
  },
  {
    id: 'back_082',
    name: 'Deficit Barbell Deadlift',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.2,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Trapezius, Latissimus Dorsi | Params: 4 Sets × 4-6 Reps • Tempo 2-0-1-1 • 180s Rest. Pull Olympic barbell while standing on a 5–8 cm deficit block, amplifying initial lumbar erector spinae torque at lift-off.'
  },
  {
    id: 'back_083',
    name: 'Snatch-Grip Barbell Rack Pull',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Middle & Lower Trapezius, Rhomboids, Erector Spinae | Params: 4 Sets × 5-6 Reps • Tempo 2-1-1-1 • 150s Rest. Wide snatch grip on power-rack pins increases thoracic scapular spread and demands maximal trap/rhomboid retraction at lockout.'
  },
  {
    id: 'back_084',
    name: 'Heavy Diverging Plate-Loaded Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids, Latissimus Dorsi | Params: 4 Sets × 8-10 Reps • Tempo 2-1-1-1 • 90s Rest. Unilateral or bilateral plate-loaded chest-supported machine following an arcing converging path for peak shortened-position lat squeeze.'
  },
  {
    id: 'back_085',
    name: 'Standing Cable External-Rotation Face Pull',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Lower & Middle Trapezius, Teres Minor, Rhomboids | Params: 3 Sets × 12 Reps • Tempo 2-2-2-0 • 75s Rest. High-cable rope pull finishing in a dual biceps-pose external rotation with 2-second isometric pause.'
  },

  // ============================================================================
  // ELITE TIER — 15 EXERCISES (11 HOME, 4 GYM) | EMG SCORE: 9.3 – 10.0
  // Peak human anatomy | Strict 1.5 Repetition Protocol + Hyper-Advanced Levers
  // ============================================================================
  {
    id: 'back_086',
    name: 'Hyper-Advanced Front Lever Touch 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 3-4 Reps (Strict 1.5 Protocol) • 180s Rest. From full horizontal front lever with straight arms, pull hips to bar, lower halfway to 45° horizontal, re-pull to bar touch, and return smoothly under continuous extreme TUT.'
  },
  {
    id: 'back_087',
    name: 'Weighted Iron Cross Pull 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 4 Sets × 2-3 Reps (10kg Pack, Strict 1.5 Protocol) • 180s Rest. On gymnastics rings wearing a 10kg pack, lower into full 90° Iron Cross abduction (Bernasconi peak teres/lat EMG), press halfway up, return to cross, and pull back to support.'
  },
  {
    id: 'back_088',
    name: 'One-Arm Pull-Up Eccentric-Pause 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 2-3 Reps/Arm (Strict 1.5 Protocol) • 180s Rest. Perform a strict unilateral pull-up to chin-over-bar, lower halfway to 90° elbow flexion, re-pull to peak, then lower through full eccentric extension.'
  },
  {
    id: 'back_089',
    name: 'Straddle Front Lever Pull-to-Inverted 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Erector Spinae | Params: 4 Sets × 3-4 Reps (Strict 1.5 Protocol) • 180s Rest. From dead hang, pull straight-armed through horizontal straddle lever to inverted hang, lower back to horizontal lever pause, return to inverted, and descend cleanly.'
  },
  {
    id: 'back_090',
    name: 'Weighted 15kg Full Front Lever Row 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Middle Trapezius | Params: 4 Sets × 3-4 Reps (15kg Pack, Strict 1.5 Protocol) • 180s Rest. Hold rigid full horizontal front lever with 15kg chest-strapped pack, row belly to bar, lower halfway, re-pull to bar, then extend arms to lever.'
  },
  {
    id: 'back_091',
    name: 'Victorian Cross Ring Depression Hold 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 3 Sets × 2-3 Reps (Strict 1.5 Protocol) • 180s Rest. Supine horizontal ring lever at shoulder level; pull body into full Victorian alignment, lower halfway toward back lever, re-depress to Victorian hold for 2s, and release.'
  },
  {
    id: 'back_092',
    name: 'Heavy Vest 20kg Sternum Pull-Up 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Lower Trapezius, Rhomboids | Params: 4 Sets × 4-5 Reps (20kg Load, Strict 1.5 Protocol) • 150s Rest. Wearing a 20kg pack, pull sternum to bar, lower to midpoint 90° elbow angle, re-pull to sternum under zero momentum, then lower to full dead hang.'
  },
  {
    id: 'back_093',
    name: 'Maltese-to-Iron Cross Negative 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 3 Sets × 2-3 Reps (Strict 1.5 Protocol) • 180s Rest. Transition from wide ring support into deep Iron Cross, execute a partial concentric adduction pulse at 45°, re-sink to 90° cross isometric hold, then finish ascent.'
  },
  {
    id: 'back_094',
    name: 'Explosive Muscle-Up to Front Lever Lower 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Erector Spinae | Params: 4 Sets × 3 Reps (Strict 1.5 Protocol) • 180s Rest. Pull explosively above bar, lower halfway to forehead, re-pull over bar, then execute a slow straight-arm descent through full horizontal front lever.'
  },
  {
    id: 'back_095',
    name: 'Single-Arm 15kg Weighted Scapular Pull 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.3,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Lower Trapezius, Latissimus Dorsi, Teres Major | Params: 3 Sets × 4-5 Reps/Arm (15kg Load, Strict 1.5 Protocol) • 150s Rest. Unilateral dead hang with 15kg load; depress scapula fully, lower halfway, re-depress to peak contraction, and return.'
  },
  {
    id: 'back_096',
    name: 'Hyper-Extended Full Front Lever Hold 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Erector Spinae | Params: 4 Sets × 3 Reps (Strict 1.5 Protocol) • 180s Rest. Press beyond horizontal into an arched front lever raise, dip 15° below horizontal, pull back above horizontal for a 3-second isometric lock, and lower.'
  },
  {
    id: 'back_097',
    name: 'Power Rack 40kg Belt-Loaded Pull-Up 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Lower Trapezius, Teres Major | Params: 4 Sets × 4-5 Reps (40kg Olympic Plates, Strict 1.5 Protocol) • 180s Rest. Suspended on a commercial power rack with 40kg plate load; pull chest to bar, lower halfway, re-pull to top, then descend to full stretch.'
  },
  {
    id: 'back_098',
    name: 'Supramaximal Snatch-Grip Rack Pull 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Middle & Lower Trapezius, Rhomboids | Params: 4 Sets × 3-4 Reps (Strict 1.5 Protocol) • 180s Rest. Pull heavy Olympic barbell from knee-level rack pins to lockout, lower halfway past mid-thigh, re-lock scapulae, and return to pins under maximal axial tension.'
  },
  {
    id: 'back_099',
    name: 'Heavy Olympic Barbell Deficit Pendlay 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 4 Sets × 4-5 Reps (Strict 1.5 Protocol) • 150s Rest. Standing on 5cm plates with torso parallel, row barbell to sternum, lower halfway, re-row to sternum with zero hip heave, and lower to floor.'
  },
  {
    id: 'back_100',
    name: 'Heavy Cable Stack Iron Cross Adduction 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 4 Sets × 5-6 Reps (Heavy Dual Stack, Strict 1.5 Protocol) • 150s Rest. Dual-tower heavy cable stack simulating Iron Cross biomechanics; adduct straight arms from 90° horizontal to thighs, release halfway, re-adduct to peak squeeze, and control eccentric.'
  },

  // ============================================================================
  // BATCH 2: 100 COMPLETELY DISTINCT BACK PRIMARY VARIATIONS (back_101 – back_200)
  // ============================================================================
  // BEGINNER TIER — 22 EXERCISES (16 HOME, 6 GYM) | EMG SCORE: 4.0 – 6.0
  // Initial training age: 1–1.5 months | Low axial loading, max structural support
  // ============================================================================
  {
    id: 'back_101',
    name: 'Seated Thoracic Wall Angel',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.0,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Lower Trapezius, Middle Trapezius | Params: 3 Sets × 10-12 Reps • Tempo 3-2-2-0 • 60s Rest. Sit cross-legged with sacrum and occiput braced against a wall to eliminate lumbar extension while gliding wrists overhead into scapular posterior tilt (Ha et al.).'
  },
  {
    id: 'back_102',
    name: 'Side-Lying Scapular Glide',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.1,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Rhomboids, Middle Trapezius | Params: 3 Sets × 12 Reps/Side • Tempo 3-2-1-0 • 45s Rest. Lie on your side with knees flexed and top arm resting forward; glide the top scapula smoothly into retraction and depression without spinal torque.'
  },
  {
    id: 'back_103',
    name: 'Supine Floor Reverse Elbow Press',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Rhomboids, Middle Trapezius | Params: 3 Sets × 12 Reps (3s Press) • Tempo 2-3-2-0 • 60s Rest. Lie supine with knees bent and elbows bent 90° beside ribs; drive elbows steadily downward into the floor to retract scapulae.'
  },
  {
    id: 'back_104',
    name: 'Side-Lying External Rotation Sweep',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.3,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Teres Minor, Rhomboids | Params: 3 Sets × 15 Reps/Side • Tempo 3-1-2-0 • 45s Rest. Lie on side with top elbow pinned to waist at 0° abduction and rotate forearm skyward; Reinold et al. measured 67% teres minor MVIC in this posture.'
  },
  {
    id: 'back_105',
    name: 'Prone Forehead-Supported I-Raise',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Lower Trapezius | Params: 3 Sets × 10-12 Reps • Tempo 3-2-2-0 • 60s Rest. Lie prone with arms overhead aligned with lower-trap fibers (~145°), thumbs up, lifting cleanly without shrugging (Ekstrom et al. peak LT activation).'
  },
  {
    id: 'back_106',
    name: 'Kneeling Countertop Lat Depression',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Lower Trapezius | Params: 3 Sets × 12 Reps (2s Hold) • Tempo 2-2-2-0 • 60s Rest. Kneel with straight arms resting on a sturdy counter edge and press palms downward solely by depressing the shoulder girdle.'
  },
  {
    id: 'back_107',
    name: 'Supine Glute-Bridge Scapular Pinch',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Erector Spinae, Rhomboids | Params: 3 Sets × 12 Reps • Tempo 2-2-2-0 • 60s Rest. Elevate hips into a neutral bridge while driving fists and elbows down into the mat to co-activate lumbar paraspinals and scapular retractors.'
  },
  {
    id: 'back_108',
    name: 'Banded No-Money External Rotation',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.7,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Teres Minor, Middle Trapezius, Rhomboids | Params: 3 Sets × 15 Reps • Tempo 3-1-1-0 • 45s Rest. Pin upper arms firmly against ribcage with palms upward and pull a light band outward into dual external rotation.'
  },
  {
    id: 'back_109',
    name: 'Half-Kneeling Diagonal Band Chop-Pull',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Lower Trapezius | Params: 3 Sets × 12 Reps/Side • Tempo 3-1-1-0 • 60s Rest. Anchor light band high; in half-kneeling stability, pull handle diagonally across body toward opposite hip along lower-lat fiber lines.'
  },
  {
    id: 'back_110',
    name: 'Seated Foot-Anchored Narrow Band Row',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.0,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Loop band snugly around arches with palms facing inward in a narrow neutral grip, rowing smoothly toward the lower abdomen.'
  },
  {
    id: 'back_111',
    name: 'Split-Stance Band W-Pull',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Middle & Lower Trapezius, Teres Minor | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Anchor band at chest level and pull handles wide into a 90° W-posture while keeping upper traps completely relaxed.'
  },
  {
    id: 'back_112',
    name: 'Banded Upright Scapular Depression Pull',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.6,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Lower Trapezius, Latissimus Dorsi | Params: 3 Sets × 12 Reps • Tempo 3-2-1-0 • 45s Rest. Stand beneath an overhead band with locked elbows and depress shoulder blades downward 5–8 cm without trunk flexion.'
  },
  {
    id: 'back_113',
    name: 'Bent-Knee Low-Load Table Pull',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Mid Traps | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Plant feet flat with knees bent 90° beneath a sturdy table edge to offload ~40% of torso mass during horizontal rowing.'
  },
  {
    id: 'back_114',
    name: 'Supine-Grip Doorframe Lean-Back',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 60s Rest. Grip a solid vertical doorframe with palms facing inward, lean hips backward gently, and pull sternum smoothly forward.'
  },
  {
    id: 'back_115',
    name: 'Seated Light Backpack Upright Hinge',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.3,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Erector Spinae | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 60s Rest. Sit upright on a stable chair hugging a light backpack against the sternum and hinge torso 30° forward with neutral lumbar spine.'
  },
  {
    id: 'back_116',
    name: 'Standing Light Backpack Retraction Shrug',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.1,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Middle & Upper Trapezius, Rhomboids | Params: 3 Sets × 12-15 Reps • Tempo 3-2-1-0 • 60s Rest. Hold a lightly loaded pack behind glutes with palms forward and draw scapulae slightly upward and tightly backward.'
  },
  {
    id: 'back_117',
    name: 'Assisted Neutral-Grip Machine Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.9,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Traps | Params: 3 Sets × 8-12 Reps • Tempo 3-1-1-0 • 90s Rest. Counterweighted knee-pad platform using parallel neutral handles to align the humerus in the scapular plane with low joint shear.'
  },
  {
    id: 'back_118',
    name: 'Single-Arm Light Seated Cable Row',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.7,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Mid Traps | Params: 3 Sets × 12 Reps/Side • Tempo 3-1-1-0 • 60s Rest. Brace free hand on torso or knee and row a single D-handle smoothly toward the hip with zero spinal twist.'
  },
  {
    id: 'back_119',
    name: 'Incline-Supported Cable Kelso Shrug',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Middle & Lower Trapezius, Rhomboids | Params: 3 Sets × 12-15 Reps • Tempo 3-2-1-0 • 60s Rest. Brace chest prone on a 45° bench facing a low pulley and retract straight arms solely through scapular gliding.'
  },
  {
    id: 'back_120',
    name: 'EZ-Bar Light Supinated Bench Row',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.8,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 75s Rest. Rest torso prone on a flat bench over a light angled EZ-bar; semi-supinated grips reduce wrist torque during controlled retraction.'
  },
  {
    id: 'back_121',
    name: 'Standing Dual-Rope Cable Pull-Apart',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.4,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids, Teres Minor | Params: 3 Sets × 15 Reps • Tempo 3-1-1-0 • 60s Rest. Cross light dual cables at sternum height and abduct straight arms outward with controlled 3-second eccentric return.'
  },
  {
    id: 'back_122',
    name: 'Machine 45-Degree Back Extension Support',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.6,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Erector Spinae, Multifidus | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 75s Rest. Bodyweight hip-hinge extension on a 45° Roman chair with hands across chest, emphasizing neutral lumbar control (Park & Yoo).'
  },

  // ============================================================================
  // INTERMEDIATE TIER — 38 EXERCISES (26 HOME, 12 GYM) | EMG SCORE: 6.1 – 8.0
  // Training age: 3–4 months | Unassisted bodyweight control & compound lifts
  // ============================================================================
  {
    id: 'back_123',
    name: 'Mixed-Grip Alternated Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Traps | Params: 4 Sets × 6-8 Reps (Switch Grip/Set) • Tempo 2-1-1-1 • 90s Rest. Grip bar with one pronated and one supinated hand to challenge rotational scapular control across vertical pulling.'
  },
  {
    id: 'back_124',
    name: 'Dead-Stop Floor-Start Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Lower Trapezius | Params: 4 Sets × 6-8 Reps • Tempo 2-0-X-1 • 90s Rest. Lower cleanly until feet rest completely on a step or floor for 1 second, eliminating elastic stretch-shortening rebound.'
  },
  {
    id: 'back_125',
    name: 'Sternum-Touch Supinated Chin-Up',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Rhomboids, Mid Traps | Params: 4 Sets × 6-8 Reps • Tempo 2-1-1-1 • 90s Rest. Underhand grip leaning back 20° near peak height to pull lower chest directly against the bar under full retraction.'
  },
  {
    id: 'back_126',
    name: 'False-Grip Vertical Bar Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Mid Traps | Params: 4 Sets × 5-8 Reps • Tempo 2-1-1-1 • 90s Rest. Hook flexed wrists atop the bar in false grip; elevates forearm-flexor and scapular co-contraction during pull phase.'
  },
  {
    id: 'back_127',
    name: 'Suspended Ring Pronated Inverted Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids, Latissimus Dorsi | Params: 4 Sets × 10-12 Reps • Tempo 2-1-1-1 • 75s Rest. Horizontal row on suspended rings with palms down; Snarr et al. demonstrated superior mid-trap EMG over supinated suspension rows.'
  },
  {
    id: 'back_128',
    name: 'Suspended Ring Neutral Inverted Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Teres Minor | Params: 4 Sets × 10-12 Reps • Tempo 2-1-1-1 • 75s Rest. Allow rings to rotate naturally from pronated reach at bottom to neutral thumbs-up beside ribcage at peak contraction.'
  },
  {
    id: 'back_129',
    name: 'Suspended Ring Face Pull',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Teres Minor, Rhomboids | Params: 3 Sets × 12 Reps • Tempo 2-2-2-0 • 60s Rest. Lean back 45° beneath suspended rings and pull wrists beside ears into dual external rotation.'
  },
  {
    id: 'back_130',
    name: 'Suspended Ring Straight-Arm Fallout',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Erector Spinae | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Kneel behind low rings, glide straight arms overhead into deep shoulder flexion, then sweep lats back to starting support.'
  },
  {
    id: 'back_131',
    name: 'Mid-Range 90-90 Pause Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Lower Trapezius | Params: 3 Sets × 5-7 Reps • Tempo 2-2-1-2 • 90s Rest. Pause strictly 2 seconds at 90° elbow flexion during both ascent and descent to maximize sticking-point TUT.'
  },
  {
    id: 'back_132',
    name: 'Isometric Top-Chin-Over-Bar Hold',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Lower Trapezius, Rhomboids | Params: 4 Sets × 15-25s Hold • Tempo Isometric • 90s Rest. Hold chin cleanly above bar with chest lifted and scapulae depressed, maintaining steady isometric lat tension.'
  },
  {
    id: 'back_133',
    name: 'Alternating Knee-Drive Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Lower Trapezius | Params: 3 Sets × 8-10 Reps • Tempo 2-1-1-1 • 90s Rest. Tuck one knee to 90° on each vertical rep, alternating sides to enforce anti-extension pelvic bracing.'
  },
  {
    id: 'back_134',
    name: 'Prone Swimmer Thoracic Articulation',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Lower & Middle Trapezius, Rhomboids | Params: 3 Sets × 10 Cycles • Tempo 3-1-3-0 • 60s Rest. Lie prone and sweep hovered arms continuously from overhead I-position behind glutes while internally rotating smoothly.'
  },
  {
    id: 'back_135',
    name: 'Prone Contralateral Limb Superman',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Multifidus, Erector Spinae, Lower Traps | Params: 3 Sets × 12 Reps/Side • Tempo 2-2-2-0 • 60s Rest. Lie prone and raise opposite arm and straight leg simultaneously to train diagonal paraspinal cross-stabilization.'
  },
  {
    id: 'back_136',
    name: 'Prone Thoracic Scorpion Arch Hold',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Thoracic & Lumbar Erector Spinae, Lower Traps | Params: 3 Sets × 20-30s Hold • Tempo Isometric • 60s Rest. Elevate sternum and knees off floor with externally rotated palms beside hips for sustained posterior-chain endurance.'
  },
  {
    id: 'back_137',
    name: 'Banded Straight-Arm Lat Prayer Pull',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 4 Sets × 12-15 Reps • Tempo 3-1-1-1 • 60s Rest. Kneel facing a heavy high-anchored band and sweep straight arms from overhead stretch past hips.'
  },
  {
    id: 'back_138',
    name: 'Banded Chest-Supported Prone Y-Raise',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.5,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Lower Trapezius, Middle Trapezius | Params: 3 Sets × 12 Reps • Tempo 2-2-2-0 • 60s Rest. Prone on incline bench with light band anchored below front legs; raise thumbs upward along 135° lower-trap fiber angle.'
  },
  {
    id: 'back_139',
    name: 'Banded Tandem-Stance Kayak Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.7,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Erector Spinae, Mid Traps | Params: 3 Sets × 12 Sweeps/Side • Tempo 2-1-1-0 • 60s Rest. Sweep heavy band side-to-side past opposite hips in paddling cadence to link lat extension with rotational trunk control.'
  },
  {
    id: 'back_140',
    name: 'Heavy Band Unilateral Iliac Pulldown',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 4 Sets × 12 Reps/Side • Tempo 2-1-1-1 • 60s Rest. Half-kneeling angled beneath an overhead heavy band, driving elbow smoothly downward toward the ipsilateral iliac crest.'
  },
  {
    id: 'back_141',
    name: 'Heavy Band Seated Wide Mid-Back Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids | Params: 4 Sets × 12 Reps • Tempo 2-1-1-1 • 60s Rest. Pull heavy double-looped band to upper sternum with ~60° elbow flare and pronated wrists for peak mid-scapular contraction.'
  },
  {
    id: 'back_142',
    name: 'Banded Gorilla Alternating Floor Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 3 Sets × 12 Reps/Side • Tempo 2-1-1-1 • 75s Rest. Wide hip-hinged stance standing on heavy band loop, rowing alternating handles while holding lumbar erector brace.'
  },
  {
    id: 'back_143',
    name: 'Backpack Chest-Supported Incline Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Rhomboids, Middle Trapezius, Latissimus Dorsi | Params: 4 Sets × 10-12 Reps • Tempo 2-1-1-1 • 75s Rest. Lie prone on a 30° incline bench holding heavy weighted pack side handles, retracting elbows cleanly behind torso.'
  },
  {
    id: 'back_144',
    name: 'Backpack Suitcase Single-Arm Deadlift',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Multifidus, Trapezius | Params: 3 Sets × 10 Reps/Side • Tempo 2-1-1-1 • 75s Rest. Hinge cleanly holding a heavy pack along one shin, resisting lateral spinal bend via ipsilateral & contralateral paraspinals.'
  },
  {
    id: 'back_145',
    name: 'Backpack Jefferson Articulation Curl',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Multifidus | Params: 3 Sets × 8-10 Reps • Tempo 4-1-3-0 • 75s Rest. Standing elevated holding a light-moderate weighted pack, roll vertebrae sequentially into flexion and unroll cleanly upward (2026 sEMG study).'
  },
  {
    id: 'back_146',
    name: 'Backpack Sumo Wide-Stance Deadlift',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Middle & Upper Trapezius | Params: 4 Sets × 10-12 Reps • Tempo 2-1-1-1 • 75s Rest. Wide stance with upright torso pulling loaded backpack from floor between arches while packing shoulders firmly down.'
  },
  {
    id: 'back_147',
    name: 'Backpack Overhead Straight-Arm Pullover',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 60s Rest. Lie perpendicular across a flat bench, lower weighted pack behind head into deep lat stretch, and sweep back over chest.'
  },
  {
    id: 'back_148',
    name: 'Backpack Bent-Over Kelso Shrug',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Middle & Lower Trapezius, Rhomboids | Params: 3 Sets × 12-15 Reps • Tempo 2-2-2-0 • 60s Rest. Hinge 45° holding heavy pack at locked arms and retract shoulder blades purely toward the spine without bending elbows.'
  },
  {
    id: 'back_149',
    name: 'EZ-Bar Bent-Over Pronated Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 4 Sets × 8-10 Reps • Tempo 2-1-1-1 • 90s Rest. Hold outer angled camber of an Olympic EZ-bar in a 45° hinge to ease pronated wrist strain while rowing heavy to sternum.'
  },
  {
    id: 'back_150',
    name: 'EZ-Bar Supinated Drag Curl-Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Mid Traps | Params: 3 Sets × 10-12 Reps • Tempo 2-1-1-1 • 90s Rest. Underhand angled EZ-bar grip sliding straight up thighs into lower abdomen by driving elbows behind the torso.'
  },
  {
    id: 'back_151',
    name: 'EZ-Bar Supine Bench Pullover',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Lower angled EZ-bar smoothly behind head on a flat bench with soft elbows for wrist-friendly shoulder extension stretch.'
  },
  {
    id: 'back_152',
    name: 'Single-Arm Iliac Cable Pulldown',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 4 Sets × 10-12 Reps/Side • Tempo 2-1-1-1 • 75s Rest. Kneel angled beside a single pulley stack and pull D-handle along lower-lat oblique fibers directly to the hip.'
  },
  {
    id: 'back_153',
    name: 'Seated Cross-Cable Lat Pulldown',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Traps | Params: 4 Sets × 10-12 Reps • Tempo 2-1-1-1 • 90s Rest. Sit centered beneath dual cable towers with crossed handles, driving elbows down along natural scapular plane.'
  },
  {
    id: 'back_154',
    name: 'Kneeling Rope Cable Lat Prayer',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-1 • 75s Rest. Straight-arm rope pull from full overhead flexion past outer thighs, maintaining constant cable tension throughout the arc.'
  },
  {
    id: 'back_155',
    name: 'Seated High-to-Low Bilateral Cable Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Middle & Lower Trapezius | Params: 4 Sets × 10-12 Reps • Tempo 2-1-1-1 • 90s Rest. Pull dual elevated pulleys diagonally downward toward lower ribs while locking upright thoracic posture.'
  },
  {
    id: 'back_156',
    name: 'Standing Barbell Snatch-Grip Shrug',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Upper & Middle Trapezius, Rhomboids | Params: 4 Sets × 10-12 Reps • Tempo 2-2-1-0 • 90s Rest. Wide snatch-width grip across upper thighs expands scapular upward travel and stimulates mid-trap retraction alongside upper traps.'
  },
  {
    id: 'back_157',
    name: 'Straight-Leg Barbell Deadlift',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 8.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Multifidus, Latissimus Dorsi | Params: 3 Sets × 6-8 Reps • Tempo 3-1-1-0 • 120s Rest. Minimal knee flexion places the torso near horizontal, eliciting highest relative erector spinae EMG torque (Martín-Fuentes et al.).'
  },
  {
    id: 'back_158',
    name: 'Sumo Stance Barbell Deadlift',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Middle & Upper Trapezius | Params: 3 Sets × 5-6 Reps • Tempo 2-0-1-1 • 150s Rest. Wide sumo stance upright pull reduces lumbar moment arm while taxing isometric trapezius packing off the floor (Escamilla et al.).'
  },
  {
    id: 'back_159',
    name: 'Barbell Chest-Supported Helms Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Rhomboids, Middle Trapezius, Latissimus Dorsi | Params: 4 Sets × 8-12 Reps • Tempo 2-1-1-1 • 90s Rest. Prone on a 30° incline bench; allow scapulae to protract fully at bottom before retracting Olympic bar to bench frame.'
  },
  {
    id: 'back_160',
    name: 'Roman Chair 45-Degree Back Extension',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Erector Spinae, Multifidus | Params: 3 Sets × 12-15 Reps • Tempo 2-1-2-0 • 75s Rest. Hold hands behind head to lengthen upper-torso moment arm on a 45° Roman chair, spiking lumbar paraspinal EMG (Park & Yoo).'
  },

  // ============================================================================
  // ADVANCED TIER — 25 EXERCISES (17 HOME, 8 GYM) | EMG SCORE: 8.1 – 9.2
  // Training age: 3–4 years | High mechanical disadvantage & strict alignment
  // ============================================================================
  {
    id: 'back_161',
    name: 'Strict Ring Muscle-Up Transition Pull',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 4-6 Reps • Tempo 3-1-1-1 • 120s Rest. False-grip dead hang on gymnastics rings; pull sternum cleanly above rings and control slow zero-kip transition into support.'
  },
  {
    id: 'back_162',
    name: 'Mantle Chin-Up',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 5-6 Reps/Side • Tempo 2-1-1-1 • 120s Rest. Pull vertically on one supinated arm while the opposite straight arm presses down on a side-mounted ring.'
  },
  {
    id: 'back_163',
    name: 'Rope-Assisted One-Arm Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Traps | Params: 4 Sets × 4-5 Reps/Side • Tempo 2-1-1-1 • 120s Rest. Working hand grips bar while non-working hand grips a hanging towel 50 cm lower to titrate unilateral overload.'
  },
  {
    id: 'back_164',
    name: 'One-Arm Scapular Depression Hang',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Lower Trapezius, Latissimus Dorsi, Teres Major | Params: 4 Sets × 6-8 Reps/Side • Tempo 2-2-2-0 • 90s Rest. Suspend full bodyweight from one straight arm and depress/pack the scapula smoothly without elbow flexion.'
  },
  {
    id: 'back_165',
    name: 'Strict Skin-the-Cat Ring Rotation',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 3 Sets × 4-6 Reps • Tempo 3-2-3-0 • 120s Rest. Straight-arm pull from dead hang through inverted hang into deep German hang shoulder hyperextension and reverse back.'
  },
  {
    id: 'back_166',
    name: 'Tuck Back Lever Horizontal Hold',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Erector Spinae | Params: 4 Sets × 12-18s Hold • Tempo Isometric • 120s Rest. Pronated grip holding face-down horizontal tucked torso behind arms, co-contracting lats and spinal extensors.'
  },
  {
    id: 'back_167',
    name: 'Single-Leg Extended Front Lever Hold',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 8-12s Hold • Tempo Isometric • 150s Rest. Hold horizontal front lever with one knee tucked and opposite leg locked straight, progressively lengthening the lever arm.'
  },
  {
    id: 'back_168',
    name: 'Straddle Front Lever Isometric Hold',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Erector Spinae | Params: 4 Sets × 6-12s Hold • Tempo Isometric • 150s Rest. Straight-arm horizontal suspension with wide straddled legs and rigidly depressed scapulae.'
  },
  {
    id: 'back_169',
    name: 'Ice-Cream Maker Front Lever Press',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 5-6 Reps • Tempo 2-1-2-1 • 120s Rest. Begin with chin over bar, press body backward with locked elbows into horizontal front lever, pause 1s, and pull back.'
  },
  {
    id: 'back_170',
    name: 'Explosive Clap Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Traps | Params: 4 Sets × 4-6 Reps • Tempo 2-0-X-0 • 120s Rest. Maximal concentric acceleration from dead hang launching hands off bar for a crisp chest-level clap before re-catching.'
  },
  {
    id: 'back_171',
    name: 'Ring Wide-Arm L-Sit Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 6-8 Reps • Tempo 2-1-1-1 • 120s Rest. Wide ring placement paired with strict 90° L-sit leg lock, eliminating swing while taxing unstable vertical adduction.'
  },
  {
    id: 'back_172',
    name: 'Feet-Elevated Ring Inverted Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids, Latissimus Dorsi | Params: 4 Sets × 8-12 Reps • Tempo 2-1-1-1 • 90s Rest. Heels elevated onto high box beneath unstable gymnastics rings, pulling sternum past rings with full scapular pinch.'
  },
  {
    id: 'back_173',
    name: 'Weighted Backpack Neutral Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Traps | Params: 4 Sets × 5-8 Reps • Tempo 2-1-1-1 • 120s Rest. Parallel neutral bars wearing a snug 15kg pack, driving elbows cleanly downward in the scapular plane.'
  },
  {
    id: 'back_174',
    name: 'Weighted Backpack Archer Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.2,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 4-5 Reps/Side • Tempo 3-1-1-1 • 150s Rest. Strap an 8–12kg pack securely to torso while executing wide straight-arm lateral archer pulls.'
  },
  {
    id: 'back_175',
    name: 'Heavy Backpack Single-Arm Inverted Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 3 Sets × 6-8 Reps/Side • Tempo 2-1-1-1 • 120s Rest. Wear a 10kg chest-strapped pack while pulling torso horizontally on one arm against rotational spinal torque.'
  },
  {
    id: 'back_176',
    name: 'Heavy Backpack Isometric Roman Extension',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Erector Spinae, Multifidus | Params: 3 Sets × 20-30s Hold • Tempo Isometric • 90s Rest. Anchor ankles under sturdy couch with torso cantilevered horizontally over a bench while wearing a heavy weighted pack.'
  },
  {
    id: 'back_177',
    name: 'Stacked Band Face-Pull to Y-Press',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.1,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Lower & Middle Trapezius, Teres Minor, Rhomboids | Params: 3 Sets × 10-12 Reps • Tempo 2-2-2-0 • 75s Rest. High-tension stacked band pulled to external rotation W, then pressed overhead along 135° Y-angle under constant retraction.'
  },
  {
    id: 'back_178',
    name: 'Barbell Snatch-Grip High Pull',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Upper & Middle Trapezius, Rhomboids, Erector Spinae | Params: 4 Sets × 4-6 Reps • Tempo 1-0-X-0 • 120s Rest. Wide snatch grip accelerating Olympic barbell >1.0 m/s via triple extension to mid-chest (Comfort et al. peak trap EMG).'
  },
  {
    id: 'back_179',
    name: 'Heavy Barbell Kelso Shrug',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Middle & Lower Trapezius, Rhomboids | Params: 4 Sets × 10-12 Reps • Tempo 2-2-2-0 • 90s Rest. Chest braced on high incline bench over heavy barbell; elevate and retract scapulae cleanly without elbow bend.'
  },
  {
    id: 'back_180',
    name: 'Barbell Pause Bent-Over Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 4 Sets × 6-8 Reps • Tempo 2-2-1-1 • 120s Rest. Rigid 45° hinge rowing heavy Olympic barbell to lower sternum with a strict 2-second isometric hold at peak.'
  },
  {
    id: 'back_181',
    name: 'Pausing Conventional Barbell Deadlift',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Trapezius, Latissimus Dorsi | Params: 4 Sets × 3-5 Reps • Tempo 2-2-1-1 • 180s Rest. Pull barbell 5 cm off platform, hold isometric spinal brace for 2 full seconds at mid-shin, then drive to lockout.'
  },
  {
    id: 'back_182',
    name: 'Dual-Tower Standing Cable High Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Middle & Lower Trapezius, Rhomboids | Params: 4 Sets × 10 Reps • Tempo 2-1-1-1 • 90s Rest. Split-stance high-angle pull from twin cable stacks flaring elbows 60–75° toward upper-chest level.'
  },
  {
    id: 'back_183',
    name: 'Seated Single-Arm Cable Kayak Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Erector Spinae | Params: 3 Sets × 10 Reps/Side • Tempo 2-1-1-1 • 90s Rest. Heavy straight-arm rotational sweep driving cable handle past opposite hip under strict core anti-extension.'
  },
  {
    id: 'back_184',
    name: 'Plate-Loaded Reverse Hyperextension',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Erector Spinae, Multifidus | Params: 4 Sets × 10-12 Reps • Tempo 2-1-1-1 • 90s Rest. Torso fixed prone while raising weighted pendulum arm; generates high paraspinal moment with lower lumbar flexion (~20°, Lawrence et al.).'
  },
  {
    id: 'back_185',
    name: 'Weighted 90-Degree Horizontal Back Extension',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Erector Spinae, Multifidus, Middle Traps | Params: 4 Sets × 10-12 Reps • Tempo 3-1-1-0 • 90s Rest. Horizontal Roman chair holding Olympic plate at chest; parallel pivot maximizes spinal extensor moment arm (Park & Yoo).'
  },

  // ============================================================================
  // ELITE TIER — 15 EXERCISES (11 HOME, 4 GYM) | EMG SCORE: 9.3 – 10.0
  // Peak human anatomy | Strict 1.5 Repetition Protocol + Hyper-Advanced Levers
  // ============================================================================
  {
    id: 'back_186',
    name: 'Weighted 20kg Full Front Lever Raise 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 3 Reps (20kg Load, Strict 1.5 Protocol) • 180s Rest. Wearing 20kg strapped load, pull straight-armed from dead hang to horizontal front lever, lower halfway to 45°, re-raise to horizontal lock, and descend.'
  },
  {
    id: 'back_187',
    name: 'Full Straddle Back Lever Press 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Erector Spinae | Params: 4 Sets × 3 Reps (Strict 1.5 Protocol) • 180s Rest. On gymnastics rings, lower straight-armed into horizontal straddle back lever, press halfway toward inverted hang, re-lower to horizontal pause, then pull back up.'
  },
  {
    id: 'back_188',
    name: 'True One-Arm Supinated Chin-Up 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 2-3 Reps/Arm (Strict 1.5 Protocol) • 180s Rest. Unassisted single-arm supinated chin-up; pull chin cleanly over bar, lower halfway to 90° elbow flexion, re-pull to bar, and control full descent.'
  },
  {
    id: 'back_189',
    name: 'Weighted 12kg Ring False-Grip Muscle-Up 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 3 Reps (12kg Pack, Strict 1.5 Protocol) • 180s Rest. Wearing 12kg load in strict false grip on unstable rings, pull through transition to support, dip halfway back into pull, re-pull above rings, and lower.'
  },
  {
    id: 'back_190',
    name: 'Hefesto-to-Back Lever Ring Pull 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Erector Spinae | Params: 3 Sets × 2-3 Reps (Strict 1.5 Protocol) • 180s Rest. From supine German hang on rings, curl hips upward into inverted hyperextension pull, lower halfway toward horizontal back lever, re-pull past vertical, and descend.'
  },
  {
    id: 'back_191',
    name: 'Heavy 25kg Backpack Wide Neutral Pull-Up 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Lower Trapezius, Teres Major | Params: 4 Sets × 4 Reps (25kg Load, Strict 1.5 Protocol) • 150s Rest. Wide parallel grip wearing 25kg load; pull chest to handle height, lower halfway to forehead, re-pull to peak, then lower to dead hang.'
  },
  {
    id: 'back_192',
    name: 'Single-Leg Front Lever Pendulum Sweep 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 3-4 Reps/Side (Strict 1.5 Protocol) • 180s Rest. Hold horizontal single-leg lever, pull hips 15° above horizontal, lower halfway to horizontal lock, re-pull while switching legs, and control descent.'
  },
  {
    id: 'back_193',
    name: 'Weighted 15kg Archer Pull-Up 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 3-4 Reps/Side (15kg Pack, Strict 1.5 Protocol) • 150s Rest. With 15kg pack strapped tight, pull unilaterally to working hand while opposite arm stays locked, lower halfway, re-pull to top, and descend.'
  },
  {
    id: 'back_194',
    name: 'Weighted 15kg Victorian Cross Tuck Press 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 3 Sets × 3 Reps (15kg Load, Strict 1.5 Protocol) • 180s Rest. Supine ring lever wearing 15kg pack; depress arms into horizontal Victorian tuck alignment, dip halfway below ring plane, re-depress to lock, and lower.'
  },
  {
    id: 'back_195',
    name: 'Heavy 20kg Backpack Typewriter Pull-Up 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Rhomboids, Teres Major | Params: 4 Sets × 3 Traversals (20kg Load, Strict 1.5 Protocol) • 150s Rest. Pull chin over bar wearing 20kg pack, traverse side-to-side, drop halfway to 90° elbow flexion, re-pull to bar, and traverse back.'
  },
  {
    id: 'back_196',
    name: 'L-Sit Rope-Climb Straight-Body Pull 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Traps | Params: 3 Sets × 4 Reaches/Arm (Strict 1.5 Protocol) • 150s Rest. Holding strict 90° L-sit on vertical climbing rope, pull chest to upper hand, lower halfway, re-pull to grip before reaching higher.'
  },
  {
    id: 'back_197',
    name: 'Power Rack 50kg Belt-Loaded Chin-Up 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 3-4 Reps (50kg Olympic Plates, Strict 1.5 Protocol) • 180s Rest. Supinated power-rack chin-up loaded with 50kg plates; pull sternum to bar, lower halfway, re-pull to sternum, then extend fully.'
  },
  {
    id: 'back_198',
    name: 'Heavy Olympic Barbell Seal Row 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids, Latissimus Dorsi | Params: 4 Sets × 4-5 Reps (Strict 1.5 Protocol) • 150s Rest. Lie prone on elevated bench over heavy barbell; pull bar firmly against bench frame, lower halfway, re-pin to bench, and control stretch.'
  },
  {
    id: 'back_199',
    name: 'Supramaximal Barbell Deficit Deadlift 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Trapezius, Latissimus Dorsi | Params: 4 Sets × 3-4 Reps (Strict 1.5 Protocol) • 180s Rest. Standing on 5cm deficit plates, pull heavy Olympic barbell to full lockout, lower halfway below patella, re-pull to lockout, and descend cleanly.'
  },
  {
    id: 'back_200',
    name: 'Heavy Unilateral Cable Iliac Pulldown 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 4 Sets × 5-6 Reps/Arm (Strict 1.5 Protocol) • 150s Rest. Heavy single-arm cable stack aligned along lower lat fibers; drive elbow to iliac crest, release halfway, re-drive to hip, and stretch fully overhead.'
  },

  // ============================================================================
  // BATCH 3: 100 COMPLETELY DISTINCT BACK PRIMARY VARIATIONS (back_201 – back_300)
  // ============================================================================
  // BEGINNER TIER — 22 EXERCISES (16 HOME, 6 GYM) | EMG SCORE: 4.0 – 6.0
  // Initial training age: 1–1.5 months | Low axial loading, max structural support
  // ============================================================================
  {
    id: 'back_201',
    name: 'Quadruped Thoracic Cat-Camel Mobilizer',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.0,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Thoracic Erector Spinae, Rhomboids | Params: 3 Sets × 12 Cycles • Tempo 3-1-3-0 • 45s Rest. From an unloaded tabletop position, segmentally flex and extend the thoracic spine without lumbar hyperextension to prime paraspinal proprioception.'
  },
  {
    id: 'back_202',
    name: 'Prone Horizontal Abduction Internal-Thumb Hold',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.1,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Rhomboids, Middle Trapezius | Params: 3 Sets × 12 Reps (2s Hold) • Tempo 2-2-2-0 • 60s Rest. Lie prone with arms abducted 90° and palms facing downward; retract shoulder blades smoothly while keeping upper traps quiet.'
  },
  {
    id: 'back_203',
    name: 'Prone Horizontal Abduction External-Thumb Raise',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Middle & Lower Trapezius, Teres Minor | Params: 3 Sets × 12 Reps • Tempo 3-2-2-0 • 60s Rest. Lie prone with arms abducted 90° and thumbs pointed skyward (external rotation), maximizing lower-to-upper trap EMG ratio (Ekstrom/Manske).'
  },
  {
    id: 'back_204',
    name: 'Doorframe Wall Serratus-Trap Slide',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.2,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Lower Trapezius, Serratus Anterior | Params: 3 Sets × 12 Reps • Tempo 3-1-2-0 • 60s Rest. Press ulnar forearms onto a doorframe at 30° scaption and glide upward with intentional scapular posterior tilt.'
  },
  {
    id: 'back_205',
    name: 'Prone Chest-Lifted L-Raise',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Teres Minor, Lower & Middle Trapezius | Params: 3 Sets × 12 Reps • Tempo 3-2-2-0 • 60s Rest. Lie prone with elbows abducted 90° and bent 90°; retract shoulder blades then rotate forearms skyward into L-posture.'
  },
  {
    id: 'back_206',
    name: 'Seated Posture-Braced Chin-Tuck Retraction',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.0,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids | Params: 3 Sets × 15 Reps • Tempo 2-3-2-0 • 45s Rest. Sit tall against a straight backrest, perform gentle cervical retraction, and press shoulder blades downward and back for 3 seconds.'
  },
  {
    id: 'back_207',
    name: 'Side-Bridge Supported Knee Hold',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Multifidus, Erector Spinae, Latissimus Dorsi | Params: 3 Sets × 20s Hold/Side • Tempo Isometric • 45s Rest. Prop on forearm and stacked bent knees in a neutral side bridge, co-activating lateral trunk stabilizers and lumbar paraspinals.'
  },
  {
    id: 'back_208',
    name: 'Prone Hip-Extension Contralateral Arm Reach',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Erector Spinae, Multifidus | Params: 3 Sets × 10 Reps/Side • Tempo 2-2-2-0 • 60s Rest. Pair controlled single-leg prone hip extension with opposite straight-arm lift to recruit the posterior oblique sling across the thoracolumbar fascia.'
  },
  {
    id: 'back_209',
    name: 'Banded Seated Row-to-External-Rotation',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Teres Minor, Rhomboids | Params: 3 Sets × 12 Reps • Tempo 3-1-2-0 • 60s Rest. Anchor light band at chest level; row elbows to 90° abduction, then rotate forearms upright before reversing smoothly.'
  },
  {
    id: 'back_210',
    name: 'Supine Band Straight-Arm Lat Sweep',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Lie supine with light band anchored behind head and sweep straight arms down to outer hips while keeping lumbar spine flat on the floor.'
  },
  {
    id: 'back_211',
    name: 'Standing High-Anchor Band Pull-Apart',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.7,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Lower & Middle Trapezius, Rhomboids | Params: 3 Sets × 15 Reps • Tempo 3-1-1-0 • 45s Rest. Anchor light band slightly above head height and pull handles diagonally outward and down toward lower sternum.'
  },
  {
    id: 'back_212',
    name: 'Quadruped Band-Resisted Bird-Dog',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.0,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Multifidus, Erector Spinae | Params: 3 Sets × 10 Reps/Side • Tempo 3-2-2-0 • 60s Rest. Loop a light band between opposite hand and foot in tabletop posture to gently load Ekstrom ipsilateral multifidus and contralateral erector pathways.'
  },
  {
    id: 'back_213',
    name: 'High-Angle Wall-Braced Towel Pull',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 60s Rest. Wrap a sturdy towel around a solid anchor at chest height, step feet close in a mild 70° upright angle, and pull chest smoothly to hands.'
  },
  {
    id: 'back_214',
    name: 'Bench-Seated Bent-Over Light Backpack Row',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Mid Traps | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Sit on a bench edge with ribcage resting directly on thighs to remove lumbar load while rowing a light backpack beside calves.'
  },
  {
    id: 'back_215',
    name: 'Standing Split-Stance Backpack Anti-Twist Hold',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.1,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Erector Spinae, Rhomboids | Params: 3 Sets × 20s Hold/Side • Tempo Isometric • 45s Rest. Hold a light pack offset at mid-chest in a split stance, engaging lumbar paraspinals and scapular retractors against lateral pull.'
  },
  {
    id: 'back_216',
    name: 'Prone Pillow-Supported Thoracic Extension',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Thoracic Erector Spinae, Lower Trapezius | Params: 3 Sets × 12 Reps • Tempo 3-2-2-0 • 60s Rest. Place a folded pillow beneath the abdomen to prevent lumbar hyperlordosis while gently extending the upper thoracic spine.'
  },
  {
    id: 'back_217',
    name: 'Seated Upright 0-Degree Lat Pulldown',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.8,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 75s Rest. Maintain a strictly vertical 0° torso posture while pulling a light cable bar anteriorly to upper sternum with zero posterior swing.'
  },
  {
    id: 'back_218',
    name: 'Seated 30-Degree Torso-Lean Lat Pulldown',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.9,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Middle Trapezius, Rhomboids | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 75s Rest. Set torso at a controlled 30° posterior lean and pull bar to mid-clavicle, shifting line of pull toward mid-traps and posterior lat fibers.'
  },
  {
    id: 'back_219',
    name: 'Unilateral Chest-Supported Machine Row',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 6.0,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Mid Traps | Params: 3 Sets × 12 Reps/Side • Tempo 3-1-1-0 • 75s Rest. Anchor sternum against the commercial chest pad and row one lever handle at a time with full protraction-to-retraction control.'
  },
  {
    id: 'back_220',
    name: 'Standing Cable High-to-Low Straight-Arm Sweep',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.6,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Stand facing high pulley with rope ends held neutrally and sweep straight arms in an arc down past thighs.'
  },
  {
    id: 'back_221',
    name: 'Seated Neutral-V Machine Low Row',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.7,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 75s Rest. Pin-loaded low-row machine keeping elbows tucked within 0°–15° of ribs for joint-friendly sagittal shoulder extension.'
  },
  {
    id: 'back_222',
    name: 'EZ-Bar Supported Prone Bench Shrug',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.5,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Middle & Lower Trapezius, Rhomboids | Params: 3 Sets × 12-15 Reps • Tempo 3-2-1-0 • 60s Rest. Lie prone on a 45° incline bench gripping a light angled EZ-bar; retract and depress scapulae purely with locked elbows.'
  },

  // ============================================================================
  // INTERMEDIATE TIER — 38 EXERCISES (26 HOME, 12 GYM) | EMG SCORE: 6.1 – 8.0
  // Training age: 3–4 months | Unassisted bodyweight control & compound lifts
  // ============================================================================
  {
    id: 'back_223',
    name: 'Hollow-Body Dead-Hang Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Lower Trapezius, Teres Major | Params: 4 Sets × 6-10 Reps • Tempo 2-1-1-1 • 90s Rest. Brace ribs down with straight legs held slightly ahead of torso in hollow-body alignment, preventing lumbar hyperextension.'
  },
  {
    id: 'back_224',
    name: 'Shoulder-Width Mixed-Rotation Ring Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 6-8 Reps • Tempo 2-1-1-1 • 90s Rest. Start pronated in dead hang on gymnastics rings and rotate smoothly into supination at chest height, maximizing humeral tracking.'
  },
  {
    id: 'back_225',
    name: '90-Degree Elbow Lock-Off Static Hang',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Lower Trapezius, Teres Major | Params: 4 Sets × 15-25s Hold • Tempo Isometric • 90s Rest. Hold unassisted climbing lock-off at 90° elbow flexion with depressed scapulae (Frontiers hangboard/lock-off neuromechanics).'
  },
  {
    id: 'back_226',
    name: '135-Degree Top Lock-Off Isometric Hold',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Rhomboids, Mid Traps | Params: 4 Sets × 12-20s Hold • Tempo Isometric • 90s Rest. Isometric hang at tight 135° upper elbow flexion, amplifying shoulder adduction torque and shortened-lat neural drive.'
  },
  {
    id: 'back_227',
    name: 'Dead-Hang Scapular Shrug-to-Hold',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Lower Trapezius, Latissimus Dorsi | Params: 3 Sets × 10 Reps (3s Hold) • Tempo 2-3-2-0 • 60s Rest. From full passive dead hang with locked elbows, depress scapulae maximally and hold peak elevation for 3 full seconds per rep.'
  },
  {
    id: 'back_228',
    name: 'Biering-Sorensen Prone Bench Isometric Hold',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Thoracic & Lumbar Erector Spinae, Multifidus | Params: 3 Sets × 30-45s Hold • Tempo Isometric • 90s Rest. Anchor hips on sturdy bench edge with torso cantilevered horizontally and arms folded—clinical gold-standard paraspinal endurance hold.'
  },
  {
    id: 'back_229',
    name: 'Reverse Plank Posterior-Chain Bridge',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Erector Spinae, Multifidus, Rhomboids | Params: 3 Sets × 30-45s Hold • Tempo Isometric • 60s Rest. Supine straight-body bridge supported on palms and heels, retracting scapulae and extending spine against gravity.'
  },
  {
    id: 'back_230',
    name: 'Suspended Ring Wide-Elbow High Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids | Params: 4 Sets × 10-12 Reps • Tempo 2-1-1-1 • 75s Rest. Lean 45° under rings and flare elbows ~75° outward at shoulder level to shift EMG amplitude onto mid-scapular retractors.'
  },
  {
    id: 'back_231',
    name: 'Suspended Ring Single-Arm Assisted Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 3 Sets × 8-10 Reps/Side • Tempo 2-1-1-1 • 75s Rest. Row body smoothly on one ring while free fingertips lightly touch an elevated strap/support to control unilateral torque.'
  },
  {
    id: 'back_232',
    name: 'Suspended Ring Supinated Curl-Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids | Params: 3 Sets × 10-12 Reps • Tempo 2-1-1-1 • 75s Rest. Underhand grip beneath rings keeping elbows pinned cleanly to ribcage while driving wrists toward lower chest.'
  },
  {
    id: 'back_233',
    name: 'Elevated-Feet Supinated Inverted Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Mid Traps | Params: 4 Sets × 8-12 Reps • Tempo 2-1-1-1 • 90s Rest. Elevate heels onto a bench under a rigid straight bar using a supinated grip, pulling lower sternum cleanly to bar contact.'
  },
  {
    id: 'back_234',
    name: 'Slow-Eccentric 6s Chin-Up',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 3 Sets × 5-6 Reps • Tempo 6-1-1-0 • 90s Rest. Pull underhand chin cleanly over bar and resist gravity for a strict 6-second lowering cadence to full dead hang.'
  },
  {
    id: 'back_235',
    name: 'Inverted Hang Scapular Shrug',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Middle & Lower Trapezius, Rhomboids | Params: 3 Sets × 8-10 Reps • Tempo 2-2-2-0 • 90s Rest. Suspend inverted vertically with locked elbows on bar or rings and pull heels skyward via pure scapular depression/retraction.'
  },
  {
    id: 'back_236',
    name: 'Prone Bench Horizontal Abduction 120-Deg',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Lower Trapezius, Middle Trapezius | Params: 3 Sets × 12-15 Reps • Tempo 2-2-2-0 • 60s Rest. Lie face-down on a raised bench letting arms hang free; elevate arms at 120° diagonal with external rotation for peak LT MVIC.'
  },
  {
    id: 'back_237',
    name: 'Banded Pull-Up Eccentric-Overload Assist',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Traps | Params: 4 Sets × 8-10 Reps • Tempo 4-1-1-0 • 90s Rest. Loop medium band under one knee to master high-rep strict chest-to-bar pull-ups with 4-second controlled eccentrics.'
  },
  {
    id: 'back_238',
    name: 'Heavy Band Kneeling Dual-Handle Pulldown',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 4 Sets × 12 Reps • Tempo 2-1-1-1 • 75s Rest. Anchor two separate heavy bands overhead so both shoulders track freely through natural scapular-plane adduction.'
  },
  {
    id: 'back_239',
    name: 'Banded Seated Wide-Abduction Mid-Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.7,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids | Params: 4 Sets × 12-15 Reps • Tempo 2-1-1-1 • 60s Rest. Sit upright with heavy band anchored chest-high and flare elbows 75° outward to bias middle-trapezius horizontal retraction.'
  },
  {
    id: 'back_240',
    name: 'Banded Standing Posterior-Oblique Sling Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Erector Spinae, Multifidus | Params: 3 Sets × 10 Reps/Side • Tempo 2-1-1-1 • 75s Rest. Balance in a single-leg hip hinge while rowing opposite-hand heavy band to engage cross-body thoracolumbar force transfer.'
  },
  {
    id: 'back_241',
    name: 'Banded Split-Stance Anti-Rotation Face Pull',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.6,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Teres Minor, Rhomboids | Params: 3 Sets × 12 Reps/Side • Tempo 2-1-1-1 • 60s Rest. Unilateral eye-level band pull into external rotation beside ear while holding square shoulders against torsional load.'
  },
  {
    id: 'back_242',
    name: 'Banded Prone Superman Extension',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Erector Spinae, Lower Trapezius | Params: 3 Sets × 12 Reps • Tempo 2-2-2-0 • 60s Rest. Loop light-medium band around ankles and hold behind shoulders prone; extend thoracic spine smoothly against accommodating elastic tension.'
  },
  {
    id: 'back_243',
    name: 'Backpack Prone-Floor Gorilla Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 4 Sets × 10-12 Reps • Tempo 2-0-X-1 • 90s Rest. Wide sumo hinge holding heavy weighted backpack just above the floor; row forcefully to lower ribs without rising.'
  },
  {
    id: 'back_244',
    name: 'Backpack Single-Leg Romanian Deadlift',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Multifidus, Latissimus Dorsi | Params: 3 Sets × 8-10 Reps/Side • Tempo 3-1-1-0 • 90s Rest. Unilateral hip hinge lowering loaded pack along front shin, demanding high anti-rotational paraspinal stiffness.'
  },
  {
    id: 'back_245',
    name: 'Backpack Chest-Elevated Helms Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Rhomboids, Middle Trapezius, Latissimus Dorsi | Params: 4 Sets × 10-12 Reps • Tempo 2-1-1-1 • 75s Rest. Brace upper sternum on a 35° bench edge holding pack side straps; protract scapulae deeply at bottom before retracting wide.'
  },
  {
    id: 'back_246',
    name: 'Backpack Snatch-Width Upright Scapular Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Middle & Upper Trapezius, Rhomboids | Params: 3 Sets × 12 Reps • Tempo 2-1-1-1 • 75s Rest. Wide outer-strap grip pulling weighted backpack upward toward mid-chest while flaring elbows smoothly.'
  },
  {
    id: 'back_247',
    name: 'Backpack Seated Good Morning',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Erector Spinae, Multifidus | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Straddle a sturdy bench wearing a snug weighted pack; hinge torso forward between knees while keeping thoracic spine locked flat.'
  },
  {
    id: 'back_248',
    name: 'Backpack Reverse Hyperextension Off Bench',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Erector Spinae, Multifidus | Params: 3 Sets × 12-15 Reps • Tempo 2-1-2-0 • 75s Rest. Anchor torso prone over a sturdy bench edge while holding a lightly loaded backpack between ankles for hip/lumbar extension.'
  },
  {
    id: 'back_249',
    name: 'Cambered-Bar Bent-Over Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 4 Sets × 8-10 Reps • Tempo 2-1-1-1 • 120s Rest. Curved cambered bar permits deeper bottom scapular stretch and higher top elbow travel past the torso line.'
  },
  {
    id: 'back_250',
    name: 'Snatch-Grip Barbell Romanian Deadlift',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 8.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Middle Trapezius, Latissimus Dorsi | Params: 4 Sets × 6-8 Reps • Tempo 3-1-1-0 • 120s Rest. Wide snatch grip amplifies thoracic flexion torque, forcing heavy isometric upper-back and lumbar paraspinal bracing.'
  },
  {
    id: 'back_251',
    name: 'Hex-Bar High-Handle Deadlift',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Trapezius, Erector Spinae, Latissimus Dorsi | Params: 4 Sets × 6-8 Reps • Tempo 2-0-1-1 • 120s Rest. Neutral trap-bar high handles align load with center of mass, maximizing peak force and isometric upper-back packing.'
  },
  {
    id: 'back_252',
    name: 'Hex-Bar Low-Handle Deficit Deadlift',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Trapezius, Latissimus Dorsi | Params: 4 Sets × 5-6 Reps • Tempo 2-0-1-1 • 150s Rest. Flipped low trap-bar handles deepen hip hinge and amplify lumbar erector spinae recruitment off the floor.'
  },
  {
    id: 'back_253',
    name: 'Seated Pronated Wide-Bar Cable Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids, Teres Minor | Params: 4 Sets × 10-12 Reps • Tempo 2-1-1-1 • 75s Rest. Pull wide pronated straight bar with 60°–75° shoulder abduction to upper ribs, boosting mid-trap EMG (IUSCA).'
  },
  {
    id: 'back_254',
    name: 'Seated Supinated Straight-Bar Cable Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids | Params: 4 Sets × 10-12 Reps • Tempo 2-1-1-1 • 75s Rest. Underhand shoulder-width cable bar tucking elbows within 0°–15° along ribs for focused lower-lat shoulder extension.'
  },
  {
    id: 'back_255',
    name: 'Half-Kneeling High-Pulley Cable Face Pull',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Middle & Lower Trapezius, Teres Minor, Rhomboids | Params: 3 Sets × 12-15 Reps • Tempo 2-2-2-0 • 60s Rest. Half-kneeling stance removes lower-body sway during overhead-to-ear external-rotation rope pulls.'
  },
  {
    id: 'back_256',
    name: 'Dual-Handle Supinated Cable Pulldown',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 4 Sets × 10-12 Reps • Tempo 2-1-1-1 • 90s Rest. Independent twin D-handles pulled supinated to clavicles, allowing natural wrist alignment and deep scapular depression.'
  },
  {
    id: 'back_257',
    name: 'Standing Cable Diagonal Woodchop-Pull',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Erector Spinae, Mid Traps | Params: 3 Sets × 12 Reps/Side • Tempo 2-1-1-0 • 60s Rest. Pull high cable pulley diagonally downward past opposite hip, integrating lat extension with rotational trunk bracing.'
  },
  {
    id: 'back_258',
    name: 'EZ-Bar Narrow Neutral-Angled Pulldown',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 4 Sets × 10-12 Reps • Tempo 2-1-1-1 • 90s Rest. Attach cambered EZ-bar to overhead lat pulley in narrow semi-supinated grip to reduce wrist and elbow valgus torque.'
  },
  {
    id: 'back_259',
    name: 'Machine Pin-Loaded Pullover',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 4 Sets × 10-12 Reps • Tempo 3-1-1-1 • 75s Rest. Cam-driven elbow-pad pullover machine maintaining peak lat tension from full overhead flexion down to hip level.'
  },
  {
    id: 'back_260',
    name: 'Machine Diverging High-Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Middle & Lower Trapezius, Rhomboids, Latissimus Dorsi | Params: 4 Sets × 10-12 Reps • Tempo 2-1-1-1 • 90s Rest. Chest-supported elevated lever arms tracking diagonally downward and back along upper-back fiber orientation.'
  },

  // ============================================================================
  // ADVANCED TIER — 25 EXERCISES (17 HOME, 8 GYM) | EMG SCORE: 8.1 – 9.2
  // Training age: 3–4 years | High mechanical disadvantage & strict alignment
  // ============================================================================
  {
    id: 'back_261',
    name: 'Dragon Flag Eccentric Lat-Anchored Lower',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Erector Spinae | Params: 4 Sets × 4-6 Reps • Tempo 5-1-1-0 • 120s Rest. Grip solid post behind head on a bench and lower rigid straight body smoothly using lats as primary shoulder-extension anchor.'
  },
  {
    id: 'back_262',
    name: 'Vertical-Pole Straddle Human Flag Hold',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Lower Trapezius, Erector Spinae | Params: 4 Sets × 6-12s Hold/Side • Tempo Isometric • 150s Rest. Horizontal lateral flag on a vertical pole taxing top-arm latissimus adduction and bottom-arm scapular depression.'
  },
  {
    id: 'back_263',
    name: 'Front Lever Full-Body Slow Negative',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 3-5 Reps • Tempo 5-1-1-0 • 150s Rest. From vertical inverted hang with locked arms, lower rigid full-body lever slowly through horizontal over 5 controlled seconds.'
  },
  {
    id: 'back_264',
    name: 'Advanced Tuck Front Lever Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Middle Trapezius | Params: 4 Sets × 5-7 Reps • Tempo 2-1-1-1 • 120s Rest. Maintain flat-spine 90°-hip front lever and row hips horizontally up to bar touch without curling lumbar spine.'
  },
  {
    id: 'back_265',
    name: 'Single-Leg Front Lever Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 4-6 Reps • Tempo 2-1-1-1 • 150s Rest. Hold one knee tucked and one leg extended horizontally; row torso cleanly to bar while preserving horizontal alignment.'
  },
  {
    id: 'back_266',
    name: 'Ring Archer Chest-to-Hand Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 4-6 Reps/Side • Tempo 2-1-1-1 • 120s Rest. Wide gymnastics rings pulling sternum to one ring while opposite ring arm extends fully straight laterally.'
  },
  {
    id: 'back_267',
    name: 'False-Grip Strict Bar Muscle-Up',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 4-6 Reps • Tempo 2-1-1-1 • 120s Rest. Zero-kip straight-bar muscle-up initiated from false-grip dead hang through smooth slow sternum-over-bar transition.'
  },
  {
    id: 'back_268',
    name: '90-Degree One-Arm Lock-Off Static Hold',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Traps | Params: 4 Sets × 6-10s Hold/Arm • Tempo Isometric • 150s Rest. Suspend full bodyweight unilaterally at 90° elbow flexion with packed scapula, eliminating torso spin.'
  },
  {
    id: 'back_269',
    name: 'One-Arm Chin-Up 6s Eccentric Negative',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 3-4 Reps/Arm • Tempo 6-0-1-0 • 150s Rest. Begin with chin above bar on one supinated arm and lower steadily over 6 full seconds to dead hang.'
  },
  {
    id: 'back_270',
    name: 'Tuck Back Lever Dynamic Press-to-Inverted',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Erector Spinae | Params: 3 Sets × 5-6 Reps • Tempo 2-1-2-0 • 120s Rest. Straight-arm press from horizontal tuck back lever all the way upward into full vertical inverted hang.'
  },
  {
    id: 'back_271',
    name: 'Straddle Back Lever Horizontal Hold',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Erector Spinae | Params: 4 Sets × 8-15s Hold • Tempo Isometric • 150s Rest. Supine horizontal ring lever with wide straddled legs and rigidly depressed scapulae under hyperextension.'
  },
  {
    id: 'back_272',
    name: 'L-Sit Wide-Grip Bar Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Traps | Params: 4 Sets × 6-8 Reps • Tempo 2-1-1-1 • 120s Rest. Wide pronated bar grip with locked 90° horizontal legs, stripping all hip-drive assistance.'
  },
  {
    id: 'back_273',
    name: 'Heavy Backpack 15kg Hollow Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Lower Trapezius, Teres Major | Params: 4 Sets × 5-7 Reps (15kg Load) • Tempo 2-1-1-1 • 120s Rest. Wearing a snug 15kg pack in rigid hollow-body alignment, execute strict full-ROM chest-to-bar pull-ups.'
  },
  {
    id: 'back_274',
    name: 'Heavy Backpack 12kg Towel-Hang Scapular Pull',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Lower Trapezius, Latissimus Dorsi, Teres Major | Params: 4 Sets × 8-10 Reps (12kg Load) • Tempo 2-2-2-0 • 90s Rest. Grip thick vertical towels over bar wearing 12kg pack and depress scapulae purely without bending elbows.'
  },
  {
    id: 'back_275',
    name: 'Heavy Backpack Single-Leg Straight Deadlift',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.3,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Multifidus, Latissimus Dorsi | Params: 3 Sets × 8 Reps/Side (20kg Load) • Tempo 3-1-1-0 • 120s Rest. Unilateral straight-leg hinge holding a heavy 20kg pack close to shin, maximizing paraspinal torque.'
  },
  {
    id: 'back_276',
    name: 'Weighted Backpack 10kg Tuck Front Lever Hold',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.2,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 8-14s Hold (10kg Pack) • Tempo Isometric • 150s Rest. Chest-strapped 10kg pack suspended horizontally in tucked front lever with locked straight arms.'
  },
  {
    id: 'back_277',
    name: 'Heavy Stacked-Band One-Arm Standing Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.2,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 4 Sets × 8-10 Reps/Side • Tempo 2-2-1-1 • 90s Rest. High-tension stacked band anchored low; drive elbow behind hip with a 2-second peak anti-rotation isometric pause.'
  },
  {
    id: 'back_278',
    name: 'Barbell Cambered-Bar Pause Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids, Latissimus Dorsi | Params: 4 Sets × 6-8 Reps • Tempo 2-2-1-1 • 120s Rest. Heavy cambered bar pulled past torso line into peak scapular retraction with a strict 2-second isometric hold.'
  },
  {
    id: 'back_279',
    name: 'Snatch-Grip Deficit Barbell Deadlift',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.2,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Middle & Upper Trapezius, Latissimus Dorsi | Params: 4 Sets × 4-5 Reps • Tempo 2-0-1-1 • 180s Rest. Standing on 5cm deficit plates with wide snatch grip; maximizes thoracic and lumbar erector torque at lift-off.'
  },
  {
    id: 'back_280',
    name: 'Power Rack Pin-2 Below-Knee Rack Pull',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Trapezius, Rhomboids | Params: 4 Sets × 4-6 Reps • Tempo 2-1-1-1 • 150s Rest. Dead-stop pull from low mid-shin power-rack pins overloading lumbar paraspinal bracing and scapular packing.'
  },
  {
    id: 'back_281',
    name: 'Barbell Clean-Grip High Pull',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Trapezius, Erector Spinae, Rhomboids | Params: 4 Sets × 4-5 Reps • Tempo 1-0-X-0 • 120s Rest. Shoulder-width explosive triple extension driving heavy Olympic barbell vertically to sternum height at >1.0 m/s.'
  },
  {
    id: 'back_282',
    name: 'Heavy Cable Stack Single-Arm Iliac Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Erector Spinae | Params: 4 Sets × 8-10 Reps/Side • Tempo 2-1-1-1 • 90s Rest. Half-kneeling beside heavy cable column, driving D-handle smoothly along lower-lat oblique line directly into hip.'
  },
  {
    id: 'back_283',
    name: 'Standing Dual-Cable Crossed Straight-Arm Arc',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Traps | Params: 4 Sets × 10 Reps • Tempo 3-1-1-1 • 90s Rest. Stand centered in twin-tower crossover holding crossed high cables; sweep straight arms down and back past hips.'
  },
  {
    id: 'back_284',
    name: 'Unilateral Plate-Loaded Low-Row Stack',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 8-10 Reps/Side • Tempo 2-1-1-1 • 90s Rest. Chest-supported commercial low-row machine pulled unilaterally toward ipsilateral hip for isolated lower-lat tension.'
  },
  {
    id: 'back_285',
    name: 'EZ-Bar Heavy Cheat-Controlled Yates Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Mid Traps | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-1 • 120s Rest. Heavy supinated angled-bar rows along upper thighs at ~60° torso inclination with strict 3-second eccentric control.'
  },

  // ============================================================================
  // ELITE TIER — 15 EXERCISES (11 HOME, 4 GYM) | EMG SCORE: 9.3 – 10.0
  // Peak human anatomy | Strict 1.5 Repetition Protocol + Hyper-Advanced Levers
  // ============================================================================
  {
    id: 'back_286',
    name: 'Full Horizontal Human Flag Press 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Lower Trapezius, Erector Spinae | Params: 4 Sets × 3 Reps/Side (Strict 1.5 Protocol) • 180s Rest. On a vertical pole, press locked body into rigid horizontal flag, dip 20° below parallel, re-press to horizontal lock, and lower.'
  },
  {
    id: 'back_287',
    name: 'Weighted 10kg One-Arm Chin-Up Eccentric 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 2-3 Reps/Arm (10kg Pack, Strict 1.5 Protocol) • 180s Rest. Wearing 10kg pack, start top-of-bar on one supinated arm, lower halfway to 90°, re-pull to bar, then lower over 6s.'
  },
  {
    id: 'back_288',
    name: 'Full Back Lever-to-Inverted Ring Raise 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Erector Spinae | Params: 4 Sets × 3 Reps (Strict 1.5 Protocol) • 180s Rest. From horizontal full back lever on rings, press straight-armed to 45°, re-lower to horizontal pause, press all the way to inverted hang, and descend.'
  },
  {
    id: 'back_289',
    name: 'Weighted 25kg Straight-Bar Strict Muscle-Up 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 3 Reps (25kg Load, Strict 1.5 Protocol) • 180s Rest. Wearing 25kg load on straight bar, execute strict muscle-up transition to support, lower halfway into pull, re-pull over bar, and descend.'
  },
  {
    id: 'back_290',
    name: 'Hyper-Advanced Full Front Lever Clap-Row 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 3 Reps (Strict 1.5 Protocol) • 180s Rest. Hold rigid full horizontal front lever, row belly to bar, lower halfway to 90° elbows, re-row explosively to bar touch, and extend to lever.'
  },
  {
    id: 'back_291',
    name: 'Weighted 20kg Ring Wide L-Sit Pull-Up 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 3-4 Reps (20kg Load, Strict 1.5 Protocol) • 180s Rest. Wide unstable rings with 20kg pack and locked 90° L-sit; pull sternum to rings, lower halfway, re-pull to peak, then dead hang.'
  },
  {
    id: 'back_292',
    name: 'Iron Cross-to-Inverted Hang Pull 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 3 Sets × 2-3 Reps (Strict 1.5 Protocol) • 180s Rest. From 90° horizontal Iron Cross on gymnastics rings, adduct straight-armed halfway toward support, return to cross pause, pull straight to inverted, and lower.'
  },
  {
    id: 'back_293',
    name: 'Weighted 30kg Backpack Chest-to-Bar Pull-Up 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Lower Trapezius, Teres Major | Params: 4 Sets × 3-4 Reps (30kg Load, Strict 1.5 Protocol) • 180s Rest. Wearing 30kg chest-strapped pack, pull chest cleanly to bar, lower halfway to brow level, re-pull to chest contact, then extend fully.'
  },
  {
    id: 'back_294',
    name: 'One-Arm 120-to-90 Degree Lock-Off Pull 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Traps | Params: 4 Sets × 3 Reps/Arm (Strict 1.5 Protocol) • 180s Rest. Single-arm bar hang; pull from 90° lock-off to chin-over-bar, lower halfway back to 90°, re-pull to peak, and lower through full stretch.'
  },
  {
    id: 'back_295',
    name: 'Weighted 10kg Inverted-to-Front Lever Pull-Out 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Erector Spinae | Params: 4 Sets × 3 Reps (10kg Pack, Strict 1.5 Protocol) • 180s Rest. Wearing 10kg pack, lower straight-armed from inverted hang to horizontal front lever, pull halfway to 45°, re-lower to horizontal pause, and pull up.'
  },
  {
    id: 'back_296',
    name: 'Heavy 20kg Backpack Dragon Flag Anchor 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Erector Spinae, Teres Major | Params: 4 Sets × 3-4 Reps (20kg Load, Strict 1.5 Protocol) • 150s Rest. Gripping bench post behind head with 20kg pack; lower rigid body to horizontal hover, raise halfway to 45°, re-lower to hover, and press up.'
  },
  {
    id: 'back_297',
    name: 'Power Rack 60kg Belt-Loaded Neutral Pull-Up 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Lower Trapezius, Teres Major | Params: 4 Sets × 3 Reps (60kg Olympic Plates, Strict 1.5 Protocol) • 180s Rest. Commercial power rack parallel handles loaded with 60kg plates; pull sternum to handles, lower halfway, re-pull, and extend.'
  },
  {
    id: 'back_298',
    name: 'Supramaximal Snatch-Grip Deficit Deadlift 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Middle & Upper Trapezius, Latissimus Dorsi | Params: 4 Sets × 3 Reps (Strict 1.5 Protocol) • 180s Rest. Standing on 5cm deficit plates with wide snatch grip, pull Olympic bar to lockout, lower halfway below patella, re-lock scapulae & hips, and lower.'
  },
  {
    id: 'back_299',
    name: 'Heavy Cambered-Bar Pendlay Row 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 4 Sets × 4 Reps (Strict 1.5 Protocol) • 150s Rest. Parallel-torso cambered bar pulled explosively into deep torso tuck, lower halfway, re-pull to sternum pause, and reset dead stop.'
  },
  {
    id: 'back_300',
    name: 'Max-Stack Dual-Cable High-Row Retraction 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.4,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Middle & Lower Trapezius, Rhomboids | Params: 4 Sets × 5 Reps (Max Twin Stack, Strict 1.5 Protocol) • 150s Rest. Split-stance twin-tower heavy high-row; pull handles past clavicles, release halfway, re-retract scapulae for 1s squeeze, and extend.'
  },
  // ============================================================================
  // BATCH 4 (back_301 - back_400)
  // BEGINNER TIER (22 Exercises: 16 Home / 6 Gym) | EMG Scores: 4.0 - 6.0
  // ============================================================================
  {
    id: 'back_301',
    name: 'Kibler Inferior Glide Isometric Depression',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.8,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Lower Trapezius, Serratus Anterior | Params: 3 Sets × 12 Reps (5s Hold) • 45s Rest. Seated upright with fist resting on table edge; depress humeral head downward and posteriorly without shrugging upper traps.'
  },
  {
    id: 'back_302',
    name: 'Kibler Standing Low-Row Scapular Brace',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.9,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Lower Trapezius, Latissimus Dorsi, Rhomboids | Params: 3 Sets × 12 Reps (5s Isometric Press) • 45s Rest. Standing tall facing solid table edge, press palms backward into surface while driving scapulae down and inward.'
  },
  {
    id: 'back_303',
    name: 'Kibler Unloaded Robbery Bilateral Retraction',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.0,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Lower & Middle Trapezius, Rhomboids, Teres Minor | Params: 3 Sets × 15 Reps (2s Back-Pocket Tuck) • 45s Rest. Standing upright with flexed knees, extend hips while pinning elbows to ribs and tucking palms smoothly into imaginary back pockets.'
  },
  {
    id: 'back_304',
    name: 'Kibler Unloaded Lawnmower Kinetic Pull',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.7,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Lower Trapezius, Rhomboids, Erector Spinae | Params: 3 Sets × 12 Reps/Side • 45s Rest. Start with flexed trunk reaching toward opposite knee; drive through hip extension to rotate torso upright and retract scapula.'
  },
  {
    id: 'back_305',
    name: 'Quadruped Thoracic Open-Book Rotation',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.5,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids, Thoracic Erectors | Params: 2 Sets × 10 Reps/Side • 30s Rest. On hands and knees with one hand behind head, stabilize lumbar spine and rotate upper thorax skyward via scapular retraction.'
  },
  {
    id: 'back_306',
    name: 'Seated Wall-Back Scapular Clock Mobilizer',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.6,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Rhomboids, Middle & Lower Trapezius | Params: 3 Sets × 8 Cycles • 45s Rest. Seated with spine flush against wall, glide scapulae slowly through 12-3-6-9 clock coordinates without lumbar arching.'
  },
  {
    id: 'back_307',
    name: 'Prone Hands-Behind-Head Scapular Arch',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Thoracic Erector Spinae, Rhomboids, Middle Trapezius | Params: 3 Sets × 12 Reps • 45s Rest. Lying prone with fingers resting lightly behind ears, elevate elbows skyward and squeeze shoulder blades together for 2s.'
  },
  {
    id: 'back_308',
    name: 'Wall-Facing Y-Slide Lower-Trap Lift-Off',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Lower Trapezius, Serratus Anterior | Params: 3 Sets × 12 Reps • 45s Rest. Facing wall with forearms elevated to 135-degree Y position, lift hands 3cm off wall using pure lower-trap posterior tilt.'
  },
  {
    id: 'back_309',
    name: 'Banded Kibler Lawnmower Diagonal Pull',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.6,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Lower & Middle Trapezius, Rhomboids, Latissimus Dorsi | Params: 3 Sets × 12 Reps/Side • 60s Rest. Foot-anchor light resistance band across contralateral instep; rise from hip hinge while pulling elbow along diagonal scapular plane.'
  },
  {
    id: 'back_310',
    name: 'Banded Standing Robbery External Pull',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.7,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Lower Trapezius, Teres Minor, Rhomboids | Params: 3 Sets × 15 Reps • 45s Rest. Hold light loop band across thighs in athletic stance; pull hands outward and backward toward hips while depressing scapulae.'
  },
  {
    id: 'back_311',
    name: 'Banded Seated Wide-V Lat Pulldown',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 3 Sets × 12 Reps • 60s Rest. Seated beneath overhead door-anchored band; pull wide V-path elbows downward toward iliac crest with upright thoracic posture.'
  },
  {
    id: 'back_312',
    name: 'Banded Supine Floor Reverse Pull-Apart',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.5,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Rhomboids, Middle Trapezius | Params: 3 Sets × 15 Reps • 45s Rest. Lying supine with knees bent to lock lumbar ribs down, pull light band across chest until knuckles tap the floor.'
  },
  {
    id: 'back_313',
    name: 'High-Anchor Door-Towel Neutral Lean Row',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Middle Trapezius | Params: 3 Sets × 12 Reps • 60s Rest. Loop sturdy towel over top-latched door hinge; lean back at gentle 70-degree torso angle and row chest smoothly toward hands.'
  },
  {
    id: 'back_314',
    name: 'Bench-Elevated Light Backpack Suitcase Hold',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Quadratus Lumborum, Erector Spinae, Upper Trapezius | Params: 3 Sets × 25s Hold/Side • 60s Rest. Standing tall holding a 6-8kg loaded pack by top handle at one side; resist lateral spinal bend while packing shoulder.'
  },
  {
    id: 'back_315',
    name: 'Front-Cradled Light Backpack Hip Hinge',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Middle Trapezius, Rhomboids | Params: 3 Sets × 12 Reps • 60s Rest. Hug a 6-10kg backpack securely against sternum; hinge hips backward with neutral spine until torso reaches 45 degrees and stand.'
  },
  {
    id: 'back_316',
    name: 'Prone Incline Couch-Supported Reverse Fly',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Rhomboids, Middle Trapezius, Teres Minor | Params: 3 Sets × 12 Reps • 60s Rest. Chest-supported on angled sofa bolster, sweep lightly weighted pack straps laterally with soft elbows to peak scapular pinch.'
  },
  {
    id: 'back_317',
    name: 'Seated Wide Neutral MAG-Bar Pulldown',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 6.0,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 3 Sets × 12 Reps • 60s Rest. Locked beneath thigh pad using ergonomic wide-neutral MAG attachment; pull smoothly to upper chest while avoiding behind-neck impingement.'
  },
  {
    id: 'back_318',
    name: 'Seated Single-Arm Chest-Supported Cable Row',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.9,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids | Params: 3 Sets × 12 Reps/Side • 60s Rest. Sit facing cable stack with inclined bench pad against sternum; row D-handle smoothly toward lower ribcage without torso twist.'
  },
  {
    id: 'back_319',
    name: 'Standing Cross-Body Cable Reverse Fly',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.8,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids, Teres Minor | Params: 3 Sets × 15 Reps/Side • 45s Rest. Side-on to light chest-height pulley, sweep straight arm horizontally across torso into full scapular retraction.'
  },
  {
    id: 'back_320',
    name: 'Machine Bilateral Diverging Lat Pulldown',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 6.0,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 3 Sets × 12 Reps • 60s Rest. Seated upright in independent-arm diverging pulldown unit; drive elbows smoothly downward along frontal scapular plane.'
  },
  {
    id: 'back_321',
    name: 'Smith-Bar Assisted High-Incline Inverted Row',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.6,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Rhomboids, Middle Trapezius, Latissimus Dorsi | Params: 3 Sets × 10 Reps • 60s Rest. Set Smith bar at chest height with feet planted flat; pull sternum smoothly to bar while maintaining rigid plank alignment.'
  },
  {
    id: 'back_322',
    name: 'EZ-Bar Light Upright Scapular Row',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.5,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Upper & Middle Trapezius | Params: 3 Sets × 12 Reps • 60s Rest. Hold light EZ-bar on outer angled grips; lead vertically with elbows only to lower chest level to preserve subacromial space.'
  },
  // ============================================================================
  // INTERMEDIATE TIER (38 Exercises: 26 Home / 12 Gym) | EMG Scores: 6.1 - 8.0
  // ============================================================================
  {
    id: 'back_323',
    name: 'Thick-Towel Wrapped Bar Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Brachioradialis | Params: 3 Sets × 7 Reps • 120s Rest. Wrap thick cotton towels around pull-up bar to increase grip diameter; crush grip hard to amplify proximal lat irradiation.'
  },
  {
    id: 'back_324',
    name: 'Wide-to-Narrow Grip-Shift Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 3 Sets × 6 Reps • 120s Rest. Pull explosively with wide pronated grip, briefly shift hands inward at top lock-off or alternate rep-by-rep between wide and narrow angles.'
  },
  {
    id: 'back_325',
    name: 'Asymmetric Staggered-Height Bar Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Rhomboids, Obliques | Params: 3 Sets × 6 Reps/Side • 120s Rest. Place one hand directly on bar and opposite hand gripping a 20cm lower strap loop; pull evenly without lateral lean.'
  },
  {
    id: 'back_326',
    name: 'Chest-to-Ring Vertical Supinated Chin-Up',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Lower Trapezius, Rhomboids | Params: 4 Sets × 7 Reps • 120s Rest. Starting in dead hang on gymnastics rings, supinate smoothly while arching thoracic spine so thumbs touch lower pectorals.'
  },
  {
    id: 'back_327',
    name: 'Bulgarian Ring Inverted Wide Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids, Teres Minor | Params: 3 Sets × 10 Reps • 90s Rest. Suspended beneath parallel rings, pull torso up while abducting hands outward into a wide 90-degree T-elbow retraction.'
  },
  {
    id: 'back_328',
    name: 'Ring Inverted Face-Pull-to-Y Raise',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Lower & Middle Trapezius, Rhomboids, Teres Minor | Params: 3 Sets × 10 Reps • 90s Rest. Lean back on suspended rings, pull handles toward temples, then externally rotate forearms overhead into a braced Y finish.'
  },
  {
    id: 'back_329',
    name: 'Tuck Back Lever 5s Eccentric Lower',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Erector Spinae | Params: 4 Sets × 4 Reps (5s Negative) • 120s Rest. From inverted tuck hang on bar or rings, lower hips cleanly through horizontal back-lever line for 5s before German hang.'
  },
  {
    id: 'back_330',
    name: 'Pike-to-Inverted Hang Pull',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Lower Trapezius, Erector Spinae | Params: 3 Sets × 6 Reps • 120s Rest. From dead hang, compress straight legs into pike and pull straight-arm through vertical inverted hang using intense lat depression.'
  },
  {
    id: 'back_331',
    name: 'Paused Dead-Stop Inverted Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Rhomboids, Middle Trapezius, Latissimus Dorsi | Params: 3 Sets × 10 Reps • 90s Rest. Pause 2s at bottom scapular protraction before driving chest explosively to bar, eliminating elastic stretch-shortening rebound.'
  },
  {
    id: 'back_332',
    name: 'Isometric Chin-Over-Bar 3-Angle Lock Hold',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 3 Sets × 15s Total (5s/5s/5s) • 120s Rest. Hold 5s at full top lock-off, 5s at 90-degree elbows, and 5s at 135-degree elbows in one unbroken descent.'
  },
  {
    id: 'back_333',
    name: 'Split-Grip Alternating Side-to-Side Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 3 Sets × 8 Reps • 120s Rest. Using wide pronated grip, pull chest toward left hand, descend, then pull toward right hand to overload unilateral lat lines.'
  },
  {
    id: 'back_334',
    name: 'Prone Back-Extension Scapular W-Press',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Lower & Middle Trapezius, Erector Spinae | Params: 3 Sets × 12 Reps • 60s Rest. Hold lifted prone thoracic arch while retracting elbows into W and pressing forearms smoothly overhead without touching floor.'
  },
  {
    id: 'back_335',
    name: 'Supine Tabletop Reverse Bridge Hold',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Rhomboids, Middle Trapezius | Params: 3 Sets × 30s Hold • 60s Rest. Hands and heels planted in tabletop bridge; drive hips flat while actively retracting scapulae and opening chest skyward.'
  },
  {
    id: 'back_336',
    name: 'Prone Unloaded Swimming Flutter Pull',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Erector Spinae, Lower Trapezius, Latissimus Dorsi | Params: 3 Sets × 30s Continuous • 60s Rest. Prone arch hold with arms extended overhead; rhythmically sweep arms back to hips in breaststroke arc while maintaining extension.'
  },
  {
    id: 'back_337',
    name: 'Banded Thick-Grip Bent-Over Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 4 Sets × 12 Reps • 90s Rest. Wrap towel sleeves around heavy foot-anchored band handles; hinge to 45 degrees and row aggressively against ascending elastic tension.'
  },
  {
    id: 'back_338',
    name: 'Banded Cross-Body Cable-Mimic Lat Pulldown',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 3 Sets × 12 Reps/Side • 75s Rest. Kneeling oblique to high door anchor, pull single band diagonally across front of body into ipsilateral hip pocket.'
  },
  {
    id: 'back_339',
    name: 'Banded Reverse Fly Crossed-Arm Pull',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Rhomboids, Middle Trapezius, Teres Minor | Params: 3 Sets × 15 Reps • 60s Rest. Loop dual bands around fixed post and cross hands at start; abduct arms wide past torso line for maximal mid-trap shortening.'
  },
  {
    id: 'back_340',
    name: 'Banded Prone Thoracic Bench Extension',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Lower Trapezius | Params: 3 Sets × 12 Reps • 75s Rest. Anchor medium band under bench legs and loop behind neck/shoulders; extend spine from flexed position against smooth progressive resistance.'
  },
  {
    id: 'back_341',
    name: 'Banded Split-Stance Low-to-High Lawnmower',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Lower & Middle Trapezius, Latissimus Dorsi, Erector Spinae | Params: 3 Sets × 12 Reps/Side • 75s Rest. Stand in split lunge over heavy band; explode from low hip hinge into tall diagonal row with crisp scapular squeeze.'
  },
  {
    id: 'back_342',
    name: 'Banded Single-Leg Hinge Isometric Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Erector Spinae, Latissimus Dorsi, Rhomboids | Params: 3 Sets × 10 Reps/Side • 90s Rest. Balance in single-leg RDL over foot-anchored band; maintain rigid horizontal spine while executing controlled one-arm rows.'
  },
  {
    id: 'back_343',
    name: 'Backpack Heavy Farmer’s March',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Upper & Middle Trapezius, Erector Spinae | Params: 4 Sets × 40s March • 90s Rest. Hold two 15-20kg packed bags by handles at sides; march with high knees in place while depressing shoulder blades against heavy vertical drag.'
  },
  {
    id: 'back_344',
    name: 'Backpack Anterior Zercher-Hold Hip Hinge',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Thoracic Erector Spinae, Rhomboids, Middle Trapezius | Params: 4 Sets × 10 Reps • 90s Rest. Cradle 18-22kg heavy backpack in elbow crooks against abdomen; hinge deeply without upper-back rounding to force thoracic anti-flexion.'
  },
  {
    id: 'back_345',
    name: 'Backpack Behind-the-Back Haney Shrug',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Middle & Upper Trapezius, Rhomboids | Params: 3 Sets × 15 Reps • 75s Rest. Hold weighted backpack handles behind glutes with straight arms; elevate and retract scapulae upward-backward along posterior line of pull.'
  },
  {
    id: 'back_346',
    name: 'Backpack Variable-Band Accommodated Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 4 Sets × 10 Reps • 90s Rest. Thread resistance band beneath feet and through weighted backpack handle; row explosively so elastic tension peaks at full scapular retraction.'
  },
  {
    id: 'back_347',
    name: 'Backpack B-Stance Staggered Romanian Deadlift',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Latissimus Dorsi, Lower Trapezius | Params: 3 Sets × 10 Reps/Side • 90s Rest. Rear foot propped on toes behind lead heel; hinge holding 20kg backpack close to shin with tight lat-packed shoulders.'
  },
  {
    id: 'back_348',
    name: 'Backpack Prone-Bench Bilateral Seal Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Rhomboids, Middle Trapezius, Latissimus Dorsi | Params: 4 Sets × 10 Reps • 90s Rest. Lie chest-down on elevated bench holding two heavy packs; row simultaneously from dead hang until handles touch rib height.'
  },
  {
    id: 'back_349',
    name: 'Barbell Zercher Deadlift From Rack Pins',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Thoracic Erector Spinae, Upper & Middle Trapezius, Rhomboids | Params: 4 Sets × 6 Reps • 120s Rest. Set barbell on knee-height pins and hook into elbow crooks; brace lats and drive hips forward while fighting anterior thoracic pull.'
  },
  {
    id: 'back_350',
    name: 'Barbell Behind-the-Back Haney Shrug',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Upper & Middle Trapezius, Rhomboids | Params: 4 Sets × 12 Reps • 75s Rest. Stand ahead of rack pins with barbell grasped behind glutes; shrug shoulders upward and backward with strict 1s peak pause.'
  },
  {
    id: 'back_351',
    name: 'Barbell Hang Power Clean',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 8.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Upper Trapezius, Erector Spinae, Rhomboids | Params: 4 Sets × 5 Reps • 120s Rest. From mid-thigh hang with lats packed tight, violently triple-extend hips and shrug traps to rack barbell cleanly across front delts.'
  },
  {
    id: 'back_352',
    name: 'Band-Accommodated Barbell Bent-Over Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 4 Sets × 8 Reps • 105s Rest. Anchor heavy bands under feet and over barbell sleeves; row bar to lower sternum while fighting accelerating top-end band tension.'
  },
  {
    id: 'back_353',
    name: 'Band-Accommodated Barbell Deadlift',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 8.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Upper & Middle Trapezius, Latissimus Dorsi | Params: 4 Sets × 5 Reps • 150s Rest. Loop resistance bands over barbell and beneath platform pegs; accelerate smoothly to lockout as variable tension peaks.'
  },
  {
    id: 'back_354',
    name: 'Half-Kneeling Cross-Body Single-Arm Cable Pulldown',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 3 Sets × 12 Reps/Side • 75s Rest. Half-kneeling angled slightly toward overhead pulley; pull D-handle diagonally across midline into tight ipsilateral rib tuck.'
  },
  {
    id: 'back_355',
    name: 'Standing Dual-Cable Crossed Reverse Fly',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids, Teres Minor | Params: 3 Sets × 15 Reps • 60s Rest. Grasp opposite high-chest cables without attachments; sweep arms outward and backward until scapulae achieve full horizontal contraction.'
  },
  {
    id: 'back_356',
    name: 'Seated Wide-Neutral MAG-Grip Cable Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids, Latissimus Dorsi | Params: 4 Sets × 10 Reps • 90s Rest. Braced on low-row footplate with wide semi-supinated MAG bar; drive elbows straight back past torso with 1s peak pause.'
  },
  {
    id: 'back_357',
    name: 'Standing Overhead Rope Cable Lat Pushdown',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 3 Sets × 12 Reps • 75s Rest. Hinged 30 degrees with long rope attached to top pulley; sweep straight arms downward and flare rope ends past outer thighs.'
  },
  {
    id: 'back_358',
    name: 'EZ-Bar Cambered Seal Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Middle Trapezius | Params: 4 Sets × 10 Reps • 90s Rest. Prone on elevated seal-row bench; angled EZ-bar grips permit extra 4cm upward range of motion into deep scapular retraction.'
  },
  {
    id: 'back_359',
    name: 'Machine Reverse Pec-Deck Scapular Fly',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Rhomboids, Middle Trapezius | Params: 3 Sets × 15 Reps • 60s Rest. Chest pressed firmly into vertical pad using neutral handles; sweep arms backward smoothly without internal shoulder shrug.'
  },
  {
    id: 'back_360',
    name: 'Machine Bilateral Plate-Loaded High-to-Low Pulldown',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 10 Reps • 90s Rest. Locked beneath thigh bolster on plate-loaded leverage pulldown; trace fixed converging arc down to clavicular pinch.'
  },
  // ============================================================================
  // ADVANCED TIER (25 Exercises: 17 Home / 8 Gym) | EMG Scores: 8.1 - 9.2
  // ============================================================================
  {
    id: 'back_361',
    name: 'Thick-Bar Fat-Grip Weighted Backpack Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 6 Reps (15kg Pack) • 150s Rest. Wearing 15kg pack over 50mm thick bar sleeves; crush grip maximally to recruit high-threshold lat motor units.'
  },
  {
    id: 'back_362',
    name: 'Korean Dip Back-Bar Hyperextension Press',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Rhomboids, Lower Trapezius, Erector Spinae | Params: 4 Sets × 6 Reps • 120s Rest. Supporting straight bar behind glutes with palms facing backward; drop smoothly into shoulder extension then press back upright.'
  },
  {
    id: 'back_363',
    name: 'Pike-to-Front Lever Negative Progression',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 4 Reps (5s Negative) • 150s Rest. Press to inverted hang, extend legs straight overhead, and lower slowly through horizontal front-lever plane with locked elbows.'
  },
  {
    id: 'back_364',
    name: 'Ring Bulgarian Chest-to-Hand Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Rhomboids, Middle Trapezius | Params: 4 Sets × 6 Reps • 120s Rest. Pull vertically on gymnastics rings while sweeping knuckles outward into wide horizontal ring posture at top chest height.'
  },
  {
    id: 'back_365',
    name: 'Straddle Front Lever Ice-Cream Maker',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 5 Reps • 150s Rest. From top chin-over-bar lock-off, press straight arms back into rigid straddle front lever, pause 1s, and pull back to bar.'
  },
  {
    id: 'back_366',
    name: 'Single-Leg Front Lever Touch-to-Bar',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 4 Reps • 150s Rest. From dead hang with one leg extended and opposite knee tucked, pull explosively with straight arms until shins tap bar.'
  },
  {
    id: 'back_367',
    name: 'Half-Lay Front Lever Isometric Hold',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Erector Spinae | Params: 5 Sets × 8s Hold • 150s Rest. Hold horizontal lever parallel to floor with thighs straight and knees bent 90 degrees while depressing scapulae fiercely.'
  },
  {
    id: 'back_368',
    name: 'One-Arm Ring Pull-Up Band-Counterweight',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 4 Reps/Side • 150s Rest. Loop light band from free hand or foot over single ring; execute full-ROM unilateral pull-up allowing natural ring rotation.'
  },
  {
    id: 'back_369',
    name: '120-Degree One-Arm Lock-Off Isometric Hold',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 8s Hold/Side • 150s Rest. Pack one scapula downward and hold unilateral hang with elbow flexed at 120 degrees without torso spin.'
  },
  {
    id: 'back_370',
    name: 'Ring Assisted Iron Cross Isometric Hold',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 8s Hold • 150s Rest. With heavy assistance band beneath feet or knees, depress straight arms horizontally into strict ring iron cross position.'
  },
  {
    id: 'back_371',
    name: 'Weighted Backpack 12kg Ring Muscle-Up',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 4 Reps (12kg Pack) • 180s Rest. Strict false-grip pull on rings wearing snug 12kg chest-strapped pack; accelerate into smooth transition and dip lockout.'
  },
  {
    id: 'back_372',
    name: 'Weighted Backpack 15kg Neutral-Grip L-Sit Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Lower Trapezius, Teres Major | Params: 4 Sets × 6 Reps (15kg Pack) • 150s Rest. Legs locked horizontal at 90 degrees while wearing 15kg pack; pull chest vertically between parallel neutral handles.'
  },
  {
    id: 'back_373',
    name: 'Heavy Backpack 15kg Ring Archer Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Rhomboids, Latissimus Dorsi, Middle Trapezius | Params: 4 Sets × 6 Reps/Side (15kg Pack) • 120s Rest. Wearing 15kg pack beneath low rings, pull chest to one hand while extending opposite arm horizontally outward.'
  },
  {
    id: 'back_374',
    name: 'Heavy Backpack 20kg Zercher Good Morning',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Rhomboids, Middle Trapezius | Params: 4 Sets × 8 Reps (20kg Pack) • 120s Rest. Pin 20kg loaded pack tightly in elbow crooks against sternum; hinge deeply to near-parallel torso while resisting thoracic rounding.'
  },
  {
    id: 'back_375',
    name: 'Heavy Backpack 25kg Deficit Gorilla Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 4 Sets × 8 Reps/Side (25kg Pack) • 120s Rest. Stand on 5cm deficit blocks in wide sumo hinge; pull alternating 25kg floor packs explosively from dead stop.'
  },
  {
    id: 'back_376',
    name: 'Heavy Band-Resisted Tuck Front Lever Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 6 Reps • 150s Rest. Anchor heavy band below waist to floor; maintain horizontal tuck front lever and row hips upward to bar height against elastic pull.'
  },
  {
    id: 'back_377',
    name: 'Dual Heavy Band Standing Cross-Cable Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids, Latissimus Dorsi | Params: 4 Sets × 10 Reps • 105s Rest. Cross two heavy wall-anchored bands at chest height; step back into deep hinge-brace and row past ribs with 2s squeeze.'
  },
  {
    id: 'back_378',
    name: 'Barbell Zercher Full Floor Deadlift',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Upper & Middle Trapezius, Rhomboids | Params: 4 Sets × 5 Reps • 150s Rest. Squat deeply to cradle Olympic bar off blocks or floor into elbow crooks; lock upper back tight and stand violently to full extension.'
  },
  {
    id: 'back_379',
    name: 'Heavy Band-Accommodated Barbell Pendlay Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 4 Sets × 6 Reps • 150s Rest. Dead-stop horizontal barbell row rigged with heavy peg-anchored bands; explode upward against peak top-range elastic resistance.'
  },
  {
    id: 'back_380',
    name: 'Barbell Snatch-Grip Block Pull Above Knee',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Upper & Middle Trapezius, Erector Spinae, Rhomboids | Params: 4 Sets × 5 Reps • 150s Rest. Elevate Olympic plates on heavy blocks above patella with wide snatch grip; overload maximal upper-back retraction at lockout.'
  },
  {
    id: 'back_381',
    name: 'Barbell Behind-the-Back Deadlift Hack Lift',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Upper Trapezius, Latissimus Dorsi | Params: 4 Sets × 6 Reps • 150s Rest. Bar resting behind calves with shoulder-width pronated grip; drive through heels with rigid thoracic brace to complete behind-body lockout.'
  },
  {
    id: 'back_382',
    name: 'Heavy Single-Arm Landmine Kroc Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Teres Major | Params: 3 Sets × 15 Reps/Side • 120s Rest. Straddle heavy plate-loaded barbell sleeve in landmine hinge; drive high-rep powerful pulls from deep scapular stretch to hip.'
  },
  {
    id: 'back_383',
    name: 'Dual-Cable Kneeling High-to-Low Pulldown',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 8 Reps • 120s Rest. Tall-kneeling centered between twin high-pulley stacks; drive elbows downward in converging frontal arc to peak iliac contraction.'
  },
  {
    id: 'back_384',
    name: 'Seated Chest-Supported Single-Arm Cable Reverse Fly',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.2,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids, Teres Minor | Params: 4 Sets × 10 Reps/Side • 90s Rest. Chest pinned to 75-degree bench beside pulley tower; sweep heavy single cable horizontally backward without torso rotation.'
  },
  {
    id: 'back_385',
    name: 'EZ-Bar Heavy Pendlay Floor Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 4 Sets × 8 Reps • 120s Rest. Parallel torso over loaded EZ-bar resting on bumper risers; pull explosively from dead stop to lower ribcage using angled wrist alignment.'
  },
  // ============================================================================
  // ELITE TIER (15 Exercises: 11 Home / 4 Gym) | Strict 1.5 Protocol | EMG: 9.3 - 10.0
  // ============================================================================
  {
    id: 'back_386',
    name: 'Weighted 15kg Half-Lay Front Lever Row 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 4 Reps (15kg Pack, Strict 1.5 Protocol) • 180s Rest. Holding horizontal half-lay lever with 15kg load, row bar to hips, extend halfway, re-pull full hip touch, and extend.'
  },
  {
    id: 'back_387',
    name: 'Full Straight-Body Iron Cross Pull-to-L-Sit 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 3 Reps (Strict 1.5 Protocol) • 210s Rest. From deep ring iron cross, pull straight-arm into above-ring L-sit support, drop halfway into cross, re-press support, and lower.'
  },
  {
    id: 'back_388',
    name: 'Weighted 15kg One-Arm Towel-Assisted Pull 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 3 Reps/Side (15kg Pack, Strict 1.5 Protocol) • 180s Rest. Wearing 15kg pack with minimal two-finger towel assist, pull chin over bar, lower halfway, re-pull to top, and descend.'
  },
  {
    id: 'back_389',
    name: 'Full Vertical-Pole Human Flag Raise 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Erector Spinae, Lower Trapezius | Params: 4 Sets × 3 Reps/Side (Strict 1.5 Protocol) • 180s Rest. Raise straight body past horizontal on vertical pole, drop halfway toward 45 degrees, re-raise past horizontal, and lower.'
  },
  {
    id: 'back_390',
    name: 'Weighted 10kg Full Back Lever Pull-Out 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Erector Spinae | Params: 4 Sets × 3 Reps (10kg Pack, Strict 1.5 Protocol) • 180s Rest. With 10kg vest/pack from horizontal full back lever, pull straight-arm to inverted hang, lower halfway, re-pull inverted, and return.'
  },
  {
    id: 'back_391',
    name: 'Full Front Lever Supinated Wide-Grip Row 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 3 Reps (Strict 1.5 Protocol) • 210s Rest. Suspended in straight-body supinated wide front lever, row hips to bar, lower halfway, re-pull to touch bar, and extend.'
  },
  {
    id: 'back_392',
    name: 'Weighted 25kg Thick-Bar Sternum Pull-Up 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Rhomboids, Middle Trapezius | Params: 4 Sets × 4 Reps (25kg Pack, Strict 1.5 Protocol) • 180s Rest. On 50mm fat bar with 25kg pack, arch thoracic chest to bar, descend halfway, re-pull sternum to bar, and lower.'
  },
  {
    id: 'back_393',
    name: 'True One-Arm Neutral-Ring Pull-Up 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 5 Sets × 2 Reps/Side (Strict 1.5 Protocol) • 240s Rest. Free-hanging single gymnastics ring; pull chin above hand, lower halfway to 90-deg lock-off, re-pull to top, and descend.'
  },
  {
    id: 'back_394',
    name: 'Weighted 20kg Ring Bulgarian Muscle-Up 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 3 Reps (20kg Pack, Strict 1.5 Protocol) • 210s Rest. Pull wide Bulgarian arc through 20kg-weighted ring transition, drop halfway into top pull, re-transition to lockout, and lower.'
  },
  {
    id: 'back_395',
    name: 'Weighted 10kg Victorian Cross Straddle Press 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 3 Reps (10kg Load, Strict 1.5 Protocol) • 210s Rest. From horizontal ring Victorian cross in straddle, pull upward to inverted line, lower halfway, re-pull high, and hold.'
  },
  {
    id: 'back_396',
    name: 'Heavy 30kg Backpack Commando L-Sit Pull-Up 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 4 Reps (30kg Pack, Strict 1.5 Protocol) • 180s Rest. Alternating side-to-side commando grip in rigid L-sit with 30kg pack; pull shoulder to bar, drop halfway, re-pull, and descend.'
  },
  {
    id: 'back_397',
    name: 'Power Rack 70kg Belt-Loaded Pull-Up 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 3 Reps (70kg Dip Belt, Strict 1.5 Protocol) • 210s Rest. Pull chin cleanly over rack bar under extreme 70kg belt load, lower halfway, re-pull to top clavicle lock, and extend.'
  },
  {
    id: 'back_398',
    name: 'Supramaximal Banded Barbell Deadlift 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Upper & Middle Trapezius, Latissimus Dorsi | Params: 4 Sets × 3 Reps (Strict 1.5 Protocol) • 210s Rest. Pull heavy band-accommodated Olympic deadlift to lockout, lower halfway below patella against band pull, re-lock tall, and return.'
  },
  {
    id: 'back_399',
    name: 'Heavy Zercher Barbell Rack Pull 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Thoracic Erector Spinae, Upper Trapezius, Rhomboids | Params: 4 Sets × 3 Reps (Strict 1.5 Protocol) • 180s Rest. Cradle heavy barbell from mid-shin pins in elbow crooks; lock upright, lower halfway to knee, re-extend thorax, and rack.'
  },
  {
    id: 'back_400',
    name: 'Max-Stack Dual-Cable Overhead Crossed Reverse Fly 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.4,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Rhomboids, Middle & Lower Trapezius, Teres Minor | Params: 4 Sets × 4 Reps (Max Twin Stack, Strict 1.5 Protocol) • 150s Rest. Pull twin crossed high-pulley cables horizontally past torso into deep scapular retraction, release halfway, re-squeeze 1s, and return.'
  },
  // ============================================================================
  // BATCH 5 (back_401 - back_500)
  // BEGINNER TIER (22 Exercises: 16 Home / 6 Gym) | EMG Scores: 4.0 - 6.0
  // ============================================================================
  {
    id: 'back_401',
    name: 'Side-Lying Forward Flexion Lower-Trap Raise',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.9,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Lower & Middle Trapezius, Serratus Anterior | Params: 3 Sets × 12 Reps/Side • 45s Rest. Lying on side with spine neutral, raise top straight arm forward to 135 degrees per Cools et al. (2007) to maximize lower-trap MVIC while silencing upper traps.'
  },
  {
    id: 'back_402',
    name: 'Standing Wall-Corner Pectoral-Release Scapular Pinch',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.4,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Rhomboids, Middle Trapezius | Params: 3 Sets × 12 Reps (3s Hold) • 45s Rest. Forearms braced gently on corner wall jambs, step forward slightly and pinch shoulder blades together to restore thoracic posture.'
  },
  {
    id: 'back_403',
    name: 'Seated Thoracic Extension Over Chair Back',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.2,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Thoracic Erector Spinae, Middle Trapezius | Params: 2 Sets × 10 Reps • 30s Rest. Seated upright with mid-back resting at chair top edge, clasp hands behind head and extend upper thorax gently over fulcrum.'
  },
  {
    id: 'back_404',
    name: 'Supine Floor Snow-Angel Scapular Glide',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.5,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Lower Trapezius, Rhomboids, Serratus Anterior | Params: 3 Sets × 12 Reps • 45s Rest. Supine with knees bent and lumbar flat against floor, sweep backs of hands overhead while holding scapulae depressed away from ears.'
  },
  {
    id: 'back_405',
    name: 'Prone Elbow-Propped Sphinx Thoracic Squeeze',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.6,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Thoracic Erector Spinae, Lower Trapezius, Rhomboids | Params: 3 Sets × 10 Reps (4s Hold) • 45s Rest. Propped comfortably on forearms prone, press elbows into floor while pulling sternum forward and depressing scapulae.'
  },
  {
    id: 'back_406',
    name: 'Kneeling Wall-Press Scapular Protraction-Retraction',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.7,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Rhomboids, Middle Trapezius, Serratus Anterior | Params: 3 Sets × 12 Reps • 45s Rest. Kneeling facing wall with straight arms at shoulder height, glide ribcage smoothly backward and forward via pure scapular motion.'
  },
  {
    id: 'back_407',
    name: 'Prone Blackburn 45-Degree Extension Pulse',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Lower Trapezius, Latissimus Dorsi, Erector Spinae | Params: 3 Sets × 12 Reps • 45s Rest. Lying prone with forehead supported and arms angled 45 degrees from hips, lift thumbs skyward per Blackburn EMG extension protocol.'
  },
  {
    id: 'back_408',
    name: 'Quadruped Single-Arm Thoracic Thread-the-Pinch',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids, Thoracic Erectors | Params: 2 Sets × 10 Reps/Side • 45s Rest. From hands and knees, reach one arm beneath chest then sweep open toward ceiling via focused scapular retraction.'
  },
  {
    id: 'back_409',
    name: 'Banded Standing Shoulder-Height External W-Pull',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.6,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Lower & Middle Trapezius, Teres Minor, Rhomboids | Params: 3 Sets × 15 Reps • 45s Rest. With elbows elevated to 90 degrees and light loop band around wrists, rotate forearms backward while retracting shoulder blades.'
  },
  {
    id: 'back_410',
    name: 'Banded Seated Ankle-Anchor Low-Angle Pull',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.5,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Lower Trapezius | Params: 3 Sets × 12 Reps • 60s Rest. Seated tall with legs extended and light band looped around heels, row elbows downward-backward along 30-degree path to hip crest.'
  },
  {
    id: 'back_411',
    name: 'Banded Half-Kneeling Single-Arm Straight-Arm Sweep',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.7,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 3 Sets × 12 Reps/Side • 60s Rest. Half-kneeling facing high door anchor with light band, sweep straight arm down to outer hip while keeping spine stacked.'
  },
  {
    id: 'back_412',
    name: 'Banded Standing Bilateral Lat Depression Shrug',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Lower Trapezius, Latissimus Dorsi | Params: 3 Sets × 15 Reps (2s Hold) • 45s Rest. Standing beneath overhead band anchor with straight arms angled overhead, depress scapulae downward cleanly without elbow flexion.'
  },
  {
    id: 'back_413',
    name: 'Supported Countertop-Edge Inclined Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Rhomboids, Middle Trapezius | Params: 3 Sets × 10 Reps • 60s Rest. Grasp sturdy waist-high countertop with feet slid forward into deep squat sit-back; pull chest vertically using leg self-assistance.'
  },
  {
    id: 'back_414',
    name: 'Standing Two-Arm Backpack Anterior Upright Carry',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Upper & Middle Trapezius, Erector Spinae | Params: 3 Sets × 30s Hold • 60s Rest. Hold an 8-10kg backpack in front of thighs with straight arms and retracted shoulder blades; march gently in place with braced trunk.'
  },
  {
    id: 'back_415',
    name: 'Seated Chair-Back Backpack Reverse Fly',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids, Teres Minor | Params: 3 Sets × 12 Reps • 60s Rest. Seated near chair edge hinged forward over thighs, sweep dual light packs laterally with soft elbows to horizontal scapular pinch.'
  },
  {
    id: 'back_416',
    name: 'Standing Light Backpack Behind-Neck Good Morning',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Middle Trapezius | Params: 3 Sets × 12 Reps • 60s Rest. Wearing a snug 8kg backpack high across upper back, unlock knees and hinge hips backward 35 degrees with braced neutral lumbar.'
  },
  {
    id: 'back_417',
    name: 'Machine Seated Chest-Pad Close-Neutral Row',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 6.0,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Middle Trapezius | Params: 3 Sets × 12 Reps • 60s Rest. Sternum resting against pad with narrow parallel handles; pull elbows smoothly close to torso waist level without neck shrug.'
  },
  {
    id: 'back_418',
    name: 'Seated Cable Mid-Pulley Rope Face Pull',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.9,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Middle & Lower Trapezius, Rhomboids, Teres Minor | Params: 3 Sets × 15 Reps • 60s Rest. Seated upright on bench facing chest-height rope pulley; pull rope handles apart past ears with thumbs rotated backward.'
  },
  {
    id: 'back_419',
    name: 'Cable Low-Pulley Dual-Rope Scapular Row',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.8,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Rhomboids, Middle Trapezius, Latissimus Dorsi | Params: 3 Sets × 12 Reps • 60s Rest. Seated on low-row bench holding long rope; flare rope ends past lower ribs at peak contraction for clean scapular adduction.'
  },
  {
    id: 'back_420',
    name: 'Machine Supinated Assisted Chin-Up',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 6.0,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Lower Trapezius, Teres Major | Params: 3 Sets × 10 Reps • 75s Rest. Kneeling on counterweight platform with shoulder-width underhand grip; pull chin cleanly above handles under controlled 3s descent.'
  },
  {
    id: 'back_421',
    name: 'Barbell Empty-Bar Floor-Supported Scapular Shrug',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.4,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Upper & Middle Trapezius | Params: 3 Sets × 15 Reps • 60s Rest. Standing tall holding an unloaded 20kg Olympic bar at thighs; elevate scapulae smoothly upward and slightly back with 2s pause.'
  },
  {
    id: 'back_422',
    name: 'EZ-Bar Incline Bench Supported Rear Row',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.7,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids, Latissimus Dorsi | Params: 3 Sets × 12 Reps • 60s Rest. Chest pinned on 45-degree incline bench holding wide pronated EZ-bar grips; pull elbows wide toward shoulder line.'
  },
  // ============================================================================
  // INTERMEDIATE TIER (38 Exercises: 26 Home / 12 Gym) | EMG Scores: 6.1 - 8.0
  // ============================================================================
  {
    id: 'back_423',
    name: 'Gironda-Style Arched-Back Pronated Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 7 Reps • 120s Rest. With shoulder-width pronated grip, lean torso backward 35 degrees throughout ascent to pull lower sternum straight to bar.'
  },
  {
    id: 'back_424',
    name: 'Close-Hands Touching Pronated Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Lower Trapezius, Teres Major | Params: 3 Sets × 7 Reps • 120s Rest. Thumb tips nearly touching on pronated bar per Andersen (2014) narrow-grip force mechanics; pull chest vertically with zero swing.'
  },
  {
    id: 'back_425',
    name: 'Behind-Neck Controlled Scapular Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Lower & Middle Trapezius, Rhomboids, Latissimus Dorsi | Params: 3 Sets × 6 Reps • 120s Rest. Moderate pronated grip keeping torso upright; pull smoothly until bar clears crown/occiput height without cervical jut.'
  },
  {
    id: 'back_426',
    name: 'Two-Stop Isometric Pause Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Rhomboids, Lower Trapezius | Params: 3 Sets × 5 Reps (2s/2s Pauses) • 120s Rest. Freeze 2s at 90-degree elbow bend on ascent, finish to chin-over-bar for 2s isometric pinch, and lower slowly.'
  },
  {
    id: 'back_427',
    name: 'Explosive Pull-Up with 4s Eccentric Descent',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 6 Reps (4s Negative) • 120s Rest. Drive chest powerfully upward on concentric phase, then control a strict 4-second descent to full dead-hang stretch.'
  },
  {
    id: 'back_428',
    name: 'Rotating-Wrist Supinated-to-Neutral Ring Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Lower Trapezius, Teres Major | Params: 3 Sets × 8 Reps • 120s Rest. Hang pronated on independent gymnastics rings and corkscrew smoothly into supinated sternum squeeze per Youdas ring kinematics.'
  },
  {
    id: 'back_429',
    name: 'Rings Horizontal Archer-Assist Inverted Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Middle Trapezius | Params: 3 Sets × 8 Reps/Side • 90s Rest. Feet planted beneath low rings; row chest toward one hand while guiding opposite straight arm gently laterally on ring strap.'
  },
  {
    id: 'back_430',
    name: 'Table-Edge Narrow Supinated Inverted Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Lower Trapezius | Params: 3 Sets × 10 Reps • 90s Rest. Beneath sturdy table with close supinated grip and rigid body alignment; row abdomen upward per Fenwick low-shear row findings.'
  },
  {
    id: 'back_431',
    name: 'Rings Single-Leg Elevated Neutral Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 3 Sets × 8 Reps/Side • 90s Rest. Prop one heel on bench while suspending opposite leg horizontal; pull neutral rings to ribs without pelvic drop.'
  },
  {
    id: 'back_432',
    name: 'Inverted Hang Pike-Tuck Scapular Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Upper & Middle Trapezius, Rhomboids, Latissimus Dorsi | Params: 3 Sets × 6 Reps • 120s Rest. Hang upside down in compact tuck below bar or rings; row hips vertically toward hands using strong scapular retraction.'
  },
  {
    id: 'back_433',
    name: 'Blackburn Prone Floor Y-to-T Transition',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Lower & Middle Trapezius, Rhomboids, Erector Spinae | Params: 3 Sets × 10 Cycles • 60s Rest. Lift arms off floor in 135-deg Y, sweep slowly outward into 90-deg T pinch without dropping height, and return.'
  },
  {
    id: 'back_434',
    name: 'Blackburn Prone Internal-Rotation L-Extension',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids, Teres Minor | Params: 3 Sets × 12 Reps • 60s Rest. Lying prone with upper arms abducted 90 degrees and elbows bent 90, rotate forearms smoothly from floor hover into elevated scapular pinch.'
  },
  {
    id: 'back_435',
    name: 'McGill Side-Bridge Thoracic Reach-Under',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Erector Spinae, Middle Trapezius, Rhomboids | Params: 3 Sets × 10 Reps/Side • 60s Rest. Hold rigid side plank on forearm; thread top arm underneath ribs then rotate torso open into top-arm scapular squeeze.'
  },
  {
    id: 'back_436',
    name: 'Prone Bench Reverse Hyperextension Hold',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Glutes, Lower Trapezius | Params: 3 Sets × 25s Hold • 75s Rest. Chest supported prone across bench end; raise straight legs parallel to floor and hold isometric spinal extensor lock per Cuthbert EMG.'
  },
  {
    id: 'back_437',
    name: 'Banded Standing Alternating Single-Arm Anchor Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 3 Sets × 12 Reps/Side • 75s Rest. Athletic stance holding twin chest-height bands; row one handle to ribs while holding opposite arm braced forward against recoil.'
  },
  {
    id: 'back_438',
    name: 'Banded Kneeling Wide-Grip Lat Pulldown',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 12 Reps • 75s Rest. Tall kneeling beneath wide overhead heavy band anchor; drive wide elbows downward in frontal plane to clavicular squeeze.'
  },
  {
    id: 'back_439',
    name: 'Banded Seated Neutral-V Low Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Middle Trapezius | Params: 3 Sets × 12 Reps • 75s Rest. Seated on floor with legs extended and heavy band anchored around heels; pull close neutral hands cleanly to lower sternum.'
  },
  {
    id: 'back_440',
    name: 'Banded Supine Straight-Arm Pullover Floor-Tap',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 3 Sets × 12 Reps • 75s Rest. Supine with heavy band anchored behind head; brace ribcage down and pull straight arms smoothly overhead to tap outer thighs.'
  },
  {
    id: 'back_441',
    name: 'Banded Prone Bench Reverse Fly',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids, Teres Minor | Params: 3 Sets × 15 Reps • 60s Rest. Lying chest-down across bench over heavy underside band; abduct arms wide to horizontal plane against ascending tension.'
  },
  {
    id: 'back_442',
    name: 'Banded Standing Anti-Rotation Pull-Down',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Erector Spinae | Params: 3 Sets × 12 Reps/Side • 75s Rest. Split stance oblique to high anchor; sweep single straight arm downward to hip while locking torso stiff against twist.'
  },
  {
    id: 'back_443',
    name: 'Backpack Reeves-Style Wide-Strap Deadlift',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Upper & Middle Trapezius, Erector Spinae, Rhomboids | Params: 4 Sets × 10 Reps • 90s Rest. Grasp extended side handles of wide 20kg duffle/pack outside knees; drive upright pulling shoulders hard downward-backward.'
  },
  {
    id: 'back_444',
    name: 'Backpack Jefferson Straddle Floor Deadlift',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Latissimus Dorsi, Upper Trapezius | Params: 3 Sets × 8 Reps/Side • 90s Rest. Straddle a heavy 22kg pack longitudinally with front/back split grip; squat and drive vertical resisting rotational twist.'
  },
  {
    id: 'back_445',
    name: 'Backpack Bilateral Suitcase Farmer’s Stand',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Upper & Middle Trapezius, Erector Spinae, Levator Scapulae | Params: 4 Sets × 45s Hold • 90s Rest. Stand motionless holding twin 20kg heavy packs at sides; depress scapulae firmly and lock spine neutral for full time.'
  },
  {
    id: 'back_446',
    name: 'Backpack Chest-Supported Prone T-Raise',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids, Teres Minor | Params: 3 Sets × 12 Reps • 75s Rest. Prone on 30-degree incline bench holding twin 6-8kg strap packs; abduct straight arms to 90 degrees into 2s scapular squeeze.'
  },
  {
    id: 'back_447',
    name: 'Backpack Tempo 4s-Negative Upright Trap Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Upper & Middle Trapezius, Rhomboids | Params: 3 Sets × 12 Reps (4s Eccentric) • 75s Rest. Wide strap hold across thighs with 18kg pack; pull elbows outward to lower chest height then lower for slow 4s trap tension.'
  },
  {
    id: 'back_448',
    name: 'Backpack Kneeling One-Arm Rotational Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 4 Sets × 10 Reps/Side • 90s Rest. Half-kneeling with torso hinged 45 degrees and free hand tucked behind back; row 20kg pack from deep protraction to hip.'
  },
  {
    id: 'back_449',
    name: 'Barbell Reeves-Grip Plate-Rim Deadlift',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Upper & Middle Trapezius, Erector Spinae, Rhomboids | Params: 4 Sets × 6 Reps • 120s Rest. Pinch outer smooth rims of wide Olympic plates instead of shaft; stand tall forcing maximal isometric scapular retraction.'
  },
  {
    id: 'back_450',
    name: 'Barbell Jefferson Straddle Deadlift',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 8.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Latissimus Dorsi, Upper Trapezius | Params: 4 Sets × 6 Reps/Side • 120s Rest. Step astride barbell shaft with staggered 45-degree stance; grasp bar in front and behind thighs and stand upright against rotational torque.'
  },
  {
    id: 'back_451',
    name: 'Barbell Clean-Grip Isometric Mid-Thigh Pull',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Upper & Middle Trapezius, Erector Spinae, Latissimus Dorsi | Params: 4 Sets × 5s Maximal Pull • 150s Rest. Lock heavy bar beneath power-rack mid-thigh pins; brace lats and pull explosively upward against immovable pins.'
  },
  {
    id: 'back_452',
    name: 'Barbell Snatch-Grip Romanian Tempo Deadlift',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Middle & Upper Trapezius, Rhomboids | Params: 4 Sets × 6 Reps (4s Eccentric) • 120s Rest. Wide collar-to-collar snatch grip; lower bar along shins for full 4s eccentric with tight retracted scapulae.'
  },
  {
    id: 'back_453',
    name: 'Cable Wide-Pronated Anterior Lat Pulldown',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 10 Reps • 90s Rest. 1.5x biacromial pronated grip pulled strictly anterior to chin per Sperandei/Andersen EMG findings for optimal lat safety.'
  },
  {
    id: 'back_454',
    name: 'Cable Seated Close-Supinated V-Handle Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Lower Trapezius | Params: 4 Sets × 10 Reps • 90s Rest. Braced on low-row footplate using close underhand bar; tuck elbows tightly to flanks and pull cleanly to navel.'
  },
  {
    id: 'back_455',
    name: 'Cable Standing Single-Arm High-Pulley Iliac Sweep',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 3 Sets × 12 Reps/Side • 75s Rest. Side-on to top pulley stack; sweep extended arm smoothly from overhead stretch down into ipsilateral hip pocket.'
  },
  {
    id: 'back_456',
    name: 'Cable Lying Supine Bench Lat Pullover',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 3 Sets × 12 Reps • 90s Rest. Supine on flat bench aligned with low pulley; pull straight bar from deep overhead rib stretch smoothly to hips under continuous cable load.'
  },
  {
    id: 'back_457',
    name: 'EZ-Bar Standing Close-Grip Yates Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Middle Trapezius | Params: 4 Sets × 10 Reps • 90s Rest. Hinged tall at 70 degrees grasping inner supinated EZ-bar cambers; drive elbows backward cleanly into lower abdomen.'
  },
  {
    id: 'back_458',
    name: 'EZ-Bar Seated Overhead Cable Pulldown',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 10 Reps • 90s Rest. Clip EZ-curl attachment to overhead lat stack using angled semi-supinated grips; pull smoothly to upper sternum.'
  },
  {
    id: 'back_459',
    name: 'Machine Plate-Loaded Chest-Supported Iso-Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Middle Trapezius | Params: 4 Sets × 10 Reps/Side • 90s Rest. Sternum pressed firmly into machine pad; row independent plate-loaded levers alternately with full scapular protraction.'
  },
  {
    id: 'back_460',
    name: 'Machine Standing Plate-Loaded Trap Shrug',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Upper & Middle Trapezius | Params: 4 Sets × 12 Reps • 75s Rest. Standing inside neutral-grip shrug frame; elevate shoulders vertically toward ears with 2s peak contraction and full downward stretch.'
  },
  // ============================================================================
  // ADVANCED TIER (25 Exercises: 17 Home / 8 Gym) | EMG Scores: 8.1 - 9.2
  // ============================================================================
  {
    id: 'back_461',
    name: 'Explosive Bar Muscle-Up-to-Slow-Negative',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 4 Reps (5s Negative) • 150s Rest. Pull explosively chest-to-bar into strict bar transition, press out, then lower smoothly through 5-second negative descent.'
  },
  {
    id: 'back_462',
    name: 'Mixed-Grip Asymmetric Archer Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 5 Reps/Side • 150s Rest. Pulling arm uses supinated grip while assisting straight arm slides outward pronated; shift laterally without hip hike.'
  },
  {
    id: 'back_463',
    name: 'Ring False-Grip L-Sit Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 6 Reps • 150s Rest. Hold wrists curled in deep false grip on rings with straight legs locked at 90-degree L-sit; pull rings smoothly to ribs.'
  },
  {
    id: 'back_464',
    name: 'Advanced Tuck Front Lever Row-to-Inverted',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Middle Trapezius | Params: 4 Sets × 5 Reps • 150s Rest. Back flat with knees opened to 90 degrees; pull hips cleanly from horizontal plane up toward bar into inverted tuck.'
  },
  {
    id: 'back_465',
    name: 'Straddle Front Lever Slow Eccentric Lower',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Erector Spinae | Params: 4 Sets × 4 Reps (5s Negative) • 150s Rest. Press to vertical inverted hang, flare legs into wide straddle, and descend slowly through horizontal front-lever lock.'
  },
  {
    id: 'back_466',
    name: 'Half-Lay Front Lever Dynamic Press-Outs',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 5 Reps • 150s Rest. From top chin-over-bar tuck, push straight arms outward into rigid horizontal half-lay lever, pause 1s, and pull back.'
  },
  {
    id: 'back_467',
    name: 'One-Arm Chin-Up Two-Finger Assisted Pull',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 3 Reps/Side • 180s Rest. Primary hand supinated on bar, off-hand hooks only two fingertips on wrist or bar; pull chin cleanly above bar.'
  },
  {
    id: 'back_468',
    name: 'One-Arm Neutral Bar Dead-Hang Scapular Shrug',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Lower Trapezius, Latissimus Dorsi, Teres Major | Params: 4 Sets × 6 Reps/Side • 120s Rest. Hang from single hand on parallel bar with locked elbow; depress scapula powerfully 10cm downward and hold 2s.'
  },
  {
    id: 'back_469',
    name: 'Straddle Back Lever Pull-to-Inverted',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Erector Spinae | Params: 4 Sets × 4 Reps • 150s Rest. From rigid horizontal straddle back lever on rings, pull straight-armed smoothly upward back to inverted ring hang.'
  },
  {
    id: 'back_470',
    name: 'Skin-the-Cat Full Straddle Ring Rotation',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 3 Sets × 4 Reps • 150s Rest. Keeping knees straight in wide straddle, pull legs overhead through vertical inverted hang into deep German hang and return.'
  },
  {
    id: 'back_471',
    name: 'Vertical-Pole Full-Body Human Flag Negative',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Erector Spinae, Lower Trapezius | Params: 4 Sets × 3 Reps/Side (5s Negative) • 180s Rest. Kick feet together into 45-degree above-horizontal pole flag; lower straight body slowly through parallel horizon.'
  },
  {
    id: 'back_472',
    name: 'Weighted Backpack 15kg Sternum Chin-Up',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Rhomboids, Lower Trapezius | Params: 4 Sets × 6 Reps (15kg Pack) • 150s Rest. Wearing snug 15kg pack, arch thoracic spine smoothly on supinated bar to drive lower sternum to touch bar.'
  },
  {
    id: 'back_473',
    name: 'Weighted Backpack 20kg Narrow Neutral Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 5 Reps (20kg Pack) • 150s Rest. Close parallel neutral handles with 20kg pack; pull cleanly from full dead-hang stretch to upper clavicle lock.'
  },
  {
    id: 'back_474',
    name: 'Heavy Backpack 15kg Single-Leg Front Lever Hold',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 5 Sets × 6s Hold (15kg Pack) • 150s Rest. Loaded with 15kg torso pack, extend one leg straight and tuck opposite knee tight in rigid horizontal front lever.'
  },
  {
    id: 'back_475',
    name: 'Heavy Backpack 25kg Single-Arm Suitcase Deadlift',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Quadratus Lumborum, Upper Trapezius | Params: 4 Sets × 8 Reps/Side (25kg Pack) • 120s Rest. Lift heavy 25kg off-center pack beside calf cleanly to upright lockout while resisting lateral spine tilt.'
  },
  {
    id: 'back_476',
    name: 'Heavy Band-Resisted Single-Arm Ring Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Middle Trapezius | Params: 4 Sets × 8 Reps/Side • 120s Rest. Loop heavy band beneath anchor and across working shoulder during elevated-feet single-arm ring inverted rows.'
  },
  {
    id: 'back_477',
    name: 'Heavy Stacked-Band Neutral Lat Pulldown',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 10 Reps • 120s Rest. Tall kneeling beneath multiple stacked high-tension bands; pull neutral V-handles smoothly to chest with 2s peak pause.'
  },
  {
    id: 'back_478',
    name: 'Barbell Heavy Reeves-Grip Upright Row-Shrug',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Upper & Middle Trapezius, Rhomboids | Params: 4 Sets × 8 Reps • 120s Rest. Grasp outer plate rims or Olympic collar ends cleanly; shrug powerfully upward and slightly back holding 2s peak trap squeeze.'
  },
  {
    id: 'back_479',
    name: 'Barbell Heavy Jefferson Block Pull',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Upper Trapezius, Latissimus Dorsi | Params: 4 Sets × 5 Reps/Side • 150s Rest. Elevate heavy Olympic barbell on knee-height blocks in asymmetric straddle stance; drive violently to anti-rotational lockout.'
  },
  {
    id: 'back_480',
    name: 'Barbell Heavy Chest-Supported T-Bar Seal Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Middle Trapezius | Params: 4 Sets × 8 Reps • 120s Rest. Sternum supported across raised flat bench over T-bar setup; pull heavy loaded sleeve from dead stop cleanly to bench underside.'
  },
  {
    id: 'back_481',
    name: 'Barbell Snatch-Grip Clean Pull From Floor',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Upper & Middle Trapezius, Erector Spinae, Rhomboids | Params: 4 Sets × 4 Reps • 150s Rest. Floor start with wide collar-to-collar snatch grip; sweep bar close to hips, triple-extend ankles/knees/hips, and shrug explosively.'
  },
  {
    id: 'back_482',
    name: 'Cable Heavy Single-Arm Lat-Focus Pulldown',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 4 Sets × 8 Reps/Side • 105s Rest. Seated oblique beneath single heavy high pulley; brace free hand on pad and drive working elbow straight into ipsilateral hip crest.'
  },
  {
    id: 'back_483',
    name: 'Cable Heavy Dual-Stack Seated Low Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids, Latissimus Dorsi | Params: 4 Sets × 8 Reps • 120s Rest. Seated centered between twin low-pulley stacks with independent D-handles; pull elbows back past torso into peak 1s pinch.'
  },
  {
    id: 'back_484',
    name: 'Machine Heavy Plate-Loaded Diverging Low Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Middle Trapezius | Params: 4 Sets × 8 Reps • 120s Rest. Braced against chest pad on plate-loaded diverging low-row unit; drive heavy levers downward-backward along lower lat line.'
  },
  {
    id: 'back_485',
    name: 'EZ-Bar Heavy Supinated Seal Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Middle Trapezius | Params: 4 Sets × 8 Reps • 120s Rest. Prone on elevated seal-row bench with heavy EZ-bar grasped supinated on inner cambers; pull cleanly to lower abdominal pause.'
  },
  // ============================================================================
  // ELITE TIER (15 Exercises: 11 Home / 4 Gym) | Strict 1.5 Protocol | EMG: 9.3 - 10.0
  // ============================================================================
  {
    id: 'back_486',
    name: 'Weighted 15kg Straddle Front Lever Row 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 3 Reps (15kg Pack, Strict 1.5 Protocol) • 210s Rest. Rigid straddle front lever with 15kg load: row hips to bar, extend halfway, re-pull full bar touch, and extend.'
  },
  {
    id: 'back_487',
    name: 'Full Straight-Body Front Lever Touch-to-Bar 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 3 Reps (Strict 1.5 Protocol) • 210s Rest. Full straight-body front lever with locked elbows: pull shins to bar, lower halfway to horizontal, re-pull bar touch, and lower.'
  },
  {
    id: 'back_488',
    name: 'True One-Arm Pronated Bar Pull-Up 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 5 Sets × 2 Reps/Side (Strict 1.5 Protocol) • 240s Rest. Fixed straight bar with overhand pronated grip: pull chin above bar, lower halfway to 90 degrees, re-pull top lock, and descend.'
  },
  {
    id: 'back_489',
    name: 'Weighted 12kg Ring Iron Cross Pull-Out 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 3 Reps (12kg Pack, Strict 1.5 Protocol) • 210s Rest. With 12kg pack from 90-degree iron cross, pull straight-armed to support, lower halfway into cross, re-press support, and hold.'
  },
  {
    id: 'back_490',
    name: 'Full Straight-Body Maltese-to-Support Ring Pull 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 2 Reps (Strict 1.5 Protocol) • 240s Rest. From horizontal ring Maltese swallow hover, pull straight arms to support scale, drop halfway into Maltese, re-press, and stabilize.'
  },
  {
    id: 'back_491',
    name: 'Weighted 25kg Ring False-Grip L-Sit Pull-Up 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 3 Reps (25kg Pack, Strict 1.5 Protocol) • 180s Rest. 25kg pack in 90-degree L-sit on false-grip rings: pull chest above hands, lower halfway, re-pull to rings, and extend.'
  },
  {
    id: 'back_492',
    name: 'Weighted 20kg One-Arm Band-Minimal Chin-Up 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 3 Reps/Side (20kg Pack, Strict 1.5 Protocol) • 210s Rest. Wearing 20kg pack with light pinky counter-band: pull top chin lock, drop halfway, re-pull to bar, and descend.'
  },
  {
    id: 'back_493',
    name: 'Weighted 10kg Straddle Human Flag Hold-Pulse 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Erector Spinae, Lower Trapezius | Params: 4 Sets × 3 Reps/Side (10kg Load, Strict 1.5 Protocol) • 180s Rest. Wearing 10kg load in straddle pole flag: pull above horizontal, drop halfway to 45 degrees, re-raise horizontal, and lower.'
  },
  {
    id: 'back_494',
    name: 'Heavy 30kg Backpack Wide-Pronated Sternum Pull-Up 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Rhomboids, Middle Trapezius | Params: 4 Sets × 4 Reps (30kg Pack, Strict 1.5 Protocol) • 180s Rest. Wide pronated bar pull wearing 30kg pack: arch sternum to touch bar, descend halfway, re-pull sternum touch, and lower.'
  },
  {
    id: 'back_495',
    name: 'Weighted 20kg Ring Archer Muscle-Up Transition 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 3 Reps/Side (20kg Pack, Strict 1.5 Protocol) • 210s Rest. With 20kg pack pull asymmetrically over one ring while extending off-arm, drop halfway into top pull, re-transition, and descend.'
  },
  {
    id: 'back_496',
    name: 'Heavy 25kg Backpack Dragon Flag Straight-Body Pull 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Erector Spinae, Teres Major | Params: 4 Sets × 4 Reps (25kg Load, Strict 1.5 Protocol) • 180s Rest. Anchored gripping behind head on bench with 25kg torso load: lower rigid body to horizontal hover, raise halfway, re-lower, and pull upright.'
  },
  {
    id: 'back_497',
    name: 'Power Rack 75kg Belt-Loaded Chin-Up 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 3 Reps (75kg Dip Belt, Strict 1.5 Protocol) • 210s Rest. Pull supinated chin cleanly over bar under massive 75kg belt load, lower halfway, re-pull top lock-off, and extend.'
  },
  {
    id: 'back_498',
    name: 'Supramaximal Barbell Jefferson Deadlift 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Upper Trapezius, Latissimus Dorsi | Params: 4 Sets × 3 Reps/Side (Strict 1.5 Protocol) • 210s Rest. Asymmetric straddle pull off floor to upright lockout, lower halfway below knee against rotational shear, re-lock tall, and return.'
  },
  {
    id: 'back_499',
    name: 'Supramaximal Reeves-Grip Barbell Rack Pull 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Upper & Middle Trapezius, Erector Spinae, Rhomboids | Params: 4 Sets × 3 Reps (Strict 1.5 Protocol) • 180s Rest. Wide plate-rim barbell pull from knee pins to full shoulder-depressed lockout, lower halfway, re-shrug tall, and rack.'
  },
  {
    id: 'back_500',
    name: 'Max-Stack Dual-Cable Kneeling Lat Pulldown 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 4 Reps (Max Twin Stack, Strict 1.5 Protocol) • 150s Rest. Kneeling centered beneath twin max-stack high pulleys: drive elbows down to iliac crest, release halfway, re-pinch 1s, and extend.'
  },
  // ============================================================================
  // BATCH 6 (back_501 - back_600)
  // BEGINNER TIER (22 Exercises: 16 Home / 6 Gym) | EMG Scores: 4.0 - 6.0
  // ============================================================================
  {
    id: 'back_501',
    name: 'Wall-Facing Foam-Roller Scapular Upward Glide',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.8,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Lower Trapezius, Serratus Anterior | Params: 3 Sets × 12 Reps • 45s Rest. Roll a foam roller vertically up wall with ulnar forearm borders per Ludewig/Hardwick scapular upward-rotation force-couple mechanics while silencing upper traps.'
  },
  {
    id: 'back_502',
    name: 'Standing Overhead Empty-Hand Trap Shrug',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.5,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Lower & Upper Trapezius, Serratus Anterior | Params: 3 Sets × 12 Reps • 45s Rest. Elevate unloaded arms to 160-degree overhead scaption; gently shrug and upwardly rotate scapulae smoothly per Ellenbecker overhead trap ratio cues.'
  },
  {
    id: 'back_503',
    name: 'Prone Chin-Tucked Scapular Posterior-Tilt Hold',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.6,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Lower Trapezius, Rhomboids, Middle Trapezius | Params: 3 Sets × 10 Reps (4s Hold) • 45s Rest. Prone with chin tucked over folded towel, press lower shoulder blades flat against ribcage without lumbar hyperextension.'
  },
  {
    id: 'back_504',
    name: 'Side-Lying Scapular Retraction-Protraction Glide',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.3,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Rhomboids, Middle Trapezius | Params: 3 Sets × 12 Reps/Side • 45s Rest. Lying on side with knees bent and top hand resting at hip, slowly glide top shoulder blade backward toward spine per Castelein deep-retractor protocol.'
  },
  {
    id: 'back_505',
    name: 'Seated Forearm-Crossed Thoracic Extension',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.1,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Thoracic Erector Spinae, Rhomboids | Params: 2 Sets × 12 Reps • 30s Rest. Seated tall with arms hugged across chest, mobilize upper thoracic spine smoothly into gentle extension while keeping lumbar ribs stacked.'
  },
  {
    id: 'back_506',
    name: 'Standing Scaption Thumb-Up 90-Degree Hold',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.4,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Lower & Middle Trapezius, Serratus Anterior | Params: 3 Sets × 20s Hold • 45s Rest. Raise straight arms 30 degrees forward of frontal plane to shoulder height with thumbs up, depressing shoulder blades away from ears.'
  },
  {
    id: 'back_507',
    name: 'Prone Alternating Arm-Lift Swimmer Tap',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Lower Trapezius, Thoracic Erector Spinae | Params: 3 Sets × 12 Reps/Side • 45s Rest. Prone on floor with forehead resting on mat, alternate raising one straight arm at 140 degrees upward with controlled 2s lower-trap pause.'
  },
  {
    id: 'back_508',
    name: 'Quadruped Opposite-Foot-Planted Bird-Dog Hold',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Erector Spinae, Middle Trapezius, Rhomboids | Params: 3 Sets × 15s Hold/Side • 45s Rest. In quadruped with back toe lightly grounded for balance, reach opposite arm straight forward in thumb-up lower-trap brace.'
  },
  {
    id: 'back_509',
    name: 'Banded PNF D2 Flexion Diagonal Raise',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.7,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Lower & Middle Trapezius, Serratus Anterior | Params: 3 Sets × 12 Reps/Side • 60s Rest. Anchor light band beneath opposite foot; sweep hand across hip diagonally upward into overhead external rotation per PNF D2 EMG.'
  },
  {
    id: 'back_510',
    name: 'Banded PNF D2 Extension Diagonal Pull',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.6,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Rhomboids, Lower Trapezius | Params: 3 Sets × 12 Reps/Side • 60s Rest. Starting overhead holding high-anchored light band, sweep straight arm diagonally down across torso into opposite hip pocket.'
  },
  {
    id: 'back_511',
    name: 'Banded Standing Wall-Slide Resistance Glide',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.5,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Lower & Middle Trapezius, Teres Minor, Serratus Anterior | Params: 3 Sets × 12 Reps • 45s Rest. Loop light mini-band around wrists facing wall; press forearms outward slightly while gliding smoothly upward into Y extension.'
  },
  {
    id: 'back_512',
    name: 'Banded Half-Kneeling High-to-Low Bilateral Pull',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 3 Sets × 12 Reps • 60s Rest. Half-kneeling facing high door anchor with tall upright trunk; pull twin light handles smoothly downward to outer ribs.'
  },
  {
    id: 'back_513',
    name: 'TRX-Style 60-Degree High-Incline Suspension Row',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Rhomboids, Middle Trapezius, Latissimus Dorsi | Params: 3 Sets × 12 Reps • 60s Rest. Lean back at steep 60-degree upright inclination holding suspension straps; pull sternum cleanly to thumbs with zero low-back sag.'
  },
  {
    id: 'back_514',
    name: 'Standing Single-Strap Backpack Front-Shrug Hold',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Upper & Middle Trapezius, Rhomboids | Params: 3 Sets × 25s Hold • 60s Rest. Hold an 8kg pack in front of pelvis with retracted shoulder blades and gentle 10-degree upward scapular elevation brace.'
  },
  {
    id: 'back_515',
    name: 'Half-Kneeling Light Backpack Row to Hip',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids | Params: 3 Sets × 12 Reps/Side • 60s Rest. Rest lead forearm gently on front thigh in half-kneeling stance; row light 8kg pack cleanly backward toward hip pocket.'
  },
  {
    id: 'back_516',
    name: 'Seated Straddle Light Backpack Forward Hinge',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Middle Trapezius, Rhomboids | Params: 3 Sets × 12 Reps • 60s Rest. Seated wide on bench hugging light 8kg backpack against chest; hinge forward 35 degrees keeping thoracic spine tall and stand.'
  },
  {
    id: 'back_517',
    name: 'Cable High-Pulley Mind-Muscle Cue Lat Pulldown',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 6.0,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 3 Sets × 12 Reps (30-40% 1RM) • 60s Rest. Initiate every rep with deliberate scapular depression and mental focus on lats over biceps per Snyder & Leech (2009) +17.6% EMG findings.'
  },
  {
    id: 'back_518',
    name: 'Cable Seated Wide-Rope Mid-Back Row',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.9,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids, Latissimus Dorsi | Params: 3 Sets × 12 Reps • 60s Rest. Seated upright facing chest-height pulley with long rope; pull rope ends wide past ribs while keeping elbows at 60 degrees.'
  },
  {
    id: 'back_519',
    name: 'Machine Seated Leverage Unilateral High-Row',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 6.0,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 3 Sets × 12 Reps/Side • 60s Rest. Brace chest pad with non-working palm; draw single high-row lever smoothly down to rib height under 3s eccentric control.'
  },
  {
    id: 'back_520',
    name: 'Machine Seated Back-Extension Light Tempo',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.6,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Erector Spinae | Params: 3 Sets × 12 Reps (3s Eccentric) • 60s Rest. Pelvis buckled snugly against selectorized lumbar pad; press upper pad smoothly backward to neutral upright posture without hyperextending.'
  },
  {
    id: 'back_521',
    name: 'Barbell Light Romanian Knee-Stop Hinge',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Middle Trapezius, Latissimus Dorsi | Params: 3 Sets × 10 Reps • 60s Rest. Using unloaded or light 25kg Olympic bar with lats packed tight, hinge hips back until bar glides cleanly to top of patella and rise.'
  },
  {
    id: 'back_522',
    name: 'EZ-Bar Standing Light Upright Mid-Trap Shrug',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.5,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Upper & Middle Trapezius | Params: 3 Sets × 15 Reps • 60s Rest. Hold light EZ-bar on outer downward angles; elevate and retract shoulders slightly backward with strict 2s top squeeze.'
  },
  // ============================================================================
  // INTERMEDIATE TIER (38 Exercises: 26 Home / 12 Gym) | EMG Scores: 6.1 - 8.0
  // ============================================================================
  {
    id: 'back_523',
    name: 'Medium-Width Pronated Anterior Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Lower Trapezius, Teres Major | Params: 4 Sets × 8 Reps • 120s Rest. Grip bar at 1.5x biacromial distance pronated per Lusk (2010) and Andersen (2014) optimal force-EMG profile; pull clavicle to bar.'
  },
  {
    id: 'back_524',
    name: 'Eccentric-Bottom 3s Pause Pronated Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 3 Sets × 6 Reps (3s Dead-Hang Pause) • 120s Rest. Lower to full overhead dead-hang stretch, pause 3s in active scapular depression to erase momentum, then pull cleanly.'
  },
  {
    id: 'back_525',
    name: 'Wide-Neutral Parallel-Handle Sternum Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 7 Reps • 120s Rest. Grasp wide parallel handles with arched thoracic posture; pull sternum up between neutral grips with controlled 3s descent.'
  },
  {
    id: 'back_526',
    name: 'False-Grip Supinated Ring Chin-Up',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Rhomboids, Lower Trapezius | Params: 4 Sets × 7 Reps • 120s Rest. Lock wrists over supinated gymnastics rings in deep false grip; pull chest smoothly upward to touch wrists with zero kip.'
  },
  {
    id: 'back_527',
    name: 'TRX-Style 30-Degree Low-Angle Suspension Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Middle Trapezius, Rhomboids | Params: 4 Sets × 10 Reps • 90s Rest. Walk feet forward to low 30-degree body inclination per suspension-angle load mechanics; row chest between straps with rigid core.'
  },
  {
    id: 'back_528',
    name: 'Ring Horizontal Pronated-to-Neutral Inverted Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Rhomboids, Middle Trapezius, Latissimus Dorsi | Params: 3 Sets × 10 Reps • 90s Rest. Begin suspended row with pronated palms, then smoothly rotate thumbs upward to neutral as chest clears ring line.'
  },
  {
    id: 'back_529',
    name: 'Elevated-Feet Ring Wide-T Inverted Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids, Teres Minor | Params: 3 Sets × 10 Reps • 90s Rest. Heels propped on bench beneath rings; flare arms wide at 80-90 degrees into crisp horizontal T retraction with 1s top hold.'
  },
  {
    id: 'back_530',
    name: 'Bar Inverted Hang Tuck Pull-to-Vertical',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 3 Sets × 6 Reps • 120s Rest. From dead hang tuck knees tight to chest and pull smoothly through vertical upside-down hang pause using pure lat drive.'
  },
  {
    id: 'back_531',
    name: 'Dead-Hang Active-to-Passive Scapular Shrug',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Lower Trapezius, Latissimus Dorsi | Params: 3 Sets × 10 Reps (3s Eccentric) • 90s Rest. Pull body up purely via scapular depression, hold 2s peak, then lower through slow 3s eccentric into passive lat stretch.'
  },
  {
    id: 'back_532',
    name: 'Ring Straight-Arm Inverted Pelican Curl Prep',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 3 Sets × 6 Reps • 120s Rest. Suspended in straight-arm diagonal hang on rings, open chest smoothly backward into controlled shoulder extension then pull upright.'
  },
  {
    id: 'back_533',
    name: 'Prone Thoracic Cobra-to-Y Overhead Reach',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Lower & Middle Trapezius, Erector Spinae | Params: 3 Sets × 10 Reps • 60s Rest. Hold lifted prone chest off floor, squeeze elbows into retracted W, then press smoothly overhead into 135-deg Y.'
  },
  {
    id: 'back_534',
    name: 'Prone Floor Isometric Superman 45-Second Hold',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Erector Spinae, Lower Trapezius, Glutes | Params: 3 Sets × 45s Hold • 75s Rest. Elevate chest and straight thighs symmetrically off mat for prolonged 45s lumbar/thoracic extensor endurance challenge.'
  },
  {
    id: 'back_535',
    name: 'Quadruped Isometric Bird-Dog McGill 10s Sweep',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Erector Spinae, Middle Trapezius | Params: 3 Sets × 6 Reps/Side (10s Braced Hold) • 60s Rest. Hold rigid 10s contralateral extension, sweep elbow/knee under torso without touching floor per McGill protocol, and re-extend.'
  },
  {
    id: 'back_536',
    name: 'Supine Floor Reverse-Elbow Bridge Press',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Rhomboids, Middle Trapezius, Thoracic Erectors | Params: 3 Sets × 12 Reps (2s Hold) • 60s Rest. Supine with elbows bent 90 degrees against floor and knees flexed; drive elbows down hard to lift upper back cleanly off mat.'
  },
  {
    id: 'back_537',
    name: 'Banded Standing High-Anchor Pronated Lat Pulldown',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 4 Sets × 12 Reps • 75s Rest. Standing slight hip hinge facing high band anchor; pull pronated bar-grip attachment to upper chest per Lusk (2010) pronated EMG advantage.'
  },
  {
    id: 'back_538',
    name: 'Banded PNF D2 Heavy Resistance Flexion',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Lower & Middle Trapezius, Serratus Anterior | Params: 3 Sets × 12 Reps/Side • 75s Rest. Foot-anchored medium-heavy band swept across body diagonally overhead into 135-deg external rotation to load MT/LT upward rotation.'
  },
  {
    id: 'back_539',
    name: 'Banded Seated Wide-Pronated Mid-Back Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids, Teres Minor | Params: 4 Sets × 12 Reps • 75s Rest. Seated long-leg with heavy foot-anchored band; pull wide overhand grips to upper sternum with elbows flared 60 degrees.'
  },
  {
    id: 'back_540',
    name: 'Banded Standing Single-Arm Isometric-Hold Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 3 Sets × 10 Reps/Side • 90s Rest. Keep one band handle pinned isometrically at ribs while executing 10 crisp heavy single-arm rows with opposite side.'
  },
  {
    id: 'back_541',
    name: 'Banded Hinged Straight-Arm Lat Sweep',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 3 Sets × 15 Reps • 75s Rest. Hinged 45 degrees facing high band anchor; sweep straight arms forcefully backward past hips into 1s locked lat extension.'
  },
  {
    id: 'back_542',
    name: 'Banded Prone Thoracic Extension Over Ottoman',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Middle Trapezius | Params: 3 Sets × 12 Reps • 75s Rest. Belly supported over sturdy ottoman with heavy band anchored under feet and looped across shoulders; extend spine smoothly.'
  },
  {
    id: 'back_543',
    name: 'Backpack Heavy Trap-Bar-Mimic Twin-Suitcase Deadlift',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Upper & Middle Trapezius | Params: 4 Sets × 10 Reps • 90s Rest. Lift twin 20kg loaded packs positioned at outer ankles like hex-bar neutral handles per Camara upright hinge biomechanics.'
  },
  {
    id: 'back_544',
    name: 'Backpack Snatch-Grip Wide-Handle Romanian Deadlift',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Rhomboids, Upper Trapezius | Params: 4 Sets × 10 Reps • 90s Rest. Thread wide dowel/towel handle through 20kg pack for wide snatch grip; hinge slowly for 3s keeping scapulae retracted.'
  },
  {
    id: 'back_545',
    name: 'Backpack Split-Stance Single-Arm Landmine-Mimic Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 3 Sets × 10 Reps/Side • 90s Rest. Split stance over 20kg pack; brace non-working forearm on front knee and drive weighted pack along slight arc into hip.'
  },
  {
    id: 'back_546',
    name: 'Backpack Seated Isometric Bent-Over Row Hold',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Rhomboids, Middle Trapezius, Latissimus Dorsi | Params: 4 Sets × 20s Hold • 90s Rest. Seated at bench edge hinged over thighs; pull 20kg pack tight to sternum and sustain pure isometric scapular pinch.'
  },
  {
    id: 'back_547',
    name: 'Backpack Chest-Supported Two-Arm Incline Shrug',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids | Params: 3 Sets × 15 Reps • 75s Rest. Chest pinned on 45-degree incline bench holding twin 18kg packs; elevate and pinch scapulae directly backward with locked elbows.'
  },
  {
    id: 'back_548',
    name: 'Backpack Deficit Tempo 4s Romanian Deadlift',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Latissimus Dorsi, Middle Trapezius | Params: 4 Sets × 8 Reps (4s Eccentric) • 90s Rest. Stand on 5cm stable blocks holding 22kg pack; lower along shins for slow 4s eccentric below ankle depth.'
  },
  {
    id: 'back_549',
    name: 'Barbell Hex-Bar Neutral-Grip Romanian Deadlift',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Upper & Middle Trapezius | Params: 4 Sets × 8 Reps • 120s Rest. Stand inside trap bar holding neutral handles; execute pure hip hinge without touching floor to maximize continuous spinal tension.'
  },
  {
    id: 'back_550',
    name: 'Barbell Clean-Grip Deficit Pull From 5cm Blocks',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 8.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Upper Trapezius, Latissimus Dorsi | Params: 4 Sets × 5 Reps • 150s Rest. Stand on 5cm plates with shoulder-width clean grip; drive knees back and accelerate explosively into tall shoulder-shrug lockout.'
  },
  {
    id: 'back_551',
    name: 'Barbell Snatch-Grip Isometric Mid-Thigh Pull',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Upper & Middle Trapezius, Erector Spinae, Rhomboids | Params: 4 Sets × 5s Maximal Pull • 150s Rest. Wide collar-to-collar snatch grip beneath mid-thigh pins; pull explosively upward against immovable pins per Suchomel RFD.'
  },
  {
    id: 'back_552',
    name: 'Barbell Thoracic-Rounded-Free Seated Good Morning',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Middle Trapezius, Rhomboids | Params: 4 Sets × 8 Reps • 120s Rest. Seated straddling flat bench with Olympic barbell across upper traps; hinge deeply forward keeping proud upright sternum.'
  },
  {
    id: 'back_553',
    name: 'Cable Seated Pronated Medium-Grip Pulldown',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 10 Reps • 90s Rest. 1.5x biacromial pronated bar pulled cleanly to upper chest per Andersen (2014) optimal strength and lat EMG ratio.'
  },
  {
    id: 'back_554',
    name: 'Cable Half-Kneeling Single-Arm Neutral Low Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 3 Sets × 12 Reps/Side • 75s Rest. Half-kneeling facing low pulley stack; row neutral D-handle into lower ribcage while resisting rotational trunk twist.'
  },
  {
    id: 'back_555',
    name: 'Cable Standing Bent-Over Straight-Bar Pullover',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major | Params: 3 Sets × 12 Reps • 75s Rest. Hinged 60 degrees with straight bar on high pulley; sweep stiff arms down in long arc to thighs while keeping lats engaged.'
  },
  {
    id: 'back_556',
    name: 'Cable Seated Wide-Bar Behind-Neck Scapular Pulldown',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Lower & Middle Trapezius, Rhomboids, Latissimus Dorsi | Params: 3 Sets × 10 Reps • 90s Rest. Controlled moderate load pulled vertically behind ears to upper occiput with upright head posture to target scapular retractors.'
  },
  {
    id: 'back_557',
    name: 'EZ-Bar Bent-Over Supinated Close-Grip Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 4 Sets × 10 Reps • 90s Rest. Hinged 45 degrees grasping close inner EZ-bar cambers supinated; drive elbows upward past torso into lower sternum.'
  },
  {
    id: 'back_558',
    name: 'EZ-Bar Cable-Stack High-Pulley Close Pulldown',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 10 Reps • 90s Rest. Clip EZ-bar to overhead pulley using close pronated inner angles; depress scapulae and drive elbows smoothly toward pelvis.'
  },
  {
    id: 'back_559',
    name: 'Machine Plate-Loaded Supinated High-Row',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Lower Trapezius, Rhomboids | Params: 4 Sets × 10 Reps • 90s Rest. Seated facing plate-loaded high-row stack with underhand palms; pull heavy levers cleanly down to lower pectorals.'
  },
  {
    id: 'back_560',
    name: 'Machine Selectorized Seated Mid-Back Retraction',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids, Latissimus Dorsi | Params: 4 Sets × 12 Reps • 75s Rest. Sternum braced against pad using wide horizontal handles; pull elbows smoothly backward with strict 2s scapular squeeze.'
  },
  // ============================================================================
  // ADVANCED TIER (25 Exercises: 17 Home / 8 Gym) | EMG Scores: 8.1 - 9.2
  // ============================================================================
  {
    id: 'back_561',
    name: 'Strict Ring Bulgarian Pull-Up-to-False-Grip Hold',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Rhomboids, Middle Trapezius | Params: 4 Sets × 5 Reps (2s Top Hold) • 150s Rest. Wide Bulgarian pull-up on rings with deep false grip; freeze 2s at top chest-line wide hold before slow descent.'
  },
  {
    id: 'back_562',
    name: 'Weighted Backpack 10kg Strict Bar Muscle-Up',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 3 Reps (10kg Pack) • 180s Rest. Kip-free pull over straight bar wearing snug 10kg torso pack; pull explosively to sternum, transition, and press out.'
  },
  {
    id: 'back_563',
    name: 'Single-Arm Pronated Pull-Up Band-Counterweight',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 4 Reps/Side • 150s Rest. Working hand pronated on fixed bar with light counterweight band held in opposite hand; pull chin above bar without swing.'
  },
  {
    id: 'back_564',
    name: 'One-Arm 150-Degree Bottom Lock-Off Hold',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Lower Trapezius, Latissimus Dorsi, Teres Major | Params: 4 Sets × 8s Hold/Side • 150s Rest. Hang unilaterally holding slight 30-degree elbow bend just above dead hang while fiercely depressing scapula.'
  },
  {
    id: 'back_565',
    name: 'Straddle Front Lever Pull-Up Touch-to-Shins',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 4 Reps • 150s Rest. From straddle front lever dead-hang, pull violently with depressed scapulae until shins tap bar, pause, and return.'
  },
  {
    id: 'back_566',
    name: 'Half-Lay Front Lever Row-to-Inverted',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Middle Trapezius | Params: 4 Sets × 5 Reps • 150s Rest. Holding thighs extended and shins tucked 90 degrees horizontal, pull torso cleanly upward to inverted bar touch.'
  },
  {
    id: 'back_567',
    name: 'Full Straight-Body Front Lever Isometric 5s Hold',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 5 Sets × 5s Hold • 180s Rest. Body completely straight with ankles squeezed together parallel to floor; drive bar straight down with locked elbows.'
  },
  {
    id: 'back_568',
    name: 'One-Arm Ring Inverted Row Feet-Elevated',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 4 Sets × 6 Reps/Side • 120s Rest. Heels propped on bench, pull single gymnastics ring cleanly to lower chest while preventing pelvic rotation.'
  },
  {
    id: 'back_569',
    name: 'Back Lever Full-Body Slow 5s Eccentric Negative',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Erector Spinae | Params: 4 Sets × 3 Reps (5s Negative) • 180s Rest. From vertical inverted ring hang, extend legs together straight and lower slowly through rigid horizontal back lever.'
  },
  {
    id: 'back_570',
    name: 'Ring Iron Cross Dynamic 45-Deg Pulses',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 5 Reps • 150s Rest. With heavy assistance band under knees, lower straight-arm from support to 45-degree cross angle and adduct strongly back up.'
  },
  {
    id: 'back_571',
    name: 'Vertical-Pole Single-Leg Human Flag Hold',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Erector Spinae, Lower Trapezius | Params: 4 Sets × 6s Hold/Side • 150s Rest. Lateral grip on vertical pole with bottom leg tucked and top leg extended straight horizontally at 90 degrees.'
  },
  {
    id: 'back_572',
    name: 'Weighted Backpack 20kg Wide-Grip Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 5 Reps (20kg Pack) • 150s Rest. 1.5x biacromial pronated grip wearing snug 20kg pack; pull upper chest cleanly to bar under controlled 3s lowering.'
  },
  {
    id: 'back_573',
    name: 'Weighted Backpack 18kg Archer Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 4 Reps/Side (18kg Pack) • 150s Rest. Wearing 18kg pack on wide bar, pull chest toward working hand while locking assisting straight arm out laterally.'
  },
  {
    id: 'back_574',
    name: 'Heavy Backpack 25kg Chest-Elevated Helms Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Middle Trapezius | Params: 4 Sets × 8 Reps (25kg Load) • 120s Rest. Chest pressed on 45-degree incline bench; row heavy 25kg twin packs simultaneously into strict 1s scapular retraction.'
  },
  {
    id: 'back_575',
    name: 'Heavy Backpack 25kg Snatch-Grip Deficit Deadlift',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Upper & Middle Trapezius, Rhomboids | Params: 4 Sets × 8 Reps (25kg Pack) • 120s Rest. Stand on 5cm riser blocks using wide snatch strap grip; pull heavy 25kg load smoothly to tall locked posture.'
  },
  {
    id: 'back_576',
    name: 'Heavy Band-Resisted Inverted Row Feet-Elevated',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Rhomboids, Middle Trapezius, Latissimus Dorsi | Params: 4 Sets × 8 Reps • 120s Rest. Drape heavy band over sternum anchored beneath bench/floor with heels elevated; fight ascending band tension at top chest touch.'
  },
  {
    id: 'back_577',
    name: 'Dual Heavy Band Standing Unilateral Cross-Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 4 Sets × 10 Reps/Side • 105s Rest. Anchor heavy stacked band high-across midline; step back in staggered hinge and pull forcefully into ipsilateral hip pocket.'
  },
  {
    id: 'back_578',
    name: 'Barbell Heavy Jump Shrug Ballistic Pull',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Upper & Middle Trapezius, Erector Spinae | Params: 4 Sets × 5 Reps • 150s Rest. From mid-thigh power position, triple-extend hips and shrug violently into slight hop per Suchomel ballistic RFD EMG findings.'
  },
  {
    id: 'back_579',
    name: 'Barbell Heavy Pin-Below-Knee Snatch Pull',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Upper & Middle Trapezius, Erector Spinae, Rhomboids | Params: 4 Sets × 4 Reps • 150s Rest. Wide snatch grip resting dead-stop on pins just below patella; sweep lats back and explode vertically into full shrug.'
  },
  {
    id: 'back_580',
    name: 'Barbell Heavy Landmine Twin-Arm T-Bar Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 4 Sets × 8 Reps • 120s Rest. Hook V-handle beneath plate-loaded Olympic barbell sleeve in landmine hinge; pull chest upright against heavy plate stack.'
  },
  {
    id: 'back_581',
    name: 'Barbell Heavy Pause Romanian Deadlift',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Middle Trapezius, Latissimus Dorsi | Params: 4 Sets × 6 Reps (2s Mid-Shin Pause) • 150s Rest. Lower heavy barbell smoothly to mid-shin, freeze 2s keeping lats packed tight, and drive hips cleanly through.'
  },
  {
    id: 'back_582',
    name: 'Cable Heavy Wide-Neutral MAG-Bar Pulldown',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 8 Reps • 120s Rest. Lock thighs firmly under pad with heavy stack and ergonomic wide-neutral MAG attachment; pull smoothly to clavicular pinch.'
  },
  {
    id: 'back_583',
    name: 'Cable Heavy Single-Arm Seated Anti-Twist Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 4 Sets × 8 Reps/Side • 105s Rest. Seated tall without torso rotation pulling heavy unilateral low-cable D-handle cleanly past hip with 1s isometric lock.'
  },
  {
    id: 'back_584',
    name: 'Machine Heavy Plate-Loaded Neutral High-Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Lower Trapezius, Rhomboids | Params: 4 Sets × 8 Reps • 120s Rest. Heavy converging plate-loaded high-row using parallel neutral handles; drive elbows smoothly downward to rib crease.'
  },
  {
    id: 'back_585',
    name: 'EZ-Bar Heavy Cheat-Free 45-Deg Pronated Row',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Rhomboids, Erector Spinae | Params: 4 Sets × 8 Reps • 120s Rest. Hinged strictly at 45 degrees with zero hip heave; pull heavy outer pronated EZ-bar grips to sternum pause.'
  },
  // ============================================================================
  // ELITE TIER (15 Exercises: 11 Home / 4 Gym) | Strict 1.5 Protocol | EMG: 9.3 - 10.0
  // ============================================================================
  {
    id: 'back_586',
    name: 'Weighted 20kg Full Front Lever Touch-to-Bar 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 2 Reps (20kg Load, Strict 1.5 Protocol) • 240s Rest. Straight-body front lever with 20kg pack: pull shins to bar, lower halfway to horizontal, re-pull bar touch, and extend.'
  },
  {
    id: 'back_587',
    name: 'Weighted 15kg Single-Leg Front Lever Row 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 3 Reps (15kg Pack, Strict 1.5 Protocol) • 210s Rest. Single-leg extended lever with 15kg load: row hips to bar, extend halfway, re-pull hip touch, and extend.'
  },
  {
    id: 'back_588',
    name: 'True One-Arm Rope-Hanging Pull-Up 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 5 Sets × 2 Reps/Side (Strict 1.5 Protocol) • 240s Rest. Hanging vertically from thick single rope with one hand: pull chin past fist, lower halfway to 90 deg, re-pull top, and descend.'
  },
  {
    id: 'back_589',
    name: 'Weighted 15kg Full Straight-Body Iron Cross Pull 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 2 Reps (15kg Load, Strict 1.5 Protocol) • 240s Rest. On gymnastics rings with 15kg pack: lower into 90-degree iron cross, pull halfway, re-lower to cross, and press to support.'
  },
  {
    id: 'back_590',
    name: 'Full Straight-Body Victorian Cross-to-Inverted Pull 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 2 Reps (Strict 1.5 Protocol) • 240s Rest. From horizontal ring Victorian cross level with rings, pull straight-arm upward to inverted hang, drop halfway, re-pull, and hold.'
  },
  {
    id: 'back_591',
    name: 'Weighted 25kg Strict Bar Muscle-Up-to-Chest-Pull 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 3 Reps (25kg Load, Strict 1.5 Protocol) • 210s Rest. 25kg pack on straight bar: strict muscle-up to lockout, drop halfway into chest-to-bar pull, re-press lockout, and descend.'
  },
  {
    id: 'back_592',
    name: 'Weighted 20kg One-Arm Towel-Counterweight Pull 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 3 Reps/Side (20kg Pack, Strict 1.5 Protocol) • 210s Rest. 20kg pack with single-finger towel touch: pull top chin lock, lower halfway, re-pull bar, and descend.'
  },
  {
    id: 'back_593',
    name: 'Full Inverted-to-Front Lever Slow Pull-Out 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Plane: Horizontal | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 3 Reps (Strict 1.5 Protocol) • 210s Rest. Lower straight body to horizontal front-lever hover, pull halfway toward 45 deg, re-lower horizontal, and pull back vertical.'
  },
  {
    id: 'back_594',
    name: 'Weighted 15kg Full Human Flag Pull-Raise 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Erector Spinae, Lower Trapezius | Params: 4 Sets × 3 Reps/Side (15kg Load, Strict 1.5 Protocol) • 210s Rest. 15kg torso load on vertical pole: raise straight body past horizontal, drop halfway to 45 deg, re-raise horizontal, and lower.'
  },
  {
    id: 'back_595',
    name: 'Heavy 35kg Backpack Neutral-Grip Pull-Up 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Rhomboids | Params: 4 Sets × 3 Reps (35kg Pack, Strict 1.5 Protocol) • 180s Rest. Wearing 35kg pack on parallel neutral bars: pull clavicles to handles, lower halfway, re-pull top lock, and extend.'
  },
  {
    id: 'back_596',
    name: 'Weighted 25kg Ring Bulgarian Wide Pull-Up 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Rhomboids, Middle Trapezius | Params: 4 Sets × 3 Reps (25kg Load, Strict 1.5 Protocol) • 210s Rest. 25kg pack pulling wide horizontal Bulgarian arc on rings: chest to ring line, drop halfway, re-pull top, and descend.'
  },
  {
    id: 'back_597',
    name: 'Power Rack 80kg Belt-Loaded Neutral Pull-Up 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Latissimus Dorsi, Teres Major, Lower Trapezius | Params: 4 Sets × 2 Reps (80kg Dip Belt, Strict 1.5 Protocol) • 240s Rest. Parallel neutral rack handles under immense 80kg belt load: pull chin over bar, lower halfway, re-pull top lock, and extend.'
  },
  {
    id: 'back_598',
    name: 'Supramaximal Barbell Snatch-Grip Block Pull 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Upper & Middle Trapezius, Erector Spinae, Rhomboids | Params: 4 Sets × 3 Reps (Strict 1.5 Protocol) • 210s Rest. Wide snatch grip on heavy knee blocks: pull to tall shoulder-shrug lockout, lower halfway, re-lock shrug, and rack.'
  },
  {
    id: 'back_599',
    name: 'Supramaximal Cambered-Bar Deficit Deadlift 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Plane: Vertical | Targets: Erector Spinae, Middle & Upper Trapezius, Latissimus Dorsi | Params: 4 Sets × 3 Reps (Strict 1.5 Protocol) • 210s Rest. Cambered bar standing on 5cm plates: pull to upright lockout, lower halfway below patella, re-lock tall, and return.'
  },
  {
    id: 'back_600',
    name: 'Max-Stack Dual-Cable Seated Chest-Row 1.5',
    muscleGroup: 'Back',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Plane: Horizontal | Targets: Middle Trapezius, Rhomboids, Latissimus Dorsi | Params: 4 Sets × 4 Reps (Max Twin Stack, Strict 1.5 Protocol) • 150s Rest. Twin max stacks on seated independent handles: drive elbows past ribs, release halfway, re-retract 1s squeeze, and extend.'
  }
];



