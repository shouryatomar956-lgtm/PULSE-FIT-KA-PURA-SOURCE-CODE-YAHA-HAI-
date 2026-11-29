import { ExerciseEntity } from './types';

export const ARM_EXERCISES: ExerciseEntity[] = [
  // ============================================================================
  // BEGINNER TIER — 22 EXERCISES (16 HOME, 6 GYM) | EMG SCORE: 4.0 – 6.0
  // Training age: 1–1.5 months | Wall/incline support & stable flexion/extension
  // ============================================================================
  {
    id: 'arm_001',
    name: 'Wall Triceps Pushaway',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.0,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Lateral, Long Head) | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Stand arm-length facing a wall with palms stacked narrow at eye level; bend elbows toward the wall without flaring and press cleanly back to lockout.'
  },
  {
    id: 'arm_002',
    name: 'Resistance Band Standing Biceps Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Long & Short Head) | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Stand centered on a light band with elbows pinned to the ribcage and palms supinated; flex smoothly to peak contraction with controlled eccentric descent.'
  },
  {
    id: 'arm_003',
    name: 'Resistance Band Hammer Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.5,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Brachialis, Biceps Brachii | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Anchor a band underfoot and grip with neutral palms facing inward; flex elbows cleanly while maintaining neutral wrist alignment (Marcolin et al. 2018 brachioradialis synergy).'
  },
  {
    id: 'arm_004',
    name: 'Incline Countertop Narrow Push-Up',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii, Anterior Deltoid | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 60s Rest. Place hands inside shoulder width on a sturdy counter or high bench; lower chest toward hands with elbows tucked at 15° and drive through the heels of the palms.'
  },
  {
    id: 'arm_005',
    name: 'Seated Band Reverse Wrist Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.1,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Forearm Extensors | Params: 3 Sets × 15 Reps • Tempo 2-1-2-0 • 45s Rest. Rest pronated forearms on thighs holding a light band anchored under feet; extend wrists upward smoothly without lifting the forearms off the legs.'
  },
  {
    id: 'arm_006',
    name: 'Seated Band Palmar Wrist Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.2,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Forearm Flexors, Pronator Teres | Params: 3 Sets × 15 Reps • Tempo 2-1-2-0 • 45s Rest. Rest supinated forearms across thighs gripping a light band under the shoes; curl wrists upward through full palmar flexion under steady control.'
  },
  {
    id: 'arm_007',
    name: 'Isometric Towel Forearm Supination Hold',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.1,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Supinator, Biceps Brachii | Params: 3 Sets × 20s Hold/Side • 45s Rest. With elbow fixed at 90°, grip one end of a rolled towel while the opposite hand resists outward rotation; sustain isometric supination torque without shoulder hiking.'
  },
  {
    id: 'arm_008',
    name: 'Isometric Towel Forearm Pronation Hold',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.2,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Pronator Teres, Pronator Quadratus | Params: 3 Sets × 20s Hold/Side • 45s Rest. With elbow pinned at 90° to the torso, rotate palm inward against counter-tension from the opposite hand on a rolled towel to build safe pronator torque.'
  },
  {
    id: 'arm_009',
    name: 'Door-Anchored Band Triceps Pressdown',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Lateral & Medial Head) | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Anchor a light band overhead in a door frame, lock upper arms vertically beside the ribs, and extend elbows downward to full lockout.'
  },
  {
    id: 'arm_010',
    name: 'Kneeling Chair Triceps Dip',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 60s Rest. Place palms behind hips on a stable chair edge with knees bent at 90° and feet flat; descend vertically until elbows reach 90° and press upward without anterior shoulder roll.'
  },
  {
    id: 'arm_011',
    name: 'Seated Band Overhead Triceps Extension',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.2,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 60s Rest. Sit tall over a light band anchored beneath the chair, bring hands behind the head with elbows pointing upward, and extend cleanly to leverage overhead long-head stretch (Maeo et al. 2022).'
  },
  {
    id: 'arm_012',
    name: 'Unilateral Light Band Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii | Params: 3 Sets × 12 Reps/Arm • Tempo 3-1-1-0 • 60s Rest. Step on one band end with the same-side foot; keep torso square and supinate palm as you curl cleanly toward the shoulder.'
  },
  {
    id: 'arm_013',
    name: 'Incline Wall-Brace Band Reverse Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.6,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Forearm Extensors | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Brace upper back flat against a wall while standing on a band with pronated palms; flex elbows strictly without torso momentum.'
  },
  {
    id: 'arm_014',
    name: 'Kneeling Floor Diamond Push-Up',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii, Pectoralis Major | Params: 3 Sets × 8-12 Reps • Tempo 3-1-1-0 • 60s Rest. From a kneeling plank, form a narrow triangle with thumbs and index fingers beneath the sternum; lower controlled to maximize triceps recruitment (Cogley et al. 2005).'
  },
  {
    id: 'arm_015',
    name: 'Band Triceps Kickback With Hip Hinge',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.1,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long & Lateral Head) | Params: 3 Sets × 12-15 Reps • Tempo 2-1-2-0 • 60s Rest. Hinge forward 45° standing on a band, pin upper arms parallel to the torso, and extend forearms backward to peak contraction (Porcari/ACE triceps study).'
  },
  {
    id: 'arm_016',
    name: 'Light Backpack Two-Handed Hammer Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Brachialis, Brachioradialis | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 60s Rest. Hold the lateral side straps of a lightly loaded backpack (5kg) with palms facing inward; curl smoothly up the midline while keeping elbows fixed.'
  },
  {
    id: 'arm_017',
    name: 'Cable Straight-Bar Light Triceps Pushdown',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.3,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Lateral & Medial Head) | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Stand upright at a high cable stack with a straight bar in a shoulder-width pronated grip; pin elbows at ribs and push smoothly to full extension.'
  },
  {
    id: 'arm_018',
    name: 'Light EZ-Bar Wall-Supported Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.5,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii, Brachioradialis | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 60s Rest. Stand with scapulae and glutes braced against a wall holding a light EZ-bar on the inner angled grips; curl cleanly without anterior deltoid swing (Marcolin et al. 2018).'
  },
  {
    id: 'arm_019',
    name: 'Machine Seated Preacher Curl (Light Pin)',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.6,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii, Brachialis | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 60s Rest. Align elbow axis with the machine cam pivot and rest triceps flat against the pad; flex through controlled range to isolate elbow flexion without shoulder momentum.'
  },
  {
    id: 'arm_020',
    name: 'Cable Rope Overhead Light Extension',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.8,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Face away from a mid-height cable stack holding a dual rope overhead; keep upper arms elevated and extend forearms cleanly forward.'
  },
  {
    id: 'arm_021',
    name: 'Cable Rope Neutral Hammer Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.7,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Brachioradialis, Brachialis | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Attach a rope to the bottom cable pulley and grip with thumbs up; keep elbows stationary at the flanks and flex smoothly upward.'
  },
  {
    id: 'arm_022',
    name: 'Machine Assisted Triceps Dip Pressdown',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.9,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 60s Rest. Sit upright in a selectorized triceps dip machine with torso strapped back and palms on narrow handles; press down vertically to full elbow lockout.'
  },

  // ============================================================================
  // INTERMEDIATE TIER — 38 EXERCISES (26 HOME, 12 GYM) | EMG SCORE: 6.1 – 8.0
  // Training age: 3–4 months | Unassisted bodyweight & moderate free-weight loads
  // ============================================================================
  {
    id: 'arm_023',
    name: 'Full Bodyweight Diamond Push-Up',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii, Pectoralis Major | Params: 4 Sets × 10-15 Reps • Tempo 2-1-1-0 • 75s Rest. Hold a rigid straight-body plank with thumbs and index fingers touching beneath the sternum; lower under control and lock elbows forcefully (Cogley et al. 2005 peak triceps EMG).'
  },
  {
    id: 'arm_024',
    name: 'Straight-Leg Bench Triceps Dip',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 12-15 Reps • Tempo 2-1-1-0 • 75s Rest. Support bodyweight on a bench edge with legs fully extended forward on heels; descend until upper arms are parallel to the floor and press directly upward.'
  },
  {
    id: 'arm_025',
    name: 'Sphinx Plank Triceps Extension',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long & Lateral Head) | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Begin in a shoulder-width forearm plank; drive simultaneously through both palms to lift both elbows cleanly off the floor into full extension.'
  },
  {
    id: 'arm_026',
    name: 'Backpack Supinated Top-Handle Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii | Params: 4 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Thread a towel through a loaded backpack handle (10–15kg) in an underhand supinated grip; pin elbows at sides and curl through full elbow flexion.'
  },
  {
    id: 'arm_027',
    name: 'Backpack Zottman Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachioradialis, Pronator Teres | Params: 3 Sets × 10 Reps • Tempo 3-1-1-0 • 75s Rest. Curl a weighted backpack handle upward with a supinated grip, pronate forearms fully at peak flexion, and lower slowly for 3 seconds to overload the brachioradialis and pronators.'
  },
  {
    id: 'arm_028',
    name: 'Backpack Towel-Grip Reverse Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Forearm Extensors | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 75s Rest. Grip a dowel or thick towel threaded through a loaded backpack with pronated palms; maintain straight wrists while curling cleanly to shoulder height.'
  },
  {
    id: 'arm_029',
    name: 'Standing Backpack Overhead Triceps Extension',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 4 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Hold a weighted backpack behind the head by its reinforced side handles with elbows pointing vertically; lower into deep shoulder-flexed long-head stretch and extend cleanly (Maeo et al. 2022).'
  },
  {
    id: 'arm_030',
    name: 'Lying Floor Backpack Skullcrusher',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 75s Rest. Lie supine on the floor holding a weighted backpack overhead; hinge strictly at the elbows to lower the pack beside the forehead, pause briefly, and press back to vertical.'
  },
  {
    id: 'arm_031',
    name: 'Door-Anchored Band Bayesian Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Long Head) | Params: 3 Sets × 12 Reps/Arm • Tempo 3-1-1-0 • 75s Rest. Anchor a medium band low behind you and step forward so the arm trails behind the torso into shoulder extension; curl smoothly to maximally load the stretched long head.'
  },
  {
    id: 'arm_032',
    name: 'Heavy Band Cross-Body Hammer Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.7,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Brachialis, Brachioradialis | Params: 3 Sets × 12 Reps/Arm • Tempo 2-1-1-0 • 60s Rest. Anchor a band underfoot and curl the neutral fist diagonally across the midline toward the opposite pectoral to emphasize brachialis cross-sectional leverage.'
  },
  {
    id: 'arm_033',
    name: 'Band-Loaded Pronation Rotation Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Pronator Teres, Pronator Quadratus | Params: 3 Sets × 15 Reps/Arm • Tempo 2-1-2-0 • 60s Rest. Rest elbow at 90° on a knee with a band anchored laterally on the thumb side; pull against elastic tension to rotate the forearm from supinated to fully pronated.'
  },
  {
    id: 'arm_034',
    name: 'Band-Loaded Supination Rotation Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.5,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Supinator, Biceps Brachii | Params: 3 Sets × 15 Reps/Arm • Tempo 2-1-2-0 • 60s Rest. Rest elbow at 90° on a thigh with a band anchored medially on the thumb side; externally rotate the forearm against resistance into full supination.'
  },
  {
    id: 'arm_035',
    name: 'Table-Edge Inverted Bodyweight Biceps Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachioradialis | Params: 4 Sets × 8-12 Reps • Tempo 3-1-1-0 • 75s Rest. Hang beneath a sturdy table with a shoulder-width supinated grip and heels planted; keep shoulders stationary and flex the elbows to curl the forehead toward the edge.'
  },
  {
    id: 'arm_036',
    name: 'Elevated-Hand Bodyweight Triceps Extension',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long & Lateral Head) | Params: 4 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Place palms shoulder-width on a low box or couch arm in an angled plank; drop forehead cleanly beneath the hands via pure elbow flexion and extend forcefully.'
  },
  {
    id: 'arm_037',
    name: 'Close-Grip Deficit Floor Push-Up',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Elevate narrow-spaced hands on two thick books; descend below hand plane with elbows grazing the ribs to expand elbow flexion excursion.'
  },
  {
    id: 'arm_038',
    name: 'Single-Arm Band Triceps Overhead Extension',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 3 Sets × 12 Reps/Arm • Tempo 3-1-1-0 • 60s Rest. Pin one end of a resistance band behind the lower back with the opposite hand; point the working elbow vertically and extend fully upward.'
  },
  {
    id: 'arm_039',
    name: 'Band Spider Curl Over Chair Backrest',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Short Head Peak) | Params: 3 Sets × 12-15 Reps • Tempo 2-2-2-0 • 60s Rest. Lean chest against an inclined chair backrest with arms hanging vertically in front holding an anchored band; curl strictly for 2-second peak isometric squeeze.'
  },
  {
    id: 'arm_040',
    name: 'Backpack Unilateral Bent-Over Triceps Kickback',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Lateral & Long Head) | Params: 3 Sets × 12 Reps/Arm • Tempo 2-1-2-0 • 60s Rest. Hinge torso nearly horizontal holding a weighted backpack strap in one hand; lock upper arm parallel to spine and extend to full horizontal lockout.'
  },
  {
    id: 'arm_041',
    name: 'Band-Anchored High-Pulley Supinated Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.7,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Short Head) | Params: 3 Sets × 12-15 Reps • Tempo 2-1-2-0 • 60s Rest. Stand sideways between two high door-anchored bands with arms abducted at 90°; supinate wrists and curl hands cleanly toward the ears.'
  },
  {
    id: 'arm_042',
    name: 'Isometric Wall-Push Triceps Hold',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.2,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 3 Sets × 30s Hold • 60s Rest. Stand in a split stance with elbows bent at 90° and forearms braced against a solid doorframe; exert maximal isometric elbow extension force into the immovable frame.'
  },
  {
    id: 'arm_043',
    name: 'Backpack Weighted Wrist Roller Simulation',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Forearm Flexors, Extensors, Brachioradialis | Params: 3 Sets × 3 Full Up-Down Cycles • 75s Rest. Suspend a lightly loaded backpack via rope around a broomstick held horizontally at shoulder height; roll wrists alternately to wind and unwind smoothly.'
  },
  {
    id: 'arm_044',
    name: 'Slow-Eccentric 5s Narrow Chin-Up Negatives',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachialis | Params: 4 Sets × 5 Reps • Tempo 5-0-X-0 • 90s Rest. Jump to the top of a narrow shoulder-width supinated chin-up hold and lower strictly over 5 seconds while keeping elbows tucked forward.'
  },
  {
    id: 'arm_045',
    name: 'Resistance Band Preacher Curl Over Knee',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.5,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachialis | Params: 3 Sets × 12 Reps/Arm • Tempo 3-1-1-0 • 60s Rest. Sit upright and brace the back of one upper arm solidly against the inner thigh holding a floor-anchored band; flex without lifting the humerus.'
  },
  {
    id: 'arm_046',
    name: 'Backpack Unilateral Seated Preacher Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachialis | Params: 3 Sets × 10-12 Reps/Arm • Tempo 3-1-1-0 • 75s Rest. Brace the back of the upper arm against an angled chair back holding a weighted backpack handle; isolate bottom-range elbow flexion (Oliveira et al. 2009).'
  },
  {
    id: 'arm_047',
    name: 'Dual-Band Neutral Rope Pressdown',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Lateral Head) | Params: 3 Sets × 15 Reps • Tempo 2-1-2-0 • 60s Rest. Thread a towel through a high door-anchored band and grip with neutral palms; extend elbows downward and flare palms slightly apart at lockout.'
  },
  {
    id: 'arm_048',
    name: 'Pseudo-Tiger Push-Up Triceps Press',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 3 Sets × 8-10 Reps • Tempo 3-1-1-0 • 75s Rest. From a narrow down-dog pike position, bend elbows directly backward until forearms touch the mat, then drive forcefully through the triceps back to pike lockout.'
  },
  {
    id: 'arm_049',
    name: 'Standing Olympic Barbell Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii | Params: 4 Sets × 8-12 Reps • Tempo 2-1-1-0 • 90s Rest. Grip a standard straight Olympic barbell shoulder-width with supinated palms; keep hips locked and elbows pinned to flex smoothly without lumbar hyperextension (Oliveira et al. 2009).'
  },
  {
    id: 'arm_050',
    name: 'Close-Grip Barbell Bench Press',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii, Anterior Deltoid | Params: 4 Sets × 8-10 Reps • Tempo 2-1-1-0 • 90s Rest. Grip a barbell inside shoulder width (biacromial spacing), keep elbows tucked close to the ribs during descent to lower sternum, and lock out strongly (Lehman 2005 triceps EMG).'
  },
  {
    id: 'arm_051',
    name: 'Standing EZ-Bar Supinated Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii, Brachioradialis | Params: 4 Sets × 10-12 Reps • Tempo 2-1-1-0 • 75s Rest. Hold the angled outer camber of an EZ-bar to balance wrist comfort and high biceps/brachioradialis co-activation (Marcolin et al. 2018; Coratella et al. 2023).'
  },
  {
    id: 'arm_052',
    name: 'Seated EZ-Bar Preacher Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii (Distal), Brachialis | Params: 4 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Lock armpits over a 45° preacher pad and lower the EZ-bar into full elbow extension to stimulate stretch-mediated distal biceps torque (Pedrosa et al. 2023).'
  },
  {
    id: 'arm_053',
    name: 'Lying EZ-Bar Skullcrusher',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Long & Lateral Head) | Params: 4 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Lie flat with upper arms angled slightly back 10° past vertical; flex elbows to lower the EZ-bar cleanly behind the crown for continuous tension.'
  },
  {
    id: 'arm_054',
    name: 'Overhead Cable Rope Triceps Extension',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 8.0,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 4 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Face away from a pulley stack in a split stance with arms flexed overhead; extend through full range to maximize long-head hypertrophy (+28.5% volume per Maeo et al. 2022).'
  },
  {
    id: 'arm_055',
    name: 'V-Bar Heavy Cable Triceps Pushdown',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Lateral & Medial Head) | Params: 4 Sets × 10-12 Reps • Tempo 2-1-2-0 • 75s Rest. Grip a rigid V-bar attachment at a high stack with slight torso lean; pin elbows at flanks and drive smoothly into full lockout (Kholinne et al. 2018).'
  },
  {
    id: 'arm_056',
    name: 'Cable Behind-Back Bayesian Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii (Long Head) | Params: 3 Sets × 10-12 Reps/Arm • Tempo 3-1-1-0 • 75s Rest. Face away from a low cable stack holding a D-handle with the shoulder extended behind the torso; curl cleanly while keeping the humerus anchored back.'
  },
  {
    id: 'arm_057',
    name: 'Standing EZ-Bar Pronated Reverse Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Brachioradialis, Forearm Extensors, Pronators | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Hold the EZ-bar with a full pronated grip to mechanically de-potentiate the biceps and shift high EMG recruitment to the brachioradialis.'
  },
  {
    id: 'arm_058',
    name: 'Seated Cable Preacher Bench Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii, Brachialis | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 75s Rest. Position a preacher bench facing a low cable pulley; enjoy constant perpendicular cable tension across both the bottom stretch and peak contraction.'
  },
  {
    id: 'arm_059',
    name: 'Plate-Loaded Machine Preacher Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii, Brachialis | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Seat height adjusted so armpits rest flush on the preacher pad; execute strict flexion without lifting hips off the seat.'
  },
  {
    id: 'arm_060',
    name: 'Standing Straight-Bar Cable Reverse Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Brachioradialis, Forearm Pronators | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 60s Rest. Attach a straight bar to a low pulley with a shoulder-width pronated grip; maintain neutral wrist posture through smooth full-range elbow flexion.'
  },

  // ============================================================================
  // ADVANCED TIER — 25 EXERCISES (17 HOME, 8 GYM) | EMG SCORE: 8.1 – 9.2
  // Training age: 3–4 years | Unilateral load, high mechanical disadvantage
  // ============================================================================
  {
    id: 'arm_061',
    name: 'Backpack Unilateral Concentration Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Short & Long Head) | Params: 4 Sets × 8-10 Reps/Arm • Tempo 3-2-1-0 • 90s Rest. Sit wide and brace the triceps solidly against the inner thigh holding a heavy backpack handle; eliminates shoulder swing for ~98% peak biceps isolation (Boeckh-Behrens & Buskies).'
  },
  {
    id: 'arm_062',
    name: 'Gymnastic Ring Pelican Curl Eccentric',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Long Head), Brachialis | Params: 4 Sets × 5-6 Reps • Tempo 5-1-X-0 • 120s Rest. From ring support turned out, lean forward into deep shoulder hyperextension while gradually flexing elbows under high moment-arm torque; step smoothly back to reset.'
  },
  {
    id: 'arm_063',
    name: 'Gymnastic Ring Bodyweight Skullcrusher',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long & Lateral Head) | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. In a low-angle horizontal ring plank, drop the forehead past the unstable rings via pure elbow flexion while resisting lateral ring drift, then extend powerfully.'
  },
  {
    id: 'arm_064',
    name: 'Gymnastic Ring Turned-Out Triceps Dip',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 8-12 Reps • Tempo 3-1-1-0 • 90s Rest. Perform upright parallel ring dips keeping torso vertical to isolate the triceps and aggressively turn the rings outward (RTO) at lockout to spike terminal triceps and biceps stabilizer EMG.'
  },
  {
    id: 'arm_065',
    name: 'Narrow-Grip Parallel Bar Korean Dip',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 4 Sets × 6-8 Reps • Tempo 3-1-1-0 • 120s Rest. Sit on a single horizontal bar with hands close behind the hips; lower smoothly into deep shoulder hyperextension and press cleanly through elbow extension.'
  },
  {
    id: 'arm_066',
    name: 'Heavy Backpack Incline Spider Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Short Head) | Params: 4 Sets × 8-10 Reps • Tempo 3-2-1-0 • 90s Rest. Lie prone across an elevated bench holding a 15–20kg backpack with straight vertical arms; curl strictly to maximize short-head peak contraction.'
  },
  {
    id: 'arm_067',
    name: 'Single-Arm Bodyweight Ring Biceps Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachioradialis | Params: 3 Sets × 6-8 Reps/Arm • Tempo 3-1-1-0 • 90s Rest. Lean back holding one low gymnastics ring with a supinated grip and square shoulders; curl body cleanly toward the ring without torso rotation.'
  },
  {
    id: 'arm_068',
    name: 'Tiger-Bend Triceps Extension Push-Up',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 6-8 Reps • Tempo 3-1-1-0 • 120s Rest. From a wall-assisted handstand or steep elevated pike, lower simultaneously onto both forearms by flexing the elbows and press explosively back to straight arms.'
  },
  {
    id: 'arm_069',
    name: 'Heavy Backpack One-Arm Overhead Extension',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 4 Sets × 8-10 Reps/Arm • Tempo 3-1-1-0 • 90s Rest. Hold a heavily loaded backpack strap unilaterally behind the neck; keep the humerus pinned vertically beside the ear and drive cleanly through full elbow extension (Maeo et al. 2022).'
  },
  {
    id: 'arm_070',
    name: 'Weighted Backpack Narrow Parallel Dip',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 6-8 Reps • Tempo 3-1-1-0 • 120s Rest. Wear a 15–20kg weighted backpack on parallel bars with an upright torso and elbows tucked strictly back; lower to 90° elbow flexion and press to full lockout.'
  },
  {
    id: 'arm_071',
    name: 'Single-Arm Heavy Band Bayesian Peak Hold',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Long Head) | Params: 3 Sets × 10 Reps/Arm • Tempo 3-3-1-0 • 75s Rest. Anchor a heavy band behind the torso at waist height; extend shoulder backward into deep long-head stretch, curl cleanly, and hold peak supination for 3 full seconds.'
  },
  {
    id: 'arm_072',
    name: 'Heavy Backpack Towel-Handle Zottman Overload',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachioradialis, Pronators | Params: 4 Sets × 8 Reps • Tempo 4-1-1-0 • 90s Rest. Curl a 15kg backpack supinated, pronate forcefully at the top, and resist a strict 4-second pronated eccentric descent to overload the brachioradialis and pronator teres.'
  },
  {
    id: 'arm_073',
    name: 'Pseudo-Planche Straight-Arm Bicep Lean',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Distal Tendon), Brachialis | Params: 4 Sets × 20s Hold • 90s Rest. Turn fingers backward 180° in a plank and lean shoulders maximally past the wrists with completely locked elbows, conditioning distal biceps tendon resilience.'
  },
  {
    id: 'arm_074',
    name: 'Suspended Ring Towel-Grip Pronation Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Pronator Teres | Params: 3 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. Lean back suspended from low straps with pronated hands; pull forehead smoothly toward knuckles without letting wrists extend backward.'
  },
  {
    id: 'arm_075',
    name: 'Unilateral Elevated Bodyweight Triceps Press',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Lateral & Long Head) | Params: 3 Sets × 6-8 Reps/Arm • Tempo 3-1-1-0 • 90s Rest. In a staggered one-arm plank on an elevated bench edge, lower the elbow straight down beneath the shoulder and extend unilaterally through triceps drive.'
  },
  {
    id: 'arm_076',
    name: 'Heavy Banded Seated Wrist Supination Torque',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.1,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Supinator, Biceps Brachii | Params: 4 Sets × 12 Reps/Arm • Tempo 2-2-2-0 • 60s Rest. Loop a thick resistance band around a fixed lever dowel gripped at one end; rotate from full pronation to supination under high torsional resistance.'
  },
  {
    id: 'arm_077',
    name: 'Ring Assisted One-Arm Chin Curl Hold',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachialis | Params: 3 Sets × 15s Hold/Arm • 120s Rest. Hang from one ring at 90° supinated elbow flexion with two fingertips of the off-hand lightly stabilizing on a lower strap; hold peak elbow flexor isometric tension.'
  },
  {
    id: 'arm_078',
    name: 'Unilateral Cable Concentration Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.2,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii | Params: 4 Sets × 8-10 Reps/Arm • Tempo 3-2-1-0 • 90s Rest. Kneel beside a low cable pulley, brace upper arm rigidly against the inner knee, and flex cleanly under constant cable tension for peak Boeckh-Behrens isolation.'
  },
  {
    id: 'arm_079',
    name: 'Standing Dual-Cable High Crucifix Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii (Short Head) | Params: 4 Sets × 10-12 Reps • Tempo 3-2-1-0 • 90s Rest. Stand centered between high cable pulleys with arms abducted horizontally at 90°; supinate and curl handles symmetrically behind the ears.'
  },
  {
    id: 'arm_080',
    name: 'Barbell Close-Grip JM Press',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (All 3 Heads) | Params: 4 Sets × 6-8 Reps • Tempo 3-1-1-0 • 120s Rest. Use a shoulder-width grip on a flat bench; lower the bar in a hybrid skullcrusher-to-close-grip-bench arc just over the neck/upper chest and press forcefully through the triceps.'
  },
  {
    id: 'arm_081',
    name: 'Incline Bench EZ-Bar Spider Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii (Short Head) | Params: 4 Sets × 8-10 Reps • Tempo 3-2-1-0 • 90s Rest. Lie chest-down on a 45° incline bench with arms hanging perpendicular to the floor; curl the EZ-bar cleanly to eliminate momentum at peak shortened flexion (Oliveira et al. 2009).'
  },
  {
    id: 'arm_082',
    name: 'Heavy Barbell Straight-Path Drag Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii (Long Head), Brachialis | Params: 4 Sets × 8-10 Reps • Tempo 2-1-2-0 • 90s Rest. Pull elbows straight backward behind the ribcage while dragging the barbell vertically up the torso, keeping anterior deltoid contribution minimal.'
  },
  {
    id: 'arm_083',
    name: 'Single-Arm Cross-Body Cable Triceps Extension',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Long & Lateral Head) | Params: 4 Sets × 10-12 Reps/Arm • Tempo 3-1-1-0 • 75s Rest. Grip a raw cable ball attachment set slightly above shoulder height; align the upper arm directly with the cable line of pull and extend downward and outward (Kholinne et al. 2018).'
  },
  {
    id: 'arm_084',
    name: 'Seated Cable 180° Overhead Long-Head Extension',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. Sit upright on an upright bench facing away from a mid-low cable pulley; lock upper arms at full 180° overhead flexion to maximize long-head stretch hypertrophy (Maeo et al. 2022).'
  },
  {
    id: 'arm_085',
    name: 'Pin-Loaded Machine Unilateral Preacher Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii, Brachialis | Params: 3 Sets × 8-10 Reps/Arm • Tempo 3-2-1-0 • 90s Rest. Perform single-arm curls on an angled preacher machine cam, pausing 2 seconds in the stretched bottom third to maximize distal biceps tension (Pedrosa et al. 2023).'
  },

  // ============================================================================
  // ELITE TIER — 15 EXERCISES (11 HOME, 4 GYM) | EMG SCORE: 9.3 – 10.0
  // Hyper-advanced levers, extreme mechanical disadvantage & STRICT 1.5 PROTOCOL
  // ============================================================================
  {
    id: 'arm_086',
    name: 'Weighted Ring Dips 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 5-6 Reps (20kg Pack, Strict 1.5 Protocol) • 180s Rest. Wearing a 20kg backpack on unstable rings, descend to full elbow flexion, press halfway up, return to bottom stretch, and lock out with full ring turnout.'
  },
  {
    id: 'arm_087',
    name: 'Hyper-Advanced Iron Cross Bicep Hold 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Distal Tendon), Brachialis | Params: 4 Sets × 3-4 Pulses (Strict 1.5 Protocol) • 180s Rest. Abduct straight supinated arms to full horizontal Iron Cross on rings, hold 3s peak biceps shear, press halfway upward, return to horizontal cross, and pull out.'
  },
  {
    id: 'arm_088',
    name: 'Full Bodyweight Ring Pelican Curl 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Long Head), Brachialis | Params: 4 Sets × 3-5 Reps (Strict 1.5 Protocol) • 180s Rest. Lower body forward into deep ring shoulder hyperextension until arms are completely straight, curl fully to ring support, lower halfway back into stretch, re-curl, and finish.'
  },
  {
    id: 'arm_089',
    name: 'Weighted 20kg Impossible Triceps Dip 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long & Lateral Head) | Params: 4 Sets × 4-5 Reps (20kg Pack, Strict 1.5 Protocol) • 180s Rest. Keep torso strictly vertical on parallel bars under a 20kg pack; hinge elbows backward without forward chest lean to 90°, press halfway, drop back, and lock out.'
  },
  {
    id: 'arm_090',
    name: 'Hyper-Advanced Maltese Bicep Lean Hold 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Forearm Supinators | Params: 4 Sets × 3 Cycles (Strict 1.5 Protocol) • 180s Rest. On low rings with palms fully supinated, lean forward into a horizontal Maltese hold at extreme distal biceps tendon load, pulse halfway out, re-hold 3s, and press clear.'
  },
  {
    id: 'arm_091',
    name: 'Weighted Ring Triceps Extension 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 4 Sets × 5-6 Reps (15kg Pack, Strict 1.5 Protocol) • 180s Rest. Suspended horizontally with a 15kg pack, drop forehead deep past the rings, extend halfway, return to full triceps stretch, and drive smoothly to lockout.'
  },
  {
    id: 'arm_092',
    name: 'Suspended Ring Hefesto Biceps Curl 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachioradialis, Pronators | Params: 4 Sets × 3-4 Reps (Strict 1.5 Protocol) • 180s Rest. Hang in an inverted back-skin-the-cat position with supinated rings behind the hips; curl straight upward past waist height, lower halfway, re-curl to support, and descend slowly.'
  },
  {
    id: 'arm_093',
    name: 'Weighted 10kg One-Arm Ring Bicep Curl 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii | Params: 4 Sets × 4-5 Reps/Arm (10kg Pack, Strict 1.5 Protocol) • 180s Rest. Lean sharply under a single ring wearing a 10kg pack; perform one full unilateral curl, lower halfway back to 90°, re-curl to chest, and lower cleanly.'
  },
  {
    id: 'arm_094',
    name: 'Wall Handstand Tiger-Bend Press 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (All 3 Heads) | Params: 4 Sets × 4-5 Reps (Strict 1.5 Protocol) • 180s Rest. In a vertical wall handstand, lower simultaneously onto both forearms, press halfway off the floor, return forearms to mat, and drive explosively to full vertical lockout.'
  },
  {
    id: 'arm_095',
    name: 'Weighted 25kg Narrow Parallel Bar Dip 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 5-6 Reps (25kg Pack, Strict 1.5 Protocol) • 180s Rest. Loaded with a 25kg backpack on narrow bars, descend upright to deep elbow flexion, press halfway, drop cleanly back to bottom tension, and drive to full triceps lockout.'
  },
  {
    id: 'arm_096',
    name: 'Inverted Ring Curl-to-Tuck Lever Hold 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachioradialis | Params: 4 Sets × 4-5 Reps (Strict 1.5 Protocol) • 180s Rest. Hold an inverted tucked front lever position while curling chest cleanly between the rings, lower halfway to 90°, re-curl to peak biceps squeeze, and descend under control.'
  },
  {
    id: 'arm_097',
    name: 'Heavy EZ-Bar Distal Preacher Curl 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii (Distal), Brachialis | Params: 4 Sets × 5-6 Reps (Strict 1.5 Protocol) • 180s Rest. On a 45° preacher bench with heavy EZ-bar load, lower into full extension, curl halfway through the bottom stretch zone (Pedrosa et al. 2023), return to bottom, and finish full concentric flexion.'
  },
  {
    id: 'arm_098',
    name: 'Max-Stack Overhead Cable Extension 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 4 Sets × 5-6 Reps (Strict 1.5 Protocol) • 180s Rest. Under heavy overhead cable resistance, sink deep into long-head stretch, extend halfway forward, drop back into full stretch (Maeo et al. 2022), and lock elbows cleanly.'
  },
  {
    id: 'arm_099',
    name: 'Heavy Close-Grip Barbell Bench Press 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 4-5 Reps (Strict 1.5 Protocol) • 180s Rest. Grip barbell at biacromial width (Lehman 2005); lower with tucked elbows to sternum, press halfway through the sticking point, return cleanly to chest pause, and drive to full lockout.'
  },
  {
    id: 'arm_100',
    name: 'Pin-Loaded Machine Preacher Overload 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.3,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii, Brachialis | Params: 4 Sets × 5-6 Reps (Strict 1.5 Protocol) • 180s Rest. Perform heavy machine preacher curls with full eccentric stretch, execute a controlled half-range top-down pulse at mid-range tension, re-curl to peak squeeze, and lower smoothly.'
  },

  // ============================================================================
  // BATCH 2 — BEGINNER TIER — 22 EXERCISES (16 HOME, 6 GYM) | EMG SCORE: 4.0 – 6.0
  // Training age: 1–1.5 months | Wall/incline support & stable flexion/extension
  // ============================================================================
  {
    id: 'arm_101',
    name: 'Wall-Braced Band Concentration Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii | Params: 3 Sets × 12 Reps/Arm • Tempo 3-1-1-0 • 60s Rest. Stand with shoulder blades braced flat against a wall and upper arm tucked against the torso holding a light band; curl strictly without shoulder sway.'
  },
  {
    id: 'arm_102',
    name: 'Incline Bench Bodyweight Triceps Pushaway',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Lateral & Long Head) | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 60s Rest. Place palms shoulder-width on a raised bench in an inclined plank; flex elbows backward to lower forehead cleanly toward the bench edge and press to lockout.'
  },
  {
    id: 'arm_103',
    name: 'Seated Band Neutral-Grip Forearm Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.1,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Radial Forearm Flexors | Params: 3 Sets × 15 Reps • Tempo 2-1-2-0 • 45s Rest. Rest forearms on thighs in a thumbs-up neutral orientation holding a light underfoot band; pull wrists smoothly upward through radial deviation.'
  },
  {
    id: 'arm_104',
    name: 'Standing Band High-Anchor Triceps Pushdown',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.0,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Lateral & Medial Head) | Params: 3 Sets × 12-15 Reps • Tempo 2-1-2-0 • 60s Rest. Anchor a light band overhead and hold ends with supinated-to-neutral wrists; match the ascending band tension curve smoothly into terminal lockout.'
  },
  {
    id: 'arm_105',
    name: 'Self-Resisted Palm-to-Palm Isometric Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.0,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii | Params: 3 Sets × 20s Hold/Arm • 45s Rest. Fix one elbow at 90° with palm facing up and press downward with the opposite palm; sustain controlled submaximal isometric elbow flexion tension.'
  },
  {
    id: 'arm_106',
    name: 'Self-Resisted Isometric Triceps Press Hold',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.1,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 3 Sets × 20s Hold/Arm • 45s Rest. Position working forearm horizontally at 90° and clasp wrist with the opposite hand; drive downward isometrically into elbow extension without shoulder hiking.'
  },
  {
    id: 'arm_107',
    name: 'Wall-Supported Forearm Radial Deviation Raise',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.2,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Extensor Carpi Radialis | Params: 3 Sets × 15 Reps • Tempo 2-1-2-0 • 45s Rest. Brace elbows against a wall at 90° holding a light household rod vertically; lever the rod upward solely via radial wrist flexion.'
  },
  {
    id: 'arm_108',
    name: 'Standing Light Band Behind-Hip Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Long Head) | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 60s Rest. Stand slightly ahead of a low door-anchored band so shoulders sit gently extended; curl smoothly forward while keeping elbows behind the hip line.'
  },
  {
    id: 'arm_109',
    name: 'Floor-Seated Band Reverse Grip Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.6,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Forearm Extensors | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Sit upright with legs extended holding a band looped around the soles with pronated palms; flex elbows smoothly without trunk lean.'
  },
  {
    id: 'arm_110',
    name: 'Light Backpack Assisted Supinated Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 60s Rest. Hold a lightly packed 4kg backpack by its shoulder straps with palms supinated and back braced against a wall; curl smoothly through full elbow flexion.'
  },
  {
    id: 'arm_111',
    name: 'Light Backpack Seated Wrist Flexion Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.3,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Forearm Flexors, Pronator Teres | Params: 3 Sets × 15 Reps • Tempo 2-1-2-0 • 45s Rest. Rest supinated forearms across a chair seat holding a 4kg backpack strap; flex wrists smoothly upward and lower under full control.'
  },
  {
    id: 'arm_112',
    name: 'Light Backpack Seated Wrist Extension Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.2,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Forearm Extensors, Brachioradialis | Params: 3 Sets × 15 Reps • Tempo 2-1-2-0 • 45s Rest. Rest pronated forearms along a bench edge holding a 4kg backpack handle; extend knuckles upward while keeping elbows stationary.'
  },
  {
    id: 'arm_113',
    name: 'Wall-Lean Narrow Forearm Plank-to-Press',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 60s Rest. Lean forearms vertically against a wall in an angled plank; press through the palms to straighten both arms smoothly via triceps extension.'
  },
  {
    id: 'arm_114',
    name: 'Bench-Supported Band Triceps Kickback',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.1,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long & Lateral Head) | Params: 3 Sets × 12-15 Reps/Arm • Tempo 2-1-2-0 • 60s Rest. Brace one palm on a bench with a band anchored under the front foot; extend the working arm cleanly backward to full triceps lockout.'
  },
  {
    id: 'arm_115',
    name: 'Seated Band Mid-Angle Elbow Supination Drill',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Supinator, Biceps Brachii | Params: 3 Sets × 15 Reps/Arm • Tempo 2-1-2-0 • 45s Rest. With elbow bent 90° per Basmajian supination mechanics, anchor a light band medially and rotate wrist cleanly from neutral into full supination.'
  },
  {
    id: 'arm_116',
    name: 'Seated Band Mid-Angle Elbow Pronation Drill',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.5,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Pronator Teres, Pronator Quadratus | Params: 3 Sets × 15 Reps/Arm • Tempo 2-1-2-0 • 45s Rest. With elbow pinned at 90°, anchor a light band laterally and rotate wrist cleanly inward into full pronation under controlled return.'
  },
  {
    id: 'arm_117',
    name: 'Cable Straight-Bar Supinated Light Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.4,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Stand upright facing a low cable stack holding a straight bar at shoulder width; keep elbows locked at sides for smooth constant-tension flexion.'
  },
  {
    id: 'arm_118',
    name: 'Machine Overhead Triceps Extension (Light Pin)',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.8,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 60s Rest. Sit upright with back braced in an overhead extension machine; align elbow axis with cam pivot and extend smoothly upward.'
  },
  {
    id: 'arm_119',
    name: 'EZ-Bar Seated Wrist Supination Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.2,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Forearm Flexors, Biceps Brachii | Params: 3 Sets × 15 Reps • Tempo 2-1-2-0 • 60s Rest. Rest supinated forearms across thighs holding a light EZ-bar at the inner camber; curl wrists smoothly without elbow lift.'
  },
  {
    id: 'arm_120',
    name: 'Cable Single-Arm Rope Triceps Pushdown',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.6,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Lateral Head) | Params: 3 Sets × 12 Reps/Arm • Tempo 3-1-1-0 • 60s Rest. Grip a single rope knot at a high pulley stack with a light pin; keep elbow glued beside the ribcage and push cleanly to lockout.'
  },
  {
    id: 'arm_121',
    name: 'Barbell Seated Light Reverse Forearm Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.3,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Forearm Extensors, Brachioradialis | Params: 3 Sets × 15 Reps • Tempo 2-1-2-0 • 60s Rest. Brace pronated forearms on a flat bench holding an empty fixed barbell; extend knuckles upward smoothly through full wrist ROM.'
  },
  {
    id: 'arm_122',
    name: 'Machine Bilateral Biceps Cam Curl (Light Pin)',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.7,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii, Brachialis | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Rest both upper arms evenly on a selectorized biceps cam pad; flex through controlled full range with zero lumbar lean.'
  },

  // ============================================================================
  // BATCH 2 — INTERMEDIATE TIER — 38 EXERCISES (26 HOME, 12 GYM) | EMG SCORE: 6.1 – 8.0
  // Training age: 3–4 months | Unassisted bodyweight & moderate free-weight loads
  // ============================================================================
  {
    id: 'arm_123',
    name: 'Elevated-Feet Diamond Triceps Push-Up',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii, Anterior Deltoid | Params: 4 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Elevate feet on a bench with hands in a narrow diamond base; amplifies triceps torque and EMG activation beyond flat push-ups (Cogley et al. 2005).'
  },
  {
    id: 'arm_124',
    name: 'Hands-Back Reverse-Grip Bench Triceps Dip',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 12 Reps • Tempo 2-1-1-0 • 75s Rest. Place palms gripping the side edges of a bench with fingers angled outward to open shoulder external rotation; lower straight down and extend to full lockout.'
  },
  {
    id: 'arm_125',
    name: 'Doorframe Lean Bodyweight Biceps Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachioradialis | Params: 4 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Wrap a sturdy strap around an anchored post at chest height, lean backward with straight arms and supinated palms, and curl body cleanly forward.'
  },
  {
    id: 'arm_126',
    name: 'Backpack Standing Wide-Strap Biceps Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Short Head) | Params: 4 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Hold a loaded 12kg backpack using a wide supinated grip outside hip width; curl smoothly to bias the short head of the biceps.'
  },
  {
    id: 'arm_127',
    name: 'Backpack Unilateral Hammer Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Brachialis | Params: 3 Sets × 10-12 Reps/Arm • Tempo 3-1-1-0 • 75s Rest. Grip the reinforced side loop of a 10–12kg backpack in a neutral thumbs-up orientation; flex elbow strictly along the sagittal plane (Marcolin et al. 2018).'
  },
  {
    id: 'arm_128',
    name: 'Backpack Seated Overhead Long-Head Extension',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 4 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Sit tall with torso braced and lower a 12kg backpack deeply behind the neck; extends overhead to drive stretch-mediated long-head hypertrophy (Maeo et al. 2022).'
  },
  {
    id: 'arm_129',
    name: 'Backpack Pronated Reverse Preacher Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Forearm Extensors | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Brace upper arms against an angled chair back holding a weighted backpack bar with pronated palms; isolates brachioradialis across bottom flexion.'
  },
  {
    id: 'arm_130',
    name: 'Backpack Half-Kneeling Concentration Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii | Params: 3 Sets × 10 Reps/Arm • Tempo 3-2-1-0 • 75s Rest. In a half-kneeling stance, lock triceps against the raised inner knee holding a 10kg backpack strap; flex strictly to peak supination.'
  },
  {
    id: 'arm_131',
    name: 'Heavy Band Standing Drag Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Long Head), Brachialis | Params: 4 Sets × 12 Reps • Tempo 2-1-2-0 • 75s Rest. Step onto a heavy band and pull elbows straight backward behind the ribcage as hands drag up the torso, limiting anterior deltoid recruitment.'
  },
  {
    id: 'arm_132',
    name: 'Heavy Band Supinated 90-Degree Isometric Hold',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.6,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachioradialis | Params: 3 Sets × 30s Hold • 75s Rest. Curl a heavy underfoot band to exactly 90° elbow flexion where internal biceps moment arm peaks; hold steady against upward band tension.'
  },
  {
    id: 'arm_133',
    name: 'Heavy Band Unilateral Cross-Chest Extension',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Lateral & Long Head) | Params: 3 Sets × 12 Reps/Arm • Tempo 3-1-1-0 • 60s Rest. Anchor a heavy band high diagonally across the torso; stabilize the humerus and extend forearm smoothly downward and outward.'
  },
  {
    id: 'arm_134',
    name: 'Heavy Band Bilateral Skullcrusher On Floor',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 12 Reps • Tempo 3-1-1-0 • 75s Rest. Lie supine with a heavy band anchored beneath the upper thoracic spine; hold upper arms angled slightly back and extend elbows cleanly toward the ceiling.'
  },
  {
    id: 'arm_135',
    name: 'Band-Resisted Hammer-to-Supination Twist Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Supinator, Brachioradialis | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 75s Rest. Start each rep with neutral thumbs facing forward on an underfoot band and forcefully supinate palms upward as elbows cross 90°.'
  },
  {
    id: 'arm_136',
    name: 'Band-Anchored 0-Degree Elbow Pure Supination',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Supinator | Params: 3 Sets × 15 Reps/Arm • Tempo 2-1-2-0 • 60s Rest. Keep the working elbow locked at 0° full extension per Basmajian EMG mechanics to minimize biceps torque and isolate the deep supinator against medial band pull.'
  },
  {
    id: 'arm_137',
    name: 'Band-Anchored 0-Degree Elbow Pure Pronation',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.5,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Pronator Teres, Pronator Quadratus | Params: 3 Sets × 15 Reps/Arm • Tempo 2-1-2-0 • 60s Rest. With elbow extended at 0° beside the hip, rotate wrist inward against lateral band resistance to load pure pronator torque across extended length.'
  },
  {
    id: 'arm_138',
    name: 'Narrow-Stance Bodyweight Pike Triceps Dip',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 8-12 Reps • Tempo 3-1-1-0 • 75s Rest. Set hands shoulder-width in a steep pike stance; flex elbows straight back toward the toes while keeping hips high and press through triceps.'
  },
  {
    id: 'arm_139',
    name: 'Side-Plank Bodyweight Triceps Press',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Lateral Head) | Params: 3 Sets × 10 Reps/Side • Tempo 2-1-1-0 • 60s Rest. Lie on one side with the bottom arm wrapped across ribs and the top palm planted flat beside the sternum; press torso cleanly upward via unilateral triceps extension.'
  },
  {
    id: 'arm_140',
    name: 'Towel-Over-Bar Inverted Neutral Hammer Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Brachialis, Biceps Brachii | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. Drape two towels over a sturdy low bar, hang beneath with neutral palms, and flex elbows cleanly without spinal sagging.'
  },
  {
    id: 'arm_141',
    name: 'Split-Stance Band Reverse-Grip Pressdown',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Medial Head) | Params: 3 Sets × 12-15 Reps • Tempo 2-1-2-0 • 60s Rest. Grip a high-anchored band with supinated palms facing upward; keep elbows glued at sides and extend downward to emphasize medial-head stability.'
  },
  {
    id: 'arm_142',
    name: 'Seated Backpack Cross-Body Hammer Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Brachialis, Brachioradialis | Params: 3 Sets × 10-12 Reps/Arm • Tempo 3-1-1-0 • 75s Rest. Sit upright holding a 10kg backpack strap with a neutral palm; curl diagonally toward the opposite shoulder without torso twist.'
  },
  {
    id: 'arm_143',
    name: 'Prone Floor Backpack Triceps Overhead Reach',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 75s Rest. Kneel facing a low couch with elbows propped on the edge holding a 10kg backpack behind the head; sink chest into deep long-head stretch and extend.'
  },
  {
    id: 'arm_144',
    name: 'Decline Bench-Feet Close-Grip Push-Up',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Place feet on a bench with hands spaced biacromial width on the floor; tuck elbows tight to the ribcage during descent and lock out strongly.'
  },
  {
    id: 'arm_145',
    name: 'Standing Backpack Radial-Deviation Hammer Raise',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.3,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Pronator Teres | Params: 3 Sets × 12-15 Reps/Arm • Tempo 2-1-2-0 • 60s Rest. Suspend an 8kg backpack from the distal end of a broomstick gripped with straight arm at side; lever wrist upward strictly in radial deviation.'
  },
  {
    id: 'arm_146',
    name: 'Single-Arm Door-Frame Isometric Curl Hold',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.1,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii | Params: 3 Sets × 25s Max Effort/Arm • 75s Rest. Wedge one supinated palm beneath an immovable horizontal sill at 90° elbow flexion and pull upward maximally without shrugging the shoulder.'
  },
  {
    id: 'arm_147',
    name: 'Floor-Seated Backpack Behind-Back Wrist Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Forearm Flexors | Params: 3 Sets × 15 Reps • Tempo 2-1-2-0 • 60s Rest. Stand holding a 12kg backpack handle behind the glutes with palms facing backward; roll straps down to fingertips and curl wrists tightly upward.'
  },
  {
    id: 'arm_148',
    name: 'Band-Loaded 45-Degree Incline Biceps Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Long Head) | Params: 4 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Lean back on a 45° makeshift incline with bands anchored low at your heels so arms trail behind torso; leverages extended long-head position (Kassiano et al.).'
  },
  {
    id: 'arm_149',
    name: 'Decline Bench EZ-Bar Skullcrusher',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Long & Lateral Head) | Params: 4 Sets × 8-12 Reps • Tempo 3-1-1-0 • 90s Rest. Lie on a 20° decline bench to increase perpendicular gravity moment arm throughout elbow extension (Wakahara et al. 2012 regional triceps hypertrophy).'
  },
  {
    id: 'arm_150',
    name: 'Standing Wide-Grip Olympic Barbell Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii (Short Head) | Params: 4 Sets × 8-10 Reps • Tempo 2-1-1-0 • 90s Rest. Grip a straight barbell 1.5x shoulder width with externally rotated humeri to bias the medial short head of the biceps (Coratella et al. 2023).'
  },
  {
    id: 'arm_151',
    name: 'Standing Narrow-Grip Olympic Barbell Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii (Long Head) | Params: 4 Sets × 8-10 Reps • Tempo 2-1-1-0 • 90s Rest. Grip a straight barbell slightly inside shoulder width with elbows locked beside ribs to shift tension along the lateral long head.'
  },
  {
    id: 'arm_152',
    name: 'Reverse-Grip Cable Straight-Bar Pushdown',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Medial & Lateral Head) | Params: 3 Sets × 12 Reps • Tempo 2-1-2-0 • 60s Rest. Hold a high pulley straight bar with supinated palms; keep elbows pinned against flanks and press downward to full extension.'
  },
  {
    id: 'arm_153',
    name: 'Seated Cable Dual-Rope Biceps Hammer Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Brachioradialis, Brachialis | Params: 4 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Sit upright facing a low pulley holding two long rope ends in neutral grip; eliminate lower-body momentum for continuous brachioradialis tension.'
  },
  {
    id: 'arm_154',
    name: 'EZ-Bar Narrow-Grip Lying Triceps Extension',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 10 Reps • Tempo 3-1-1-0 • 75s Rest. Grip the narrow inner camber of an EZ-bar on a flat bench; hinge upper arms slightly back 15° to sustain long-head tension even at lockout.'
  },
  {
    id: 'arm_155',
    name: 'Cable Single-Arm Underhand Triceps Kickback',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Long & Medial Head) | Params: 3 Sets × 12 Reps/Arm • Tempo 2-1-2-0 • 60s Rest. Hinge 45° at a low cable without attachments (raw ball stop) using a supinated palm; extend smoothly backward behind the hip.'
  },
  {
    id: 'arm_156',
    name: 'Barbell Behind-Back Standing Wrist Flexion',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Forearm Flexors | Params: 3 Sets × 15 Reps • Tempo 2-1-2-0 • 60s Rest. Hold an Olympic barbell behind the hips with palms facing rearward; lower down to distal finger joints and curl wrists forcefully upward.'
  },
  {
    id: 'arm_157',
    name: 'Machine Dual-Axis Triceps Extension Stack',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Sit braced in a converging cam triceps machine; press dual handles smoothly forward and downward to isolate lateral and medial heads.'
  },
  {
    id: 'arm_158',
    name: 'Barbell Preacher Bench Reverse Pronated Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Brachioradialis, Forearm Extensors | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Brace upper arms on a 45° preacher pad gripping a straight barbell pronated; drives heavy distal brachioradialis tension across full stretch.'
  },
  {
    id: 'arm_159',
    name: 'Cable Low-Pulley EZ-Attachment Drag Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii (Long Head), Brachialis | Params: 4 Sets × 10-12 Reps • Tempo 2-1-2-0 • 75s Rest. Stand close to a low pulley holding an EZ-attachment; pull elbows straight back behind torso to drag the bar vertically along the chest.'
  },
  {
    id: 'arm_160',
    name: 'Seated Machine Hammer-Grip Biceps Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Brachialis, Brachioradialis | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Grasp parallel neutral handles on a preacher machine pad; isolate elbow flexion cleanly to thicken the lateral brachialis profile.'
  },

  // ============================================================================
  // BATCH 2 — ADVANCED TIER — 25 EXERCISES (17 HOME, 8 GYM) | EMG SCORE: 8.1 – 9.2
  // Training age: 3–4 years | Unilateral load, high mechanical disadvantage
  // ============================================================================
  {
    id: 'arm_161',
    name: 'Ring Inverted Supinated High-Curl-to-Forehead',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachialis | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. Hang near-horizontally beneath rings with elevated heels and upper arms perpendicular to torso; keep elbows high and curl forehead smoothly between hands.'
  },
  {
    id: 'arm_162',
    name: 'Feet-Elevated Bodyweight Ring Skullcrusher',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long & Lateral Head) | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. Elevate feet onto a bench while suspended from low rings; drop head deep beneath rings with high anti-extension core demand and drive to lockout.'
  },
  {
    id: 'arm_163',
    name: 'Backpack-Loaded Ring Narrow Triceps Dip',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 6-8 Reps • Tempo 3-1-1-0 • 120s Rest. Wearing a 15kg backpack on gymnastic rings kept narrow against ribs, keep torso upright and drive forcefully into ring turnout lockout.'
  },
  {
    id: 'arm_164',
    name: 'Ring Bulgarian Triceps Extension Lean',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii, Forearm Stabilizers | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. From ring support, lower into a wide Bulgarian dip path then rotate wrists inward into pure elbow extension lockout.'
  },
  {
    id: 'arm_165',
    name: 'Unilateral Ring Pelican Curl Negative',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Long Head), Brachialis | Params: 4 Sets × 4-5 Reps/Arm • Tempo 5-0-X-0 • 120s Rest. Support bodyweight primarily on one supinated ring arm and descend slowly into deep shoulder hyperextension over 5 seconds before resetting with legs.'
  },
  {
    id: 'arm_166',
    name: 'Heavy Backpack 6-Second Eccentric Preacher Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Distal), Brachialis | Params: 4 Sets × 6-8 Reps/Arm • Tempo 6-1-1-0 • 90s Rest. Brace upper arm against an angled support holding an 18kg backpack strap; take a strict 6-second eccentric into full stretch (Pedrosa et al. 2023).'
  },
  {
    id: 'arm_167',
    name: 'Heavy Backpack Unilateral Overhead Stretch Press',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 4 Sets × 8 Reps/Arm • Tempo 3-2-1-0 • 90s Rest. Hold an 18kg backpack strap behind the neck with one arm; pause 2 seconds in full shoulder-flexed long-head stretch before driving vertically (Maeo et al. 2022).'
  },
  {
    id: 'arm_168',
    name: 'Backpack-Loaded Diamond Decline Push-Up',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. Elevate feet on a bench wearing a strapped 15kg backpack with hands in a narrow diamond base; forces massive triceps activation (Cogley et al. 2005).'
  },
  {
    id: 'arm_169',
    name: 'Band + Bodyweight Hybrid Pelican Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Long Head) | Params: 4 Sets × 6-8 Reps • Tempo 3-1-1-0 • 120s Rest. Loop a light assistance band beneath hips on low rings to execute full concentric-eccentric pelican curls from deep shoulder hyperextension to support.'
  },
  {
    id: 'arm_170',
    name: 'Single-Arm Wall-Brace Band Concentration Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii | Params: 4 Sets × 10 Reps/Arm • Tempo 3-2-1-0 • 75s Rest. Sit wide with triceps pinned hard into inner thigh holding a heavy high-tension band; hold 2s peak supination for near-maximal EMG drive (Boeckh-Behrens).'
  },
  {
    id: 'arm_171',
    name: 'Heavy Banded 90-Degree Supinator Torque Hold',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.2,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Supinator, Biceps Brachii | Params: 4 Sets × 20s Hold/Arm • 75s Rest. Pull a thick band into maximum supination at 90° elbow flexion and hold pure rotational torque isometrically without elbow drift.'
  },
  {
    id: 'arm_172',
    name: 'Backpack Weighted Towel-Hang Pronation Hold',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Pronator Teres, Brachioradialis | Params: 4 Sets × 20s Hold/Side • 90s Rest. Suspend a 15kg backpack from a thick wrapped towel on a lever bar; resist forced supination by sustaining active pronation torque.'
  },
  {
    id: 'arm_173',
    name: 'Ring Support Straight-Arm Biceps Conditioning Hold',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Distal Tendon), Brachialis | Params: 4 Sets × 25s Hold • 90s Rest. Hold top ring support turned outward 45° (RTO) while leaning shoulders forward 15° with completely locked elbows to condition distal biceps tendon stiffness.'
  },
  {
    id: 'arm_174',
    name: 'Elevated Pike Handstand Forearm-Tap Triceps Press',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 6-8 Reps • Tempo 3-1-1-0 • 120s Rest. With feet elevated in a vertical pike on a box, lower both forearms smoothly to touch the floor simultaneously via pure elbow flexion and press explosively up.'
  },
  {
    id: 'arm_175',
    name: 'Weighted Backpack Close-Grip L-Sit Bar Dip',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 6-8 Reps • Tempo 3-1-1-0 • 120s Rest. Hold legs horizontally in an L-sit wearing a 15kg backpack on narrow parallel bars; keeping torso strictly vertical isolates triceps throughout full dip ROM.'
  },
  {
    id: 'arm_176',
    name: 'Single-Arm Heavy Band Overhead Long-Head Pulse',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 3 Sets × 12 Reps/Arm • Tempo 3-2-1-0 • 75s Rest. Anchor a heavy band under the rear foot in a lunge; pause 2s in deep 180° overhead stretch before locking elbow cleanly upward.'
  },
  {
    id: 'arm_177',
    name: 'Heavy Backpack Bench-Braced Zottman Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachioradialis, Pronator Teres | Params: 4 Sets × 8 Reps/Arm • Tempo 4-1-1-0 • 90s Rest. Brace chest over a bench to remove torso swing; curl a 16kg backpack supinated, pronate at peak, and lower for 4 seconds pronated.'
  },
  {
    id: 'arm_178',
    name: 'Incline 45-Degree Barbell Long-Head Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii (Long Head) | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. Lean back on a 45° incline bench allowing straight arms to extend behind the torso holding a light barbell; curl smoothly to exploit stretch-mediated long-head tension (Kassiano et al.).'
  },
  {
    id: 'arm_179',
    name: 'Heavy Cable Stacked Triceps Tate Extension',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Lateral & Medial Head) | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. Lie on a flat bench facing away from a dual cable stack; flare elbows laterally while folding cable handles inward toward the sternum and extend upward.'
  },
  {
    id: 'arm_180',
    name: 'Seated EZ-Bar Bottom-Half Distal Preacher Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii (Distal), Brachialis | Params: 4 Sets × 8-10 Reps • Tempo 3-2-1-0 • 90s Rest. Execute controlled partial-range curls strictly through the initial bottom 0°–65° stretch arc on a preacher bench to maximize distal hypertrophy (Pedrosa et al. 2023).'
  },
  {
    id: 'arm_181',
    name: 'Barbell Reverse-Grip Flat Bench Press',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii, Upper Pectoralis | Params: 4 Sets × 6-8 Reps • Tempo 3-1-1-0 • 120s Rest. With spotter/rack safeties, grip barbell shoulder-width supinated; tuck elbows tightly to the torso to elevate triceps EMG activation (Lehman 2005).'
  },
  {
    id: 'arm_182',
    name: 'Cable Single-Arm High-Pulley Overhead Cross Extension',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 4 Sets × 10 Reps/Arm • Tempo 3-1-1-0 • 75s Rest. Stand sideways under a high pulley with elbow fixed high beside the temple; extend cleanly across overhead plane for constant long-head tension (Kholinne et al. 2018).'
  },
  {
    id: 'arm_183',
    name: 'Machine Plate-Loaded Reverse-Cam Hammer Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Brachioradialis, Brachialis | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. Use a heavy plate-loaded preacher cam gripping neutral-pronated handles; execute strict 3-second eccentrics for thick lateral arm loading.'
  },
  {
    id: 'arm_184',
    name: 'Heavy EZ-Bar Standing Eccentric-Overload Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii, Brachioradialis | Params: 4 Sets × 6-8 Reps • Tempo 5-1-1-0 • 120s Rest. Curl a heavy EZ-bar cleanly to top flexion with minimal hip drive, lock upper arms vertically, and resist a brutal 5-second negative descent.'
  },
  {
    id: 'arm_185',
    name: 'Cable Dual-Pulley Lying Behind-Head Skullcrusher',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Long & Lateral Head) | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. Position a flat bench between dual low pulleys; pull cables overhead past the crown of the head for uniform resistance throughout extension (Wakahara et al. 2012).'
  },

  // ============================================================================
  // BATCH 2 — ELITE TIER — 15 EXERCISES (11 HOME, 4 GYM) | EMG SCORE: 9.3 – 10.0
  // Hyper-advanced levers, extreme mechanical disadvantage & STRICT 1.5 PROTOCOL
  // ============================================================================
  {
    id: 'arm_186',
    name: 'Weighted 25kg Ring RTO Triceps Dip 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 4-6 Reps (25kg Pack, Strict 1.5 Protocol) • 180s Rest. Loaded with a 25kg pack on rings, descend vertically to deep flexion, press halfway up, drop back into bottom stretch, and lock out into full 45° ring turnout.'
  },
  {
    id: 'arm_187',
    name: 'Hyper-Advanced Ring Pelican-to-Support Curl 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Long Head), Brachialis | Params: 4 Sets × 3-4 Reps (Strict 1.5 Protocol) • 180s Rest. From full straight-arm shoulder hyperextension on rings, curl smoothly to top ring support, lower halfway back into deep stretch, re-curl to support, and descend.'
  },
  {
    id: 'arm_188',
    name: 'Full Iron Cross Supinated Tendon Pulse 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Distal Tendon), Brachialis | Params: 4 Sets × 3 Pulses (Strict 1.5 Protocol) • 180s Rest. Abduct into a full supinated horizontal Iron Cross hold for 2s, depress halfway toward support, return cleanly to horizontal cross, hold 2s, and pull up.'
  },
  {
    id: 'arm_189',
    name: 'Weighted 15kg Feet-Elevated Ring Skullcrusher 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long & Lateral Head) | Params: 4 Sets × 5-6 Reps (15kg Pack, Strict 1.5 Protocol) • 180s Rest. With feet elevated and a 15kg pack, drop forehead deep beneath unstable rings, press halfway, return to deep long-head stretch, and lock out.'
  },
  {
    id: 'arm_190',
    name: 'Weighted 20kg Narrow Korean Bar Dip 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 4 Sets × 4-5 Reps (20kg Pack, Strict 1.5 Protocol) • 180s Rest. With hands narrow behind hips under a 20kg vest/pack, descend into extreme shoulder-extended triceps stretch, pulse halfway up, re-sink, and lock out.'
  },
  {
    id: 'arm_191',
    name: 'Hyper-Advanced Victorian-Grip Ring Bicep Hold 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachioradialis | Params: 4 Sets × 3 Cycles (Strict 1.5 Protocol) • 180s Rest. Supinate wrists horizontally behind torso in a tucked Victorian ring lever, hold 2s, pull halfway to inverted hang, return cleanly to horizontal bicep hold, and clear.'
  },
  {
    id: 'arm_192',
    name: 'Freestanding Handstand Tiger-Bend Press 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (All 3 Heads) | Params: 4 Sets × 3-4 Reps (Strict 1.5 Protocol) • 180s Rest. Balance a vertical handstand, lower simultaneously onto both forearms, press halfway off the floor under full triceps torque, tap forearms back down, and lock out.'
  },
  {
    id: 'arm_193',
    name: 'Weighted 15kg Single-Arm Ring Curl Negative 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii | Params: 4 Sets × 4 Reps/Arm (15kg Pack, Strict 1.5 Protocol) • 180s Rest. Wearing a 15kg pack on one supinated ring, pull chest to ring, lower halfway to 90°, re-curl to peak contraction, and lower over a strict 5-second eccentric.'
  },
  {
    id: 'arm_194',
    name: 'Suspended Back-Lever-to-Hefesto Curl 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Pronator Teres, Brachialis | Params: 4 Sets × 3-4 Reps (Strict 1.5 Protocol) • 180s Rest. From a rear-facing straight-arm skin-the-cat position, curl straight up past the hips, lower halfway back into deep biceps stretch, re-curl to support, and descend.'
  },
  {
    id: 'arm_195',
    name: 'Weighted 30kg Deep Parallel Triceps Dip 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 4-6 Reps (30kg Pack, Strict 1.5 Protocol) • 180s Rest. Upright torso under 30kg external load on parallel bars; sink past 90° elbow flexion, press halfway through sticking point, return to bottom, and lock out.'
  },
  {
    id: 'arm_196',
    name: 'Maltese Planche Straight-Arm Bicep Press 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Distal Tendon), Brachialis | Params: 4 Sets × 3 Cycles (Strict 1.5 Protocol) • 180s Rest. On low rings with hands turned backward in a Maltese straddle lean, hold 2s extreme distal biceps shear, press halfway toward tucked planche, re-lower to Maltese, and clear.'
  },
  {
    id: 'arm_197',
    name: 'Heavy Barbell Close-Grip Board Press 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 4-5 Reps (Strict 1.5 Protocol) • 180s Rest. Grip Olympic barbell at biacromial width (Lehman 2005); lower to upper-triceps sticking-zone pause, press halfway to lockout, return to pause, and drive forcefully through top range.'
  },
  {
    id: 'arm_198',
    name: 'Stacked Cable Bayesian Behind-Back Curl 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii (Long Head) | Params: 4 Sets × 5-6 Reps/Arm (Strict 1.5 Protocol) • 180s Rest. Under heavy cable stack load behind the torso, curl cleanly to peak flexion, lower halfway into extended shoulder stretch, re-curl to top, and descend slowly.'
  },
  {
    id: 'arm_199',
    name: 'Heavy EZ-Bar Incline Bench Spider Curl 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.4,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii (Short Head) | Params: 4 Sets × 5-6 Reps (Strict 1.5 Protocol) • 180s Rest. Chest-braced on a 45° incline bench (Oliveira et al. 2009); curl heavy EZ-bar to peak squeeze, lower halfway to horizontal forearm, re-curl to top, and lower fully.'
  },
  {
    id: 'arm_200',
    name: 'Max-Pin Machine Overhead Long-Head Extension 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.3,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 4 Sets × 5-6 Reps (Strict 1.5 Protocol) • 180s Rest. Under heavy selectorized overhead resistance (Maeo et al. 2022), sink deep into full long-head stretch, extend halfway out, drop back into deep stretch, and drive to full lockout.'
  },

  // ============================================================================
  // BATCH 3 — BEGINNER TIER — 22 EXERCISES (16 HOME, 6 GYM) | EMG SCORE: 4.0 – 6.0
  // Training age: 1–1.5 months | Wall/incline support & stable flexion/extension
  // ============================================================================
  {
    id: 'arm_201',
    name: 'Wall-Supported Narrow Triceps Plank Hold',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.1,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 3 Sets × 25s Hold • 45s Rest. Brace palms narrow against a wall at chest height with elbows bent 20°; maintain steady isometric elbow-extensor tension without scapular winging.'
  },
  {
    id: 'arm_202',
    name: 'Seated Band Ulnar Deviation Wrist Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.2,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Flexor Carpi Ulnaris, Extensor Carpi Ulnaris | Params: 3 Sets × 15 Reps/Side • Tempo 2-1-2-0 • 45s Rest. Rest forearm neutral on thigh gripping a band anchored laterally overhead; pull pinky edge downward into controlled ulnar deviation.'
  },
  {
    id: 'arm_203',
    name: 'Wall-Braced Thick-Towel Band Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.7,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Forearm Flexors, Biceps Brachii | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 60s Rest. Wrap a folded towel around an underfoot band to widen grip diameter per Krings et al. (2021) thick-bar forearm EMG recruitment; curl smoothly.'
  },
  {
    id: 'arm_204',
    name: 'Incline Table Supinated Band Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.6,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Lean upper torso gently against a high table edge with elbows resting forward on the rim holding a low-anchored band; curl cleanly.'
  },
  {
    id: 'arm_205',
    name: 'Doorframe Split-Stance Band Overhead Extension',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.1,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 60s Rest. Step into a stable split stance facing away from a chest-height band anchor; raise elbows beside temples and extend forward smoothly.'
  },
  {
    id: 'arm_206',
    name: 'Self-Resisted 45-Degree Isometric Pronation',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.0,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Pronator Teres, Pronator Quadratus | Params: 3 Sets × 20s Hold/Side • 45s Rest. Fix elbow at 45° flexion per Murray et al. (1995) moment-arm geometry and resist inward wrist rotation smoothly with the opposite hand.'
  },
  {
    id: 'arm_207',
    name: 'Self-Resisted 45-Degree Isometric Supination',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.1,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Supinator, Biceps Brachii | Params: 3 Sets × 20s Hold/Side • 45s Rest. Hold elbow at 45° flexion and rotate palm outward against balanced counter-pressure from the free hand without shoulder rotation.'
  },
  {
    id: 'arm_208',
    name: 'Kneeling Bench Parallel-Grip Triceps Dip',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 60s Rest. Grip the parallel side rails of two sturdy chairs with knees bent on a cushion; lower strictly vertically and press back to lockout.'
  },
  {
    id: 'arm_209',
    name: 'Light Backpack Seated Neutral Hammer Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Brachialis | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 60s Rest. Sit tall on a chair holding a 4kg backpack by vertical side loops with thumbs facing forward; curl evenly without torso sway.'
  },
  {
    id: 'arm_210',
    name: 'Light Backpack Prone Bench Triceps Kickback',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long & Lateral Head) | Params: 3 Sets × 12 Reps/Arm • Tempo 2-1-2-0 • 60s Rest. Brace chest over a low bench holding a 4kg backpack strap; keep humerus parallel to ribs and extend cleanly backward.'
  },
  {
    id: 'arm_211',
    name: 'Standing Light Band Mid-Chest Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.7,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Short Head) | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Anchor a light band at sternum height facing the anchor; hold elbows slightly elevated forward and curl handles cleanly toward the brow.'
  },
  {
    id: 'arm_212',
    name: 'Floor-Lying Band Cross-Body Triceps Push',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Lateral Head) | Params: 3 Sets × 12 Reps/Arm • Tempo 2-1-2-0 • 60s Rest. Lie supine holding a light band anchored beneath the opposite shoulder; extend arm upward across midline to pure elbow lockout.'
  },
  {
    id: 'arm_213',
    name: 'Incline Wall Narrow Staggered Triceps Press',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 60s Rest. Stand in a staggered stance placing forearms and palms flat on a wall vertically; push through palms cleanly until elbows straighten.'
  },
  {
    id: 'arm_214',
    name: 'Seated Band Finger-to-Wrist Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Forearm Flexors | Params: 3 Sets × 15 Reps • Tempo 2-1-2-0 • 45s Rest. Rest supinated forearms across knees gripping a light band; allow fingers to open slightly under control then close fingers and flex wrists.'
  },
  {
    id: 'arm_215',
    name: 'Door-Anchored Band Wide-Grip Biceps Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Short Head) | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Stand wide on a light band gripping wider than shoulder width with externally rotated palms; flex elbows smoothly.'
  },
  {
    id: 'arm_216',
    name: 'Light Backpack Standing Two-Handed Reverse Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.1,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Forearm Extensors | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 60s Rest. Hold a horizontal towel bar threaded through a 5kg backpack with pronated palms; keep wrists flat and curl cleanly.'
  },
  {
    id: 'arm_217',
    name: 'Cable Dual-Handle Light Supinated Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Stand centered between two low cable D-handles; maintain upright posture and curl independently to ensure symmetrical left-right drive.'
  },
  {
    id: 'arm_218',
    name: 'EZ-Bar Flat Bench Light Skullcrusher',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.7,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 60s Rest. Lie flat holding an unweighted or lightly loaded EZ-bar vertically; flex elbows strictly to lower smoothly toward the hairline and extend.'
  },
  {
    id: 'arm_219',
    name: 'Machine Seated Triceps Pressdown (Light Pin)',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.6,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Brace lumbar spine cleanly against pad in a selectorized triceps extension seat; press parallel levers smoothly downward to full extension.'
  },
  {
    id: 'arm_220',
    name: 'Cable Rope Face-Height Triceps Extension',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.8,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Long & Lateral Head) | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 60s Rest. Face away from a shoulder-height pulley holding a light rope beside the temples; extend forearms horizontally forward.'
  },
  {
    id: 'arm_221',
    name: 'Barbell Standing Light Fat-Grip Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.4,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Forearm Flexors, Brachioradialis, Biceps Brachii | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 60s Rest. Snap thick silicone sleeves onto a light straight barbell (Krings et al. 2021); curl cleanly to heighten forearm EMG recruitment.'
  },
  {
    id: 'arm_222',
    name: 'Machine Unilateral Preacher Curl (Light Pin)',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.9,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii, Brachialis | Params: 3 Sets × 12 Reps/Arm • Tempo 3-1-1-0 • 60s Rest. Rest one upper arm flat on a light selectorized preacher pad; execute strict slow eccentrics to refine distal motor control.'
  },

  // ============================================================================
  // BATCH 3 — INTERMEDIATE TIER — 38 EXERCISES (26 HOME, 12 GYM) | EMG SCORE: 6.1 – 8.0
  // Training age: 3–4 months | Unassisted bodyweight & moderate free-weight loads
  // ============================================================================
  {
    id: 'arm_223',
    name: 'Close-Grip Explosive Clap-Free Floor Press',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 8-12 Reps • Tempo 2-1-X-0 • 75s Rest. Place palms narrow under chest in a rigid plank; lower controlled for 2 seconds and drive explosively upward to fast elbow lockout without leaving floor.'
  },
  {
    id: 'arm_224',
    name: 'Backpack-Loaded Bench Triceps Dip',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Sit with straight legs on heels and a 10–12kg backpack resting across the lap; descend vertically to 90° elbow flexion and press cleanly.'
  },
  {
    id: 'arm_225',
    name: 'Backpack Unilateral Supinated Curl With Pause',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii | Params: 4 Sets × 10 Reps/Arm • Tempo 3-2-1-0 • 75s Rest. Curl a 10kg backpack handle unilaterally and pause for 2 seconds at 90° horizontal forearm angle where Murray et al. (1995) peak flexor moment occurs.'
  },
  {
    id: 'arm_226',
    name: 'Backpack Standing Fat-Towel Hammer Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Forearm Flexors, Brachialis | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Bundle a thick bath towel through a 12kg backpack handle in neutral grip (Krings et al. 2021 thick-grip forearm torque); curl cleanly.'
  },
  {
    id: 'arm_227',
    name: 'Backpack Lying 45-Degree Skullcrusher',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 4 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Lie back against an inclined cushion holding a 12kg backpack overhead; flex elbows cleanly behind the head to lengthen the biarticular long head.'
  },
  {
    id: 'arm_228',
    name: 'Heavy Band Trunk-Leaned Triceps Pushdown',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Lateral & Long Head) | Params: 4 Sets × 12-15 Reps • Tempo 2-1-2-0 • 75s Rest. Hinge forward 20° at a high band anchor per Saeterbakken trunk-lean triceps mechanics to lengthen pushdown stroke and peak lockout tension.'
  },
  {
    id: 'arm_229',
    name: 'Heavy Band Standing Reverse-Grip Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Forearm Extensors | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Anchor a medium-heavy band underfoot with a pronated grip over a broomstick segment; curl smoothly with flat neutral wrists.'
  },
  {
    id: 'arm_230',
    name: 'Band-Resisted Pronated-to-Neutral Twist Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Brachialis, Supinator | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 60s Rest. Begin curls fully pronated on an underfoot band and rotate smoothly to neutral thumbs-up across mid-range flexion.'
  },
  {
    id: 'arm_231',
    name: 'Band Unilateral Low-Anchor Preacher Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Distal), Brachialis | Params: 3 Sets × 12 Reps/Arm • Tempo 3-1-1-0 • 60s Rest. Kneel facing a low door anchor and rest triceps over a padded chair edge; curl cleanly against horizontal-to-angled band tension.'
  },
  {
    id: 'arm_232',
    name: 'Bodyweight Forearm-Plank Diamond Press',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 8-12 Reps • Tempo 3-1-1-0 • 75s Rest. Start in a narrow diamond forearm plank with thumbs touching beneath the chest; drive simultaneously through palms to full straight-arm lockout.'
  },
  {
    id: 'arm_233',
    name: 'Elevated-Feet Inverted Bodyweight Supinated Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachioradialis | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. Place heels on a chair beneath a sturdy low bar with a supinated shoulder-width grip; keep torso rigid and curl chin toward knuckles.'
  },
  {
    id: 'arm_234',
    name: 'Staggered-Hand Bodyweight Triceps Push-Up',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 3 Sets × 10 Reps/Side • Tempo 2-1-1-0 • 75s Rest. Set one palm tight beside the lower ribs and the opposite hand slightly forward for balance; bias elbow extension load toward the rear pressing arm.'
  },
  {
    id: 'arm_235',
    name: 'Backpack Unilateral Seated Zottman Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachioradialis, Pronator Teres | Params: 3 Sets × 10 Reps/Arm • Tempo 4-1-1-0 • 75s Rest. Seated upright to remove leg drive, curl a 10kg backpack supinated, pronate fully at top, and lower for 4 seconds.'
  },
  {
    id: 'arm_236',
    name: 'Backpack Standing Behind-Back Wrist Extension',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.3,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Forearm Extensors, Extensor Carpi Radialis | Params: 3 Sets × 15 Reps • Tempo 2-1-2-0 • 60s Rest. Hold a loaded 10kg backpack handle behind the hips with palms facing forward; extend knuckles backward smoothly.'
  },
  {
    id: 'arm_237',
    name: 'Heavy Band High-Anchor Behind-Head Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Short Head) | Params: 3 Sets × 12-15 Reps • Tempo 2-2-2-0 • 60s Rest. Anchor a band high behind you in a half-kneeling stance with upper arms raised parallel to the floor; curl fist cleanly behind the ear.'
  },
  {
    id: 'arm_238',
    name: 'Heavy Band Dual-Arm Bayesian Stretch Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Long Head) | Params: 4 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Anchor two matched bands low behind you and step forward so both humeri extend back simultaneously; curl smoothly to peak flexion (Kassiano et al.).'
  },
  {
    id: 'arm_239',
    name: 'Bodyweight Bench Triceps Extension From Knees',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 4 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Kneel back from a bench with palms gripping the front edge; drop head smoothly beneath the hands via elbow flexion and press to lockout.'
  },
  {
    id: 'arm_240',
    name: 'Backpack Supinated 90-Degree Hammer-to-Curl Complex',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Supinator, Brachialis | Params: 3 Sets × 10 Reps • Tempo 3-1-1-0 • 75s Rest. Hold a 12kg backpack at 90° neutral elbow flexion, supinate cleanly under load, lower smoothly, and reset.'
  },
  {
    id: 'arm_241',
    name: 'Isometric Door-Frame 120-Degree Triceps Hold',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.2,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Lateral & Medial Head) | Params: 3 Sets × 25s Max Effort • 75s Rest. Brace knuckles against an overhead jamb with elbows bent 120°; exert maximal upward isometric extension torque.'
  },
  {
    id: 'arm_242',
    name: 'Band-Loaded Pronator Teres Stick Leverage',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.5,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Pronator Teres, Pronator Quadratus | Params: 3 Sets × 12-15 Reps/Arm • Tempo 2-1-2-0 • 60s Rest. Anchor a band to the distal end of a short rod held at 90° elbow flexion; pronate wrist forcefully against the rotational lever.'
  },
  {
    id: 'arm_243',
    name: 'Band-Loaded Supinator Stick Leverage',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.6,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Supinator, Biceps Brachii | Params: 3 Sets × 12-15 Reps/Arm • Tempo 2-1-2-0 • 60s Rest. Grip one end of a short lever stick anchored by a band; rotate cleanly from pronation into peak supination without shoulder rotation.'
  },
  {
    id: 'arm_244',
    name: 'Close-Grip Knuckle Push-Up On Mat',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii, Forearm Stabilizers | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Support narrow plank on closed fists with neutral wrists stacked rigidly beneath shoulders; lower with tucked elbows and lock out cleanly.'
  },
  {
    id: 'arm_245',
    name: 'Heavy Band Seated Overhead Single-Rope Extension',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 4 Sets × 12 Reps • Tempo 3-1-1-0 • 75s Rest. Sit over a heavy band threaded through a towel loop behind the neck; extend smoothly overhead to exploit stretch-mediated long-head tension (Maeo et al. 2022).'
  },
  {
    id: 'arm_246',
    name: 'Backpack Unilateral Cheat-Free Wall Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii | Params: 3 Sets × 10 Reps/Arm • Tempo 3-1-1-0 • 75s Rest. Brace upper back flat against a wall holding a 12kg backpack strap; isolate pure elbow flexion without hip swing.'
  },
  {
    id: 'arm_247',
    name: 'Narrow-Base Negative Chin-Up Top-Half Pulse',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachialis | Params: 4 Sets × 6-8 Reps • Tempo 3-2-1-0 • 90s Rest. Pull to chin-over-bar with narrow 6-inch supinated hands, pause 2 seconds, lower strictly to 90° elbow flexion, and pull back up.'
  },
  {
    id: 'arm_248',
    name: 'Backpack Cross-Chest Lying Triceps Extension',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Lateral & Long Head) | Params: 3 Sets × 10-12 Reps/Arm • Tempo 3-1-1-0 • 75s Rest. Lie flat holding a 10kg backpack handle vertically above one shoulder; flex elbow diagonally toward opposite pectoral and press upward.'
  },
  {
    id: 'arm_249',
    name: 'Standing Cable Straight-Bar Fat-Grip Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Brachioradialis, Forearm Flexors, Biceps Brachii | Params: 4 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Snap thick grips onto a low-pulley straight bar (Krings et al. 2021); curl smoothly under constant cable torque.'
  },
  {
    id: 'arm_250',
    name: 'Seated EZ-Bar 45-Degree Incline Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii (Long Head) | Params: 4 Sets × 10 Reps • Tempo 3-1-1-0 • 75s Rest. Lean back on a 45° incline bench holding a medium EZ-bar with arms hanging behind the torso; stretches long head cleanly (Oliveira et al. 2009).'
  },
  {
    id: 'arm_251',
    name: 'Cable Single-Arm Straight-Bar Pushdown',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Lateral & Medial Head) | Params: 3 Sets × 12 Reps/Arm • Tempo 2-1-2-0 • 60s Rest. Stand slightly offset at a high pulley holding a single short handle pronated; drive cleanly to lockout without shoulder depression.'
  },
  {
    id: 'arm_252',
    name: 'Barbell Flat Bench Narrow-Grip Lockout Press',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 8-10 Reps • Tempo 2-1-1-0 • 90s Rest. Set power rack pins at mid-chest height with narrow biacromial grip (Saeterbakken & Lehman); press strictly from pins through heavy terminal triceps lockout.'
  },
  {
    id: 'arm_253',
    name: 'Machine Seated Triceps Dip Stack',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Keep torso upright against backrest with parallel handles rotated inward; press vertically downward for continuous triceps loading.'
  },
  {
    id: 'arm_254',
    name: 'EZ-Bar Standing Reverse Fat-Grip Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Brachioradialis, Forearm Extensors | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Place thick grip adapters on an EZ-bar held pronated; drives synergistic brachioradialis and extensor carpi radialis activation.'
  },
  {
    id: 'arm_255',
    name: 'Cable High-Pulley Dual-Rope Behind-Head Extension',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 4 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Face away from an elevated pulley holding a long rope behind the neck; lean forward 30° and extend cleanly overhead (Maeo et al. 2022).'
  },
  {
    id: 'arm_256',
    name: 'Barbell Preacher Bench Supinated Full-ROM Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii (Distal), Brachialis | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. Rest armpits over a 45° preacher pad holding a straight barbell; descend carefully into near-full extension before flexing.'
  },
  {
    id: 'arm_257',
    name: 'Cable Low-Pulley Rope Cross-Body Hammer Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Brachialis, Brachioradialis | Params: 3 Sets × 12 Reps/Arm • Tempo 2-1-2-0 • 60s Rest. Pull a single rope knot diagonally across the sternum from a low pulley; emphasizes brachialis mechanical line of action.'
  },
  {
    id: 'arm_258',
    name: 'EZ-Bar Overhead Seated Triceps Extension',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 8.0,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 4 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Sit braced on a low-back bench holding an EZ-bar overhead; lower behind the skull into deep long-head stretch before driving to vertical lockout.'
  },
  {
    id: 'arm_259',
    name: 'Machine Seated Biceps Isolation Cam Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii | Params: 3 Sets × 10-12 Reps • Tempo 3-2-1-0 • 75s Rest. Align elbow condyles directly with cam rotation axis; hold 2-second peak flexion against matched cam resistance.'
  },
  {
    id: 'arm_260',
    name: 'Cable Flat-Bench Lying Straight-Bar Pushdown-Extension',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 75s Rest. Lie flat with head toward a high cable stack holding a straight bar; keep upper arms angled 15° back and extend cleanly forward.'
  },

  // ============================================================================
  // BATCH 3 — ADVANCED TIER — 25 EXERCISES (17 HOME, 8 GYM) | EMG SCORE: 8.1 – 9.2
  // Training age: 3–4 years | Unilateral load, high mechanical disadvantage
  // ============================================================================
  {
    id: 'arm_261',
    name: 'Ring Unilateral Bodyweight Skullcrusher',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (All 3 Heads) | Params: 4 Sets × 6-8 Reps/Arm • Tempo 3-1-1-0 • 120s Rest. In a staggered plank holding a single low ring, lower head cleanly past the hand via unilateral elbow flexion while bracing against rotation and extend strongly.'
  },
  {
    id: 'arm_262',
    name: 'Ring Supinated Narrow-Grip Inverted Chin Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachioradialis | Params: 4 Sets × 8-10 Reps • Tempo 3-2-1-0 • 90s Rest. Elevate heels on a high box beneath two rings held shoulder-width supinated; pull chest strictly up by flexing elbows toward the forehead.'
  },
  {
    id: 'arm_263',
    name: 'Heavy Backpack One-Arm Concentration Zottman',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachioradialis, Pronators | Params: 4 Sets × 8 Reps/Arm • Tempo 4-1-1-0 • 90s Rest. Brace elbow hard against inner thigh holding a 16kg backpack handle; curl supinated, pronate at peak, and lower for 4s pronated.'
  },
  {
    id: 'arm_264',
    name: 'Backpack-Loaded Ring Bulgarian Triceps Dip',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 6-8 Reps • Tempo 3-1-1-0 • 120s Rest. Wearing a strapped 15kg backpack on rings, flare elbows slightly on descent then rotate palms aggressively inward into terminal triceps extension.'
  },
  {
    id: 'arm_265',
    name: 'Wall Handstand Partial Forearm-Touch Extension',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Lateral & Long Head) | Params: 4 Sets × 6-8 Reps • Tempo 3-1-1-0 • 120s Rest. Facing away from a wall in a handstand, bend elbows simultaneously until forearms hover two inches above the mat and drive forcefully to lockout.'
  },
  {
    id: 'arm_266',
    name: 'Ring Straight-Arm Pelican Hold At 45-Degree Extension',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Distal Tendon & Long Head) | Params: 4 Sets × 15s Hold • 120s Rest. Lean forward on turned-out rings into 45° shoulder hyperextension with locked straight arms to stimulate intense distal biceps tendon remodeling.'
  },
  {
    id: 'arm_267',
    name: 'Heavy Backpack 5-Second Eccentric Diamond Push-Up',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 8-10 Reps • Tempo 5-1-1-0 • 90s Rest. Wear an 18kg strapped backpack with narrow diamond hand placement (Cogley et al. 2005); resist a strict 5-second eccentric descent before explosive lockout.'
  },
  {
    id: 'arm_268',
    name: 'Single-Arm Heavy Band Behind-Back Bayesian Hold',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Long Head) | Params: 4 Sets × 8-10 Reps/Arm • Tempo 3-2-1-0 • 75s Rest. Anchor a thick band low behind you; hold 2 seconds at 60° flexed long-head stretch position before driving to peak supination.'
  },
  {
    id: 'arm_269',
    name: 'Heavy Band + Backpack Double-Resistance Hammer Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Brachialis | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. Thread a thick band underfoot through a 15kg backpack loop to combine gravity mid-range torque with ascending band peak tension.'
  },
  {
    id: 'arm_270',
    name: 'Ring Inverted Tuck-Lever Biceps Pull-Up',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachioradialis | Params: 4 Sets × 6-8 Reps • Tempo 3-1-1-0 • 120s Rest. Hold a tucked inverted hang on rings with narrow supinated wrists; flex elbows strictly to pull hips and torso up between the rings.'
  },
  {
    id: 'arm_271',
    name: 'Heavy Backpack Seated Towel Wrist Roller Overload',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.2,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Forearm Flexors, Extensors, Brachioradialis | Params: 4 Sets × 3 Full Up-Down Cycles • 90s Rest. Rest elbows on a high support holding a thick rod suspending a 15kg backpack; wind slowly up and resist eccentric unwinding.'
  },
  {
    id: 'arm_272',
    name: 'Unilateral Banded Overhead Long-Head 5s Eccentric',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 4 Sets × 8-10 Reps/Arm • Tempo 5-1-1-0 • 75s Rest. Anchor a heavy band behind the heel; extend overhead and absorb a controlled 5-second eccentric stretch into deep shoulder flexion.'
  },
  {
    id: 'arm_273',
    name: 'Parallel Bar Narrow Triceps L-Sit Slow Negative',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 6 Reps • Tempo 6-1-X-0 • 120s Rest. Lock legs horizontally in an L-sit on narrow bars; sink smoothly for 6 full seconds into deep elbow flexion and press straight back to lockout.'
  },
  {
    id: 'arm_274',
    name: 'Heavy Backpack Reverse-Grip Bench Preacher Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Forearm Extensors | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. Brace upper arms on an inclined pad gripping a dowel threaded through an 18kg backpack with pronated palms; curl strictly.'
  },
  {
    id: 'arm_275',
    name: 'Pseudo-Planche Narrow Finger-Back Triceps Press',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii, Distal Biceps Stabilizer | Params: 4 Sets × 6-8 Reps • Tempo 3-1-1-0 • 120s Rest. Plant hands narrow with fingers turned 180° backward beside hips; lean forward, bend elbows tight along ribs, and press to locked straight arms.'
  },
  {
    id: 'arm_276',
    name: 'Ring False-Grip One-Arm Assisted Curl-In',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Forearm Flexors, Biceps Brachii, Brachioradialis | Params: 3 Sets × 5-6 Reps/Arm • Tempo 3-1-1-0 • 120s Rest. Set a deep false grip on one high ring with two fingers of the off-hand assisting on a lower strap; curl cleanly to chest.'
  },
  {
    id: 'arm_277',
    name: 'Heavy Banded Pronation-to-Supination Isometric Complex',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.1,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Pronator Teres, Supinator, Brachioradialis | Params: 4 Sets × 20s Alternating Holds/Arm • 75s Rest. Fix elbow at 90° and resist high lateral then medial band pull through isometric rotational blocks.'
  },
  {
    id: 'arm_278',
    name: 'Barbell Flat Bench Reverse-Grip JM Press',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Medial & Lateral Head) | Params: 4 Sets × 6-8 Reps • Tempo 3-1-1-0 • 120s Rest. Using rack pins and a supinated biacromial grip, lower bar along an arc toward the upper chest/neck and press strictly via elbow extension.'
  },
  {
    id: 'arm_279',
    name: 'Cable Stacked Single-Arm Bayesian Peak Hold',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii (Long Head) | Params: 4 Sets × 8-10 Reps/Arm • Tempo 3-2-1-0 • 90s Rest. Face away from a heavy low pulley with humerus fixed behind torso (Kassiano et al.); hold 2 seconds at peak supination before slow 3s eccentric.'
  },
  {
    id: 'arm_280',
    name: 'EZ-Bar Preacher Bench 6s Eccentric Overload',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii (Distal), Brachialis | Params: 4 Sets × 6-8 Reps • Tempo 6-1-1-0 • 120s Rest. Curl a heavy EZ-bar on a 45° preacher pad and fight a brutal 6-second eccentric stretch into bottom range (Pedrosa et al. 2023).'
  },
  {
    id: 'arm_281',
    name: 'Cable High-Pulley Straight-Bar Overhead Lean Extension',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. Face away from an upper stack in a deep lunge with a straight bar behind the head; extend smoothly overhead under heavy cable tension (Maeo et al. 2022).'
  },
  {
    id: 'arm_282',
    name: 'Machine Plate-Loaded Converging Triceps Dip',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. Strap waist into a plate-loaded converging dip machine with upright torso and narrow handles; press down heavily to full lockout.'
  },
  {
    id: 'arm_283',
    name: 'Barbell Standing Fat-Grip Pronated Reverse Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Brachioradialis, Forearm Extensors, Pronators | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. Attach thick grips onto a loaded straight barbell held pronated (Krings et al. 2021); builds massive brachioradialis and forearm stiffness.'
  },
  {
    id: 'arm_284',
    name: 'Cable Dual-Pulley Seated Concentration Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii | Params: 4 Sets × 10 Reps • Tempo 3-2-1-0 • 90s Rest. Sit straddling a flat bench between two low cable pulleys with both triceps braced firmly against inner knees; execute bilateral concentration curls.'
  },
  {
    id: 'arm_285',
    name: 'EZ-Bar Decline Bench Behind-Head Skullcrusher',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.2,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Long & Lateral Head) | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. On a steep decline bench, lower a heavy EZ-bar completely behind the bench edge to maximize long-head excursion and regional hypertrophy (Wakahara et al. 2013).'
  },

  // ============================================================================
  // BATCH 3 — ELITE TIER — 15 EXERCISES (11 HOME, 4 GYM) | EMG SCORE: 9.3 – 10.0
  // Hyper-advanced levers, extreme mechanical disadvantage & STRICT 1.5 PROTOCOL
  // ============================================================================
  {
    id: 'arm_286',
    name: 'Weighted 25kg Ring Bulgarian Triceps Dip 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 4-5 Reps (25kg Pack, Strict 1.5 Protocol) • 180s Rest. Wearing a strapped 25kg pack on rings, descend to deep Bulgarian dip stretch, press halfway to ring support, sink back cleanly, and lock out.'
  },
  {
    id: 'arm_287',
    name: 'Hyper-Advanced One-Arm Pelican Eccentric Hold 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Distal Tendon & Long Head), Brachialis | Params: 4 Sets × 3 Reps/Arm (Strict 1.5 Protocol) • 180s Rest. Lower unilaterally on a supinated ring into extreme shoulder hyperextension, pull halfway out of stretch, sink back for 2s pause, and reset.'
  },
  {
    id: 'arm_288',
    name: 'Weighted 15kg Iron Cross Biceps Pulse 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Distal Tendon), Brachialis | Params: 4 Sets × 3 Pulses (15kg Pack, Strict 1.5 Protocol) • 180s Rest. Hold a supinated Iron Cross loaded with a 15kg pack, press halfway toward support, lower cleanly back to horizontal cross, hold 2s, and clear.'
  },
  {
    id: 'arm_289',
    name: 'Weighted 20kg Ring Unilateral Skullcrusher 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 4-5 Reps/Arm (20kg Pack, Strict 1.5 Protocol) • 180s Rest. Suspended asymmetrically on one ring under a 20kg pack, drop head deep past wrist, extend halfway, re-sink into deep triceps stretch, and lock out.'
  },
  {
    id: 'arm_290',
    name: 'Hyper-Advanced Full-Lay Front-Lever Bicep Curl 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachioradialis | Params: 4 Sets × 3-4 Reps (Strict 1.5 Protocol) • 180s Rest. Hold a horizontal full front lever with supinated narrow grip; curl elbows strictly toward the bar, extend halfway to 90°, re-curl to bar, and lower.'
  },
  {
    id: 'arm_291',
    name: 'Weighted 25kg Narrow L-Sit Parallel Dip 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 4-6 Reps (25kg Pack, Strict 1.5 Protocol) • 180s Rest. Hold horizontal L-sit legs wearing a 25kg backpack on narrow bars; sink upright past 90°, press halfway, drop back cleanly, and lock out forcefully.'
  },
  {
    id: 'arm_292',
    name: 'Straddle Planche Straight-Arm Bicep Lean 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Distal Tendon), Brachialis | Params: 4 Sets × 3 Cycles (Strict 1.5 Protocol) • 180s Rest. With hands rotated 180° backward on parallettes, press forward into horizontal straddle planche under extreme biceps shear, rock halfway back, re-lean 2s, and lower.'
  },
  {
    id: 'arm_293',
    name: 'Weighted 20kg Suspended Ring Hefesto Pull 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Pronator Teres, Brachialis | Params: 4 Sets × 3-4 Reps (20kg Pack, Strict 1.5 Protocol) • 180s Rest. Wearing a 20kg pack behind rings in a rear hang, curl hips cleanly upward, lower halfway to 90°, re-curl to support, and descend slowly.'
  },
  {
    id: 'arm_294',
    name: 'Elevated Deficit Handstand Tiger-Bend Press 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (All 3 Heads) | Params: 4 Sets × 3-5 Reps (Strict 1.5 Protocol) • 180s Rest. Perform tiger-bend presses on parallel blocks for deficit head clearance; sink below hands onto forearms, press halfway, drop back to forearms, and lock out vertically.'
  },
  {
    id: 'arm_295',
    name: 'Weighted 15kg One-Arm False-Grip Ring Curl 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Forearm Flexors, Biceps Brachii, Brachioradialis | Params: 4 Sets × 4 Reps/Arm (15kg Pack, Strict 1.5 Protocol) • 180s Rest. Maintain deep wrist false grip on one ring under a 15kg pack; curl to chest, lower halfway to 90°, re-curl, and descend.'
  },
  {
    id: 'arm_296',
    name: 'Inverted Victorian-to-Pelican Ring Transition 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Forearm Supinators | Params: 4 Sets × 3 Reps (Strict 1.5 Protocol) • 180s Rest. Pivot on supinated rings between straight-arm horizontal Victorian tension and deep pelican hyperextension; pulse halfway through the sticking arc, re-hold 2s, and finish.'
  },
  {
    id: 'arm_297',
    name: 'Heavy Barbell Reverse-Grip Bench Press 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 4-5 Reps (Strict 1.5 Protocol) • 180s Rest. Grip Olympic barbell shoulder-width supinated with safeties set (Lehman 2005); lower with tucked elbows to lower chest, press halfway, touch chest cleanly, and drive to lockout.'
  },
  {
    id: 'arm_298',
    name: 'Max-Stack Cable Dual-Crucifix Curl 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii (Short & Long Head) | Params: 4 Sets × 5-6 Reps (Strict 1.5 Protocol) • 180s Rest. Between heavy high cable stacks with arms abducted 90°, curl hands cleanly behind ears, extend halfway to 90°, re-curl to peak squeeze, and lower.'
  },
  {
    id: 'arm_299',
    name: 'Heavy EZ-Bar Decline Skullcrusher Overload 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Long & Lateral Head) | Params: 4 Sets × 4-6 Reps (Strict 1.5 Protocol) • 180s Rest. On a steep decline bench (Wakahara et al. 2012), lower heavy EZ-bar past the head, extend halfway out of deep stretch, sink back cleanly, and drive to lockout.'
  },
  {
    id: 'arm_300',
    name: 'Max-Pin Machine Unilateral Preacher Curl 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.4,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii (Distal), Brachialis | Params: 4 Sets × 5-6 Reps/Arm (Strict 1.5 Protocol) • 180s Rest. Under heavy unilateral cam resistance (Pedrosa et al. 2023), lower into full stretch, curl halfway through bottom arc, drop back into stretch, and complete full flexion.'
  },

  // ============================================================================
  // BATCH 4 — BEGINNER TIER — 22 EXERCISES (16 HOME, 6 GYM) | EMG SCORE: 4.0 – 6.0
  // Training age: 1–1.5 months | Wall/incline support & stable flexion/extension
  // ============================================================================
  {
    id: 'arm_301',
    name: 'Wall-Leaning Terminal 30-Degree Triceps Lockout',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.2,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Lateral & Medial Head) | Params: 3 Sets × 15 Reps • Tempo 2-1-2-0 • 45s Rest. Lean palms narrow against a wall and pulse strictly through the terminal 30° elbow extension arc (Signorile/Davidson terminal lockout recruitment).'
  },
  {
    id: 'arm_302',
    name: 'Incline Wall-Slide Biceps Isometric Brace',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.0,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii | Params: 3 Sets × 20s Hold • 45s Rest. Press back of forearms lightly against a smooth wall at 90° elbow flexion with supinated palms; engage isometric biceps tension without upper-trap shrugging.'
  },
  {
    id: 'arm_303',
    name: 'Seated Light Band Pronated-Start Supination',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Supinator, Biceps Brachii | Params: 3 Sets × 15 Reps/Arm • Tempo 2-1-2-0 • 45s Rest. Start from full pronation to stretch the deep supinator per intramuscular EMG findings, then rotate smoothly to supination with elbow braced on thigh.'
  },
  {
    id: 'arm_304',
    name: 'Seated Light Band Distal-RUJ Pronation Stabilizer',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Pronator Quadratus, Pronator Teres | Params: 3 Sets × 15 Reps/Arm • Tempo 2-1-2-0 • 45s Rest. Use low baseline band tension at 90° elbow bend to activate the deep pronator quadratus DRUJ stabilizer cleanly.'
  },
  {
    id: 'arm_305',
    name: 'Doorframe Split-Stance Band Curl-to-Pressdown Transition',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachioradialis | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 60s Rest. Face a chest-level door anchor with light band tension; pull palms cleanly toward collarbones while pinning elbows forward.'
  },
  {
    id: 'arm_306',
    name: 'Kneeling Bench Narrow Forearm Triceps Hover',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 60s Rest. Kneel facing a padded bench with forearms resting parallel; press through the palms to lift elbows two inches off cushion smoothly.'
  },
  {
    id: 'arm_307',
    name: 'Seated Band Neutral-to-Pronated Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.6,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Pronator Teres | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 60s Rest. Sit over an underfoot band starting neutral and rotating cleanly into pronation on ascent per Naito reciprocal elbow flexor control.'
  },
  {
    id: 'arm_308',
    name: 'Standing Band Single-Arm High-Angle Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Short Head) | Params: 3 Sets × 12 Reps/Arm • Tempo 3-1-1-0 • 60s Rest. Stand sideways to an overhead band anchor with upper arm raised 75°; curl fist cleanly toward the ear.'
  },
  {
    id: 'arm_309',
    name: 'Light Backpack Seated Alternating Hammer Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Brachialis | Params: 3 Sets × 10 Reps/Arm • Tempo 3-1-1-0 • 60s Rest. Sit upright holding a 4kg backpack loop in one neutral hand at a time; flex smoothly along the sagittal plane.'
  },
  {
    id: 'arm_310',
    name: 'Light Backpack Flat-Floor Alternating Skullcrusher',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.1,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 3 Sets × 10 Reps/Arm • Tempo 3-1-1-0 • 60s Rest. Lie flat on a mat supporting a 4kg backpack handle vertically with one hand; lower gently toward opposite shoulder and press up.'
  },
  {
    id: 'arm_311',
    name: 'Incline Wall Narrow-Thumb Diamond Pushaway',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 60s Rest. Form a narrow diamond with thumbs and index fingers against a wall at sternum level; lower forehead smoothly and drive elbows straight.'
  },
  {
    id: 'arm_312',
    name: 'Floor-Seated Band Lengthened-Arc Biceps Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Distal) | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Sit back far enough from a low anchor so tension exists from 0° full extension; curl strictly through the bottom 60° arc (Pedrosa/Goto partial ROM).'
  },
  {
    id: 'arm_313',
    name: 'Bench-Edge Seated Bodyweight Triceps Pulse',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 3 Sets × 12 Reps • Tempo 2-1-2-0 • 60s Rest. With knees bent at 90° and palms narrow on a bench edge, sink only halfway down and press cleanly to terminal lockout.'
  },
  {
    id: 'arm_314',
    name: 'Light Backpack Seated Ulnar Wrist Tilt',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.1,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Flexor Carpi Ulnaris, Extensor Carpi Ulnaris | Params: 3 Sets × 15 Reps/Arm • Tempo 2-1-2-0 • 45s Rest. Rest forearm across knee holding a 3kg backpack hanging off the front of a dowel; tilt pinky side upward.'
  },
  {
    id: 'arm_315',
    name: 'Standing Light Band Supinated-to-Neutral Eccentric Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.0,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachioradialis | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 60s Rest. Curl a light underfoot band supinated, turn wrists neutral at top, and lower smoothly for 3 seconds (Staudenmann & Taube).'
  },
  {
    id: 'arm_316',
    name: 'Door-Anchored Band Overhead 120-Degree Stretch Hold',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.2,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 3 Sets × 20s Hold • 60s Rest. Hold a light band overhead at 120° deep elbow flexion to condition passive and active long-head triceps length-tension safely.'
  },
  {
    id: 'arm_317',
    name: 'Cable Single-Arm Low-Pulley Preacher Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.6,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii, Brachialis | Params: 3 Sets × 12 Reps/Arm • Tempo 3-1-1-0 • 60s Rest. Rest one upper arm cleanly on an angled preacher pad facing a light cable pulley; flex smoothly with constant bottom-to-top load.'
  },
  {
    id: 'arm_318',
    name: 'EZ-Bar Standing Narrow-Camber Light Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.5,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii (Long Head), Brachioradialis | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 60s Rest. Grip the inner narrow bends of a light EZ-bar with elbows pinned at ribs; curl cleanly with controlled 3s eccentric.'
  },
  {
    id: 'arm_319',
    name: 'Cable Rope Pronated-Spread Triceps Pushdown',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.7,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Lateral Head) | Params: 3 Sets × 12-15 Reps • Tempo 2-1-2-0 • 60s Rest. Using a light rope at a high stack, push downward and pronate wrists outward at bottom lockout (Hussain et al. grip rotation).'
  },
  {
    id: 'arm_320',
    name: 'Machine Seated Triceps Kickback-Style Extension',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.4,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Long & Lateral Head) | Params: 3 Sets × 12 Reps • Tempo 2-1-2-0 • 60s Rest. Sit tall in a selectorized rear-extension triceps machine with light pin; drive handles back smoothly past the hip line.'
  },
  {
    id: 'arm_321',
    name: 'Barbell Seated Light Palmar Wrist Roll',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.2,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Forearm Flexors | Params: 3 Sets × 15 Reps • Tempo 2-1-2-0 • 60s Rest. Rest supinated forearms across a flat bench holding a light straight bar; unroll smoothly to fingertips then close grip and curl wrists.'
  },
  {
    id: 'arm_322',
    name: 'Machine Bilateral Reverse-Grip Curl (Light Pin)',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.8,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Brachioradialis, Forearm Extensors | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 60s Rest. Place palms pronated onto the top handles of a preacher curl machine with light pin weight; flex smoothly.'
  },

  // ============================================================================
  // BATCH 4 — INTERMEDIATE TIER — 38 EXERCISES (26 HOME, 12 GYM) | EMG SCORE: 6.1 – 8.0
  // Training age: 3–4 months | Unassisted bodyweight & moderate free-weight loads
  // ============================================================================
  {
    id: 'arm_323',
    name: 'Bodyweight Narrow-Elbow Sphinx-to-Diamond Press',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 8-12 Reps • Tempo 3-1-1-0 • 75s Rest. Begin in a narrow forearm plank, press cleanly onto diamond palms, perform one full diamond push-up, and lower back onto forearms.'
  },
  {
    id: 'arm_324',
    name: 'Backpack Unilateral 120-Degree Lengthened Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Distal), Brachialis | Params: 4 Sets × 10 Reps/Arm • Tempo 3-1-1-0 • 75s Rest. Lean forward slightly against a backrest so tension loads the bottom 0°–70° arc of a 12kg backpack curl (Pedrosa/Nunes lengthened partials).'
  },
  {
    id: 'arm_325',
    name: 'Heavy Band Standing Pronated-Forearm Kickback',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Lateral & Long Head) | Params: 3 Sets × 12-15 Reps • Tempo 2-1-2-0 • 60s Rest. Hinge 45° standing on a medium-heavy band with pronated palms; drive cleanly to 0° lockout for peak Signorile triceps MVIC.'
  },
  {
    id: 'arm_326',
    name: 'Backpack-Weighted Bench-Supported Single-Arm Dip',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 3 Sets × 10 Reps • Tempo 3-1-1-0 • 75s Rest. Sit with straight legs on heels and a 12kg backpack on thighs; lower smoothly with elbows pointed straight behind ribs and lock out.'
  },
  {
    id: 'arm_327',
    name: 'Door-Anchored Band High-Angle Supinated Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Short Head Peak) | Params: 4 Sets × 12 Reps • Tempo 2-2-2-0 • 75s Rest. Anchor a heavy band at shoulder height facing the door; extend arms horizontally forward and curl fists tightly toward the chin.'
  },
  {
    id: 'arm_328',
    name: 'Backpack Seated Radial-to-Ulnar Lever Rotation',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Pronator Teres, Supinator, Brachioradialis | Params: 3 Sets × 12 Reps/Arm • Tempo 3-1-3-0 • 60s Rest. Hold an offset dowel loaded with an 8kg backpack at 90° elbow flexion; rotate smoothly between pronation and supination under torque.'
  },
  {
    id: 'arm_329',
    name: 'Bodyweight Wide-Feet Narrow-Grip Elevated Push-Up',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Place palms inside shoulder width on two stable low blocks with wide feet; drop chest deep between blocks and drive through triceps.'
  },
  {
    id: 'arm_330',
    name: 'Heavy Band Unilateral Behind-Neck Long-Head Extension',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 4 Sets × 10-12 Reps/Arm • Tempo 3-1-1-0 • 75s Rest. Anchor a heavy band under the same-side heel; sink into 120° deep elbow flexion overhead and drive straight up (Maeo et al. 2022).'
  },
  {
    id: 'arm_331',
    name: 'Backpack Towel-Wrapped Reverse Barbell-Mimic Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Forearm Extensors | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Thread a thick broomstick wrapped in a towel through a 12kg backpack (Krings et al. 2021 thick-grip EMG); curl pronated cleanly.'
  },
  {
    id: 'arm_332',
    name: 'Inverted Table-Edge Narrow Chin Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachioradialis | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. Hang beneath a thick table edge with hands spaced 6 inches apart supinated; keep hips locked straight and curl forehead up.'
  },
  {
    id: 'arm_333',
    name: 'Heavy Band Terminal 30-Degree Triceps Lockout Pulse',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Lateral & Medial Head) | Params: 3 Sets × 15 Reps • Tempo 1-2-1-0 • 60s Rest. At a high door anchor with maximal band tension, hold elbows at 30° flexion and lock out forcefully with 2-second peak squeeze.'
  },
  {
    id: 'arm_334',
    name: 'Backpack Standing Alternating Cross-Body Zottman',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Brachialis, Brachioradialis, Pronator Teres | Params: 3 Sets × 10 Reps/Arm • Tempo 3-1-1-0 • 75s Rest. Curl a 10kg backpack supinated toward the midline, rotate fully pronated at peak, and lower across 3 seconds.'
  },
  {
    id: 'arm_335',
    name: 'Bodyweight Decline Forearm Plank-to-Extension',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 75s Rest. Elevate feet on a chair in a narrow forearm plank; press simultaneously through both palms to lift forearms clear into locked straight arms.'
  },
  {
    id: 'arm_336',
    name: 'Heavy Band Standing Waiter Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Short Head) | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Anchor a band underfoot and press palms upward underneath a flat plate or wooden board held horizontally; curl without wrist flexion.'
  },
  {
    id: 'arm_337',
    name: 'Backpack Seated Forearm Pronation-Only Overload',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Pronator Teres, Pronator Quadratus | Params: 3 Sets × 12 Reps/Arm • Tempo 2-1-2-0 • 60s Rest. Rest forearm across knee holding an asymmetric 8kg backpack lever; pull forcefully into pronation against torque load.'
  },
  {
    id: 'arm_338',
    name: 'Backpack Seated Forearm Supination-Only Overload',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Supinator, Biceps Brachii | Params: 3 Sets × 12 Reps/Arm • Tempo 2-1-2-0 • 60s Rest. Hold an offset 8kg backpack lever with elbow braced at 90°; rotate cleanly from pronation into maximal supination.'
  },
  {
    id: 'arm_339',
    name: 'Heavy Band 45-Degree Lean Behind-Back Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Long Head) | Params: 4 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Step far forward from a low door anchor and lean torso 45° forward while arms extend back; maximizes long-head stretch curve.'
  },
  {
    id: 'arm_340',
    name: 'Bodyweight Narrow Tiger-Tap Kneeling Extension',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. From a kneeling elevated pike, flex elbows directly back until forearms tap the mat simultaneously and drive cleanly up.'
  },
  {
    id: 'arm_341',
    name: 'Backpack-Weighted Isometric 90-Degree Hammer Hold',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Brachialis | Params: 3 Sets × 30s Hold • 75s Rest. Hold a 15kg backpack by neutral side straps strictly at 90° elbow flexion where Naito/Murray flexor synergy stabilizes fatigue.'
  },
  {
    id: 'arm_342',
    name: 'Doorframe Split-Stance Band Rope-Flare Pushdown',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Lateral Head) | Params: 4 Sets × 12 Reps • Tempo 2-1-2-0 • 75s Rest. Grip a high band with neutral thumbs and actively pull hands outward apart at 0° lockout for intense lateral-head recruitment.'
  },
  {
    id: 'arm_343',
    name: 'Isometric Wall 135-Degree Lengthened Biceps Hold',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.3,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Distal), Brachialis | Params: 3 Sets × 25s Hold/Arm • 75s Rest. Brace wrist against an immovable low sill with elbow at 135° near-extension and drive upward into isometric stretch torque.'
  },
  {
    id: 'arm_344',
    name: 'Backpack Unilateral Seated Preacher Lengthened Partial',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Distal) | Params: 3 Sets × 12 Reps/Arm • Tempo 3-1-1-0 • 75s Rest. Brace triceps over an inclined backrest holding a 12kg backpack; perform strict lengthened partials through the bottom 0°–70° arc (Pedrosa et al. 2023).'
  },
  {
    id: 'arm_345',
    name: 'Heavy Band Overhead Triceps Lengthened Partial',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 4 Sets × 12 Reps • Tempo 3-1-1-0 • 75s Rest. Anchor a heavy band behind the back; pulse cleanly through the deepest 120°–60° stretched overhead arc (Goto/Nunes/Maeo).'
  },
  {
    id: 'arm_346',
    name: 'Bodyweight Side-Plank Inverted Ring-Free Bicep Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachioradialis | Params: 3 Sets × 8-10 Reps/Side • Tempo 3-1-1-0 • 75s Rest. Grip a sturdy vertical doorpost or towel strap at hip height leaning sideways; curl torso cleanly toward the post.'
  },
  {
    id: 'arm_347',
    name: 'Backpack Standing 2-Pause Supinated Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii | Params: 3 Sets × 8-10 Reps • Tempo 3-2-1-0 • 75s Rest. Hold a 12kg backpack handle with supinated palms; pause 2 seconds at 60° flexion and 2 seconds at peak contraction.'
  },
  {
    id: 'arm_348',
    name: 'Bodyweight Narrow Chair-to-Chair Triceps Dip',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Suspend between two sturdy parallel chair backs with knees tucked; keep torso completely vertical to isolate triceps across deep elbow flexion.'
  },
  {
    id: 'arm_349',
    name: 'Cable High-Pulley Neutral-Grip Triceps Pushdown',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Lateral & Long Head) | Params: 4 Sets × 10-12 Reps • Tempo 2-1-2-0 • 75s Rest. Attach parallel neutral handles to a high cable stack (Hussain et al.); keep elbows tight to flanks and extend cleanly.'
  },
  {
    id: 'arm_350',
    name: 'EZ-Bar Standing 21s Partial-to-Full Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii (Distal & Mid-Belly), Brachioradialis | Params: 3 Sets × 21 Reps • Tempo 2-0-2-0 • 90s Rest. Execute 7 bottom lengthened reps (Pedrosa et al.), 7 top half reps, and 7 full-ROM EZ-bar curls without dropping bar.'
  },
  {
    id: 'arm_351',
    name: 'Barbell Flat Bench Pin-Lockout Close-Grip Press',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 6-8 Reps • Tempo 2-1-X-0 • 90s Rest. Set safety pins 3 inches off sternum with biacromial grip (Saeterbakken & Lehman); pause dead-stop on pins and press strongly through triceps.'
  },
  {
    id: 'arm_352',
    name: 'Cable Dual-Pulley High-Crucifix Isometric Hold',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii (Short Head) | Params: 3 Sets × 25s Hold • 75s Rest. Abduct arms between high pulleys and flex elbows cleanly to 90°; hold static peak tension against outward cable pull.'
  },
  {
    id: 'arm_353',
    name: 'Machine Seated Triceps Overhead Cam Extension',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 4 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Set seat low so elbows elevate high past ear level; drive smoothly through deep long-head stretch (Maeo et al. 2022).'
  },
  {
    id: 'arm_354',
    name: 'EZ-Bar Lying Floor Pin-Stop Skullcrusher',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 75s Rest. Lie flat on a mat using an EZ-bar; tap the outer plates lightly onto the floor behind the head to pause momentum before driving back up.'
  },
  {
    id: 'arm_355',
    name: 'Barbell Seated Fat-Grip Wrist Flexion',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Forearm Flexors (FCR, FCU) | Params: 3 Sets × 12-15 Reps • Tempo 2-1-2-0 • 60s Rest. Wrap thick sleeves around a barbell rested across knees (Krings et al. 2021); curl wrists smoothly upward.'
  },
  {
    id: 'arm_356',
    name: 'Cable Single-Arm Straight-Arm Behind-Hip Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii (Long Head) | Params: 3 Sets × 12 Reps/Arm • Tempo 3-1-1-0 • 75s Rest. Stand 2 feet ahead of a low cable holding a D-handle with shoulder extended behind hip; curl strictly through elbow.'
  },
  {
    id: 'arm_357',
    name: 'Machine Preacher Bench Lengthened-Partial Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii (Distal), Brachialis | Params: 4 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Perform continuous tension curls strictly through the bottom 0°–70° stretch arc on a preacher cam (Pedrosa et al. 2023).'
  },
  {
    id: 'arm_358',
    name: 'EZ-Bar Standing Wide-Camber Biceps Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii (Short Head) | Params: 4 Sets × 10 Reps • Tempo 2-1-1-0 • 75s Rest. Hold the outer angled camber of an EZ-bar wider than shoulders (Coratella et al. 2023); bias short-head peak contraction.'
  },
  {
    id: 'arm_359',
    name: 'Cable High-Pulley V-Bar Trunk-Lean Pushdown',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Long & Lateral Head) | Params: 4 Sets × 10-12 Reps • Tempo 2-1-2-0 • 75s Rest. Hinge torso forward 25° per Saeterbakken triceps trunk-lean mechanics; press V-bar smoothly downward past thighs.'
  },
  {
    id: 'arm_360',
    name: 'Barbell Standing Pronated Reverse Drag Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Brachioradialis, Pronator Teres, Brachialis | Params: 3 Sets × 10 Reps • Tempo 3-1-1-0 • 75s Rest. Grip barbell pronated shoulder-width; pull elbows straight back dragging the bar up the torso to hit brachioradialis.'
  },

  // ============================================================================
  // BATCH 4 — ADVANCED TIER — 25 EXERCISES (17 HOME, 8 GYM) | EMG SCORE: 8.1 – 9.2
  // Training age: 3–4 years | Unilateral load, high mechanical disadvantage
  // ============================================================================
  {
    id: 'arm_361',
    name: 'Ring Turned-Out Triceps Overhead Extension',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long & Lateral Head) | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. Lean into a deep overhead ring plank with arms beside ears; flex elbows past 110° into long-head stretch and drive to RTO lockout.'
  },
  {
    id: 'arm_362',
    name: 'Heavy Backpack One-Arm Seated Incline Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Long Head) | Params: 4 Sets × 8-10 Reps/Arm • Tempo 3-1-1-0 • 90s Rest. Sit reclined on a 45° support holding an 18kg backpack strap unilaterally behind the torso; exploit stretched long-head torque (Kassiano et al.).'
  },
  {
    id: 'arm_363',
    name: 'Ring Assisted One-Arm Pelican Eccentric',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Distal Tendon & Long Head), Brachialis | Params: 4 Sets × 4-5 Reps/Arm • Tempo 5-0-X-0 • 120s Rest. Shift 75% load onto one supinated ring arm with opposite fingertip stabilizing lower strap; descend slowly into shoulder hyperextension.'
  },
  {
    id: 'arm_364',
    name: 'Backpack-Loaded Elevated Pike Tiger-Bend',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 6-8 Reps • Tempo 3-1-1-0 • 120s Rest. Wear a strapped 12kg backpack in a box-elevated vertical pike; lower forearms cleanly to mat simultaneously and press to locked elbows.'
  },
  {
    id: 'arm_365',
    name: 'Heavy Band + Backpack Unilateral Concentration Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii | Params: 4 Sets × 8 Reps/Arm • Tempo 3-2-1-0 • 90s Rest. Anchor a thick band underfoot through a 15kg backpack loop braced against the inner thigh; combines free-weight mid-torque with ascending band peak load (Boeckh-Behrens).'
  },
  {
    id: 'arm_366',
    name: 'Ring Narrow-Grip Inverted L-Hang Biceps Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachioradialis | Params: 4 Sets × 6-8 Reps • Tempo 3-1-1-0 • 120s Rest. Hang beneath low rings with hips flexed in a rigid L-position; keep torso parallel to floor and curl head cleanly between hands.'
  },
  {
    id: 'arm_367',
    name: 'Heavy Backpack 6s Eccentric Parallel Triceps Dip',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 6 Reps • Tempo 6-1-X-0 • 120s Rest. Wear a 20kg backpack on narrow bars with upright torso; absorb a strict 6-second eccentric descent to build triceps tendon stiffness before driving up.'
  },
  {
    id: 'arm_368',
    name: 'Single-Arm Banded 0-Degree Pure Supinator Overload',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.2,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Supinator | Params: 4 Sets × 12 Reps/Arm • Tempo 2-2-2-0 • 60s Rest. Keep elbow locked straight at 0° per Basmajian EMG findings to isolate the deep supinator muscle against heavy medial band rotation torque.'
  },
  {
    id: 'arm_369',
    name: 'Heavy Banded 0-Degree Pure Pronator Overload',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Pronator Teres, Pronator Quadratus | Params: 4 Sets × 12 Reps/Arm • Tempo 2-2-2-0 • 60s Rest. With elbow straight at 0° beside hip, pull a thick laterally anchored band forcefully into pronation.'
  },
  {
    id: 'arm_370',
    name: 'Ring Pseudo-Planche Supinated Bicep Lean Pulse',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Distal Tendon), Brachialis | Params: 4 Sets × 15s Lean Hold • 120s Rest. Lock elbows completely on low turned-out rings and pulse shoulder forward past wrists, loading distal biceps tendon elasticity.'
  },
  {
    id: 'arm_371',
    name: 'Heavy Backpack Unilateral Overhead Lengthened Partial',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 4 Sets × 10 Reps/Arm • Tempo 3-1-1-0 • 90s Rest. Hold an 18kg backpack strap behind the neck with one arm; perform lengthened partials strictly in the 120°–60° stretched arc (Maeo/Pedrosa).'
  },
  {
    id: 'arm_372',
    name: 'Backpack-Loaded Ring Close-Grip Push-Up On Deficit',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. Wear a 15kg pack suspended in low narrow rings; sink chest deeply between hands and lock elbows forcefully into ring turnout.'
  },
  {
    id: 'arm_373',
    name: 'Single-Arm Bodyweight Chin-Up 60-Degree Isometric Lock',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachioradialis | Params: 3 Sets × 12s Hold/Arm • 120s Rest. Suspend on one supinated bar/ring at 60°–90° flexion with minimal off-hand towel fingertip guidance; hold maximal elbow flexor torque.'
  },
  {
    id: 'arm_374',
    name: 'Heavy Band + Towel Fat-Grip Inverted Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Forearm Flexors, Biceps Brachii | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. Loop a thick towel over a bar with a band anchored over hips; flex elbows under ascending tension and thick-grip fatigue (Krings et al.).'
  },
  {
    id: 'arm_375',
    name: 'Heavy Backpack Seated Single-Arm Zottman Preacher',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachioradialis, Pronators | Params: 4 Sets × 8 Reps/Arm • Tempo 4-1-1-0 • 90s Rest. Brace upper arm against an angled pad holding a 16kg backpack; curl supinated, pronate at peak, and resist a 4-second negative.'
  },
  {
    id: 'arm_376',
    name: 'Wall Handstand Narrow Diamond Lockout Press',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 5-7 Reps • Tempo 3-1-1-0 • 120s Rest. Balance chest-to-wall handstand with hands close inside shoulder width; lower halfway with tucked elbows toward wall and drive explosively up.'
  },
  {
    id: 'arm_377',
    name: 'Heavy Band Cross-Body Dual-Anchor Crucifix Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Short & Long Head) | Params: 4 Sets × 10 Reps • Tempo 3-2-1-0 • 75s Rest. Anchor two heavy bands high laterally; abduct arms to 90° and curl hands simultaneously behind ears with 2-second peak hold.'
  },
  {
    id: 'arm_378',
    name: 'Barbell Incline Bench Chest-Supported Spider Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii (Short Head) | Params: 4 Sets × 8-10 Reps • Tempo 3-2-1-0 • 90s Rest. Lie prone on a 45° bench holding a straight Olympic barbell perpendicular to floor; curl strictly to peak short-head squeeze (Oliveira et al. 2009).'
  },
  {
    id: 'arm_379',
    name: 'Cable Stacked Dual-Rope Overhead Long-Head Extension',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.2,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. Use a heavy dual-rope setup facing away from an upper stack; stretch deeply past 120° elbow flexion and extend cleanly (Maeo et al. 2022).'
  },
  {
    id: 'arm_380',
    name: 'EZ-Bar Preacher Bench Fat-Grip Distal Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Brachioradialis, Biceps Brachii (Distal), Forearm Flexors | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. Place thick silicone grips on a heavy EZ-bar on a 45° preacher pad (Krings 2021 + Pedrosa 2023 distal loading).'
  },
  {
    id: 'arm_381',
    name: 'Barbell Floor Close-Grip Eccentric Overload Press',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 6-8 Reps • Tempo 5-1-X-0 • 120s Rest. Lie on floor inside a power rack with narrow biacromial grip (Lehman 2005); lower over 5s until triceps rest flat on floor, pause dead-stop, and drive up.'
  },
  {
    id: 'arm_382',
    name: 'Cable Single-Arm Low-Pulley Reverse Concentration Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Brachioradialis, Forearm Extensors, Brachialis | Params: 4 Sets × 10 Reps/Arm • Tempo 3-2-1-0 • 75s Rest. Kneel beside a low pulley bracing triceps into inner knee with pronated grip; isolate pure brachioradialis flexion.'
  },
  {
    id: 'arm_383',
    name: 'Machine Seated Triceps Dip 5s Eccentric Overload',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 6-8 Reps • Tempo 5-1-1-0 • 90s Rest. Strap down in a heavy triceps dip stack with upright posture; resist a controlled 5-second upward return to build elbow-extensor stiffness.'
  },
  {
    id: 'arm_384',
    name: 'EZ-Bar Behind-Back Standing Wrist Flexion Overload',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.2,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Forearm Flexors (FCR, FCU), Pronator Teres | Params: 4 Sets × 12-15 Reps • Tempo 2-1-2-0 • 75s Rest. Grip a heavy EZ-bar behind glutes matching natural wrist angle; curl powerfully upward without elbow bend.'
  },
  {
    id: 'arm_385',
    name: 'Cable Dual-Pulley Cross-Body High Triceps Extension',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Long & Lateral Head) | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. Cross raw cable stops from a high dual pulley with upper arms fixed diagonally overhead; align resistance with Kholinne triceps vector and lock out.'
  },

  // ============================================================================
  // BATCH 4 — ELITE TIER — 15 EXERCISES (11 HOME, 4 GYM) | EMG SCORE: 9.3 – 10.0
  // Hyper-advanced levers, extreme mechanical disadvantage & STRICT 1.5 PROTOCOL
  // ============================================================================
  {
    id: 'arm_386',
    name: 'Weighted 30kg Ring RTO Triceps Dip 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 4-5 Reps (30kg Pack, Strict 1.5 Protocol) • 180s Rest. Loaded with a 30kg vest/backpack on gymnastic rings, sink into deep upright flexion, press halfway up, drop back cleanly, and lock out into full RTO.'
  },
  {
    id: 'arm_387',
    name: 'Hyper-Advanced Straddle Pelican-to-Iron-Cross 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Distal Tendon & Long Head), Brachialis | Params: 4 Sets × 3 Reps (Strict 1.5 Protocol) • 180s Rest. From full straight-arm pelican hyperextension on rings, pull to horizontal Iron Cross hold, pulse halfway up, sink back to cross, and clear.'
  },
  {
    id: 'arm_388',
    name: 'Weighted 20kg Full Ring Pelican Curl 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Long Head), Brachialis | Params: 4 Sets × 3-4 Reps (20kg Pack, Strict 1.5 Protocol) • 180s Rest. Wearing a strapped 20kg pack on rings, lower into full shoulder hyperextension, curl to support, drop halfway into stretch, re-curl, and descend.'
  },
  {
    id: 'arm_389',
    name: 'Weighted 25kg Impossible Parallel Dip 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long & Lateral Head) | Params: 4 Sets × 3-5 Reps (25kg Pack, Strict 1.5 Protocol) • 180s Rest. Keep torso strictly perpendicular to floor under a 25kg pack; hinge elbows backward to 90°, press halfway, drop back, and lock out.'
  },
  {
    id: 'arm_390',
    name: 'Hyper-Advanced Full Maltese Bicep Hold 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Distal Tendon), Forearm Supinators | Params: 4 Sets × 3 Cycles (Strict 1.5 Protocol) • 180s Rest. Hold a straight-body horizontal Maltese on low supinated rings for 2s, press halfway toward planche, sink cleanly back to horizontal, and clear.'
  },
  {
    id: 'arm_391',
    name: 'Weighted 20kg Elevated Ring Skullcrusher 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long & Lateral Head) | Params: 4 Sets × 4-6 Reps (20kg Pack, Strict 1.5 Protocol) • 180s Rest. Feet box-elevated with a 20kg pack on rings; drop head deep past hands, extend halfway, sink back cleanly into long-head stretch, and lock out.'
  },
  {
    id: 'arm_392',
    name: 'Full-Bodyweight Inverted Hefesto-to-Korean Dip 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Triceps Brachii, Pronator Teres | Params: 4 Sets × 3 Reps (Strict 1.5 Protocol) • 180s Rest. Curl from rear hang past waist into deep Korean triceps extension, press halfway to lockout, drop back into stretch, and drive clear.'
  },
  {
    id: 'arm_393',
    name: 'Weighted 20kg One-Arm Ring Bicep Curl 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii | Params: 4 Sets × 3-4 Reps/Arm (20kg Pack, Strict 1.5 Protocol) • 180s Rest. Lean steeply beneath a single ring under a 20kg pack; curl unilaterally to chest, lower halfway to 90°, re-curl cleanly, and descend over 4s.'
  },
  {
    id: 'arm_394',
    name: 'Weighted 10kg Handstand Tiger-Bend Press 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (All 3 Heads) | Params: 4 Sets × 3-4 Reps (10kg Pack, Strict 1.5 Protocol) • 180s Rest. Wearing a tight 10kg vest/pack in a wall handstand, lower onto both forearms simultaneously, press halfway, tap forearms back down, and lock out.'
  },
  {
    id: 'arm_395',
    name: 'One-Arm False-Grip Bar Curl-to-Chin Lock 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Forearm Flexors, Biceps Brachii, Brachioradialis | Params: 4 Sets × 3-4 Reps/Arm (Strict 1.5 Protocol) • 180s Rest. Hang from a thick bar with true unilateral false grip; pull chin cleanly above wrist, lower halfway to 90°, re-curl, and descend slowly.'
  },
  {
    id: 'arm_396',
    name: 'Weighted 15kg Front-Lever Narrow Bicep Row-Curl 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachioradialis | Params: 4 Sets × 3-5 Reps (15kg Pack, Strict 1.5 Protocol) • 180s Rest. Hold a horizontal tuck/straddle front lever wearing a 15kg pack with narrow supinated wrists; curl bar cleanly to brow, extend halfway, re-curl, and lower.'
  },
  {
    id: 'arm_397',
    name: 'Heavy Barbell Floor Close-Grip Press 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 4-5 Reps (Strict 1.5 Protocol) • 180s Rest. Grip Olympic barbell at biacromial width (Lehman 2005); lower triceps to floor dead-stop, press halfway to lockout, return cleanly to floor pause, and drive to full extension.'
  },
  {
    id: 'arm_398',
    name: 'Max-Stack Cable Dual-Bay Bayesian Curl 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii (Long Head) | Params: 4 Sets × 5-6 Reps (Strict 1.5 Protocol) • 180s Rest. Centered ahead of dual heavy low pulleys with humeri extended behind torso (Kassiano et al.), curl to peak squeeze, lower halfway into deep stretch, re-curl, and lower.'
  },
  {
    id: 'arm_399',
    name: 'Heavy EZ-Bar Fat-Grip Preacher Overload 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.4,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Brachioradialis, Biceps Brachii (Distal), Forearm Flexors | Params: 4 Sets × 5-6 Reps (Strict 1.5 Protocol) • 180s Rest. On a 45° preacher bench with thick grip sleeves (Krings 2021 + Pedrosa 2023), lower to full stretch, curl halfway, sink back, and complete full flexion.'
  },
  {
    id: 'arm_400',
    name: 'Max-Pin Machine Converging Triceps Dip 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.3,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 5-6 Reps (Strict 1.5 Protocol) • 180s Rest. Strapped rigidly into a max-stack converging triceps dip machine, drive handles to full lockout, release halfway up into mid-range tension, press back down to lockout, and return slowly.'
  },
  // ============================================================================
  // BATCH 5: ARMS (arm_401 - arm_500)
  // ============================================================================
  // --- BEGINNER TIER: 22 EXERCISES (16 HOME, 6 GYM) | EMG SCORE: 4.0 - 6.0 ---
  {
    id: 'arm_401',
    name: 'Wall-Supported Isometric 90-Degree Pronator Hold',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.1,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Pronator Quadratus, Pronator Teres | Params: 3 Sets × 20s Holds • 60s Rest. Flex elbow to 90° tucked at the ribs and press the radial edge of a pronated fist firmly into a wall frame without shoulder rotation (Gordon 2004).'
  },
  {
    id: 'arm_402',
    name: 'Wall-Supported Isometric 90-Degree Supinator Hold',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.1,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Supinator, Biceps Brachii | Params: 3 Sets × 20s Holds • 60s Rest. With elbow fixed at 90° against a doorframe, drive the ulnar border of the supinated forearm outward into isometric supination torque with zero shoulder drift.'
  },
  {
    id: 'arm_403',
    name: 'Seated Light Band 45-Degree Overhead Kickback',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.6,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long & Lateral Head) | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Anchor band beneath seat, hinge torso 45° forward with upper arms pinned high, and extend smoothly to terminal lockout.'
  },
  {
    id: 'arm_404',
    name: 'Standing Light Band Supinated Palm-Up Drag',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Short Head) | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Stand on a light resistance band and draw supinated wrists straight up along the ribcage while driving elbows subtly backward.'
  },
  {
    id: 'arm_405',
    name: 'Kneeling Countertop Triceps Eccentric Lowering',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 3 Sets × 8-10 Reps • Tempo 4-0-1-0 • 75s Rest. Kneel behind a sturdy counter with palms shoulder-width apart; lower forehead slowly between hands over 4 seconds and press cleanly to extension.'
  },
  {
    id: 'arm_406',
    name: 'Doorframe High-Anchor Band Face-Level Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Peak Contraction) | Params: 3 Sets × 12-15 Reps • Tempo 2-1-2-0 • 60s Rest. Anchor band overhead, step back until arms extend horizontally at 90° shoulder flexion, and curl fists smoothly toward temples.'
  },
  {
    id: 'arm_407',
    name: 'Chair-Seated Band Radial-Plane Wrist Pull',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Extensor Carpi Radialis, Brachioradialis | Params: 3 Sets × 15 Reps/Side • Tempo 2-1-2-0 • 45s Rest. Brace forearm across thigh in neutral thumb-up alignment and tilt thumb side upward against light underfoot band tension.'
  },
  {
    id: 'arm_408',
    name: 'Chair-Seated Band Ulnar-Plane Wrist Pull',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Flexor Carpi Ulnaris, Extensor Carpi Ulnaris | Params: 3 Sets × 15 Reps/Side • Tempo 2-1-2-0 • 45s Rest. With forearm supported over knee, pull pinky side upward against light overhead band tension to strengthen ulnar stabilizers.'
  },
  {
    id: 'arm_409',
    name: 'Light Backpack Floor-Supported One-Arm Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.1,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachialis | Params: 3 Sets × 10-12 Reps/Arm • Tempo 3-1-1-0 • 60s Rest. Sit upright on the floor with working triceps braced against inner knee; curl a light pack cleanly to shoulder height.'
  },
  {
    id: 'arm_410',
    name: 'Light Backpack Bench-Braced Wrist Extension',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Wrist Extensors (ECRB/ECU) | Params: 3 Sets × 12-15 Reps • Tempo 2-1-2-0 • 45s Rest. Rest pronated forearms along a chair seat with wrists hanging clear; lift a lightly loaded pack strap smoothly upward via dorsal wrist extension.'
  },
  {
    id: 'arm_411',
    name: 'Wall-Slide Narrow Forearm Triceps Glider',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Lateral & Medial Head) | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 60s Rest. Place narrow forearms vertically against a smooth wall at chest height and extend elbows cleanly upward into a standing press.'
  },
  {
    id: 'arm_412',
    name: 'Standing Band Behind-Glute Long-Head Stretch',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.2,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Long Head) | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Step forward of a low-anchored band so shoulders extend slightly behind torso; curl supinated palms up without letting elbows drift forward.'
  },
  {
    id: 'arm_413',
    name: 'Floor-Seated Band Narrow Underhand Row-Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachioradialis | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Loop a light band around extended feet, grip narrowly with supinated palms, and curl handles smoothly toward lower jaw.'
  },
  {
    id: 'arm_414',
    name: 'Light Backpack Two-Handed Waiter Palm Press',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Long & Short Head) | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 60s Rest. Cup the underside of a light backpack with open supinated palms and elbows tucked tight; press upward along torso without wrist flexing.'
  },
  {
    id: 'arm_415',
    name: 'Isometric Wall-Brace Reverse-Grip Flexion Hold',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.2,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Brachialis | Params: 3 Sets × 20s Holds • 60s Rest. With elbow bent 90° and palm pronated downward beneath a solid desk lip, exert steady upward flexion torque for sustained motor-unit activation.'
  },
  {
    id: 'arm_416',
    name: 'Standing Band Alternating Cross-Torso Hammer',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Brachialis, Brachioradialis | Params: 3 Sets × 12 Reps/Arm • Tempo 2-1-2-0 • 60s Rest. Stand on a light band and curl neutral thumbs diagonally across the sternum toward the opposite clavicle while keeping elbows quiet.'
  },
  {
    id: 'arm_417',
    name: 'Cable Low-Pulley Dual-Handle Light Supinated Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.6,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Hold twin single handles on a light dual-pulley stack with palms fully supinated; curl evenly through 120° elbow flexion with constant cable tension.'
  },
  {
    id: 'arm_418',
    name: 'EZ-Bar Seated Lap-Braced Partial Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.5,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Brachialis, Biceps Brachii | Params: 3 Sets × 12 Reps • Tempo 2-1-2-0 • 60s Rest. Seated tall on a flat bench, grip the inner semi-supinated EZ-bar cambers; curl smoothly from lap height to peak squeeze without back sway.'
  },
  {
    id: 'arm_419',
    name: 'Machine Seated Bilateral Triceps Dip Light Pin',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.7,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Adjust seat pad to keep torso upright and elbows tucked; press light selectorized handles downward smoothly to full elbow lockout.'
  },
  {
    id: 'arm_420',
    name: 'Cable High-Pulley Single-Arm Pronated Pressdown',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.8,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Lateral Head) | Params: 3 Sets × 12-15 Reps/Arm • Tempo 2-1-2-0 • 60s Rest. Pin upper arm by the side at 0° shoulder elevation and drive a single D-handle down with a pronated grip to full extension.'
  },
  {
    id: 'arm_421',
    name: 'Barbell Standing Light-Load Wrist Roller',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.2,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Wrist Flexors, Extensors | Params: 3 Sets × 15 Reps • Tempo 2-1-2-0 • 45s Rest. Holding an unloaded barbell at arms length behind hips or in front of thighs, curl fingers and palms smoothly through controlled wrist flexion.'
  },
  {
    id: 'arm_422',
    name: 'Machine Standing Cable-Free Biceps Cam Light',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.9,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii, Brachialis | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Align elbow axis with the machine cam pivot on a light selectorized curl station; flex smoothly through full range without shoulder elevation.'
  },

  // --- INTERMEDIATE TIER: 38 EXERCISES (26 HOME, 12 GYM) | EMG SCORE: 6.1 - 8.0 ---
  {
    id: 'arm_423',
    name: 'Bodyweight Elevated-Desk Reverse-Grip Skullcrusher',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Medial & Lateral Head) | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Grip a sturdy desk edge with underhand palms; step feet back into a plank and bend elbows beneath edge before pressing to lockout.'
  },
  {
    id: 'arm_424',
    name: 'Backpack Unilateral 45-Degree Incline Hammer Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Biceps Brachii (Long Head) | Params: 3 Sets × 10-12 Reps/Arm • Tempo 3-1-1-0 • 75s Rest. Lean back on a 45° support wedge so humerus trails torso (Maeo et al. stretch principle); curl neutral pack strap cleanly.'
  },
  {
    id: 'arm_425',
    name: 'Heavy Band Standing Supinated-Start Zottman Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachioradialis, Pronator Teres | Params: 3 Sets × 10-12 Reps • Tempo 4-1-1-0 • 75s Rest. Curl a heavy band upward in full supination, rotate wrists to pronation at peak flexion, and resist the 4s eccentric descent.'
  },
  {
    id: 'arm_426',
    name: 'Bodyweight Narrow Parallel-Chair Inverted Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachialis | Params: 3 Sets × 8-12 Reps • Tempo 3-1-1-0 • 90s Rest. Suspend hips between two sturdy facing chair backs gripping edges narrowly; flex elbows cleanly to bring crown toward knuckles.'
  },
  {
    id: 'arm_427',
    name: 'Backpack Seated Unilateral Behind-Neck Extension',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 3 Sets × 10-12 Reps/Arm • Tempo 3-1-1-0 • 75s Rest. Elevate working humerus to 180° overhead (Maeo 2022); lower weighted backpack strap behind neck to full stretch and extend to lockout.'
  },
  {
    id: 'arm_428',
    name: 'Heavy Band Low-Anchor Cross-Chest Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Brachialis, Biceps Brachii (Short Head) | Params: 3 Sets × 10-12 Reps/Arm • Tempo 2-1-2-0 • 60s Rest. Stand laterally to a low band anchor and curl neutral fist diagonally across chest to maximize mid-range elbow flexion torque.'
  },
  {
    id: 'arm_429',
    name: 'Bodyweight Pseudo-Planche Wall-Walk Triceps Push',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (All 3 Heads) | Params: 3 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. With heels braced against wall and narrow fingers rotated slightly outward, bend elbows straight back alongside ribs and drive to lockout.'
  },
  {
    id: 'arm_430',
    name: 'Backpack Standing Towel-Loop Radial Lever',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Radial Deviators | Params: 3 Sets × 12 Reps/Arm • Tempo 2-1-2-0 • 60s Rest. Thread a thick towel through a weighted pack strap; hold arm vertically by side and deviate wrist radially upward under eccentric control.'
  },
  {
    id: 'arm_431',
    name: 'Heavy Band High-Anchor Pronated Triceps Kickback',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long & Lateral Head) | Params: 3 Sets × 12-15 Reps/Arm • Tempo 2-1-2-0 • 60s Rest. Hinge 45° facing a chest-high band anchor; extend pronated hand backward behind hip to peak long-head shortening.'
  },
  {
    id: 'arm_432',
    name: 'Bodyweight Split-Hand Bench Triceps Extension',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 3 Sets × 10-12 Reps/Side • Tempo 3-1-1-0 • 75s Rest. Offset one palm slightly ahead of the other on a bench edge; lower forehead behind hands to stretch long head and drive through rear arm.'
  },
  {
    id: 'arm_433',
    name: 'Backpack Half-Kneeling Pronated Reverse Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Pronator Teres, Wrist Extensors | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. In a tall half-kneeling stance eliminating hip momentum, grip a thick backpack strap pronated (Naito 2004) and curl cleanly.'
  },
  {
    id: 'arm_434',
    name: 'Heavy Band Seated 60-Degree Isometric Biceps Hold',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.6,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachialis | Params: 4 Sets × 25s Holds • 75s Rest. Anchor a heavy band underfoot, curl to 60° elbow flexion where moment arm peaks, and hold rigidly without wrist collapse.'
  },
  {
    id: 'arm_435',
    name: 'Backpack Floor-Lying Narrow Tate Press',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Medial & Lateral Head) | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Lie supine holding a loaded pack horizontally above chest; flare elbows outward while lowering pack to sternum and extend back to lockout.'
  },
  {
    id: 'arm_436',
    name: 'Bodyweight Kneeling Forearm-Touch Diamond Press',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. From a kneeling diamond push-up, rock backward to touch forearms lightly to floor, then drive forward and up to straight-arm triceps lockout.'
  },
  {
    id: 'arm_437',
    name: 'Heavy Band Standing Dual-Arm Overhead Lockout',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long & Medial Head) | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 75s Rest. Step inside a heavy loop band behind heels with shoulders at 180° elevation; extend both elbows cleanly overhead without lumbar arch.'
  },
  {
    id: 'arm_438',
    name: 'Backpack Unilateral Towel-Grip Hammer Pulse',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Forearm Flexors | Params: 3 Sets × 12-15 Reps/Arm • Tempo 2-1-2-0 • 60s Rest. Wrap a thick towel through a weighted pack loop (Krings 2021 fat-grip forearm EMG increase); curl in neutral alignment through mid-range.'
  },
  {
    id: 'arm_439',
    name: 'Door-Anchored Band Single-Arm Reverse Pressdown',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Medial & Long Head) | Params: 3 Sets × 12-15 Reps/Arm • Tempo 2-1-2-0 • 60s Rest. Anchor band overhead, grip loop with supinated underhand palm, pin upper arm at 0° shoulder elevation, and press to full lockout.'
  },
  {
    id: 'arm_440',
    name: 'Bodyweight Bench-Feet Elevated Close-Grip Push-Up',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 3 Sets × 10-14 Reps • Tempo 3-1-1-0 • 90s Rest. Place toes on a 45cm bench with hands at biacromial width (Lehman 2005); keep elbows tucked tight and press cleanly from chest tap to lockout.'
  },
  {
    id: 'arm_441',
    name: 'Backpack Seated Forearm Ulnar-Deviation Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.3,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Flexor Carpi Ulnaris, Extensor Carpi Ulnaris | Params: 3 Sets × 12-15 Reps/Side • Tempo 2-1-2-0 • 60s Rest. Hold a weighted pack strap from the rear edge of a flat palm with elbow tucked behind hip and tilt wrist cleanly into ulnar deviation.'
  },
  {
    id: 'arm_442',
    name: 'Heavy Band Floor-Anchored Preacher Hammer Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Brachialis, Brachioradialis | Params: 3 Sets × 10-12 Reps/Arm • Tempo 3-1-1-0 • 75s Rest. Anchor band under front foot while kneeling behind an angled bench pad; brace neutral upper arm firmly and flex cleanly without shoulder heave.'
  },
  {
    id: 'arm_443',
    name: 'Bodyweight Inverted Table Supinated Peak Pause',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii | Params: 3 Sets × 8-10 Reps • Tempo 3-2-1-0 • 90s Rest. Grip a sturdy table edge supinated with body rigid; curl forehead toward hands, hold a 2s peak isometric contraction, and descend over 3s.'
  },
  {
    id: 'arm_444',
    name: 'Backpack Standing 120-Degree Lengthened Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Distal), Brachialis | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Holding a weighted pack with straight elbows, execute bottom-half lengthened curls from 170° to 90° (Pedrosa 2023 distal tension).'
  },
  {
    id: 'arm_445',
    name: 'Heavy Band Seated Dual-Handle Triceps Dip',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.7,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (All 3 Heads) | Params: 3 Sets × 12-15 Reps • Tempo 2-1-2-0 • 60s Rest. Route a heavy band beneath a sturdy chair seat, grasp loops high beside ribs, and drive palms vertically downward to full elbow extension.'
  },
  {
    id: 'arm_446',
    name: 'Bodyweight Narrow Wall-Pike Forearm Extension',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long & Medial Head) | Params: 3 Sets × 8-12 Reps • Tempo 3-1-1-0 • 90s Rest. In an elevated pike stance with feet on a step, lower both forearms smoothly toward floor before extending straight through triceps.'
  },
  {
    id: 'arm_447',
    name: 'Backpack Unilateral Supinated Top-Half Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Short Head Peak) | Params: 3 Sets × 10-12 Reps/Arm • Tempo 2-2-1-0 • 75s Rest. Starting at 90° elbow flexion with wrist fully supinated, curl weighted pack to full shoulder contraction with 2s peak squeeze.'
  },
  {
    id: 'arm_448',
    name: 'Heavy Band Standing Behind-Back Bayesian Pulse',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Long Head) | Params: 3 Sets × 12-15 Reps • Tempo 2-1-2-0 • 75s Rest. Step forward of a low anchor to lock upper arms in shoulder extension; pulse through the stretched bottom arc under continuous band tension.'
  },
  {
    id: 'arm_449',
    name: 'Barbell Standing 21s Bottom-Mid-Full Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii, Brachialis | Params: 3 Sets × 21 Total Reps • Tempo 2-0-1-0 • 90s Rest. Perform 7 bottom-half curls, immediately 7 top-half curls, then 7 full-range reps to exhaust across both lengthened and shortened curves.'
  },
  {
    id: 'arm_450',
    name: 'EZ-Bar Decline Bench Pronated Skullcrusher',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Long & Lateral Head) | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Lie on a 30° decline bench angled slightly back with arms overhead; lower cambered bar behind crown and extend without elbow flare.'
  },
  {
    id: 'arm_451',
    name: 'Cable High-Pulley Rope Terminal-Lockout Pushdown',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Lateral & Long Head) | Params: 3 Sets × 12-15 Reps • Tempo 2-2-1-0 • 60s Rest. Drive split rope down from 90° elbow bend and forcefully flare wrists apart at full 0° lockout for a 2s peak isometric hold.'
  },
  {
    id: 'arm_452',
    name: 'Machine Seated Unilateral Reverse-Grip Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Brachioradialis, Pronator Teres, Wrist Extensors | Params: 3 Sets × 10-12 Reps/Arm • Tempo 3-1-1-0 • 75s Rest. Brace working upper arm on pad with palm pronated; flex single cam arm smoothly to maximize brachioradialis isolation.'
  },
  {
    id: 'arm_453',
    name: 'Barbell Flat Bench Narrow-Grip Pause Press',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii | Params: 3 Sets × 8-10 Reps • Tempo 3-2-1-0 • 90s Rest. Using shoulder-width grip (Lehman 2005), lower Olympic bar to lower sternum, pause dead-still for 2s to strip stretch reflex, and press explosively.'
  },
  {
    id: 'arm_454',
    name: 'Cable Low-Pulley Straight-Bar Drag-Path Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii (Long Head) | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Stand close to a low pulley and drag a supinated straight bar vertically up the torso while pulling elbows backward behind ribs.'
  },
  {
    id: 'arm_455',
    name: 'EZ-Bar Standing Wide-Grip Supinated Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii (Short Head) | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Hold the outer supinated angles of an Olympic EZ-bar outside shoulder width to shift mechanical emphasis onto the short head.'
  },
  {
    id: 'arm_456',
    name: 'Machine Seated Overhead Neutral Triceps Stack',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Long & Medial Head) | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. With upper arms elevated above 120° on the overhead triceps machine pad, extend neutral handles cleanly without shrugging.'
  },
  {
    id: 'arm_457',
    name: 'Cable Dual-Pulley Standing High-Angle Flex',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii (Short Head) | Params: 3 Sets × 12-15 Reps • Tempo 2-2-1-0 • 75s Rest. Centered between high pulleys with humeri raised horizontally at 90° abduction, curl supinated D-handles cleanly behind ears.'
  },
  {
    id: 'arm_458',
    name: 'Barbell Seated Preacher Pronated-Grip Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Brachioradialis, Brachialis | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Drape arms firmly over a 45° preacher pad with pronated overhand barbell grip (Oliveira/Naito forearm shift) and flex cleanly.'
  },
  {
    id: 'arm_459',
    name: 'EZ-Bar Incline 45-Degree Overhead Extension',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Seated on a 45° incline bench with arms elevated overhead, lower cambered bar behind head into deep long-head stretch and press cleanly.'
  },
  {
    id: 'arm_460',
    name: 'Cable Single-Arm Reverse-Grip Behind-Hip Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Brachioradialis, Biceps Brachii (Long Head) | Params: 3 Sets × 10-12 Reps/Arm • Tempo 3-1-1-0 • 75s Rest. Step forward of a low pulley holding a D-handle pronated behind the hip; flex elbow cleanly without swinging torso.'
  },

  // --- ADVANCED TIER: 25 EXERCISES (17 HOME, 8 GYM) | EMG SCORE: 8.1 - 9.2 ---
  {
    id: 'arm_461',
    name: 'Ring Inverted Feet-Elevated Supinated Bicep Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachialis | Params: 4 Sets × 6-8 Reps • Tempo 3-1-1-0 • 120s Rest. Elevate heels onto a box beneath low gymnastic rings; keep hips fully extended and curl brow cleanly toward supinated rings.'
  },
  {
    id: 'arm_462',
    name: 'Heavy Backpack 6s Eccentric Concentration Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Peak Activation) | Params: 4 Sets × 6-8 Reps/Arm • Tempo 6-1-1-0 • 120s Rest. Brace elbow into inner thigh with zero trunk shift (Boeckh-Behrens peak EMG); assist slightly if needed then fight a 6s eccentric.'
  },
  {
    id: 'arm_463',
    name: 'Ring Narrow Bulgarian Triceps Skullcrusher',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long & Lateral Head) | Params: 4 Sets × 6-10 Reps • Tempo 3-1-1-0 • 120s Rest. Lean forward on low straps in a hollow plank, drop head neatly between narrow rings while flaring elbows slightly, and press.'
  },
  {
    id: 'arm_464',
    name: 'Backpack-Loaded Single-Arm Ring Pelican Negative',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Long Head & Distal Tendon) | Params: 4 Sets × 4-6 Reps/Arm • Tempo 5-0-X-0 • 120s Rest. Wearing a weighted pack, start at top support on one ring and slowly extend backward into maximal shoulder extension over 5s.'
  },
  {
    id: 'arm_465',
    name: 'Heavy Band + Backpack Unilateral Bayesian Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Long Head) | Params: 4 Sets × 8-10 Reps/Arm • Tempo 3-1-1-0 • 120s Rest. Combine a heavy loaded pack with a low-anchored band pulling backward behind hip; curl against combined ascending and constant load.'
  },
  {
    id: 'arm_466',
    name: 'Ring False-Grip Narrow Chin-to-Sternum Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Forearm Flexors, Biceps Brachii, Brachioradialis | Params: 4 Sets × 6-8 Reps • Tempo 3-1-1-0 • 120s Rest. Hang in a deep wrist-over false grip with rings touching; curl chin directly to sternum while maintaining tight elbow tuck.'
  },
  {
    id: 'arm_467',
    name: 'Heavy Backpack Elevated-Feet Tiger-Bend Push-Up',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (All 3 Heads) | Params: 4 Sets × 6-8 Reps • Tempo 3-1-1-0 • 120s Rest. With feet elevated on a chair wearing a weighted pack, lower smoothly from narrow hands onto both forearms and drive explosively back.'
  },
  {
    id: 'arm_468',
    name: 'Banded 0-Degree Elbow Supinator Max-Torque Hold',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Deep Supinator, Biceps Brachii | Params: 4 Sets × 20s Max Holds/Arm • 90s Rest. Lock elbow fully extended at 0° to challenge supinator torque; rotate against heavy lateral band tension and hold maximally.'
  },
  {
    id: 'arm_469',
    name: 'Banded 0-Degree Elbow Pronator Max-Torque Hold',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Pronator Teres, Pronator Quadratus | Params: 4 Sets × 20s Max Holds/Arm • 90s Rest. With elbow fixed at 0° straight extension, pull thick-towel band end inward into maximal pronation and resist rotary unwind.'
  },
  {
    id: 'arm_470',
    name: 'Ring Straight-Arm Turned-Out Support Bicep Lean',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Distal Tendon), Brachialis | Params: 4 Sets × 15-20s Holds • 120s Rest. Lock elbows rigid in rings turned out past 45°, depress scapulae, and lean shoulders steadily forward into isometric bicep-tendon load.'
  },
  {
    id: 'arm_471',
    name: 'Heavy Backpack Seated Single-Arm Preacher Drop',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Brachialis, Biceps Brachii (Distal) | Params: 4 Sets × 8-10 Reps/Arm • Tempo 4-1-1-0 • 90s Rest. Brace arm over a steep 45° cushion; lower heavy pack slowly to 170° terminal stretch and curl smoothly back through sticking point.'
  },
  {
    id: 'arm_472',
    name: 'Parallel Bar L-Sit Narrow Triceps Slow Dip',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 6-10 Reps • Tempo 4-1-1-0 • 120s Rest. Hold horizontal L-sit keeping torso strictly vertical on parallel bars; descend slowly to full elbow flexion and lock out smoothly.'
  },
  {
    id: 'arm_473',
    name: 'Heavy Band + Towel Inverted Hammer Pull-Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Forearm Flexors | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. Drape a thick towel over a heavy pull-up bar anchored with bands; hang diagonally and curl neutral hands cleanly to jaw.'
  },
  {
    id: 'arm_474',
    name: 'Heavy Backpack Standing Zottman Eccentric Overload',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachioradialis, Pronator Teres | Params: 4 Sets × 6-8 Reps/Arm • Tempo 5-1-1-0 • 120s Rest. Curl heavy pack upward in strict supination, rotate to pronated grip at top, and fight a brutal 5s negative.'
  },
  {
    id: 'arm_475',
    name: 'Wall Handstand Deep-Deficit Forearm Extension',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (All 3 Heads) | Params: 4 Sets × 5-8 Reps • Tempo 3-1-1-0 • 120s Rest. Hands placed atop yoga blocks facing wall, lower elbows cleanly into deep deficit behind wrists and extend vertically to full lockout.'
  },
  {
    id: 'arm_476',
    name: 'Heavy Banded Dual-Crucifix Isometric Peak Hold',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Short Head Peak) | Params: 4 Sets × 20s Holds • 90s Rest. Anchor two heavy bands laterally at shoulder height, curl both fists symmetrically toward ears at 90° elbow angle, and hold maximally.'
  },
  {
    id: 'arm_477',
    name: 'Backpack-Loaded Unilateral Overhead Stretch Partial',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 4 Sets × 8-10 Reps/Arm • Tempo 3-1-1-0 • 90s Rest. Using heavy pack overhead (Goto/Maeo lengthened partial tension), pulse cleanly through the stretched bottom 120°–60° extension arc.'
  },
  {
    id: 'arm_478',
    name: 'Barbell Incline Bench Fat-Grip Spider Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii, Forearm Flexors | Params: 4 Sets × 8-10 Reps • Tempo 3-2-1-0 • 120s Rest. Lie chest-down on a 45° incline bench with thick sleeves on an Olympic bar (Krings 2021); curl vertically with 2s peak pause.'
  },
  {
    id: 'arm_479',
    name: 'Cable Stacked Single-Arm Cross-Chest Triceps Press',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Lateral & Long Head) | Params: 4 Sets × 8-10 Reps/Arm • Tempo 3-1-1-0 • 90s Rest. Stand sideways to a heavy high pulley without attachments; grasp cable ball and drive downward across torso along anatomical humeral line.'
  },
  {
    id: 'arm_480',
    name: 'EZ-Bar Preacher Bench 5s Eccentric Distal Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Brachialis, Biceps Brachii (Distal) | Params: 4 Sets × 6-8 Reps • Tempo 5-1-1-0 • 120s Rest. On a 45° preacher pad, curl heavy cambered bar cleanly and lower over a disciplined 5 seconds to full distal tendon stretch.'
  },
  {
    id: 'arm_481',
    name: 'Barbell Decline Bench Close-Grip JM Overload',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (All 3 Heads) | Params: 4 Sets × 6-8 Reps • Tempo 3-1-1-0 • 120s Rest. On a slight decline bench, lower close-grip Olympic barbell along nose-to-throat arc while rolling elbows forward and drive to lockout.'
  },
  {
    id: 'arm_482',
    name: 'Cable Dual-Rope Lying Floor Overhead Extension',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. Lie supine head-first toward a heavy low pulley with arms extended overhead at 180°; flex behind crown and extend continuously.'
  },
  {
    id: 'arm_483',
    name: 'Machine Plate-Loaded Converging Biceps Preacher',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii, Brachialis | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. Load independent converging plate arms on a preacher station; drive cleanly without wrist curl and control bottom-range stretch.'
  },
  {
    id: 'arm_484',
    name: 'EZ-Bar Standing Fat-Grip Pronated Reverse Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Brachioradialis, Pronator Teres, Wrist Extensors | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. Attach thick grip sleeves onto outer EZ-bar cambers; curl in strict pronation to maximize brachioradialis and extensor EMG.'
  },
  {
    id: 'arm_485',
    name: 'Cable Stacked Bayesian 120-Degree Stretch Hold',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii (Long Head) | Params: 4 Sets × 8-10 Reps/Arm • Tempo 3-2-1-0 • 120s Rest. Stepped ahead of a heavy low pulley with humerus pulled behind torso, pause 2s inside the bottom 120° stretched arc before every curl.'
  },

  // --- ELITE TIER: 15 EXERCISES (11 HOME, 4 GYM) | EMG SCORE: 9.3 - 10.0 | STRICT 1.5 PROTOCOL ---
  {
    id: 'arm_486',
    name: 'Weighted 25kg Ring RTO Bulgarian Dip 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (All 3 Heads) | Params: 4 Sets × 5-6 Reps (25kg Pack, Strict 1.5 Protocol) • 180s Rest. Under a 25kg vest/pack with rings turned out, descend to full deep Bulgarian flexion, press halfway, sink back, and lock out.'
  },
  {
    id: 'arm_487',
    name: 'Hyper-Advanced Straddle Maltese Bicep Lean 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Distal Tendon), Brachialis | Params: 4 Sets × 3-4 Pulses (Strict 1.5 Protocol) • 180s Rest. Suspend in wide straddle Maltese alignment on rings; lean forward to maximal bicep-tendon load, pulse halfway back, return, and hold.'
  },
  {
    id: 'arm_488',
    name: 'Weighted 15kg Supinated Ring Pelican-to-Tuck 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Long Head), Brachialis | Params: 4 Sets × 3-5 Reps (15kg Pack, Strict 1.5 Protocol) • 180s Rest. Carrying 15kg in full pelican stretch, curl to inverted tuck support, extend halfway into stretch, re-curl, and descend.'
  },
  {
    id: 'arm_489',
    name: 'Weighted 30kg Narrow V-Sit Parallel Dip 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 4-6 Reps (30kg Pack, Strict 1.5 Protocol) • 180s Rest. Holding an elevated V-sit under 30kg external load on parallel bars, sink into deep elbow flexion, press halfway, drop back, and lock out.'
  },
  {
    id: 'arm_490',
    name: 'Hyper-Advanced Iron Cross Pronated Hold 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Pronator Teres, Biceps Brachii | Params: 4 Sets × 3-4 Pulses (Strict 1.5 Protocol) • 180s Rest. Lock rings horizontally at 90° abduction with pronated false grip; press slightly past parallel, sink halfway, re-press, and stabilize.'
  },
  {
    id: 'arm_491',
    name: 'Weighted 20kg Ring Overhead Long-Head Extension 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long & Medial Head) | Params: 4 Sets × 4-6 Reps (20kg Pack, Strict 1.5 Protocol) • 180s Rest. Lean steeply overhead on rings under 20kg load (Maeo 2022 stretch hypertrophy); extend halfway, sink deep, and lock out.'
  },
  {
    id: 'arm_492',
    name: 'Full-Bodyweight Hefesto-to-Reverse Muscle-Up 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Triceps Brachii, Pronator Teres | Params: 4 Sets × 3 Reps (Strict 1.5 Protocol) • 180s Rest. Pull from rear false-grip dead hang through Hefesto curl to straight-bar support, dip halfway, re-lock, and lower cleanly.'
  },
  {
    id: 'arm_493',
    name: 'Weighted 15kg Single-Arm Pelican-Hang Ring Curl 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Long Head) | Params: 4 Sets × 3-4 Reps/Arm (15kg Pack, Strict 1.5 Protocol) • 180s Rest. With shoulder hyperextended beneath one ring carrying 15kg, curl to chest, lower halfway to 90°, re-curl, and descend.'
  },
  {
    id: 'arm_494',
    name: 'Freestanding 10kg Weighted Tiger-Bend Press 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (All 3 Heads) | Params: 4 Sets × 3-4 Reps (10kg Pack, Strict 1.5 Protocol) • 180s Rest. Balancing vertically under a snug 10kg pack, lower onto both forearms, press halfway, tap back down, and drive to vertical lockout.'
  },
  {
    id: 'arm_495',
    name: 'One-Arm Inverted Bar Curl-to-Chin Isometric 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Forearm Flexors | Params: 4 Sets × 3-4 Reps/Arm (Strict 1.5 Protocol) • 180s Rest. Hang beneath a low fixed bar on one supinated false-grip arm; curl chin above wrist, lower halfway to 90°, re-curl, and descend.'
  },
  {
    id: 'arm_496',
    name: 'Weighted 20kg Front-Lever Supinated Bicep Pull 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachioradialis | Params: 4 Sets × 3-5 Reps (20kg Pack, Strict 1.5 Protocol) • 180s Rest. Hold horizontal front lever wearing 20kg with narrow supinated wrists; curl bar to forehead, lower halfway, re-curl, and extend.'
  },
  {
    id: 'arm_497',
    name: 'Heavy Barbell Decline Close-Grip Pin Press 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii | Params: 4 Sets × 4-5 Reps (Strict 1.5 Protocol) • 180s Rest. Set power-rack pins 2cm off lower sternum on a decline bench; press halfway from dead-stop, lower to pins, and drive explosively to full lockout.'
  },
  {
    id: 'arm_498',
    name: 'Max-Stack Cable Lying Behind-Head Extension 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 4 Sets × 5-6 Reps (Strict 1.5 Protocol) • 180s Rest. Lie on a bench head-first to max-stack pulley at 180° shoulder elevation; extend to lockout, return halfway to stretch, re-extend, and sink.'
  },
  {
    id: 'arm_499',
    name: 'Heavy EZ-Bar Fat-Grip Decline Skullcrusher 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii, Forearm Flexors | Params: 4 Sets × 5-6 Reps (Strict 1.5 Protocol) • 180s Rest. On a decline bench with thick sleeves on an EZ-bar (Krings 2021), lower behind head, press halfway, sink back into stretch, and lock out.'
  },
  {
    id: 'arm_500',
    name: 'Max-Pin Machine Unilateral Triceps Dip 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.4,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Lateral & Medial Head) | Params: 4 Sets × 5-6 Reps/Arm (Strict 1.5 Protocol) • 180s Rest. Braced single-arm on a max-pin converging triceps station, press to full lockout, release halfway, drive back down, and ascend slowly.'
  },
  // ============================================================================
  // BATCH 6: ARMS (arm_501 - arm_550) — 50 UNIQUE ADDITIONS (35 HOME, 15 GYM)
  // ============================================================================
  // --- BEGINNER TIER: 11 EXERCISES (8 HOME, 3 GYM) | EMG SCORE: 4.0 - 6.0 ---
  {
    id: 'arm_501',
    name: 'Wall-Supported Palm-Open Isometric Biceps Squeeze',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.2,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Short & Long Head) | Params: 3 Sets × 20s Holds • 60s Rest. Flex elbows to 90° with open supinated palms pressed underneath a rigid tabletop edge; exert steady upward curl tension without shoulder elevation.'
  },
  {
    id: 'arm_502',
    name: 'Seated Light Band Pronated Hammer-to-Curl Transition',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Biceps Brachii | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Sit upright on a chair anchoring a light band; begin pronated at bottom extension and rotate cleanly into supination through peak curl.'
  },
  {
    id: 'arm_503',
    name: 'Wall-Lean Elevated Narrow Finger-Tip Triceps Press',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii, Wrist Flexors | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 60s Rest. Stand arm-length from a wall leaning on stiffened fingertips spaced inside shoulder width; lower elbows slowly toward wall and press back.'
  },
  {
    id: 'arm_504',
    name: 'Chair-Seated Light Band Overhead Single-Arm Reach',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.0,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long & Medial Head) | Params: 3 Sets × 12 Reps/Arm • Tempo 3-1-1-0 • 60s Rest. Anchor band beneath glutes with working arm raised to 160° shoulder flexion; extend elbow vertically without ribcage flare.'
  },
  {
    id: 'arm_505',
    name: 'Light Backpack Seated Behind-Knee Wrist Roll',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Flexor Carpi Radialis, Flexor Carpi Ulnaris | Params: 3 Sets × 15 Reps • Tempo 2-1-2-0 • 45s Rest. Rest supinated forearms across thighs holding a light backpack strap by the fingertips; uncurl down to finger tips and roll wrists upward.'
  },
  {
    id: 'arm_506',
    name: 'Standing Light Band Mid-Torso Neutral Pushdown',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.1,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Lateral & Long Head) | Params: 3 Sets × 12-15 Reps • Tempo 2-1-2-0 • 60s Rest. Anchor band at head height, pin upper arms alongside ribs at 0° shoulder elevation, and press neutral fists down cleanly.'
  },
  {
    id: 'arm_507',
    name: 'Light Backpack Split-Stance Alternating Biceps Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.3,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii | Params: 3 Sets × 10-12 Reps/Arm • Tempo 3-1-1-0 • 60s Rest. Adopt a staggered athletic stance to lock lumbar neutrality; curl a light pack strap smoothly one arm at a time with full supination.'
  },
  {
    id: 'arm_508',
    name: 'Floor-Kneeling Narrow Bench Triceps Negative',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 3 Sets × 8-10 Reps • Tempo 4-0-1-0 • 75s Rest. Kneel behind a low bench with palms narrow; control a slow 4s descent flexing elbows backward before driving palms briskly to straight arms.'
  },
  {
    id: 'arm_509',
    name: 'Cable High-Pulley Straight-Bar Light Pronated Pushdown',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.7,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Lateral Head) | Params: 3 Sets × 12-15 Reps • Tempo 2-1-2-0 • 60s Rest. Grip a light straight attachment pronated at shoulder width; keep elbows glued by ribs and extend smoothly to terminal lockout.'
  },
  {
    id: 'arm_510',
    name: 'EZ-Bar Wall-Backed Light Supinated Curl',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.6,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii, Brachialis | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 60s Rest. Press upper back and glutes flat against a smooth wall to prevent trunk sway; curl an unloaded EZ-bar cleanly through full arc.'
  },
  {
    id: 'arm_511',
    name: 'Machine Seated Bilateral Hammer Cam Curl Light',
    muscleGroup: 'Arms',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.8,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Brachialis, Brachioradialis | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Grasp neutral vertical handles on a light selectorized bicep machine; align elbow axis with cam pivot and flex cleanly.'
  },

  // --- INTERMEDIATE TIER: 19 EXERCISES (13 HOME, 6 GYM) | EMG SCORE: 6.1 - 8.0 ---
  {
    id: 'arm_512',
    name: 'Backpack Unilateral Wall-Braced Supinated Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii | Params: 3 Sets × 10-12 Reps/Arm • Tempo 3-1-1-0 • 75s Rest. Brace shoulder blade flat against a wall column to eliminate torso heave; curl weighted pack strap cleanly from full stretch to peak squeeze.'
  },
  {
    id: 'arm_513',
    name: 'Bodyweight Narrow Elevated-Bench Triceps Skullcrusher',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long & Lateral Head) | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Place hands narrowly on a bench seat in a rigid plank; lower crown slowly under bench edge while keeping upper arms fixed, then lock out.'
  },
  {
    id: 'arm_514',
    name: 'Heavy Band Standing Supination-Led Drag Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Long Head) | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Stand on a heavy band holding handles supinated; pull elbows backward behind ribs while dragging fists straight up the torso.'
  },
  {
    id: 'arm_515',
    name: 'Backpack Half-Kneeling Single-Arm Overhead Extension',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 3 Sets × 10-12 Reps/Arm • Tempo 3-1-1-0 • 75s Rest. Lock anterior core in a half-kneeling stance with humerus elevated to 180° (Maeo 2022); sink weighted pack behind neck and press cleanly.'
  },
  {
    id: 'arm_516',
    name: 'Bodyweight Inverted Bar Narrow Pronated Row-Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Brachialis | Params: 3 Sets × 8-12 Reps • Tempo 3-1-1-0 • 90s Rest. Hang beneath a low bar with hands pronated and narrow; flex elbows cleanly to draw forehead toward hands without hip sag.'
  },
  {
    id: 'arm_517',
    name: 'Heavy Band High-Anchor Cross-Body Triceps Extension',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Lateral & Long Head) | Params: 3 Sets × 12-15 Reps/Arm • Tempo 2-1-2-0 • 60s Rest. Stand sideways to an overhead band anchor; sweep forearm diagonally across front of hip to terminal lockout.'
  },
  {
    id: 'arm_518',
    name: 'Backpack Floor-Seated Fat-Towel Pronated Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Wrist Extensors | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Thread a folded towel through a weighted pack strap; sit tall with legs extended and curl in strict pronation (Krings 2021 grip demand).'
  },
  {
    id: 'arm_519',
    name: 'Bodyweight Pseudo-Planche Kneeling Straight-Arm Pulse',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Distal Tendon), Brachialis | Params: 3 Sets × 15-20s Holds • 75s Rest. Turn wrists backward on a mat while kneeling; lock elbows straight and lean shoulders steadily forward to load distal biceps tendon safely.'
  },
  {
    id: 'arm_520',
    name: 'Heavy Band Seated 45-Degree Supinator Rotation',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.5,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Supinator, Biceps Brachii | Params: 3 Sets × 12-15 Reps/Arm • Tempo 2-1-2-0 • 60s Rest. Anchor band laterally with elbow flexed at 45° braced against thigh; rotate forearm forcefully from pronation into full palm-up supination.'
  },
  {
    id: 'arm_521',
    name: 'Heavy Band Seated 45-Degree Pronator Rotation',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.5,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Pronator Teres, Pronator Quadratus | Params: 3 Sets × 12-15 Reps/Arm • Tempo 2-1-2-0 • 60s Rest. With elbow pinned at 45° against ribcage, rotate thumb inward against lateral band resistance to load pronator teres and quadratus.'
  },
  {
    id: 'arm_522',
    name: 'Bodyweight Split-Stance Diamond Push-Up Tempo',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii | Params: 3 Sets × 10-12 Reps • Tempo 4-1-1-0 • 90s Rest. Place hands in tight diamond alignment with one foot raised slightly off floor; descend over 4s with tucked elbows and drive cleanly to lockout.'
  },
  {
    id: 'arm_523',
    name: 'Backpack Unilateral Seated Concentration Pause',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Peak Contraction) | Params: 3 Sets × 10-12 Reps/Arm • Tempo 3-2-1-0 • 75s Rest. Pin upper arm firmly inside thigh (Boeckh-Behrens peak EMG); curl pack strap cleanly, hold 2s peak supination, and lower slowly.'
  },
  {
    id: 'arm_524',
    name: 'Heavy Band Behind-Head Seated French Press',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long & Medial Head) | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 75s Rest. Anchor heavy band beneath chair back, raise both elbows beside ears, and extend forearms smoothly upward to full lockout.'
  },
  {
    id: 'arm_525',
    name: 'Barbell Seated Pin-Level Partial Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii (Short & Long Head) | Params: 3 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. Seated on a flat bench, rest Olympic bar across upper thighs between reps to eliminate stretch reflex; curl smoothly to chin and lower cleanly.'
  },
  {
    id: 'arm_526',
    name: 'Cable High-Pulley V-Bar Narrow Lockout Pressdown',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Lateral & Long Head) | Params: 3 Sets × 10-12 Reps • Tempo 2-2-1-0 • 75s Rest. Grip neutral angled V-bar narrowly with torso upright; drive cleanly to full 0° elbow lockout and hold 2s peak squeeze.'
  },
  {
    id: 'arm_527',
    name: 'EZ-Bar Lying Flat Bench Behind-Crown Extension',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Angle upper arms slightly back behind vertical on a flat bench; lower cambered bar past crown for long-head stretch and extend smoothly.'
  },
  {
    id: 'arm_528',
    name: 'Machine Seated Triceps Kickback-Lever Bilateral',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Long & Lateral Head) | Params: 3 Sets × 12 Reps • Tempo 2-1-2-0 • 60s Rest. Seated upright with chest braced on pad, drive dual articulated handles backward behind torso into peak long-head shortening.'
  },
  {
    id: 'arm_529',
    name: 'Cable Low-Pulley Dual-Rope Hammer-to-Supinate Curl',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii, Brachioradialis | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Start holding rope ends in neutral alignment beside thighs and supinate wrists sharply past 90° elbow flexion into peak curl.'
  },
  {
    id: 'arm_530',
    name: 'Barbell Standing Behind-Back Wrist Flexion Pulse',
    muscleGroup: 'Arms',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Wrist Flexors (FCR/FCU/FDS) | Params: 3 Sets × 12-15 Reps • Tempo 2-1-2-0 • 60s Rest. Hold loaded barbell behind glutes with palms facing rear; open fingers slightly at bottom stretch and curl wrists smoothly upward.'
  },

  // --- ADVANCED TIER: 13 EXERCISES (9 HOME, 4 GYM) | EMG SCORE: 8.1 - 9.2 ---
  {
    id: 'arm_531',
    name: 'Ring Unilateral Bodyweight Overhead Triceps Press',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long Head) | Params: 4 Sets × 6-8 Reps/Arm • Tempo 3-1-1-0 • 120s Rest. Lean forward supporting body on a single raised gymnastic ring overhead; drop brow below wrist into deep stretch and press to lockout.'
  },
  {
    id: 'arm_532',
    name: 'Heavy Backpack Seated Single-Arm Incline Zottman',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Long Head), Brachioradialis | Params: 4 Sets × 6-8 Reps/Arm • Tempo 5-1-1-0 • 120s Rest. Seated on a 45° incline pad so shoulder stays extended, curl supinated pack up, pronate at top, and fight a 5s negative.'
  },
  {
    id: 'arm_533',
    name: 'Ring Inverted Tuck-to-Pelican Eccentric Transition',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Distal Tendon & Long Head) | Params: 4 Sets × 4-6 Reps • Tempo 5-0-X-0 • 120s Rest. From top inverted ring support, lower slowly backward into full straight-arm pelican hyperextension over 5s.'
  },
  {
    id: 'arm_534',
    name: 'Heavy Band + Backpack Unilateral Preacher Overload',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Brachialis, Biceps Brachii (Distal) | Params: 4 Sets × 8-10 Reps/Arm • Tempo 4-1-1-0 • 120s Rest. Brace working arm on a steep pad lifting both a heavy pack and underfoot band; control a strict 4s eccentric into bottom stretch.'
  },
  {
    id: 'arm_535',
    name: 'Parallel Bar Narrow Korean Dip Eccentric Control',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long & Lateral Head) | Params: 4 Sets × 5-8 Reps • Tempo 4-1-1-0 • 120s Rest. Grasp a single fixed bar behind lower back with narrow palms; sink deeply behind bar in shoulder hyperextension and press cleanly.'
  },
  {
    id: 'arm_536',
    name: 'Heavy Banded 90-Degree Pronator Torque Isometric',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Pronator Teres, Pronator Quadratus | Params: 4 Sets × 20s Max Holds/Arm • 90s Rest. Fix elbow at 90° against ribs and pull thick-towel band loop maximally into pronation against heavy lateral resistance.'
  },
  {
    id: 'arm_537',
    name: 'Backpack-Loaded Ring Narrow Skullcrusher Lean',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (All 3 Heads) | Params: 4 Sets × 6-8 Reps • Tempo 3-1-1-0 • 120s Rest. Wearing a weighted pack in low rings, drop forehead steeply beneath wrists without elbow flare and extend cleanly to lockout.'
  },
  {
    id: 'arm_538',
    name: 'Single-Arm Bodyweight Chin-Up 90-Degree Lock Hold',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii, Brachioradialis | Params: 4 Sets × 10-15s Holds/Arm • 120s Rest. Jump or pull to a 90° supinated one-arm chin-up angle where elbow flexor moment arm peaks and sustain isometric lock cleanly.'
  },
  {
    id: 'arm_539',
    name: 'Heavy Backpack Standing Fat-Grip Reverse Drag',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Brachioradialis, Pronator Teres, Wrist Extensors | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. Thread thick towel sleeve through heavy pack straps; pronate palms and drag weight vertically along torso.'
  },
  {
    id: 'arm_540',
    name: 'Barbell Close-Grip Floor Board-Stop Lockout',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Lateral & Medial Head) | Params: 4 Sets × 5-6 Reps • Tempo 3-2-1-0 • 120s Rest. Set power-rack safety pins at mid-press sticking point; pause 2s on pins with narrow barbell grip and drive explosively to lockout.'
  },
  {
    id: 'arm_541',
    name: 'Cable Dual-Pulley Seated High-Crucifix Curl',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii (Short Head Peak) | Params: 4 Sets × 8-10 Reps • Tempo 3-2-1-0 • 90s Rest. Sit centered between twin high stacks with upper arms locked parallel to floor; curl both supinated handles cleanly behind ears.'
  },
  {
    id: 'arm_542',
    name: 'EZ-Bar Preacher Bench Bottom-Third Lengthened Partial',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Brachialis, Biceps Brachii (Distal) | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. Applying Pedrosa 2023 lengthened-partial hypertrophy mechanics, pulse cleanly across the lower 175°–105° stretch arc on a 45° preacher pad.'
  },
  {
    id: 'arm_543',
    name: 'Machine Seated Plate-Loaded Overhead Triceps Stack',
    muscleGroup: 'Arms',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Long & Medial Head) | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. Anchor torso upright under heavy plate-loaded overhead lever arms at 180° shoulder flexion; extend smoothly without lumbar sway.'
  },

  // --- ELITE TIER: 7 EXERCISES (5 HOME, 2 GYM) | EMG SCORE: 9.3 - 10.0 | STRICT 1.5 PROTOCOL ---
  {
    id: 'arm_544',
    name: 'Weighted 30kg Suspended Ring Reverse-Grip Dip 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Medial & Long Head), Biceps Tendon | Params: 4 Sets × 4-6 Reps (30kg Pack, Strict 1.5 Protocol) • 180s Rest. Wearing 30kg external load on rings turned backward in extreme supination, sink into deep elbow flexion, press halfway, drop back, and lock out.'
  },
  {
    id: 'arm_545',
    name: 'Hyper-Advanced Full Ring Iron Cross Curl 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Distal Tendon), Brachialis | Params: 4 Sets × 3-4 Reps (Strict 1.5 Protocol) • 180s Rest. Hold horizontal Iron Cross with supinated rings; curl palms halfway inward toward shoulders, extend back to cross, re-curl, and stabilize.'
  },
  {
    id: 'arm_546',
    name: 'Weighted 20kg Ring Pelican-to-Support Curl 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Long Head), Brachialis | Params: 4 Sets × 3-5 Reps (20kg Pack, Strict 1.5 Protocol) • 180s Rest. Carrying 20kg in deep ring pelican extension, curl cleanly to top support, lower halfway, re-curl, and descend slowly.'
  },
  {
    id: 'arm_547',
    name: 'Weighted 25kg Impossible Parallel Triceps Dip 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Triceps Brachii (Long & Lateral Head) | Params: 4 Sets × 4-5 Reps (25kg Pack, Strict 1.5 Protocol) • 180s Rest. With torso upright wearing 25kg on parallel bars, hinge elbows straight back to 90°, press halfway, drop back, and lock out.'
  },
  {
    id: 'arm_548',
    name: 'Full-Bodyweight Inverted Victorian-Grip Bicep Hold 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Biceps Brachii (Distal Tendon), Forearm Flexors | Params: 4 Sets × 3-4 Pulses (Strict 1.5 Protocol) • 180s Rest. Suspend inverted horizontally below rings in Victorian supination; pulse halfway upward past horizontal, lower, re-pull, and lock.'
  },
  {
    id: 'arm_549',
    name: 'Heavy Barbell Close-Grip Reverse Bench Press 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii (Medial & Long Head) | Params: 4 Sets × 4-5 Reps (Strict 1.5 Protocol) • 180s Rest. Grip loaded Olympic bar supinated inside shoulder width; lower to lower chest, press halfway, sink back down, and drive to full lockout.'
  },
  {
    id: 'arm_550',
    name: 'Max-Stack Cable Dual-Crucifix High Bicep Curl 1.5',
    muscleGroup: 'Arms',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Biceps Brachii (Short Head Peak) | Params: 4 Sets × 5-6 Reps (Strict 1.5 Protocol) • 180s Rest. On twin heavy high pulleys at 90° abduction, curl fists toward temples, release halfway into tension, re-curl tightly, and extend.'
  }
];
