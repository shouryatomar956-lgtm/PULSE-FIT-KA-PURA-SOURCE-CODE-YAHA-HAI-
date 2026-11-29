import { ExerciseEntity } from './types';

export const CORE_EXERCISES: ExerciseEntity[] = [
  // ============================================================================
  // BEGINNER TIER: 22 EXERCISES (16 HOME, 6 GYM) | EMG SCORE: 4.0 - 6.0
  // ============================================================================
  {
    id: 'core_001',
    name: 'Supine Alternating Deadbug Extension',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.8,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Transverse Abdominis, Internal Obliques | Params: 3 Sets × 10 Reps/Side • Tempo 3-1-2-0 • 60s Rest. Flatten lumbar curve lightly into mat via posterior pelvic tilt; lower opposite heel and arm slowly without rib flare.'
  },
  {
    id: 'core_002',
    name: 'Modified Kneeling Forearm Plank Hold',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Transverse Abdominis, Rectus Abdominis | Params: 3 Sets × 30s Holds • 60s Rest. Support bodyweight across elbows and knees with spine neutral; brace abdominal wall radially to build intra-abdominal pressure safely.'
  },
  {
    id: 'core_003',
    name: 'McGill Lumbar-Supported Modified Curl-Up',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.2,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis | Params: 3 Sets × 10-12 Reps • Tempo 2-2-2-0 • 60s Rest. Slide hands beneath natural lumbar arch with one knee flexed; stiffen abs and lift head/shoulders minimally off floor (McGill spine-sparing EMG protocol).'
  },
  {
    id: 'core_004',
    name: 'Quadruped Bird-Dog Contralateral Reach',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.0,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Lumbar Multifidus, Erector Spinae, Transverse Abdominis | Params: 3 Sets × 10 Reps/Side • Tempo 2-2-2-0 • 60s Rest. On hands and knees, extend opposite arm and heel horizontally while holding torso motionless against rotational wobble.'
  },
  {
    id: 'core_005',
    name: 'Bent-Knee Supported Side Bridge Hold',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Quadratus Lumborum, External & Internal Obliques | Params: 3 Sets × 25s/Side • 60s Rest. Stack knees bent 90° and elevate hips cleanly on forearm; maintain lateral spinal alignment with minimal compressive disc load.'
  },
  {
    id: 'core_006',
    name: 'Supine Abdominal Bracing Breath Reset',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.2,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Transverse Abdominis, Diaphragm, Pelvic Floor | Params: 3 Sets × 8 Breaths • 45s Rest. Lying hook-lying, inhale 360° laterally into lower ribcage and co-contract global abdominal brace (Vera-Garcia 2006) without tucking pelvis.'
  },
  {
    id: 'core_007',
    name: 'Incline Wall-Hands Forearm Plank Hold',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Transverse Abdominis | Params: 3 Sets × 35s Holds • 60s Rest. Brace forearms against a sturdy wall at chest height stepping feet back; squeeze glutes and lock ribs to pelvis for low-shear anti-extension.'
  },
  {
    id: 'core_008',
    name: 'Wall-Supported Isometric Pallof Band Hold',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Internal & External Obliques, Transverse Abdominis | Params: 3 Sets × 20s/Side • 60s Rest. Stand sideways to a light band anchor with upper back gently touching wall; press handle straight forward and resist torsional pull.'
  },
  {
    id: 'core_009',
    name: 'Floor-Seated Banded Trunk Anti-Extension Press',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.7,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Transverse Abdominis | Params: 3 Sets × 12 Reps • Tempo 2-1-2-0 • 60s Rest. Seated tall facing away from a light rear anchor, press band smoothly overhead while maintaining locked anterior ribcage.'
  },
  {
    id: 'core_010',
    name: 'Supine Bent-Knee Pelvic Posterior Tilt',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.1,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Lower Rectus Abdominis, Transverse Abdominis | Params: 3 Sets × 12 Reps • Tempo 2-2-2-0 • 45s Rest. Gently roll pubic bone toward navel compressing lumbar gap evenly into floor without lifting glutes or straining cervical flexors.'
  },
  {
    id: 'core_011',
    name: 'Heel-Slide Supine Rib-Lock March',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.6,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Transverse Abdominis, Internal Obliques | Params: 3 Sets × 10 Reps/Side • Tempo 3-1-2-0 • 60s Rest. Maintaining neutral lumbopelvic canister brace, slide one heel cleanly straight out along floor and draw smoothly back.'
  },
  {
    id: 'core_012',
    name: 'Light Backpack Seated Counter-Balance Hold',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Erector Spinae | Params: 3 Sets × 20s Holds • 60s Rest. Sit upright heels planted holding a light pack against sternum; hinge back 15° with neutral lumbar spine and stabilize evenly.'
  },
  {
    id: 'core_013',
    name: 'Resistance Band Kneeling Vertical Chop',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: External & Internal Obliques | Params: 3 Sets × 12 Reps/Side • Tempo 2-1-2-0 • 60s Rest. Kneel tall in a half-kneeling stance to block hip rotation; draw a light overhead band diagonally across torso smoothly.'
  },
  {
    id: 'core_014',
    name: 'Light Backpack Standing Suitcase Brace',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Quadratus Lumborum, Obliques | Params: 3 Sets × 25s/Side • 60s Rest. Hold a lightly loaded pack handle beside one thigh; fire opposite obliques and QL to keep shoulders dead level with zero lateral tilt.'
  },
  {
    id: 'core_015',
    name: 'Incline Bench Hands-Supported Knee Tuck',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Hip Flexors | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 60s Rest. Lean back lightly seated on a stable bench edge gripping sides; draw knees softly toward chest keeping lower back supported.'
  },
  {
    id: 'core_016',
    name: 'Prone Floor-Supported Thoracic Superman Lift',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.4,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Erector Spinae, Lumbar Multifidus | Params: 3 Sets × 10-12 Reps • Tempo 2-2-2-0 • 60s Rest. Lie prone with toes grounded and lift chest 5cm off mat via mid-back extension without hyperextending lumbar facets.'
  },
  {
    id: 'core_017',
    name: 'Cable Half-Kneeling Light Pallof Hold',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.8,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Internal & External Obliques, Transverse Abdominis | Params: 3 Sets × 20s/Side • 60s Rest. Set cable stack at sternum height, kneel sideways in half-kneeling alignment, press light handle straight forward and hold.'
  },
  {
    id: 'core_018',
    name: 'Machine Seated Light Abdominal Crunch',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.4,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Rectus Abdominis | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Align thoracic axis with machine pivot under light pin; flex ribcage smoothly toward pelvis without pulling on neck.'
  },
  {
    id: 'core_019',
    name: 'Captain Chair Supported Bent-Knee Raise',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.9,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Lower Rectus Abdominis, External Obliques | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Press back pad firmly against forearm-supported tower; curl bent knees cleanly above hip crease with slow eccentric.'
  },
  {
    id: 'core_020',
    name: 'Cable High-Pulley Light Kneeling Crunch',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.7,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Rectus Abdominis | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Kneel facing away or toward a light rope stack locking hips upright; curl ribs downward toward pelvis without hip sitting.'
  },
  {
    id: 'core_021',
    name: 'Machine Back Extension Supported 45-Degree',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.5,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Erector Spinae, Lumbar Multifidus | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 60s Rest. Set hip pad below iliac crest on a 45° Roman chair; hinge cleanly with neutral spine and return strictly to torso alignment.'
  },
  {
    id: 'core_022',
    name: 'Barbell Light Rack-Braced Anti-Rotation Hold',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.6,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Obliques, Transverse Abdominis | Params: 3 Sets × 20s/Side • 60s Rest. Anchor an unloaded barbell inside a power-rack landmine sleeve; hold end centered at chest height with one hand and brace evenly.'
  },

  // ============================================================================
  // INTERMEDIATE TIER: 38 EXERCISES (26 HOME, 12 GYM) | EMG SCORE: 6.1 - 8.0
  // ============================================================================
  {
    id: 'core_023',
    name: 'Full-Body Forearm Plank Limb-Lift Alternation',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Transverse Abdominis, Internal Obliques, Multifidus | Params: 3 Sets × 12 Taps • Tempo 2-1-2-0 • 75s Rest. In a rigid forearm plank, raise one foot 5cm at a time without hip drop to double deep local stabilizer EMG.'
  },
  {
    id: 'core_024',
    name: 'Bodyweight Kneeling Towel-Slide Floor Rollout',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Obliques, Transverse Abdominis | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Kneeling on a mat with hands on floor sliders or towels, extend forward into high anti-extension torque (Escamilla 2010) and pull back.'
  },
  {
    id: 'core_025',
    name: 'Full Side Plank With Top-Leg Abduction',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: External & Internal Obliques, Quadratus Lumborum | Params: 3 Sets × 30s/Side • 75s Rest. Extend legs fully on forearm side bridge; elevate top leg slightly while holding pelvis rock-solid against lateral sag.'
  },
  {
    id: 'core_026',
    name: 'Weighted Backpack Russian Twist Controlled',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Internal & External Obliques, Rectus Abdominis | Params: 3 Sets × 16 Total Twists • Tempo 2-1-2-0 • 75s Rest. Sit balanced at 45° trunk angle holding loaded pack; rotate ribcage smoothly side to side without lumbar rounding.'
  },
  {
    id: 'core_027',
    name: 'Hanging Bar Bent-Knee Pelvic Curl Raise',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Lower Rectus Abdominis, External Obliques | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 90s Rest. Hang from a pull-up bar in active scapular depression; curl tailbone upward past 90° hip flexion with zero body swing.'
  },
  {
    id: 'core_028',
    name: 'Bodyweight Hollow-Body Floor Isometric Hold',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Transverse Abdominis | Params: 3 Sets × 30s Holds • 75s Rest. Glue lumbar spine firmly onto mat with legs extended low and arms overhead; sustain high anterior wall tension and steady nasal breathing.'
  },
  {
    id: 'core_029',
    name: 'Resistance Band Standing Dynamic Pallof Press',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: External & Internal Obliques, Transverse Abdominis | Params: 3 Sets × 12 Reps/Side • Tempo 2-2-2-0 • 60s Rest. Standing athletic stance sideways to chest-high band, press straight ahead locking torso against horizontal twist.'
  },
  {
    id: 'core_030',
    name: 'Short-Lever Copenhagen Adductor Side Plank',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Obliques, Adductor Longus, Quadratus Lumborum | Params: 3 Sets × 25s/Side • 75s Rest. Rest top bent knee across a low chair seat (Serner 2014 adductor-oblique synergy) and elevate hips into neutral lateral bridge.'
  },
  {
    id: 'core_031',
    name: 'Bodyweight Floor Reverse Crunch Pelvic Lift',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Lower Rectus Abdominis | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Supine with knees at 90°, peel sacrum vertically off floor using pure spinal flexion rather than swinging legs, then lower over 3s.'
  },
  {
    id: 'core_032',
    name: 'Backpack Unilateral Suitcase March In Place',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Quadratus Lumborum, Obliques | Params: 3 Sets × 20 Steps/Side • 75s Rest. Carry a heavy weighted pack in one hand while marching knees to hip height slowly, resisting contralateral lateral pelvis drop.'
  },
  {
    id: 'core_033',
    name: 'Resistance Band Overhead Anti-Rotation March',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Transverse Abdominis, Obliques, Erector Spinae | Params: 3 Sets × 12 Steps/Side • 60s Rest. Hold heavy band pressed overhead from a side anchor while marching slowly without lumbar arch or lateral rib shift.'
  },
  {
    id: 'core_034',
    name: 'Bodyweight Floor V-Up Alternating Pike Touch',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, External Obliques | Params: 3 Sets × 10 Reps/Side • Tempo 2-1-2-0 • 75s Rest. From hollow floor alignment, snap torso and one straight leg upward simultaneously to touch shin cleanly and descend slowly.'
  },
  {
    id: 'core_035',
    name: 'Heavy Band Kneeling High-to-Low Woodchop',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: External & Internal Obliques | Params: 3 Sets × 12 Reps/Side • Tempo 2-1-2-0 • 60s Rest. In tall half-kneeling stance, pull anchored band diagonally down across hip using crisp thoracic rotation without lumbar twist.'
  },
  {
    id: 'core_036',
    name: 'Backpack-Weighted Plank Pull-Through Lateral Drag',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Obliques, Transverse Abdominis, Rectus Abdominis | Params: 3 Sets × 12 Pulls • Tempo 2-1-2-0 • 75s Rest. From a wide-foot push-up plank, reach beneath chest to drag a weighted backpack laterally across floor with motionless hips.'
  },
  {
    id: 'core_037',
    name: 'Bodyweight RKC Max-Tension Isometric Plank',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Obliques, Transverse Abdominis | Params: 4 Sets × 20s Max Contraction • 75s Rest. In a forearm plank, actively pull elbows toward toes and squeeze glutes/quads maximally to double intra-abdominal tension.'
  },
  {
    id: 'core_038',
    name: 'Resistance Band Split-Stance Anti-Extension Hold',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.7,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Transverse Abdominis | Params: 3 Sets × 25s Holds • 60s Rest. Face away from a low-anchored band holding handles extended forward overhead; resist backward shoulder extension torque with braced ribs.'
  },
  {
    id: 'core_039',
    name: 'Bodyweight Bench-Feet Elevated Bear Crawl Hover',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Transverse Abdominis, Internal Obliques, Multifidus | Params: 3 Sets × 30s Holds • 75s Rest. Hover knees 3cm off mat in quadruped with hands directly under shoulders; hold dead-level spine and alternate light shoulder taps.'
  },
  {
    id: 'core_040',
    name: 'Backpack-Loaded Supine Deadbug Press-Out',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Transverse Abdominis, Rectus Abdominis | Params: 3 Sets × 10 Reps/Side • Tempo 3-1-2-0 • 75s Rest. Hold a weighted backpack vertically over chest while extending alternating legs low to increase anterior lever-arm demand.'
  },
  {
    id: 'core_041',
    name: 'Resistance Band Door-Anchored Torso Twist',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: External & Internal Obliques | Params: 3 Sets × 12 Reps/Side • Tempo 2-1-2-0 • 60s Rest. Stand sideways to chest-high band with arms extended; rotate ribcage through thoracic spine pivoting hips minimally.'
  },
  {
    id: 'core_042',
    name: 'Bodyweight Inverted Forearm Windshield Wiper Bent',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Internal & External Obliques, Lower Rectus Abdominis | Params: 3 Sets × 12 Wipers • Tempo 3-1-2-0 • 75s Rest. Lying supine with arms anchored wide and knees bent 90° vertical, sweep legs cleanly left and right under eccentric control.'
  },
  {
    id: 'core_043',
    name: 'Backpack-Weighted Glute-Ham Hip Thrust Brace',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Erector Spinae, Lumbar Multifidus, Transverse Abdominis | Params: 3 Sets × 12 Reps • Tempo 2-2-2-0 • 75s Rest. With upper back on sofa and weighted pack across pelvis, lock ribcage tightly to pelvis throughout lockout.'
  },
  {
    id: 'core_044',
    name: 'Bodyweight Floor Slider Pike-Up Tuck',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Obliques | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 90s Rest. Feet atop floor sliders in push-up plank, pike hips vertically keeping knees straight (Escamilla 2010 55% MVIC) and glide smoothly back.'
  },
  {
    id: 'core_045',
    name: 'Resistance Band Standing Low-to-High Lift',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: External & Internal Obliques, Erector Spinae | Params: 3 Sets × 12 Reps/Side • Tempo 2-1-2-0 • 60s Rest. Anchor band underfoot laterally, pivot ribcage upward diagonally across chest while maintaining tall neutral lumbar alignment.'
  },
  {
    id: 'core_046',
    name: 'Backpack Overhead Walk Anti-Extension March',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Transverse Abdominis, Rectus Abdominis, Multifidus | Params: 3 Sets × 30s Walks • 75s Rest. Press a loaded backpack directly overhead with straight elbows; walk measured paces keeping lower ribs pulled firmly down.'
  },
  {
    id: 'core_047',
    name: 'Bodyweight Long-Lever Forearm Plank Hold',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Transverse Abdominis, Obliques | Params: 3 Sets × 25s Holds • 75s Rest. Walk elbows 15cm forward past shoulder line in a forearm plank; exponentially increase anti-extension lever torque without hip sag.'
  },
  {
    id: 'core_048',
    name: 'Backpack Seated Floor Alternating Leg Lowering',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Lower Rectus Abdominis, Transverse Abdominis | Params: 3 Sets × 10 Reps/Leg • Tempo 3-1-2-0 • 75s Rest. Lying flat holding heavy pack rigidly over chest, lower one straight leg to hover 5cm off mat without lumbar lift.'
  },
  {
    id: 'core_049',
    name: 'Cable High-Pulley Heavy Kneeling Rope Crunch',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Rectus Abdominis | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 75s Rest. Anchor rope ends against collarbone kneeling upright; flex spine segmentally downward while keeping hips locked vertically.'
  },
  {
    id: 'core_050',
    name: 'Cable Standing Diagonal High-to-Low Woodchop',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: External & Internal Obliques | Params: 3 Sets × 12 Reps/Side • Tempo 2-1-2-0 • 75s Rest. Set pulley high, stand perpendicular, and drive straight arms diagonally down past opposite hip via controlled thoracic rotation.'
  },
  {
    id: 'core_051',
    name: 'Barbell Landmine Half-Kneeling Anti-Rotation Hold',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Internal & External Obliques, Transverse Abdominis | Params: 3 Sets × 10 Reps/Side • Tempo 2-1-2-0 • 75s Rest. In half-kneeling stance, press loaded barbell sleeve straight forward overhead and pause cleanly against lateral shear.'
  },
  {
    id: 'core_052',
    name: 'Captain Chair Oblique Twisting Knee Raise',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: External & Internal Obliques, Lower Rectus Abdominis | Params: 3 Sets × 10 Reps/Side • Tempo 3-1-1-0 • 75s Rest. Supported on hanging leg raise station, curl knees upward and slightly toward opposite ribcage under slow descent.'
  },
  {
    id: 'core_053',
    name: 'Machine Decline Bench Controlled Sit-Up',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Rectus Abdominis | Params: 3 Sets × 12 Reps • Tempo 4-1-1-0 • 75s Rest. Hook ankles securely on a 30° decline bench; control a slow 4s eccentric descent with torso braced before rising smoothly.'
  },
  {
    id: 'core_054',
    name: 'Cable Standing Pallof Press With Split Stance',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: External & Internal Obliques, Transverse Abdominis | Params: 3 Sets × 12 Reps/Side • Tempo 2-2-2-0 • 60s Rest. With narrow inline split stance challenging frontal balance, extend mid-pulley cable away from sternum cleanly.'
  },
  {
    id: 'core_055',
    name: 'Barbell Overhead Static Carry March',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Transverse Abdominis, Erector Spinae, Obliques | Params: 3 Sets × 25m Walks • 90s Rest. Lock moderate barbell overhead in power rack; walk deliberately keeping pelvis neutral and anterior ribcage locked down.'
  },
  {
    id: 'core_056',
    name: 'Cable Low-to-High Diagonal Lift Extension',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Internal & External Obliques | Params: 3 Sets × 12 Reps/Side • Tempo 2-1-2-0 • 75s Rest. Set pulley low, stand sideways with knees soft, and sweep handle upward diagonally across chest without shoulder shrug.'
  },
  {
    id: 'core_057',
    name: 'Machine GHD Horizontal Back Extension Isometric',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Erector Spinae, Lumbar Multifidus | Params: 3 Sets × 35s Holds • 75s Rest. Lock ankles in GHD station with pelvis clear of pad; suspend trunk horizontally at 180° alignment resisting flexion torque.'
  },
  {
    id: 'core_058',
    name: 'Barbell Suitcase Single-Arm Deadlift Hold',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Quadratus Lumborum, External & Internal Obliques | Params: 3 Sets × 20s/Side • 90s Rest. Lift loaded Olympic barbell from rack pins beside one thigh; fire contralateral obliques maximally to hold trunk dead vertical.'
  },
  {
    id: 'core_059',
    name: 'Machine Rotary Torso Stack Controlled Twist',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Internal & External Obliques | Params: 3 Sets × 12 Reps/Side • Tempo 3-1-2-0 • 60s Rest. Seat hips fixed against pad and rotate upper torso cleanly through pain-free thoracic arc without snapping back.'
  },
  {
    id: 'core_060',
    name: 'Cable Standing One-Arm Anti-Rotation Fly Hold',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Obliques, Transverse Abdominis | Params: 3 Sets × 20s/Side • 75s Rest. Hold single cable handle extended laterally at 90° shoulder abduction; resist rotational torque pulling chest toward the stack.'
  },

  // ============================================================================
  // ADVANCED TIER: 25 EXERCISES (17 HOME, 8 GYM) | EMG SCORE: 8.1 - 9.2
  // ============================================================================
  {
    id: 'core_061',
    name: 'Hanging Bar Strict Straight-Leg Toes-to-Bar',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis (Upper & Lower), External Obliques | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 120s Rest. From dead-still scapular depression, sweep locked straight legs cleanly to bar with posterior pelvic curl and slow 3s lower.'
  },
  {
    id: 'core_062',
    name: 'Standing Ab-Wheel Style Towel-Slide Full Rollout',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Obliques, Transverse Abdominis | Params: 4 Sets × 6-8 Reps • Tempo 4-1-1-0 • 120s Rest. Standing upright on toes, slide hands forward along smooth floor into near-horizontal extension without lumbar sag.'
  },
  {
    id: 'core_063',
    name: 'Single-Leg Bench Dragon Flag Eccentric Negative',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Erector Spinae, Obliques | Params: 4 Sets × 5-6 Reps • Tempo 5-0-X-0 • 120s Rest. Anchor hands behind head on bench; pivot from upper shoulders keeping one leg straight and one tucked through a strict 5s descent.'
  },
  {
    id: 'core_064',
    name: 'Long-Lever Copenhagen Full-Body Side Plank',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: External & Internal Obliques, Adductor Longus, QL | Params: 4 Sets × 25s/Side • 90s Rest. Elevate only the top ankle atop a sturdy bench (Serner 2014 110% MVIC) and hold rigid lateral plank.'
  },
  {
    id: 'core_065',
    name: 'Parallel Bar Full Straight-Leg L-Sit Hold',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Transverse Abdominis, Erector Spinae | Params: 4 Sets × 20s Holds • 120s Rest. Depress shoulders cleanly on parallel bars and raise locked legs horizontally to 90° without thoracic collapse.'
  },
  {
    id: 'core_066',
    name: 'Gymnastic Ring Fallout Long-Lever Extension',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Transverse Abdominis, Obliques | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 120s Rest. Lean forward on suspended low rings into horizontal anti-extension (Escamilla peak abdominal MVIC) and pull smoothly back.'
  },
  {
    id: 'core_067',
    name: 'Hanging Bar Windshield Wiper Straight-Leg',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: External & Internal Obliques, Rectus Abdominis | Params: 4 Sets × 8-10 Wipers • Tempo 3-1-1-0 • 120s Rest. Hold L-hang or inverted pike on pull-up bar; sweep straight toes cleanly side-to-side through anti-rotation control.'
  },
  {
    id: 'core_068',
    name: 'Heavy Backpack-Loaded RKC Plank 3-Point Hold',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Transverse Abdominis, Obliques, Rectus Abdominis | Params: 4 Sets × 25s Holds • 90s Rest. Strap a heavy loaded pack snugly over mid-back, lift one foot cleanly off mat, and lock pelvis horizontally.'
  },
  {
    id: 'core_069',
    name: 'Gymnastic Ring Stir-The-Pot Instability Circle',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Obliques, Transverse Abdominis | Params: 4 Sets × 10 Circles/Dir • 90s Rest. Plank on unstable low rings; trace slow controlled shoulder circles forward and laterally while locking lumbar spine dead quiet.'
  },
  {
    id: 'core_070',
    name: 'Heavy Backpack Overhead Split-Squat Core Brace',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Transverse Abdominis, Erector Spinae, Obliques | Params: 4 Sets × 8 Reps/Side • Tempo 3-1-1-0 • 90s Rest. Press heavy pack overhead single-arm; drop into split squat while resisting both lateral bend and rib flare.'
  },
  {
    id: 'core_071',
    name: 'Heavy Band + Backpack Anti-Rotation Split Hold',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Internal & External Obliques, Transverse Abdominis | Params: 4 Sets × 25s/Side • 90s Rest. Wearing a weighted pack in narrow inline stance, press a heavy lateral band straight ahead and resist rotary twist.'
  },
  {
    id: 'core_072',
    name: 'Full-Body Straight-Arm Tuck Front Lever Hold',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Erector Spinae, Multifidus, Rectus Abdominis | Params: 4 Sets × 15-20s Holds • 120s Rest. Suspend inverted horizontally beneath bar with knees tucked tight and arms straight; brace global cylinder to hold spine flat.'
  },
  {
    id: 'core_073',
    name: 'Heavy Backpack Seated Single-Leg V-Sit Hold',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.3,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Transverse Abdominis | Params: 4 Sets × 20s/Side • 90s Rest. Hold heavy pack pressed overhead while balancing in a V-sit with knees locked straight at 45° elevation.'
  },
  {
    id: 'core_074',
    name: 'Vertical Pole Tuck Human Flag Side Hold',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Quadratus Lumborum, External & Internal Obliques, Erector Spinae | Params: 4 Sets × 10-15s/Side • 120s Rest. Press bottom arm straight and pull top arm on vertical pole; suspend tucked torso horizontally against extreme lateral torque.'
  },
  {
    id: 'core_075',
    name: 'Heavy Banded Standing 180-Degree Pallof Overhead Arc',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.2,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Obliques, Transverse Abdominis, Rectus Abdominis | Params: 4 Sets × 8 Reps/Side • Tempo 3-1-2-0 • 90s Rest. Press heavy lateral band straight out, raise extended arms smoothly to 180° overhead, and return without trunk lean.'
  },
  {
    id: 'core_076',
    name: 'Heavy Backpack Ring Pike-Up Body Saw',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Obliques, Transverse Abdominis | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 120s Rest. Wearing a weighted pack with toes in low straps, glide torso backward into long-lever extension before piking cleanly.'
  },
  {
    id: 'core_077',
    name: 'Bodyweight One-Arm Extended Plank Anti-Rotation',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: External & Internal Obliques, Transverse Abdominis, Multifidus | Params: 4 Sets × 20s/Side • 90s Rest. Support push-up plank on a single centered palm with narrow feet; lock pelvis squarely parallel to floor.'
  },
  {
    id: 'core_078',
    name: 'Barbell Landmine Full Standing 180-Degree Rainbow',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: External & Internal Obliques, Transverse Abdominis | Params: 4 Sets × 10 Total Arcs • Tempo 2-1-2-0 • 90s Rest. Hold loaded landmine sleeve high above sternum; arc barbell symmetrically down to outside each hip through braced anti-rotation.'
  },
  {
    id: 'core_079',
    name: 'Barbell Standing Ab-Rollout Loaded Plate',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Rectus Abdominis, Obliques, Transverse Abdominis | Params: 4 Sets × 6-8 Reps • Tempo 4-1-1-0 • 120s Rest. Load round bumper plates onto a smooth-spinning Olympic bar; roll forward from standing toes to maximal extension and pull back.'
  },
  {
    id: 'core_080',
    name: 'Cable Stacked Standing Single-Arm Anti-Rotation Press',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Obliques, Transverse Abdominis | Params: 4 Sets × 10 Reps/Side • Tempo 3-2-2-0 • 90s Rest. Anchor heavy stack sideways, grasp D-handle one-handed at sternum, and punch forward cleanly resisting brutal ipsilateral rotation.'
  },
  {
    id: 'core_081',
    name: 'Machine Hanging Station Weighted Straight-Leg Raise',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Rectus Abdominis (Lower & Upper), External Obliques | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 120s Rest. Clamp dumbbell or ankle weight on vertical leg-raise tower; curl straight legs high to bar height without back swing.'
  },
  {
    id: 'core_082',
    name: 'Barbell Zercher Rack-Hold Trunk Brace',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Erector Spinae, Rectus Abdominis, Transverse Abdominis | Params: 4 Sets × 20s Holds • 120s Rest. Unrack heavy Olympic barbell cradled in elbow crooks; generate maximal Valsalva intra-abdominal cylinder stiffness for 20s.'
  },
  {
    id: 'core_083',
    name: 'Cable High-Pulley Stacked Split-Stance Chopper',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: External & Internal Obliques, Transverse Abdominis | Params: 4 Sets × 10 Reps/Side • Tempo 2-1-2-0 • 90s Rest. Standing on narrow inline base against heavy cable stack, drive diagonal chop cleanly across thigh with zero hip wobble.'
  },
  {
    id: 'core_084',
    name: 'Machine GHD Weighted Back-to-Horizontal Pause',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Erector Spinae, Lumbar Multifidus | Params: 4 Sets × 8-10 Reps • Tempo 3-2-1-0 • 120s Rest. Hug heavy plate on GHD station; hinge into controlled flexion and drive smoothly to 180° spine alignment with 2s pause.'
  },
  {
    id: 'core_085',
    name: 'Barbell Single-Arm Overhead Suitcase March',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Quadratus Lumborum, Obliques, Transverse Abdominis | Params: 4 Sets × 16 Steps/Side • 120s Rest. Balance a loaded barbell unilaterally overhead in power rack; march knees slowly to 90° without rib flare or tilt.'
  },

  // ============================================================================
  // ELITE TIER: 15 EXERCISES (11 HOME, 4 GYM) | EMG SCORE: 9.3 - 10.0 | STRICT 1.5 PROTOCOL
  // ============================================================================
  {
    id: 'core_086',
    name: 'Weighted Human Flag Hold 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Quadratus Lumborum, External & Internal Obliques, Erector Spinae | Params: 4 Sets × 3-4 Reps (10kg Vest/Pack, Strict 1.5 Protocol) • 180s Rest. Wearing 10kg external vest/pack on vertical pole, raise full horizontal flag, dip halfway downward, snap back to horizontal hold, and descend slowly.'
  },
  {
    id: 'core_087',
    name: 'Hyper-Advanced Maltese Cross Core Hold 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Transverse Abdominis, Erector Spinae | Params: 4 Sets × 3-4 Pulses (Strict 1.5 Protocol) • 180s Rest. Lock full-body horizontal Maltese alignment across rings; pulse hips minimally upward in posterior tilt, return halfway, re-lock flat, and sustain static tension.'
  },
  {
    id: 'core_088',
    name: 'Weighted 15kg Full Dragon Flag 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Obliques, Erector Spinae | Params: 4 Sets × 4-5 Reps (15kg Vest/Ankle Pack, Strict 1.5 Protocol) • 180s Rest. Anchored on bench wearing 15kg load, lower rigid straight body to 10cm above floor, lift halfway to 45°, sink back to hover, and drive vertical.'
  },
  {
    id: 'core_089',
    name: 'Weighted 20kg Full Front Lever Core Pulse 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Erector Spinae, Multifidus, Rectus Abdominis | Params: 4 Sets × 3-4 Reps (20kg Vest/Pack, Strict 1.5 Protocol) • 180s Rest. Wearing 20kg pack in horizontal straight-arm front lever, dip legs halfway to 45°, snap back to horizontal freeze, sink halfway, and hold.'
  },
  {
    id: 'core_090',
    name: 'Hyper-Advanced Full-Body V-Sit to Manna Hold 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Transverse Abdominis, Erector Spinae | Params: 4 Sets × 3-4 Reps (Strict 1.5 Protocol) • 180s Rest. Press floor into high V-sit, drive hips forward past vertical into Manna lean, drop halfway back to V-sit, press back to Manna, and descend.'
  },
  {
    id: 'core_091',
    name: 'Weighted 15kg Standing Ab-Wheel Full Rollout 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Transverse Abdominis, Obliques | Params: 4 Sets × 4-6 Reps (15kg Pack, Strict 1.5 Protocol) • 180s Rest. Wearing tight 15kg pack from standing toes, roll to nose-hover horizontal extension, pull halfway back, extend out again, and rise fully.'
  },
  {
    id: 'core_092',
    name: 'Weighted 20kg Hanging Strict Toes-to-Bar 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, External & Internal Obliques | Params: 4 Sets × 5-6 Reps (20kg Pack, Strict 1.5 Protocol) • 180s Rest. Loaded with 20kg pack/vest, sweep straight legs to touch bar, lower halfway to horizontal L-hang, snap back to bar, and descend over 4s.'
  },
  {
    id: 'core_093',
    name: 'Weighted 15kg Ring Straight-Body Fallout 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Transverse Abdominis, Rectus Abdominis, Obliques | Params: 4 Sets × 5-6 Reps (15kg Pack, Strict 1.5 Protocol) • 180s Rest. Wearing 15kg pack, extend forward on low rings into full horizontal anti-extension, pull halfway back, sink deep again, and finish.'
  },
  {
    id: 'core_094',
    name: 'Full-Bodyweight Inverted Victorian Horizontal Core 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Erector Spinae, Rectus Abdominis, Transverse Abdominis | Params: 4 Sets × 3-4 Pulses (Strict 1.5 Protocol) • 180s Rest. Suspend face-up horizontally parallel to floor holding low rings; sink hips slightly, drive halfway above horizontal, drop back, and hold rigid.'
  },
  {
    id: 'core_095',
    name: 'Weighted 20kg Long-Lever Copenhagen Plank 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: External & Internal Obliques, Quadratus Lumborum, Adductors | Params: 4 Sets × 5-6 Reps/Side (20kg Pack, Strict 1.5 Protocol) • 180s Rest. With top ankle elevated wearing 20kg load, lower pelvis cleanly to mat, drive to straight side line, dip halfway, and lock.'
  },
  {
    id: 'core_096',
    name: 'Weighted 25kg Hanging Windshield Wiper 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: External & Internal Obliques, Transverse Abdominis | Params: 4 Sets × 4-6 Reps (25kg Pack, Strict 1.5 Protocol) • 180s Rest. Inverted on bar under 25kg torso load, sweep locked legs fully left, return halfway to vertical, sweep back left, and reverse.'
  },
  {
    id: 'core_097',
    name: 'Heavy Barbell Zercher Split-Hold Trunk Brace 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Erector Spinae, Rectus Abdominis, Transverse Abdominis | Params: 4 Sets × 4-5 Reps (Strict 1.5 Protocol) • 180s Rest. Cradling heavy Olympic barbell in elbows inside power rack, hinge trunk forward 20° under max IAP brace, rise halfway, hinge back, and lock tall.'
  },
  {
    id: 'core_098',
    name: 'Max-Stack Cable Anti-Rotation Pallof Press 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: External & Internal Obliques, Transverse Abdominis | Params: 4 Sets × 5-6 Reps/Side (Strict 1.5 Protocol) • 180s Rest. Anchored laterally to max-stack pulley, punch straight forward, retract halfway, extend back to full lever lock, and control return.'
  },
  {
    id: 'core_099',
    name: 'Max-Load Hanging Station Straight-Leg Raise 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Rectus Abdominis, External & Internal Obliques | Params: 4 Sets × 5-6 Reps (Strict 1.5 Protocol) • 180s Rest. Wearing weighted belt/vest on vertical station, raise straight legs to top curl, lower halfway to 90° L-position, curl back up, and descend over 4s.'
  },
  {
    id: 'core_100',
    name: 'Heavy Barbell Landmine 180-Degree Anti-Rotation 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.4,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: External & Internal Obliques, Transverse Abdominis | Params: 4 Sets × 5-6 Reps/Side (Strict 1.5 Protocol) • 180s Rest. Arc heavily loaded Olympic landmine sleeve smoothly down to hip pocket, pulse halfway to center, drop back to hip, and sweep across.'
  },
  // ============================================================================
  // BATCH 2: CORE (core_101 - core_200)
  // ============================================================================
  // --- BEGINNER TIER: 22 EXERCISES (16 HOME, 6 GYM) | EMG SCORE: 4.0 - 6.0 ---
  {
    id: 'core_101',
    name: 'Hook-Lying Isometric Pelvic Floor Co-Contraction',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.0,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Transverse Abdominis, Pelvic Floor, Diaphragm | Params: 3 Sets × 10 Contractions • Tempo 3-3-2-0 • 45s Rest. Lying knees bent, exhale softly through pursed lips while engaging deep pelvic sling and lower abdominal corset without glute squeeze.'
  },
  {
    id: 'core_102',
    name: 'Elevated-Hands Bench Straight-Arm Plank Hold',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Transverse Abdominis | Params: 3 Sets × 35s Holds • 60s Rest. Place palms atop a sturdy bench edge stepping feet back; lock scapulae protracted and brace ribs toward pelvis cleanly.'
  },
  {
    id: 'core_103',
    name: 'Quadruped Knees-Down Banded Anti-Rotation Pull',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Internal & External Obliques, Lumbar Multifidus | Params: 3 Sets × 10 Reps/Side • Tempo 2-1-2-0 • 60s Rest. Anchor light band laterally while on hands and knees; row handle vertically to ribcage while preventing trunk rotation.'
  },
  {
    id: 'core_104',
    name: 'Supine Marching With Fingertip Rib Cue',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.6,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Transverse Abdominis, Lower Rectus Abdominis | Params: 3 Sets × 10 Lifts/Leg • Tempo 2-1-2-0 • 60s Rest. Rest fingertips across lower ribs and ASIS hip bones; lift alternating bent knees to 90° without widening rib-to-pelvis gap.'
  },
  {
    id: 'core_105',
    name: 'Wall-Supported Side-Bridge Static Hold',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Quadratus Lumborum, Obliques | Params: 3 Sets × 30s/Side • 60s Rest. Lean lateral forearm cleanly against a smooth wall standing slightly angled away; fire lateral trunk musculature to keep spine straight.'
  },
  {
    id: 'core_106',
    name: 'Seated Chair Resistance Band Torso Isometric Twist',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: External & Internal Obliques | Params: 3 Sets × 20s Holds/Side • 60s Rest. Sit upright holding a side-anchored light band centered at chest height; resist lateral rotational pull while breathing steadily.'
  },
  {
    id: 'core_107',
    name: 'Prone Floor Alternated Arm-Only Superman Hover',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.3,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Thoracic Erector Spinae, Multifidus | Params: 3 Sets × 10 Reps/Arm • Tempo 2-2-2-0 • 45s Rest. Lie face-down forehead resting on opposite wrist; raise one straight arm overhead gently keeping lower back relaxed and neutral.'
  },
  {
    id: 'core_108',
    name: 'Light Backpack Front-Racked Standing Brace',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.2,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Transverse Abdominis, Erector Spinae | Params: 3 Sets × 30s Holds • 60s Rest. Hug a lightly loaded backpack high against upper chest; maintain tall posture and 360° cylinder brace without leaning backward.'
  },
  {
    id: 'core_109',
    name: 'Doorframe Anchor Light Band Standing Rib Crunch',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.0,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Stand facing away from an overhead door anchor gripping ends beside ears; flex thoracic spine subtly downward without hip hinge.'
  },
  {
    id: 'core_110',
    name: 'Supine Frog-Leg Glute Bridge Core Lock',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.5,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Transverse Abdominis, Erector Spinae | Params: 3 Sets × 12 Reps • Tempo 2-2-2-0 • 60s Rest. Press soles together knees flared wide; brace anterior ribs firmly down before lifting hips smoothly into posterior pelvic tilt.'
  },
  {
    id: 'core_111',
    name: 'Half-Kneeling Light Backpack Halo Around Crown',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.3,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Obliques, Transverse Abdominis, Erector Spinae | Params: 3 Sets × 8 Halos/Dir • 60s Rest. In tall half-kneeling stance, orbit a light backpack slowly around head without letting ribcage flare or pelvis sway.'
  },
  {
    id: 'core_112',
    name: 'Bent-Knee Table-Top Reverse Heel Tap',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.9,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Lower Rectus Abdominis, Transverse Abdominis | Params: 3 Sets × 10 Taps/Side • Tempo 3-1-2-0 • 60s Rest. Hold shins parallel to floor at 90° hip/knee bend; hinge solely from hip to tap one heel softly onto floor while spine stays flat.'
  },
  {
    id: 'core_113',
    name: 'Seated Chair Banded Anti-Lateral Flexion Hold',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.1,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Quadratus Lumborum, Obliques | Params: 3 Sets × 20s/Side • 60s Rest. Sit upright holding a light floor-anchored band laterally in one hand; brace opposite flank to keep torso strictly vertical.'
  },
  {
    id: 'core_114',
    name: 'Kneeling Side-Plank With Top-Arm Overhead Reach',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: External & Internal Obliques, Quadratus Lumborum | Params: 3 Sets × 25s/Side • 60s Rest. Hold bent-knee forearm side bridge while extending top arm cleanly past ear to lengthen lateral lever gently.'
  },
  {
    id: 'core_115',
    name: 'Light Backpack Supine Chest-Press Rib Lock',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.1,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Transverse Abdominis, Rectus Abdominis | Params: 3 Sets × 10 Reps • Tempo 3-1-2-0 • 60s Rest. Lying hook-lying with knees bent, press a light backpack straight upward over sternum while pulling lower back flat into floor.'
  },
  {
    id: 'core_116',
    name: 'Wall-Supported Standing Banded Pelvic Tilt',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.5,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Lower Rectus Abdominis, Transverse Abdominis | Params: 3 Sets × 12 Reps • Tempo 2-2-2-0 • 45s Rest. Lean upper back gently against wall holding light band stretched forward; tuck tailbone subtly to flatten low back against wall.'
  },
  {
    id: 'core_117',
    name: 'Cable Seated Upright Light Anti-Rotation Hold',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.7,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Internal & External Obliques, Transverse Abdominis | Params: 3 Sets × 20s/Side • 60s Rest. Sit tall sideways on a flat bench facing perpendicular to a light pulley; press D-handle cleanly out from sternum and stabilize.'
  },
  {
    id: 'core_118',
    name: 'Barbell Light Rack-Anchored Half-Kneeling Press Brace',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Transverse Abdominis, Obliques | Params: 3 Sets × 10 Reps/Side • Tempo 2-1-2-0 • 60s Rest. Press an unloaded landmine sleeve smoothly upward in tall half-kneeling alignment while locking ribs down over stacked pelvis.'
  },
  {
    id: 'core_119',
    name: 'Machine Seated Dual-Pad Abdominal Flex Light Pin',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.5,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Rectus Abdominis | Params: 3 Sets × 12-15 Reps • Tempo 3-1-1-0 • 60s Rest. Secure waist belt lightly on selectorized ab station; curl thoracic spine cleanly forward without hip-flexor jerk.'
  },
  {
    id: 'core_120',
    name: 'Cable Low-Pulley Light Supine Knee-Tuck Pull',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.6,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Lower Rectus Abdominis, Transverse Abdominis | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 60s Rest. Attach ankle straps on a light low pulley lying flat on mat; draw bent knees smoothly to 90° keeping lumbar arch quiet.'
  },
  {
    id: 'core_121',
    name: 'Captain Chair Tower Light Isometric Knee Hold',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.9,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Rectus Abdominis, Transverse Abdominis | Params: 3 Sets × 20s Holds • 60s Rest. Support forearms squarely on vertical station pads; elevate bent thighs to hip height and sustain clean abdominal cylinder lock.'
  },
  {
    id: 'core_122',
    name: 'Barbell Empty-Bar Standing Suitcase Brace',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.4,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Quadratus Lumborum, External & Internal Obliques | Params: 3 Sets × 25s/Side • 60s Rest. Hold a standard 20kg barbell balanced at center shaft beside one hip inside power rack; level shoulders cleanly.'
  },

  // --- INTERMEDIATE TIER: 38 EXERCISES (26 HOME, 12 GYM) | EMG SCORE: 6.1 - 8.0 ---
  {
    id: 'core_123',
    name: 'Suspension Strap Bodyweight Forearm Body Saw',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, External Obliques, Transverse Abdominis | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 90s Rest. With toes cradled in low straps on forearms (Cugliari & Boccia 2017 >60% MVIC), glide shoulders backward into long-lever extension and pull forward.'
  },
  {
    id: 'core_124',
    name: 'Bodyweight Double Straight-Leg Lowering Test Tempo',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Transverse Abdominis | Params: 3 Sets × 8-10 Reps • Tempo 4-1-1-0 • 90s Rest. Starting supine with straight legs vertical, lower both heels smoothly over 4s stopping immediately before lumbar curve lifts off mat.'
  },
  {
    id: 'core_125',
    name: 'Backpack-Weighted Supine Hollow-Body Rock',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Obliques, Transverse Abdominis | Params: 3 Sets × 12 Rocks • Tempo 2-0-2-0 • 75s Rest. Hug a weighted backpack across lower ribs in tight posterior pelvic tilt; rock smoothly along rounded lumbar arc without breaking spine lock.'
  },
  {
    id: 'core_126',
    name: 'Resistance Band Half-Kneeling Anti-Rotation Press-Out',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Internal & External Obliques, Transverse Abdominis | Params: 3 Sets × 12 Reps/Side • Tempo 2-2-2-0 • 60s Rest. Kneel inside-knee down perpendicular to a heavy chest-high band; press straight forward and hold 2s against horizontal torque.'
  },
  {
    id: 'core_127',
    name: 'Bodyweight Flutter Kicks Low-Hover Posterior Tilt',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Iliopsoas Stabilization | Params: 3 Sets × 24 Kicks • 75s Rest. Anchor palms beside hips keeping sacrum tucked cleanly; scissor straight ankles 15cm off mat without lumbar hyperextension.'
  },
  {
    id: 'core_128',
    name: 'Backpack-Weighted Unilateral Farmer Carry March',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Quadratus Lumborum, Obliques, Erector Spinae | Params: 3 Sets × 30s/Side • 75s Rest. Hold heavy weighted pack handle cleanly at side; perform slow high-knee marches keeping pelvis dead level.'
  },
  {
    id: 'core_129',
    name: 'Bodyweight Forearm Side Plank Thread-The-Needle',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: External & Internal Obliques, Quadratus Lumborum | Params: 3 Sets × 10 Reps/Side • Tempo 2-1-2-0 • 75s Rest. Hold crisp straight-leg side bridge; rotate top shoulder smoothly beneath ribcage and open back up cleanly.'
  },
  {
    id: 'core_130',
    name: 'Heavy Band Standing Straight-Arm Woodchop Arc',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: External & Internal Obliques | Params: 3 Sets × 12 Reps/Side • Tempo 2-1-2-0 • 60s Rest. Stand sideways to high door anchor with elbows locked straight; sweep band diagonally across front hip through crisp torso rotation.'
  },
  {
    id: 'core_131',
    name: 'Bodyweight Suspended Ring Knee-Tuck Crunch',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Obliques | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 75s Rest. Feet resting in low straps in straight-arm plank (Cugliari & Boccia 2017), draw knees smoothly toward chest without lumbar dip on extension.'
  },
  {
    id: 'core_132',
    name: 'Backpack-Loaded Bent-Knee Hanging Bar Raise',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Lower Rectus Abdominis, External Obliques | Params: 3 Sets × 8-10 Reps • Tempo 3-1-1-0 • 90s Rest. Wear tight backpack or hold light pack strap between boots; curl knees past horizontal tilting pelvis upward.'
  },
  {
    id: 'core_133',
    name: 'Resistance Band Split-Stance Reverse Woodchop',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Internal & External Obliques, Erector Spinae | Params: 3 Sets × 12 Reps/Side • Tempo 2-1-2-0 • 60s Rest. Anchor band low beside front foot in split stance; drive diagonal upward lift rotating cleanly from thoracic spine.'
  },
  {
    id: 'core_134',
    name: 'Bodyweight Floor Bicycle Crunch Slow Tempo',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: External & Internal Obliques, Rectus Abdominis | Params: 3 Sets × 16 Total Reps • Tempo 3-1-2-0 • 60s Rest. Maintain fingers lightly beside temples; rotate opposite rib toward knee with full 1s isometric pause rather than fast elbow whipping.'
  },
  {
    id: 'core_135',
    name: 'Backpack-Weighted Incline Bench Sit-Up Control',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis | Params: 3 Sets × 10-12 Reps • Tempo 4-1-1-0 • 75s Rest. Anchor feet beneath sofa edge holding weighted pack against upper chest; descend over 4s keeping lumbar spine gently braced.'
  },
  {
    id: 'core_136',
    name: 'Resistance Band Deadbug Bilateral Arm Pullover',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Transverse Abdominis, Rectus Abdominis | Params: 3 Sets × 10 Reps/Side • Tempo 3-1-2-0 • 75s Rest. Anchor heavy band overhead behind head while supine; hold constant overhead tension while alternating straight-leg deadbug extensions.'
  },
  {
    id: 'core_137',
    name: 'Bodyweight Push-Up Plank Shoulder-Tap Freeze',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Transverse Abdominis, Obliques | Params: 3 Sets × 16 Taps • Tempo 2-2-2-0 • 60s Rest. Set feet hip-width in top push-up plank; lift one hand to tap opposite clavicle holding 2s pause without pelvis shift.'
  },
  {
    id: 'core_138',
    name: 'Backpack-Weighted Bird-Dog Ankle-Strap Reach',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Lumbar Multifidus, Erector Spinae, Obliques | Params: 3 Sets × 10 Reps/Side • Tempo 2-2-2-0 • 75s Rest. Loop light pack weight over heel or hold in working hand in quadruped; extend smoothly locking torso against rotational sag.'
  },
  {
    id: 'core_139',
    name: 'Heavy Band Standing Side-Bend Anti-Tilt Pull',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Quadratus Lumborum, External & Internal Obliques | Params: 3 Sets × 12 Reps/Side • Tempo 3-1-2-0 • 60s Rest. Stand on heavy band holding loop at hip; control brief lateral bend toward weighted side and fire opposite obliques cleanly vertical.'
  },
  {
    id: 'core_140',
    name: 'Bodyweight Parallel-Chair Tuck L-Sit Hold',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Transverse Abdominis, Hip Flexors | Params: 3 Sets × 20s Holds • 75s Rest. Press down firmly between twin sturdy chairs with shoulders depressed; lift knees tightly to chest and sustain posterior pelvic tuck.'
  },
  {
    id: 'core_141',
    name: 'Backpack-Weighted Floor Lying Leg-Raise Pause',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Lower Rectus Abdominis, Transverse Abdominis | Params: 3 Sets × 10 Reps • Tempo 3-2-1-0 • 75s Rest. Pin a weighted backpack across lower shins/ankles or brace overhead; raise straight legs to 90° and pause 2s at hover.'
  },
  {
    id: 'core_142',
    name: 'Heavy Band Kneeling Anti-Extension Overhead Hold',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Transverse Abdominis | Params: 3 Sets × 25s Holds • 75s Rest. Kneel facing away from a low anchor pressing heavy band straight overhead at 180° shoulder flexion; pull ribs down firmly.'
  },
  {
    id: 'core_143',
    name: 'Bodyweight Inverted Forearm Plank Toe-Tap Out',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Transverse Abdominis, Obliques | Params: 3 Sets × 16 Taps • Tempo 2-1-2-0 • 60s Rest. In rigid forearm plank, abduct one foot laterally 30cm to tap floor softly and return without letting hips twist or drop.'
  },
  {
    id: 'core_144',
    name: 'Backpack-Loaded Suitcase Deadlift Single-Side',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Quadratus Lumborum, Erector Spinae, Obliques | Params: 3 Sets × 10 Reps/Side • Tempo 3-1-1-0 • 75s Rest. Set heavy pack beside right heel; hinge cleanly to grasp handle and stand upright fighting lateral pull strictly.'
  },
  {
    id: 'core_145',
    name: 'Bodyweight Floor Side-Lying V-Up Oblique Crunch',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: External & Internal Obliques | Params: 3 Sets × 12 Reps/Side • Tempo 2-1-2-0 • 60s Rest. Lie angled slightly back on hip crest with bottom arm extended forward; crunch straight legs and upper ribcage together smoothly.'
  },
  {
    id: 'core_146',
    name: 'Heavy Band Door-Anchored Seated Russian Twist',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: External & Internal Obliques | Params: 3 Sets × 12 Reps/Side • Tempo 2-1-2-0 • 60s Rest. Sit upright perpendicular to a mid-height band leaning back 30°; rotate ribcage smoothly away from anchor without rounding spine.'
  },
  {
    id: 'core_147',
    name: 'Bodyweight Wall-Feet Horizontal Plank Hold',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Transverse Abdominis, Erector Spinae | Params: 3 Sets × 25s Holds • 75s Rest. Press soles firmly into wall at shoulder height in straight-arm plank; actively push hands away from wall for intense axial core brace.'
  },
  {
    id: 'core_148',
    name: 'Backpack-Weighted Kneeling Torso Woodchop',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: External & Internal Obliques | Params: 3 Sets × 10 Reps/Side • Tempo 2-1-2-0 • 60s Rest. In tall half-kneeling alignment, arc weighted pack smoothly from above outside shoulder down past opposite hip without lumbar twist.'
  },
  {
    id: 'core_149',
    name: 'Cable Standing High-Pulley Anti-Extension Pullover',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Rectus Abdominis, Transverse Abdominis | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 75s Rest. Stand facing away from a high straight-bar stack in tall stance; control overhead arm lift without allowing rib flare or lumbar arch.'
  },
  {
    id: 'core_150',
    name: 'Barbell Kneeling Power-Rack Rollout Controlled',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 8.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Rectus Abdominis, Obliques, Transverse Abdominis | Params: 3 Sets × 10 Reps • Tempo 3-1-1-0 • 90s Rest. Load round bumper plates on Olympic bar kneeling on mat (Escamilla rollout mechanics); glide forward to full shoulder stretch and return.'
  },
  {
    id: 'core_151',
    name: 'Machine GHD Bent-Knee Controlled Sit-Up',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Rectus Abdominis | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Lock feet into GHD rollers with knees slightly bent; descend under strict abdominal tension to horizontal before snapping torso tall.'
  },
  {
    id: 'core_152',
    name: 'Cable Half-Kneeling Low-to-High Oblique Chop',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Internal & External Obliques | Params: 3 Sets × 12 Reps/Side • Tempo 2-1-2-0 • 75s Rest. Kneel perpendicular to a low pulley; lock hips quiet and sweep straight arms diagonally across chest smoothly.'
  },
  {
    id: 'core_153',
    name: 'Barbell Front-Rack Static Core Hold March',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Erector Spinae, Rectus Abdominis, Transverse Abdominis | Params: 3 Sets × 20 Steps • 90s Rest. Unrack moderate barbell in clean front-rack shelf; march slowly keeping thoracic spine tall and intra-abdominal pressure elevated.'
  },
  {
    id: 'core_154',
    name: 'Cable Standing One-Arm Pallof Step-Out Hold',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Obliques, Transverse Abdominis | Params: 3 Sets × 8 Step-Outs/Side • Tempo 2-2-2-0 • 75s Rest. Press mid-pulley handle straight forward from sternum, take two slow lateral steps away from stack, and step back without trunk twist.'
  },
  {
    id: 'core_155',
    name: 'Captain Chair Straight-Arm Inverted Pike Hold',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Lower Rectus Abdominis, Transverse Abdominis | Params: 3 Sets × 20s Holds • 75s Rest. Brace forearms on captain chair tower; elevate bent knees slightly higher into tucked pike curl and hold posterior pelvic tilt.'
  },
  {
    id: 'core_156',
    name: 'Barbell Landmine Kneeling Lateral Side-Bend Press',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Quadratus Lumborum, Obliques | Params: 3 Sets × 10 Reps/Side • Tempo 3-1-2-0 • 75s Rest. Kneel upright holding landmine sleeve shoulder-high on one side; brace opposite lateral wall cleanly against asymmetric axial load.'
  },
  {
    id: 'core_157',
    name: 'Cable Decline Bench High-Pulley Crunch',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Rectus Abdominis | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 75s Rest. Hook ankles on decline bench positioned before low/high pulley with rope behind head; curl ribcage cleanly over eccentric stretch.'
  },
  {
    id: 'core_158',
    name: 'Machine Seated Back Extension Tempo Control',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Erector Spinae, Lumbar Multifidus | Params: 3 Sets × 12 Reps • Tempo 3-1-2-0 • 75s Rest. Strap pelvis firmly into seated lumbar machine; hinge forward under 3s eccentric control and drive smoothly back to vertical.'
  },
  {
    id: 'core_159',
    name: 'Barbell Back-Rack Good-Morning Isometric Pause',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Erector Spinae, Multifidus, Transverse Abdominis | Params: 3 Sets × 8 Reps • Tempo 3-2-1-0 • 90s Rest. With moderate barbell on upper back (Hamlyn/Behm 2007 LSES recruitment), hinge to 45° neutral spine, pause 2s, and stand.'
  },
  {
    id: 'core_160',
    name: 'Cable Standing Dual-Arm Anti-Rotation Press',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Internal & External Obliques, Transverse Abdominis | Params: 3 Sets × 12 Reps/Side • Tempo 2-2-2-0 • 75s Rest. Stand athletic sideways to mid-stack holding twin handles at sternum; punch straight forward locking pelvis and shoulders.'
  },

  // --- ADVANCED TIER: 25 EXERCISES (17 HOME, 8 GYM) | EMG SCORE: 8.1 - 9.2 ---
  {
    id: 'core_161',
    name: 'Gymnastic Ring Strict Hanging Toes-to-Rings',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis (Upper & Lower), External Obliques | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 120s Rest. Hanging motionless from unstable rings, sweep straight legs upward until insteps tap rings cleanly with zero kip.'
  },
  {
    id: 'core_162',
    name: 'Standing Wall-Stop Full Ab-Wheel Rollout Mimic',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Obliques, Transverse Abdominis | Params: 4 Sets × 6-8 Reps • Tempo 4-1-1-0 • 120s Rest. Standing facing wall 120cm away with sliders on hardwood; glide hands out until fingertips tap baseboard in near-horizontal plank and pull tall.'
  },
  {
    id: 'core_163',
    name: 'Full Straight-Body Dragon Flag Controlled Lowering',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Erector Spinae, Obliques | Params: 4 Sets × 5-6 Reps • Tempo 5-1-1-0 • 120s Rest. Gripping a heavy anchored pole behind crown, pivot rigid straight body from upper shoulder blades down to 15cm hover and raise smoothly.'
  },
  {
    id: 'core_164',
    name: 'Dynamic Copenhagen Side-Bridge Hip Tap',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: External & Internal Obliques, Adductor Longus, QL | Params: 4 Sets × 8-10 Reps/Side • Tempo 3-1-1-0 • 90s Rest. With top ankle perched on bench (Serner 2014 110% MVIC), lower bottom hip cleanly toward floor and drive back into straight lateral line.'
  },
  {
    id: 'core_165',
    name: 'Ring Straight-Arm Full L-Sit to Tuck V-Sit',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Transverse Abdominis, Erector Spinae | Params: 4 Sets × 6-8 Reps • Tempo 2-2-2-0 • 120s Rest. Stabilize rings turned out in horizontal L-sit, drive hips forward elevating shins toward chest, and lower cleanly to 90°.'
  },
  {
    id: 'core_166',
    name: 'Heavy Backpack Standing Pallof Band-Pack Hold',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Internal & External Obliques, Transverse Abdominis | Params: 4 Sets × 25s/Side • 90s Rest. Strap heavy backpack onto chest/back while holding heavy lateral resistance band straight out at arms length with locked torso.'
  },
  {
    id: 'core_167',
    name: 'Gymnastic Ring Elevated-Feet Pike Body Saw',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, External Obliques, Transverse Abdominis | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 120s Rest. With toes suspended in rings, saw backward into long-lever horizontal anti-extension then pike hips straight overhead.'
  },
  {
    id: 'core_168',
    name: 'Straddle Front-Lever Horizontal Core Lock Hold',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Erector Spinae, Multifidus, Rectus Abdominis | Params: 4 Sets × 12-15s Holds • 120s Rest. Hang beneath straight bar in wide straddle horizontal front lever; brace posterior and anterior trunk simultaneously for flat spine.'
  },
  {
    id: 'core_169',
    name: 'Heavy Backpack Overhead Single-Leg Balance March',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.3,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Transverse Abdominis, Quadratus Lumborum, Erector Spinae | Params: 4 Sets × 10 Steps/Side • Tempo 2-2-2-0 • 90s Rest. Press heavy pack overhead unilaterally; balance 2s on opposite single leg per step fighting lateral pelvic tilt.'
  },
  {
    id: 'core_170',
    name: 'Vertical Pole Straddle Human Flag Isometric',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Quadratus Lumborum, External & Internal Obliques, Erector Spinae | Params: 4 Sets × 10-12s/Side • 120s Rest. Lock bottom pushing arm and top pulling arm on vertical pole; hold wide straddle horizontal side flag cleanly.'
  },
  {
    id: 'core_171',
    name: 'Heavy Backpack-Loaded Hanging L-Sit Hold',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Transverse Abdominis | Params: 4 Sets × 15-20s Holds • 120s Rest. Wearing a weighted pack or pinching loaded pack between ankles, hang from bar with locked legs held strictly at 90° horizontal.'
  },
  {
    id: 'core_172',
    name: 'Ring Straight-Arm Plank Archer Slide-Out',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: External & Internal Obliques, Rectus Abdominis, Transverse Abdominis | Params: 4 Sets × 8 Reps/Side • Tempo 3-1-1-0 • 90s Rest. Support push-up plank on low rings; extend one straight arm out laterally to 90° while keeping hips level.'
  },
  {
    id: 'core_173',
    name: 'Heavy Banded Overhead Pallof Single-Leg Hold',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.2,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Obliques, Transverse Abdominis | Params: 4 Sets × 20s/Side • 90s Rest. Stand on inside single leg facing perpendicular to heavy band; press straight overhead and lock lumbar alignment.'
  },
  {
    id: 'core_174',
    name: 'Heavy Backpack Dragon-Flag Single-Leg Eccentric',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Erector Spinae | Params: 4 Sets × 5 Reps/Side • Tempo 5-0-X-0 • 120s Rest. Pin weighted backpack firmly over sternum/hips or ankle strap; lower one straight leg dragon-flag pivot over 5s cleanly.'
  },
  {
    id: 'core_175',
    name: 'Bodyweight High Bar L-Hang to Inverted Hang',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, External & Internal Obliques, Erector Spinae | Params: 4 Sets × 5-6 Reps • Tempo 3-1-1-0 • 120s Rest. From dead hang, curl straight legs past bar smoothly into full vertical inverted hang and descend slowly without swing.'
  },
  {
    id: 'core_176',
    name: 'Heavy Backpack Side-Plank Hip-Abduction Hold',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Quadratus Lumborum, Obliques | Params: 4 Sets × 20s/Side • 90s Rest. Rest weighted backpack cleanly atop upper iliac crest in straight-leg side plank; elevate top leg slightly and hold solid lateral brace.'
  },
  {
    id: 'core_177',
    name: 'Bodyweight Floor Planche-Lean Hollow Lock',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Transverse Abdominis, Rectus Abdominis | Params: 4 Sets × 20s Holds • 90s Rest. Turn hands outward on floor in protracted push-up plank; lean shoulders past wrists locking tight posterior pelvic tilt.'
  },
  {
    id: 'core_178',
    name: 'Barbell Standing Landmine Heavy Anti-Rotation Press',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: External & Internal Obliques, Transverse Abdominis | Params: 4 Sets × 8 Reps/Side • Tempo 3-1-2-0 • 120s Rest. Hold heavy loaded barbell sleeve at shoulder height facing straight ahead; punch forward with narrow stance resisting asymmetric recoil.'
  },
  {
    id: 'core_179',
    name: 'Cable Stacked Standing Rotational Powerchop',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: External & Internal Obliques | Params: 4 Sets × 10 Reps/Side • Tempo 3-1-1-0 • 90s Rest. Set heavy pulley chest-high; pivot back hip minimally and drive crisp horizontal chop across chest controlling eccentric return.'
  },
  {
    id: 'core_180',
    name: 'Machine GHD Weighted Full-Range Sit-Up',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Rectus Abdominis, Transverse Abdominis | Params: 4 Sets × 8-10 Reps • Tempo 3-1-1-0 • 120s Rest. Clutch weight plate over upper chest on GHD; lower spine smoothly below horizontal into anterior stretch and drive cleanly upright.'
  },
  {
    id: 'core_181',
    name: 'Barbell Heavy Suitcase Carry Walk Power-Rack',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Quadratus Lumborum, External & Internal Obliques, Erector Spinae | Params: 4 Sets × 25m/Side • 120s Rest. Unrack heavy balanced Olympic barbell beside one thigh; stride smoothly maintaining dead-level shoulders and stiff abdominal brace.'
  },
  {
    id: 'core_182',
    name: 'Cable High-Pulley Stacked Split-Kneeling Crunch',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Rectus Abdominis, Obliques | Params: 4 Sets × 10 Reps • Tempo 3-1-1-0 • 90s Rest. Narrow half-kneeling base facing heavy rope stack; flex ribcage straight down into posterior tilt while locking front hip steady.'
  },
  {
    id: 'core_183',
    name: 'Machine Hanging Tower Weighted Windshield Wiper',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: External & Internal Obliques, Lower Rectus Abdominis | Params: 4 Sets × 8 Wipers • Tempo 3-1-1-0 • 120s Rest. With ankle weights on vertical leg-raise station overhead bar, arc straight legs smoothly side-to-side under strict control.'
  },
  {
    id: 'core_184',
    name: 'Barbell Heavy Front-Squat Isometric Rack Pin Hold',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Erector Spinae, Rectus Abdominis, Transverse Abdominis | Params: 4 Sets × 15s Max Holds • 120s Rest. Set supramaximal barbell at quarter-squat rack height (Hamlyn/Behm 2007 high LSES); lift 2cm off pins bracing maximum IAP.'
  },
  {
    id: 'core_185',
    name: 'Cable Stacked Seated Pallof Overhead Raise',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Transverse Abdominis, Obliques | Params: 4 Sets × 8 Reps/Side • Tempo 3-1-2-0 • 90s Rest. Seated upright perpendicular to heavy pulley, press handle straight ahead then lift slowly to 180° overhead without torso lean.'
  },

  // --- ELITE TIER: 15 EXERCISES (11 HOME, 4 GYM) | EMG SCORE: 9.3 - 10.0 | STRICT 1.5 PROTOCOL ---
  {
    id: 'core_186',
    name: 'Weighted 15kg Full Human Flag Hold-Pulse 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Quadratus Lumborum, External & Internal Obliques, Erector Spinae | Params: 4 Sets × 3-4 Reps (15kg Vest/Pack, Strict 1.5 Protocol) • 180s Rest. Wearing 15kg vest/pack on vertical pole, hold full horizontal flag, dip halfway down, snap back to horizontal, and hold clean.'
  },
  {
    id: 'core_187',
    name: 'Hyper-Advanced Full Ring Victorian Cross Hold 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Erector Spinae, Rectus Abdominis, Transverse Abdominis | Params: 4 Sets × 3-4 Pulses (Strict 1.5 Protocol) • 180s Rest. Suspend face-up horizontally parallel to rings in full straight-arm Victorian Cross; pulse hips slightly above horizontal, dip halfway, and lock flat.'
  },
  {
    id: 'core_188',
    name: 'Weighted 20kg Full Dragon Flag Eccentric 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Erector Spinae, Obliques | Params: 4 Sets × 4-5 Reps (20kg Vest/Ankle Pack, Strict 1.5 Protocol) • 180s Rest. Carrying 20kg load, lower rigid straight body to 10cm hover, lift halfway to 45°, drop back to hover, and drive vertical.'
  },
  {
    id: 'core_189',
    name: 'Weighted 25kg Full Front Lever Core Hold 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Erector Spinae, Multifidus, Rectus Abdominis | Params: 4 Sets × 3-4 Reps (25kg Pack/Vest, Strict 1.5 Protocol) • 180s Rest. Suspended under 25kg external load in horizontal front lever, sink legs halfway to 45°, snap back horizontal, dip halfway, and lock.'
  },
  {
    id: 'core_190',
    name: 'Hyper-Advanced Full-Body Manna Horizontal Press 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Transverse Abdominis, Erector Spinae | Params: 4 Sets × 3-4 Pulses (Strict 1.5 Protocol) • 180s Rest. Drive hips above straight arms into horizontal Manna hold; lower halfway toward high V-sit, press back to horizontal, and sustain hold.'
  },
  {
    id: 'core_191',
    name: 'Weighted 20kg Standing Ab-Wheel Full Rollout 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Obliques, Transverse Abdominis | Params: 4 Sets × 4-5 Reps (20kg Pack, Strict 1.5 Protocol) • 180s Rest. From standing toes wearing 20kg pack, glide to nose-hover horizontal extension, pull halfway back, glide out again, and rise fully.'
  },
  {
    id: 'core_192',
    name: 'Weighted 25kg Hanging Strict Toes-to-Bar 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, External & Internal Obliques | Params: 4 Sets × 4-6 Reps (25kg Pack, Strict 1.5 Protocol) • 180s Rest. Under 25kg torso/ankle load, curl straight toes to bar, lower halfway to horizontal L-hang, snap back to bar, and lower over 4s.'
  },
  {
    id: 'core_193',
    name: 'Weighted 20kg Ring Straight-Body Fallout 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Transverse Abdominis, Rectus Abdominis, Obliques | Params: 4 Sets × 5-6 Reps (20kg Pack, Strict 1.5 Protocol) • 180s Rest. Wearing 20kg load, extend forward on low rings into full horizontal anti-extension, pull halfway back, extend deep again, and return.'
  },
  {
    id: 'core_194',
    name: 'Full-Bodyweight Straddle Planche Hollow Lean 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Transverse Abdominis, Rectus Abdominis, Erector Spinae | Params: 4 Sets × 3-4 Pulses (Strict 1.5 Protocol) • 180s Rest. Hold horizontal straddle planche on parallettes; dip hips slightly, snap back into strict hollow posterior tilt, dip halfway, and lock.'
  },
  {
    id: 'core_195',
    name: 'Weighted 25kg Long-Lever Copenhagen Plank 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: External & Internal Obliques, Quadratus Lumborum, Adductors | Params: 4 Sets × 5-6 Reps/Side (25kg Pack, Strict 1.5 Protocol) • 180s Rest. Top ankle elevated under 25kg load, dip bottom pelvis cleanly to mat, drive straight, dip halfway, and lock.'
  },
  {
    id: 'core_196',
    name: 'Weighted 30kg Hanging Windshield Wiper 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: External & Internal Obliques, Transverse Abdominis | Params: 4 Sets × 4-6 Reps (30kg Pack, Strict 1.5 Protocol) • 180s Rest. Inverted on bar under 30kg pack load, sweep straight legs fully left, return halfway to center, sweep back left, and reverse.'
  },
  {
    id: 'core_197',
    name: 'Heavy Barbell Zercher Rack-Pin Brace Hinge 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Erector Spinae, Rectus Abdominis, Transverse Abdominis | Params: 4 Sets × 4-5 Reps (Strict 1.5 Protocol) • 180s Rest. Cradling supramaximal barbell in elbows, hinge 25° forward under max IAP cylinder brace, rise halfway, hinge back down, and stand tall.'
  },
  {
    id: 'core_198',
    name: 'Max-Stack Cable Single-Arm Anti-Rotation Press 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: External & Internal Obliques, Transverse Abdominis | Params: 4 Sets × 5-6 Reps/Side (Strict 1.5 Protocol) • 180s Rest. On max-stack cable sideways, punch one arm straight forward, retract halfway, punch back to full extension, and control return.'
  },
  {
    id: 'core_199',
    name: 'Max-Load GHD Weighted Straight-Body Sit-Up 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Rectus Abdominis, Transverse Abdominis | Params: 4 Sets × 5-6 Reps (Strict 1.5 Protocol) • 180s Rest. Clutching heavy weight plate on GHD, descend past horizontal, rise halfway to 45°, drop back into stretch, and drive upright cleanly.'
  },
  {
    id: 'core_200',
    name: 'Heavy Barbell Heavy Suitcase Hold-March 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.4,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Quadratus Lumborum, External & Internal Obliques, Erector Spinae | Params: 4 Sets × 4-6 Reps/Side (Strict 1.5 Protocol) • 180s Rest. Holding loaded Olympic barbell unilaterally in power rack, lift inside knee to 90°, lower halfway, drive back up, and plant softly.'
  },
  // ============================================================================
  // BATCH 3: CORE (core_201 - core_250) | 50 DISTINCT MOVEMENTS (35 HOME, 15 GYM)
  // ============================================================================
  // --- BEGINNER TIER: 11 EXERCISES (8 HOME, 3 GYM) | EMG SCORE: 4.0 - 6.0 ---
  {
    id: 'core_201',
    name: 'Supine Bent-Knee Contralateral Arm-Only Reach',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.1,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Transverse Abdominis, Internal Obliques | Params: 3 Sets × 10 Reps/Arm • Tempo 3-1-2-0 • 45s Rest. With both soles planted hip-width and lumbar curve neutral, reach one straight arm smoothly overhead while locking anterior ribs down cleanly.'
  },
  {
    id: 'core_202',
    name: 'Elevated Countertop Hands Side-Plank Hold',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Quadratus Lumborum, External & Internal Obliques | Params: 3 Sets × 30s/Side • 60s Rest. Brace one palm securely on a kitchen counter or sturdy desk edge stepping feet diagonally outward; align ear, shoulder, and ankle cleanly.'
  },
  {
    id: 'core_203',
    name: 'Tall-Kneeling Banded Sternum Pallof Hold',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: External & Internal Obliques, Transverse Abdominis | Params: 3 Sets × 20s/Side • 60s Rest. Kneel tall on both knees perpendicular to a chest-high light band anchor; press handle cleanly straight ahead and resist horizontal rotation.'
  },
  {
    id: 'core_204',
    name: 'Quadruped Cat-Camel Segmental Spinal Brace',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.2,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Lumbar Multifidus, Transverse Abdominis, Erector Spinae | Params: 3 Sets × 10 Cycles • Tempo 3-1-3-0 • 45s Rest. On hands and knees (McGill spine-flossing protocol), glide slowly between gentle thoracic flexion and neutral lumbar extension without end-range strain.'
  },
  {
    id: 'core_205',
    name: 'Light Backpack Supine Pelvic-Tilt Bridge Hold',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.2,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Transverse Abdominis, Erector Spinae, Rectus Abdominis | Params: 3 Sets × 25s Holds • 60s Rest. Rest a lightly loaded backpack across hip crease; lock anterior ribs down toward pelvis before pressing heels softly into mat for neutral bridge.'
  },
  {
    id: 'core_206',
    name: 'Prone Elbow-Supported Sphinx Navel Draw-In',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Transverse Abdominis, Pelvic Floor, Multifidus | Params: 3 Sets × 20s Holds • 60s Rest. Propped comfortably on forearms lying prone, gently brace abdominal wall upward lifting navel lightly off floor while maintaining relaxed lumbar curve.'
  },
  {
    id: 'core_207',
    name: 'Standing Band High-Anchor Straight-Arm Rib Brace',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Transverse Abdominis | Params: 3 Sets × 12 Reps • Tempo 3-1-2-0 • 60s Rest. Face high door anchor stepping back into tall stance; sweep straight arms downward to thighs while bracing anterior abdominal wall against flare.'
  },
  {
    id: 'core_208',
    name: 'Towel-Supported Bent-Knee Upper Thoracic Curl',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.9,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis | Params: 3 Sets × 12 Reps • Tempo 2-2-2-0 • 60s Rest. Place folded towel beneath natural lumbar arch with both knees flexed; curl shoulder blades 5cm off floor focusing on uniform anterior contraction.'
  },
  {
    id: 'core_209',
    name: 'Cable High-Pulley Seated Straight-Arm Rib Lock',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.6,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Transverse Abdominis, Rectus Abdominis | Params: 3 Sets × 12 Reps • Tempo 3-1-2-0 • 60s Rest. Sit upright on flat bench facing high straight-bar pulley; draw straight arms down to rib height maintaining stacked spine and steady breathing.'
  },
  {
    id: 'core_210',
    name: 'Barbell Light Back-Rack Upright Standing IAP Brace',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.7,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Transverse Abdominis, Erector Spinae, Multifidus | Params: 3 Sets × 25s Holds • 60s Rest. Unrack empty Olympic barbell across upper traps inside power rack; take 360° lateral abdominal breath (Vera-Garcia 2006) bracing stiff cylinder.'
  },
  {
    id: 'core_211',
    name: 'Machine Flat Hyperextension Static Chest Hover',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.5,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Lumbar Multifidus, Erector Spinae | Params: 3 Sets × 25s Holds • 60s Rest. Anchor calves horizontally on flat back-extension station with arms crossed over chest; hold neutral 180° spine posture resisting gravity cleanly.'
  },

  // --- INTERMEDIATE TIER: 19 EXERCISES (13 HOME, 6 GYM) | EMG SCORE: 6.1 - 8.0 ---
  {
    id: 'core_212',
    name: 'Half-Turkish Get-Up Backpack Elbow-to-Post Press',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: External & Internal Obliques, Transverse Abdominis | Params: 3 Sets × 6 Reps/Side • Tempo 3-1-2-0 • 90s Rest. Press loaded pack vertically with one straight arm (Contreras EMG top oblique stimulus); roll smoothly onto opposite forearm and tall hand.'
  },
  {
    id: 'core_213',
    name: 'Bodyweight Reverse Crab-Reach Trunk Bridge',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Erector Spinae, Obliques, Transverse Abdominis | Params: 3 Sets × 8 Reps/Side • Tempo 2-2-2-0 • 75s Rest. From seated crab tabletop, drive hips level while sweeping one arm overhead across midline stabilizing shoulder and trunk cleanly.'
  },
  {
    id: 'core_214',
    name: 'Resistance Band Boat-Pose Anti-Rotation Row',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Internal & External Obliques | Params: 3 Sets × 10 Rows/Side • Tempo 2-1-2-0 • 75s Rest. Balance in 40° boat lean facing low band anchor; alternate single-arm rows cleanly without letting ribcage twist toward band.'
  },
  {
    id: 'core_215',
    name: 'Bodyweight High-Plank Lateral Hand-Foot Walk',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Transverse Abdominis, Obliques, Rectus Abdominis | Params: 3 Sets × 12 Steps/Dir • 75s Rest. Hold rigid straight-arm push-up plank; step right hand/foot outward simultaneously then follow smoothly left without hip sway.'
  },
  {
    id: 'core_216',
    name: 'Backpack-Loaded Janda Hamstring-Locked Sit-Up',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Actively pull heels backward against floor friction to reciprocally inhibit hip flexors; curl loaded pack smoothly upward via pure spinal flexion.'
  },
  {
    id: 'core_217',
    name: 'Suspension-Strap Suspended-Forearm Plank Hold',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, External Obliques, Transverse Abdominis | Params: 3 Sets × 30s Holds • 75s Rest. Place forearms inside low suspension cradles (Snarr & Esco 2014 instability EMG); press elbows lightly forward locking pelvis rock-steady.'
  },
  {
    id: 'core_218',
    name: 'Resistance Band Tall-Kneeling Diagonal Anti-Rotation Hold',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: External & Internal Obliques, Transverse Abdominis | Params: 3 Sets × 20s/Side • 60s Rest. In tall double-kneeling stance sideways to heavy band, extend straight arms upward at 45° diagonal angle holding trunk strictly perpendicular.'
  },
  {
    id: 'core_219',
    name: 'Bodyweight Straight-Arm Star-Plank Lateral Hold',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Quadratus Lumborum, External & Internal Obliques | Params: 3 Sets × 25s/Side • 75s Rest. Balance on one palm and bottom foot edge in lateral plank while raising free arm and top straight leg high into crisp star alignment.'
  },
  {
    id: 'core_220',
    name: 'Backpack-Weighted Cossack-Stance Anti-Flexion Hold',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Erector Spinae, Transverse Abdominis, Obliques | Params: 3 Sets × 20s/Side • 75s Rest. Clutch heavy loaded pack tightly at sternum while holding deep lateral Cossack lunge stance; keep torso upright fighting forward collapse.'
  },
  {
    id: 'core_221',
    name: 'Bodyweight Cross-Body Mountain Climber Tempo',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Internal & External Obliques, Rectus Abdominis | Params: 3 Sets × 16 Total Reps • Tempo 2-1-2-0 • 60s Rest. From rigid push-up plank, draw one knee deliberately under chest toward opposite elbow with 1s isometric squeeze before switching.'
  },
  {
    id: 'core_222',
    name: 'Resistance Band Quadruped Bird-Dog Cross-Pull',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Lumbar Multifidus, Erector Spinae, Transverse Abdominis | Params: 3 Sets × 10 Reps/Side • Tempo 2-2-2-0 • 75s Rest. Anchor band around working foot and hold opposite end in contralateral hand; extend smoothly against tension keeping hips square.'
  },
  {
    id: 'core_223',
    name: 'Backpack-Loaded Standing Zercher Good-Morning',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Erector Spinae, Rectus Abdominis, Transverse Abdominis | Params: 3 Sets × 10-12 Reps • Tempo 3-1-1-0 • 75s Rest. Cradle heavy pack securely inside elbow crooks; push hips backward to 45° spine angle resisting anterior rounding.'
  },
  {
    id: 'core_224',
    name: 'Bodyweight Floor Alternating Straight-Leg Jackknife',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, External Obliques | Params: 3 Sets × 12 Reps/Side • Tempo 2-1-2-0 • 75s Rest. Lie extended overhead in hollow brace; snap torso and one straight leg smoothly upward touching ankle while opposite heel hovers 10cm.'
  },
  {
    id: 'core_225',
    name: 'Cable High-Pulley Standing Straight-Arm Rib Pressdown',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Rectus Abdominis, Transverse Abdominis | Params: 3 Sets × 12 Reps • Tempo 3-1-1-0 • 75s Rest. Facing tall cable stack with straight bar overhead, sweep bar cleanly down to thighs locking lower ribs strongly toward pelvis.'
  },
  {
    id: 'core_226',
    name: 'Barbell Front-Squat Isometric Parallel Pause Hold',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 8.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Erector Spinae, Rectus Abdominis, Transverse Abdominis | Params: 3 Sets × 15s Holds • 90s Rest. Unrack moderate Olympic barbell in clean front-rack; descend to parallel thigh depth and pause 15s maintaining rigid upright trunk.'
  },
  {
    id: 'core_227',
    name: 'Captain Chair Straight-Knee Oblique Swivel Raise',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: External & Internal Obliques, Lower Rectus Abdominis | Params: 3 Sets × 10 Reps/Side • Tempo 3-1-1-0 • 75s Rest. Braced solidly in vertical tower pads with legs extended at 135°, curl pelvis cleanly upward toward alternating hip flanks.'
  },
  {
    id: 'core_228',
    name: 'Cable Low-Pulley Seated Single-Arm Row Anti-Twist',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Internal & External Obliques, Lumbar Multifidus | Params: 3 Sets × 10 Reps/Side • Tempo 2-2-2-0 • 75s Rest. Sit upright on flat bench facing low cable; pull handle unilaterally to lower ribs and pause 2s keeping shoulders dead square.'
  },
  {
    id: 'core_229',
    name: 'Machine Decline Bench Suspended-Torso Plate Twist',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: External & Internal Obliques, Rectus Abdominis | Params: 3 Sets × 14 Total Twists • Tempo 2-1-2-0 • 75s Rest. Lock ankles in decline bench holding weight plate at sternum; recline to 45° neutral spine and rotate ribcage smoothly.'
  },
  {
    id: 'core_230',
    name: 'Barbell Single-Arm Landmine Split-Squat Bottom Hold',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Transverse Abdominis, Obliques, Erector Spinae | Params: 3 Sets × 20s/Side • 75s Rest. Press loaded barbell sleeve single-arm overhead in split-squat depth; brace global core cylinder against lateral lean and rib flare.'
  },

  // --- ADVANCED TIER: 13 EXERCISES (9 HOME, 4 GYM) | EMG SCORE: 8.1 - 9.2 ---
  {
    id: 'core_231',
    name: 'Full Turkish Get-Up Heavy Backpack Overhead',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: External & Internal Obliques, Transverse Abdominis, Erector Spinae | Params: 4 Sets × 4 Reps/Side • Tempo 3-1-2-0 • 120s Rest. Lock heavy pack vertically overhead from supine mat through half-kneeling stand and reverse cleanly without shoulder wobble.'
  },
  {
    id: 'core_232',
    name: 'Suspension-Strap Single-Arm Plank Anti-Rotation Hold',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: External & Internal Obliques, Transverse Abdominis, Rectus Abdominis | Params: 4 Sets × 20s/Side • 90s Rest. Suspend one hand in low strap at plank height with other hand behind lower back; fight brutal rotational instability cleanly.'
  },
  {
    id: 'core_233',
    name: 'Backpack-Weighted Kneeling Full-Stretch Rollout',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Transverse Abdominis, Obliques | Params: 4 Sets × 8-10 Reps • Tempo 4-1-1-0 • 120s Rest. Wearing heavy loaded backpack snug on back, roll slider/wheel forward from knees to chin hover without lumbar extension sag.'
  },
  {
    id: 'core_234',
    name: 'Hanging Bar Straddle-Leg Horizontal L-Sit Hold',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, External Obliques, Transverse Abdominis | Params: 4 Sets × 20s Holds • 120s Rest. Hang from pull-up bar with scapulae depressed; spread locked straight legs wide in horizontal 90° straddle L-hang.'
  },
  {
    id: 'core_235',
    name: 'Gymnastic Ring Side-Plank Hip-Dip Instability Control',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Quadratus Lumborum, External & Internal Obliques | Params: 4 Sets × 8-10 Reps/Side • Tempo 3-1-1-0 • 90s Rest. Suspend stacked ankles inside low unstable straps in lateral forearm bridge; lower bottom hip cleanly and drive straight.'
  },
  {
    id: 'core_236',
    name: 'Heavy Resistance Band Standing Windmill Hinge',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: External & Internal Obliques, Quadratus Lumborum, Multifidus | Params: 4 Sets × 8 Reps/Side • Tempo 3-1-2-0 • 90s Rest. Press heavy underfoot band vertically overhead; push hips back diagonally sliding free palm down inside shin with eyes locked upward.'
  },
  {
    id: 'core_237',
    name: 'Bodyweight Chest-to-Wall Handstand Hollow Lock',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Transverse Abdominis, Rectus Abdominis, Erector Spinae | Params: 4 Sets × 25s Holds • 120s Rest. Walk feet up wall into nose-and-toes inverted alignment; posteriorly tilt pelvis pulling ribs tightly away from lower back arch.'
  },
  {
    id: 'core_238',
    name: 'Backpack-Weighted Parallettes Straight-Leg V-Sit Hold',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Rectus Abdominis, Transverse Abdominis, Erector Spinae | Params: 4 Sets × 15s Holds • 120s Rest. Strap weighted pack across ankles or wear heavy chest pack on parallettes; drive straight legs steeply past 45° above horizontal.'
  },
  {
    id: 'core_239',
    name: 'Inverted Hang Slow Straddle Front-Lever Negative',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Erector Spinae, Multifidus, Rectus Abdominis | Params: 4 Sets × 5 Reps • Tempo 5-0-X-0 • 120s Rest. Start inverted vertically beneath pull-up bar with arms locked straight; lower rigid straddle body slowly over 5s through horizontal.'
  },
  {
    id: 'core_240',
    name: 'Barbell Snatch-Grip Overhead Squat Hole Brace',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Erector Spinae, Transverse Abdominis, Rectus Abdominis | Params: 4 Sets × 15s Bottom Holds • 120s Rest. Hold loaded barbell in wide snatch grip overhead at full squat depth; sustain maximal spinal cylinder stiffness against forward torque.'
  },
  {
    id: 'core_241',
    name: 'Cable High-Pulley Stacked Kneeling Lateral Crunch',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: External & Internal Obliques, Quadratus Lumborum | Params: 4 Sets × 10 Reps/Side • Tempo 3-1-1-0 • 90s Rest. Kneel sideways beneath heavy rope stack clutching handle beside temple; crunch laterally toward inside hip bone without hip drop.'
  },
  {
    id: 'core_242',
    name: 'Machine GHD Horizontal Lateral Side-Bridge Hold',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Quadratus Lumborum, External & Internal Obliques | Params: 4 Sets × 20s/Side • 120s Rest. Lock feet sideways into GHD pads hugging a heavy plate over sternum; suspend trunk dead horizontal against brutal lateral gravity torque.'
  },
  {
    id: 'core_243',
    name: 'Barbell Heavy Split-Stance Landmine Anti-Rotation Row',
    muscleGroup: 'Core',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: External & Internal Obliques, Erector Spinae, Multifidus | Params: 4 Sets × 8 Reps/Side • Tempo 2-1-2-0 • 90s Rest. Hinge 45° over heavily loaded landmine end in narrow stance; row sleeve cleanly to hip pocket with zero pelvic rotation.'
  },

  // --- ELITE TIER: 7 EXERCISES (5 HOME, 2 GYM) | EMG SCORE: 9.3 - 10.0 | STRICT 1.5 PROTOCOL ---
  {
    id: 'core_244',
    name: 'Weighted 20kg Full Turkish Get-Up Bridge-Pulse 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: External & Internal Obliques, Transverse Abdominis, Erector Spinae | Params: 4 Sets × 3-4 Reps/Side (20kg Load, Strict 1.5 Protocol) • 180s Rest. Balancing heavy overhead load while wearing 20kg pack, drive to high bridge sweep, lower halfway to elbow, snap back tall, and complete stand.'
  },
  {
    id: 'core_245',
    name: 'Hyper-Advanced Ring Inverted Planche Hollow Pulse 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Transverse Abdominis, Rectus Abdominis, Erector Spinae | Params: 4 Sets × 3-4 Pulses (Strict 1.5 Protocol) • 180s Rest. Hold full straight-body horizontal planche across unstable rings; dip pelvis minimally, drive back into strict hollow posterior tilt, dip halfway, and lock.'
  },
  {
    id: 'core_246',
    name: 'Weighted 15kg Suspended Single-Arm Plank 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: External & Internal Obliques, Transverse Abdominis, Rectus Abdominis | Params: 4 Sets × 4-5 Reps/Side (15kg Pack, Strict 1.5 Protocol) • 180s Rest. Wearing 15kg pack on single-arm suspended plank, rotate hip 15° under control, snap dead square, dip halfway, and lock flat.'
  },
  {
    id: 'core_247',
    name: 'Weighted 20kg High-Bar Inverted Lever Negative 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Erector Spinae, Multifidus, Rectus Abdominis | Params: 4 Sets × 3-4 Reps (20kg Vest/Pack, Strict 1.5 Protocol) • 180s Rest. Inverted beneath bar under 20kg load, lower rigid straight body to horizontal lever, pull halfway to 45° pike, return flat, and descend.'
  },
  {
    id: 'core_248',
    name: 'Full-Bodyweight Wall-Assisted One-Arm Flag Lock 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Quadratus Lumborum, External & Internal Obliques, Erector Spinae | Params: 4 Sets × 3-4 Reps/Side (Strict 1.5 Protocol) • 180s Rest. In extreme vertical-pole lateral flag alignment, lower locked straight legs to 45°, snap back horizontal, dip halfway, and hold rigid.'
  },
  {
    id: 'core_249',
    name: 'Max-Load GHD Lateral Side-Bridge Weighted Flex 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Quadratus Lumborum, External & Internal Obliques | Params: 4 Sets × 4-5 Reps/Side (Strict 1.5 Protocol) • 180s Rest. Anchored sideways in GHD clutching heavy plate across chest, hinge below horizontal laterally, drive past neutral, dip halfway, and lock.'
  },
  {
    id: 'core_250',
    name: 'Heavy Barbell Overhead-Squat Bottom Trunk Lock 1.5',
    muscleGroup: 'Core',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Erector Spinae, Transverse Abdominis, Rectus Abdominis | Params: 4 Sets × 4-5 Reps (Strict 1.5 Protocol) • 180s Rest. With heavy snatch-grip barbell overhead at squat bottom, rise halfway to parallel under max IAP brace, sink back to bottom, and drive tall.'
  }
];
