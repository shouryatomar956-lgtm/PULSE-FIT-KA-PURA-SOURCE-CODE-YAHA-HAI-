import { ExerciseEntity } from './types';

export const CARDIO_EXERCISES: ExerciseEntity[] = [
  // =========================================================================
  // BEGINNER TIER (22 Exercises: 16 Home, 6 Gym) | Score: 4.0 - 6.0
  // Foundational Zone 2 (LT1/VT1), FatMax pacing, Chester step cadence,
  // modified low-impact calisthenics, and guided ergometer aerobic base.
  // =========================================================================
  {
    id: 'cardio_001',
    name: 'Brisk Hallway Zone 2 Nasal-Paced Walk Interval',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.2,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Type I Slow-Twitch Mitochondrial Density & LT1 Base (4.0 METs) | Params: 3 Sets × 5 Min Brisk Pace • 60s Easy Walk Rest. Maintain crisp heel-to-toe stride at 65% HRmax keeping exclusively nasal breathing to expand capillary networks below lactate threshold.'
  },
  {
    id: 'cardio_002',
    name: 'Low-Step Modified Metronome Chester Cadence Step-Up',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Submaximal Aerobic Capacity & Knee-Hip Endurance (5.0 METs) | Params: 3 Sets × 3 Min @ 15 Steps/Min • 60s Rest. Step cleanly up and down onto sturdy 15cm household step with full hip extension and controlled 1s eccentric foot placement.'
  },
  {
    id: 'cardio_003',
    name: 'Step-Back No-Jump Modified Low-Impact Burpee',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Foundational Hydrostatic Redistribution & Core-Leg Cardio (5.6 METs) | Params: 3 Sets × 40s Work • 30s Rest. Place palms softly on floor, step feet back individually to rigid high plank, step back forward, and reach tall onto balls of feet.'
  },
  {
    id: 'cardio_004',
    name: 'In-Place Marching High-Knee Arm-Drive Interval',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.3,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Hip Flexor Aerobic Rhythm & Venous Return (4.5 METs) | Params: 4 Sets × 90s Steady March • 30s Rest. Drive knees smoothly to waist height in rhythm with bent-arm swings holding upright posture and relaxed thoracic breathing.'
  },
  {
    id: 'cardio_005',
    name: 'Counter-Supported Slow-Tempo Mountain Climber Cadence',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Anterior Core Aerobic Conditioning & Heart Rate Elevation (5.2 METs) | Params: 3 Sets × 45s Work • 30s Rest. Brace palms firmly on sturdy kitchen counter; alternate driving knees smoothly toward chest at controlled 1s tempo keeping lumbar spine neutral.'
  },
  {
    id: 'cardio_006',
    name: 'Light 5kg Backpack Flat-Floor FatMax Pacing Walk',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.1,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Pandolf Load-Carriage Lipid Oxidation (FatMax, 4.8 METs) | Params: 2 Sets × 8 Min Continuous • 60s Rest. Secure snug 5kg pack tightly against upper back; walk briskly around living room perimeter keeping heart rate steady at 65-70% HRmax.'
  },
  {
    id: 'cardio_007',
    name: 'Shadow-Rope Phantom Double-Foot Calf Bounce Series',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Foundational Jump-Rope Rhythmic Endurance (5.5 METs) | Params: 4 Sets × 45s Work • 30s Rest. Simulate wrist rope turns while performing light low-amplitude bounces on balls of feet with soft knees to condition ankle-cardio rhythm.'
  },
  {
    id: 'cardio_008',
    name: 'Step-Out Half-Speed Lateral Jumping Jack Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.1,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Low-Impact Frontal Plane Cardiovascular Warm-Up (4.2 METs) | Params: 3 Sets × 60s Work • 30s Rest. Step one foot laterally while sweeping straight arms overhead in crisp arc, alternating sides continuously to elevate stroke volume gently.'
  },
  {
    id: 'cardio_009',
    name: 'Light Band Seated High-Cadence Straight-Arm Pull Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.6,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Upper-Body Aerobic Lactate Clearance & Posture (4.8 METs) | Params: 3 Sets × 60s Continuous • 45s Rest. Sit tall facing door-anchored light band; pull alternating straight arms smoothly to hips at rhythmic 60-stroke/min pacing.'
  },
  {
    id: 'cardio_010',
    name: 'Single-Flight Household Stair Steady Ascent Walk',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Vertical Gravity Cardiovascular Priming (~5.8 METs) | Params: 4 Sets × 2 Min Ascent/Descent • 60s Rest. Climb stairs smoothly using handrail lightly for balance and walk gently back down focusing on diaphragmatic breathing.'
  },
  {
    id: 'cardio_011',
    name: 'Chair-Assisted Squat-to-Overhead-Reach Aerobic Set',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Whole-Body Multi-Joint Aerobic Endurance (4.7 METs) | Params: 3 Sets × 45s Continuous • 30s Rest. Tap hips lightly to chair seat over controlled 2s descent, stand smoothly, and press arms overhead maintaining steady unbroken cadence.'
  },
  {
    id: 'cardio_012',
    name: 'Light Band Standing Alternating Boxer Straight-Punch Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.0,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Upper-Extremity Cardiovascular Endurance & Shoulder Stamina (5.3 METs) | Params: 4 Sets × 45s Work • 30s Rest. Loop light band behind upper back; extend alternating punches briskly forward at steady aerobic tempo without shrugging shoulders.'
  },
  {
    id: 'cardio_013',
    name: 'Light 6kg Backpack Slow Stair-Step-Up Interval',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Pandolf Grade-Loaded Aerobic Base (6.0 METs) | Params: 3 Sets × 2 Min • 60s Rest. Wear snug 6kg pack; step smoothly onto bottom household stair alternating lead legs with full glute lock and controlled eccentric step-down.'
  },
  {
    id: 'cardio_014',
    name: 'Standing Alternating Heel-Kick Butt-Tap Rhythm Drill',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.8,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Hamstring Aerobic Endurance & Heart Rate Reserve (5.2 METs) | Params: 4 Sets × 50s Work • 30s Rest. Cycle heels briskly toward glutes in place keeping thighs vertical and torso upright for clean Zone 2 heart rate elevation.'
  },
  {
    id: 'cardio_015',
    name: 'Light Band Side-Step Lateral Monster-Walk Endurance Loop',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Gluteus Medius Metabolic Endurance & Aerobic Drive (5.5 METs) | Params: 3 Sets × 60s Continuous • 45s Rest. Wrap light mini-band around ankles in quarter-squat; step continuously side-to-side across room keeping steady tension and even breathing.'
  },
  {
    id: 'cardio_016',
    name: 'Floor Seated Bicycle Air-Pedal Continuous Core Cycle',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Hip-Flexor & Abdominal Aerobic Steady-State (5.0 METs) | Params: 3 Sets × 45s Work • 30s Rest. Lean back lightly on forearms bracing lower back; cycle heels smoothly in wide circular strokes maintaining continuous rhythmic ventilation.'
  },
  {
    id: 'cardio_017',
    name: 'Machine Stationary Cycle Ergometer Zone 2 Base Spin',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.1,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: San Millan LT1 Mitochondrial Biogenesis (5.5 METs) | Params: 20 Min Continuous @ 75-85 RPM (65% HRmax). Pedal smoothly against light flywheel resistance keeping conversation-pace breathing to upregulate MCT1 lactate transporters.'
  },
  {
    id: 'cardio_018',
    name: 'Machine Treadmill 4% Incline Brisk Aerobic Walk',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.4,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Grade-Elevated Cardiac Output & Glute Endurance (5.8 METs) | Params: 15 Min Continuous @ 5.2 km/h, 4% Grade. Walk tall without gripping console rails; drive smoothly through mid-foot maintaining Zone 2 aerobic steady state.'
  },
  {
    id: 'cardio_019',
    name: 'Machine Rowing Ergometer Low-Damper Technical Steady Pacing',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.8,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: 75% Whole-Body Muscle Mass Aerobic Priming (6.0 METs) | Params: 3 Sets × 4 Min @ 18-20 SPM (Damper 3) • 60s Rest. Execute crisp legs-body-arms drive sequence followed by slow arms-body-legs recovery keeping heart rate controlled.'
  },
  {
    id: 'cardio_020',
    name: 'Machine Elliptical Cross-Trainer Zero-Impact LT1 Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.9,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Joint-Friendly Upper-Lower Cardiovascular Base (5.2 METs) | Params: 18 Min Continuous @ 60-65% HRmax. Synchronize reciprocating arm handles and stride pedals smoothly with full foot contact to elevate systemic oxygen uptake gently.'
  },
  {
    id: 'cardio_021',
    name: 'Cable Tall-Standing Alternating Straight-Arm Lat Ski Rhythm',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.3,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Upper-Body Aerobic Conditioning & Thoracic Mobility (5.4 METs) | Params: 3 Sets × 60s Steady • 45s Rest. Stand facing dual high pulleys with light handles; pull alternating straight arms smoothly to hips at rhythmic 40-rep/min pacing.'
  },
  {
    id: 'cardio_022',
    name: 'EZ-Bar Empty-Bar High-Rep Hang-Clean-to-Press Tempo Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.6,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Foundational Barbell Metabolic Complex Stamina (5.9 METs) | Params: 3 Sets × 45s Continuous • 60s Rest. Cycle unloaded EZ-bar smoothly from mid-thigh clean to overhead press at steady aerobic rhythm keeping core braced.'
  },
  // =========================================================================
  // INTERMEDIATE TIER (38 Exercises: 26 Home, 12 Gym) | Score: 6.1 - 8.0
  // Jump rope 11+ METs, Billat 30-30, Pandolf rucking, mountain climbers,
  // bear crawls, shuttle runs, Rowing/SkiErg/Assault Bike pacing, & Sweet Spot.
  // =========================================================================
  {
    id: 'cardio_023',
    name: 'Continuous Jump Rope Alternating Boxer-Skip Aerobic Interval',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: High-Frequency Calf-Cardio VO2 Endurance (11.5 METs) | Params: 6 Sets × 90s @ 120 Skips/Min • 45s Rest. Shift weight briskly foot-to-foot over light rope keeping wrists compact and heart rate elevated at 80-85% HRmax.'
  },
  {
    id: 'cardio_024',
    name: 'Chest-to-Floor Standard Burpee 40s-On 20s-Off HIIT Block',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Whole-Body Anaerobic-Aerobic Oxygen Uptake (9.8 METs) | Params: 8 Rounds × 40s Continuous • 20s Rest. Drop crisply to chest, snap hips back over feet, and finish with crisp vertical hop maintaining even cadence every round.'
  },
  {
    id: 'cardio_025',
    name: 'Backpack 12kg Household Stair-Flight Continuous Ascent Interval',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Pandolf Grade + Load Metabolic Conditioning (8.8 METs) | Params: 5 Sets × 2 Min Rapid Climb/Descent • 60s Rest. Secure snug 12kg pack; ascend flights crisply driving through full foot and walk controlled downward.'
  },
  {
    id: 'cardio_026',
    name: 'High-Knee In-Place Sprint Billat 30-30 Threshold Loop',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Billat 30-30 Accumulated Time at vVO2max (10.2 METs) | Params: 10 Rounds × 30s Fast High-Knees / 30s Light Jog. Drive knees vigorously past hip crease for 30s at 90% HRmax followed immediately by 30s active bounce recovery.'
  },
  {
    id: 'cardio_027',
    name: 'Cross-Body Rapid Mountain Climber Metabolic EMOM',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Core-Shoulder Local Endurance & Elevated VO2 (8.5 METs) | Params: 8 Min EMOM × 35s Cross Climbers / 25s Rest. Hold rigid plank stacking wrists under shoulders; drive knees diagonally toward opposite elbows at brisk unbroken speed.'
  },
  {
    id: 'cardio_028',
    name: 'Forward-Backward Quadrupedal Bear Crawl Corridor Shuttle',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: High-Intensity Functional Quadrupedal Conditioning (8.4 METs) | Params: 6 Sets × 45s Continuous • 45s Rest. Keep shins hovering 3cm off floor and hips level; crawl briskly 5m forward then reverse backward without lumbar sway.'
  },
  {
    id: 'cardio_029',
    name: 'Backpack 10kg 50m Corridor Shuttle-Turn Ruck Pacing',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Pandolf Load-Carriage Polarized Threshold (7.5 METs) | Params: 4 Sets × 4 Min Brisk Ruck • 60s Rest. Wear tight 10kg pack; stride briskly between floor cones executing controlled 180° turns to sustain 78-84% HRmax.'
  },
  {
    id: 'cardio_030',
    name: 'Band-Resisted Fast-Feet Lateral Shuffle Shuttle Burst',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Multi-Directional Lactate Clearance & Agility Cardio (8.2 METs) | Params: 6 Sets × 40s Work • 30s Rest. Anchor medium waist band laterally or wear mini-band above knees; shuffle swiftly side-to-side staying low in athletic base.'
  },
  {
    id: 'cardio_031',
    name: 'Split-Switch Jumping Lunge Aerobic Conditioning Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Lower-Limb Oxidative Stamina & HR Surge (9.2 METs) | Params: 5 Sets × 35s Continuous • 40s Rest. Cycle crisp alternating lunge jumps with shallow vertical clearance prioritizing smooth breathing rhythm over peak height.'
  },
  {
    id: 'cardio_032',
    name: 'High-Cadence Double-Under Jump Rope Threshold Sprint',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Supramaximal Skipping VO2peak Stimulus (12.5 METs) | Params: 6 Sets × 30s Double-Unders • 45s Rest. Bound vertically off stiff ankles snapping two crisp rope revolutions per jump while keeping shoulders relaxed.'
  },
  {
    id: 'cardio_033',
    name: 'Backpack 14kg Continuous Box-Step-Up Aerobic Threshold Set',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Weighted Vertical Displacement Steady-State (8.2 METs) | Params: 4 Sets × 3 Min @ 24 Steps/Min • 60s Rest. Wear 14kg snug pack; climb 30cm sturdy box smoothly alternating legs to sustain upper Zone 3 threshold.'
  },
  {
    id: 'cardio_034',
    name: 'Shadow-Boxing 3-Minute High-Output Combination Rounds',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Combat Aerobic Power & Footwork Endurance (7.8 METs) | Params: 4 Rounds × 3 Min Nonstop • 60s Rest. Throw crisp jab-cross-hook flurries paired with rhythmic pendulum stepwork and defensive slips maintaining 80% HRmax.'
  },
  {
    id: 'cardio_035',
    name: 'Band-Anchored High-Cadence Ski-Pull Standing Conditioning',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Home SkiErg Emulation Upper-Core Cardio (8.0 METs) | Params: 5 Sets × 60s @ 45 Pulls/Min • 45s Rest. Anchor dual medium bands overhead; hinge hips swiftly while snapping straight-to-slightly-bent arms down past thighs in continuous cadence.'
  },
  {
    id: 'cardio_036',
    name: '20m Multi-Stage Beep-Cadence Shuttle Pacing Intervals',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Deceleration-Reacceleration VO2max Shuttle Conditioning (10.5 METs) | Params: 5 Sets × 90s Progressive Shuttles • 60s Rest. Run crisply between 15-20m outdoor/corridor lines executing sharp 180° turns to elevate cardiorespiratory strain above linear jogging.'
  },
  {
    id: 'cardio_037',
    name: 'Sprawl-to-Lateral-Hop Combat Conditioning Circuit',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Anaerobic-Aerobic Glycolytic Transition (9.5 METs) | Params: 6 Sets × 40s Work • 30s Rest. Shoot legs cleanly back into crisp plank sprawl, snap feet beneath hips, and hop laterally 1m before repeating seamlessly.'
  },
  {
    id: 'cardio_038',
    name: 'Backpack 12kg Brisk Outdoor/Treadmill Hill-Grade Power Hike',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Pandolf Steep-Grade Aerobic Conditioning (8.0 METs) | Params: 3 Sets × 6 Min Climbing • 90s Rest. Carry 12kg ergonomic pack up brisk 8-10% incline terrain driving through glutes and calves in steady nasal-oral cadence.'
  },
  {
    id: 'cardio_039',
    name: 'Band-Resisted Standing Sprinter Arm-and-Knee Pump Set',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.7,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Sprint-Specific Cardiovascular Threshold (7.8 METs) | Params: 5 Sets × 45s High-Output • 30s Rest. Loop medium band behind waist anchored cleanly; drive high knees and brisk arm strokes in place maintaining forward acceleration posture.'
  },
  {
    id: 'cardio_040',
    name: 'Skater Side-Bound Continuous Aerobic Rhythm Loop',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Lateral Hip-Ankle Aerobic Stamina (7.6 METs) | Params: 5 Sets × 60s Unbroken • 40s Rest. Glide smoothly side-to-side sweeping trailing leg behind stance heel with rhythmic arm swing sustaining 78-84% HRmax.'
  },
  {
    id: 'cardio_041',
    name: 'Half-Burpee Squat-Thrust High-Density Metcon Set',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rapid Blood Redistribution & HR Elevation (9.0 METs) | Params: 6 Sets × 40s Max Crisp Reps • 30s Rest. Snap feet back to rigid plank and immediately back outside palms to athletic squat stance without dropping chest.'
  },
  {
    id: 'cardio_042',
    name: 'Backpack 10kg Air-Squat-to-High-Knee-March Metcon Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Lower-Body Muscular Oxidative Conditioning (7.5 METs) | Params: 4 Sets × 90s Continuous • 45s Rest. Wear tight 10kg pack; alternate 1 full squat with 4 brisk weighted high-knee marches keeping unbroken aerobic rhythm.'
  },
  {
    id: 'cardio_043',
    name: 'Dual-Band Seated Home Rowing Ergometer Pacing Intervals',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.6,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Posterior-Chain Steady-State Lactate Clearance (7.0 METs) | Params: 4 Sets × 3 Min @ 28 Strokes/Min • 60s Rest. Loop medium-heavy bands around feet seated upright; drive crisp back-and-elbow rows matching rowing rhythm.'
  },
  {
    id: 'cardio_044',
    name: 'Plank-Jack-to-Shoulder-Tap Metabolic Conditioning Loop',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Upper-Core Static-Dynamic Aerobic Strain (7.9 METs) | Params: 5 Sets × 45s Continuous • 30s Rest. Execute crisp two-foot plank jack followed immediately by alternating shoulder taps keeping pelvis steady and breathing continuous.'
  },
  {
    id: 'cardio_045',
    name: 'Backpack 14kg Continuous Alternating Reverse-Lunge Walk',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Unilateral Oxidative Endurance (7.8 METs) | Params: 4 Sets × 2 Min Continuous • 60s Rest. Wear tight 14kg pack; step smoothly backward alternating legs across living space at steady 20-step/min aerobic pace.'
  },
  {
    id: 'cardio_046',
    name: 'Continuous Star-Jump Vertical Extension Aerobic Block',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Full-Body Calisthenic VO2 Conditioning (8.8 METs) | Params: 5 Sets × 35s Continuous • 35s Rest. Sink softly into quarter-squat touching ankles and spring cleanly out spreading limbs into wide star shape before absorbing softly.'
  },
  {
    id: 'cardio_047',
    name: 'Band-Resisted Standing Diagonal Woodchop-to-High-Knee Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Rotational Core-Cardio Metabolic Output (7.4 METs) | Params: 4 Sets × 60s Alternating • 40s Rest. Anchor band high; chop arms diagonally across body while lifting opposite knee briskly at steady 30-rep/min tempo.'
  },
  {
    id: 'cardio_048',
    name: 'Lateral Crab-Walk-to-Crab-Toe-Touch Endurance Shuttle',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Posterior-Shoulder & Hip Metabolic Stamina (7.2 METs) | Params: 4 Sets × 50s Continuous • 40s Rest. Support hips off floor facing upward; shuttle briskly 3 steps laterally and tap opposite raised toe cleanly each turn.'
  },
  {
    id: 'cardio_049',
    name: 'Machine Rowing Ergometer 2000m-Pace Lactate Threshold Intervals',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Maximal Lactate Steady State (MLSS / LT2, 10.5 METs) | Params: 4 Sets × 4 Min @ 24-26 SPM (Damper 5) • 2 Min Active Paddle. Sustain disciplined split pace sitting right at second lactate threshold without stroke breakdown.'
  },
  {
    id: 'cardio_050',
    name: 'Machine Assault Bike Sweet-Spot Aerobic Power Cruise',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Upper-Lower Simultaneous Aerobic Power (84-94% FTP, 10.2 METs) | Params: 3 Sets × 6 Min Steady Watts • 2 Min Spin. Synchronize push-pull arm levers and leg drive at steady 60-65 RPM maximizing VO2 efficiency.'
  },
  {
    id: 'cardio_051',
    name: 'Machine SkiErg Polarized 30-30 Threshold Intervals',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Upper-Body High-Lactate Clearance & VO2peak (9.8 METs) | Params: 10 Rounds × 30s Fast Pull (@ 42 SPM) / 30s Easy Pull. Drive down forcefully through lats and core hinge during fast bouts while shaking arms loose on float.'
  },
  {
    id: 'cardio_052',
    name: 'Machine StairMill Continuous Grade-Climb Threshold Block',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: High-MET Vertical Step Endurance (8.8 METs) | Params: 3 Sets × 5 Min @ Level 8-10 (Hands-Free) • 90s Easy Step. Climb upright without leaning on rails to drive high stroke volume and glute oxidative demand.'
  },
  {
    id: 'cardio_053',
    name: 'Machine Treadmill 12% Incline 3-Minute Tempo Ascent',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Grade-Amplified Oxygen Consumption (9.2 METs) | Params: 4 Sets × 3 Min @ 6.0 km/h, 12% Grade • 90s Flat Walk. Drive forward cleanly off forefoot up steep treadmill grade holding 82-88% HRmax.'
  },
  {
    id: 'cardio_054',
    name: 'Machine Spin Bike Critical-Power Over-Under Intervals',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Lactate Production-Clearance Balance Around CP (9.5 METs) | Params: 3 Sets × (2 Min @ 105% FTP / 2 Min @ 85% FTP × 2) • 3 Min Spin. Alternate slightly above and below Critical Power teaching working muscle MCT1 clearance.'
  },
  {
    id: 'cardio_055',
    name: 'Barbell Light-Load Thruster-to-Bent-Row Metabolic Complex',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Peripheral & Central Cardiovascular Conditioning (8.5 METs) | Params: 5 Sets × 60s Unbroken (30% 1RM) • 60s Rest. Cycle 5 front-squat thrusters directly into 5 bent rows smoothly maintaining rhythmic breathing.'
  },
  {
    id: 'cardio_056',
    name: 'Cable High-Speed Rotational Pallof-to-Chop Cardio Set',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Continuous Trunk-Upper Cardio Endurance (7.5 METs) | Params: 4 Sets × 45s/Side Unbroken • 30s Rest. Execute crisp high-to-low cable chops at steady 30-rep/min pacing maintaining anti-extension core brace.'
  },
  {
    id: 'cardio_057',
    name: 'EZ-Bar 40-Second Unbroken Hang-Clean-and-Press Metcon',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Continuous Multi-Joint Glycolytic Endurance (8.2 METs) | Params: 5 Sets × 40s Work • 50s Rest. Cycle moderate EZ-bar cleanly from thigh hang to overhead lock keeping unbroken tempo throughout entire interval.'
  },
  {
    id: 'cardio_058',
    name: 'Machine Concept2 RowErg Reverse-Pyramid Aerobic Ladder',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Progressive Stroke-Rate Oxygen Kinetics (9.4 METs) | Params: 1000m-750m-500m-250m Ladder (1:1 Work:Rest). Step stroke rate smoothly upward from 22 to 28 SPM across decreasing distances while defending negative splits.'
  },
  {
    id: 'cardio_059',
    name: 'Machine Elliptical High-Resistance Backward-Stride Interval',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.7,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Quad-Dominant Reverse-Chain Aerobic Capacity (7.8 METs) | Params: 5 Sets × 2 Min Heavy Reverse • 60s Light Forward. Pedal backward against high resistance keeping heels planted to elevate heart rate cleanly.'
  },
  {
    id: 'cardio_060',
    name: 'Cable Dual-Pulley Alternating Standing Ski-Erg Pacing',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Reciprocating Upper-Body Lactate Tolerance (8.0 METs) | Params: 4 Sets × 90s Continuous • 45s Rest. Grip dual overhead cable handles; drive alternating triceps-lat pulls continuously past hips in crisp aerobic cadence.'
  },
  // =========================================================================
  // ADVANCED TIER (25 Exercises: 17 Home, 8 Gym) | Score: 8.1 - 9.2
  // Norwegian 4x4 VO2max stroke volume, Tabata 170% VO2max, 3-Min Burpee Test,
  // heavy ruck sprints, burpee pull-ups, Assault Bike Tabata & Wingate SIT.
  // =========================================================================
  {
    id: 'cardio_061',
    name: 'Norwegian 4x4 Home Stair-Climb & Jog VO2max Protocol',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Helgerud-Hoff Stroke Volume Expansion (85-95% HRmax, 11.8 METs) | Params: 4 Rounds × 4 Min Vigorous Stair/High-Knee Effort • 3 Min Active Walk @ 65% HRmax. Push diastolic filling capacity to peak VO2max steady plateau each 4-minute bout.'
  },
  {
    id: 'cardio_062',
    name: 'Tabata 20s/10s Chest-to-Floor Tuck-Jump Burpee Protocol',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: PGC-1alpha Mitochondrial Biogenesis (~170% VO2max Effort, 13.5 METs) | Params: 8 Rounds × 20s All-Out Burpee-Tuck-Jumps / 10s Static Rest. Attack maximum reps every 20s forcing severe glycolytic and pulmonary oxygen debt.'
  },
  {
    id: 'cardio_063',
    name: 'Doorframe Bar Explosive Burpee-to-Chest-to-Bar Pull-Up Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Full-Body Vertical Hydrostatic & Upper-Pull Metcon (12.0 METs) | Params: 5 Sets × 60s Max Output • 60s Rest. Drop into crisp push-up burpee beneath bar, explode straight up into kip-free pull-up kissing chest to bar.'
  },
  {
    id: 'cardio_064',
    name: 'Backpack 20kg High-Incline Stair Sprint-to-March Interval',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: USARIEM Heavy Load Carriage Peak VO2 (11.5 METs) | Params: 6 Sets × 90s Rapid Ascent • 75s Rest. Wear snug 20kg pack; drive aggressively up double stairs with crisp trunk lean and fast eccentric descent control.'
  },
  {
    id: 'cardio_065',
    name: '3-Minute Maximal Continuous Burpee Test Pacing Block',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Functional Aerobic Power & EPOC Threshold (12.2 METs) | Params: 2 Sets × 3 Min Unbroken Pace • 3 Min Recovery. Sustain relentless rhythmic chest-to-floor burpees across entire 180s window chasing 55-65+ clean reps.'
  },
  {
    id: 'cardio_066',
    name: 'Wingate 30s Maximal High-Knee-Sprint-to-Sprawl SIT',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Supramaximal Anaerobic Capacity & H+ Buffering (14.5 METs) | Params: 5 Rounds × 30s All-Out (10 High-Knees + 1 Sprawl) • 3 Min Passive Recovery. Deliver peak phosphagen-glycolytic velocity mimicking Wingate power fatigue curve.'
  },
  {
    id: 'cardio_067',
    name: 'Heavy Band Resisted 4x45s Maximal Acceleration Shuttle Sprint',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Horizontal Force-Maintained Anaerobic Endurance (11.8 METs) | Params: 4 Sets × 45s All-Out Shuttle Drive • 90s Rest. Sprint against thick anchored waist band pushing knees aggressively through hip lock despite accumulating lactate.'
  },
  {
    id: 'cardio_068',
    name: 'Backpack 18kg Double-Step Box Jump-Down Cardiovascular AMRAP',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Mechanical Work & Aerobic Density (10.5 METs) | Params: 4 Sets × 3 Min Continuous • 90s Rest. Wear tight 18kg pack; hop atop sturdy 40cm box, step cleanly down, and immediately execute rapid weighted squat-thrust.'
  },
  {
    id: 'cardio_069',
    name: 'Triple-Under & Double-Under Speed Rope Pyramid Tabata',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Supramaximal Elastic Skipping VO2peak (13.2 METs) | Params: 8 Rounds × 20s Max Double/Triple-Unders / 10s Rest. Drive hyper-fast wrist cadence and minimal ground contact to push pulmonary ventilation toward maximum.'
  },
  {
    id: 'cardio_070',
    name: 'Backpack 22kg Multi-Stage 20m Ruck-Run Interval Series',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Heavy-Load Pandolf Acceleration-Deceleration VO2 (11.2 METs) | Params: 5 Sets × 2 Min Ruck-Shuffle • 90s Rest. Carry snug 22kg ballast pack across 20m corridor/track executing crisp low-center cuts at each turnaround.'
  },
  {
    id: 'cardio_071',
    name: 'Spiderman-Push-Up-to-Bear-Crawl-Sprint 10m Shuttle',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: HIFT Total-Body Isometric-Dynamic Oxygen Strain (10.8 METs) | Params: 5 Sets × 45s Nonstop • 60s Rest. Perform deep spiderman push-up every 2m along brisk quadrupedal bear crawl shuttle under high respiratory load.'
  },
  {
    id: 'cardio_072',
    name: 'Bastard-Burpee Push-Up + Tuck-Jump + Mountain Climber Chain',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Multi-Planar Glycolytic Surge & Heart Rate Peak (12.4 METs) | Params: 6 Sets × 40s Work • 40s Rest. Perform 1 push-up + 4 fast mountain climbers + 1 max tuck jump per cycle without pausing at standing transition.'
  },
  {
    id: 'cardio_073',
    name: 'Heavy Band Overspeed Lateral Skater-to-Sprawl Tabata',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: High-Speed Transverse Metabolic Conditioning (11.0 METs) | Params: 8 Rounds × 20s Max Speed / 10s Rest. Snap violently laterally against thick waist band touching floor each edge and dropping into rapid sprawl every fourth bound.'
  },
  {
    id: 'cardio_074',
    name: 'Backpack 18kg Alternating Pistol-Step-Up & Burpee Complex',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Unilateral Strength Endurance Under Cardiac Strain (10.6 METs) | Params: 4 Sets × 2 Min Continuous • 90s Rest. Wear 18kg pack; perform 4 high 45cm box step-ups immediately into 4 weighted no-jump burpees nonstop.'
  },
  {
    id: 'cardio_075',
    name: 'Devil-Press Bodyweight Handstand-Kick-to-Burpee Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Inverted Hydrostatic Blood Pressure Shift Conditioning (11.4 METs) | Params: 5 Sets × 40s Continuous • 50s Rest. Drop to floor burpee, kick feet crisply into brief wall-tap handstand touch, snap back down and repeat smoothly.'
  },
  {
    id: 'cardio_076',
    name: 'Heavy Band Resisted High-Pull-to-Jump-Squat Metabolic Block',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.2,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Upper-Lower Continuous Power Endurance (10.4 METs) | Params: 5 Sets × 45s Work • 45s Rest. Stand on heavy band holding ends; cycle crisp bent-over explosive rows directly into continuous upright squat jumps.'
  },
  {
    id: 'cardio_077',
    name: 'Backpack 20kg Continuous Alternating Jump-Lunge Threshold Set',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Unilateral Oxidative & Lactate Tolerance (11.6 METs) | Params: 5 Sets × 35s Work • 55s Rest. Secure 20kg pack snugly; cycle clean alternating split jump lunges maintaining knee tracking despite severe quad acidosis.'
  },
  {
    id: 'cardio_078',
    name: 'Machine Assault Bike Tabata 20s/10s Maximal Wattage Protocol',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.2,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Whole-Body Supramaximal VO2peak & EPOC (18.5 METs) | Params: 8 Rounds × 20s All-Out Sprint (>85 RPM) / 10s Dead Stop. Drive arms and legs simultaneously at peak wattage forcing rapid mitochondrial enzyme upregulation.'
  },
  {
    id: 'cardio_079',
    name: 'Machine Concept2 RowErg Norwegian 4x4 Stroke-Volume Intervals',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Central Cardiac Diastolic Stretch & VO2max (12.8 METs) | Params: 4 Rounds × 4 Min @ 90-95% HRmax (28-30 SPM) • 3 Min Paddle @ 65% HRmax. Hold relentless target split pace driving maximal cardiac output.'
  },
  {
    id: 'cardio_080',
    name: 'Machine SkiErg 30s Wingate Supramaximal Sprint Series',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Upper-Body Anaerobic Capacity & Lactate Buffering (14.0 METs) | Params: 6 Rounds × 30s All-Out (>50 SPM, Damper 7) • 2.5 Min Recovery. Rip handles violently from full overhead reach down past hips every stroke.'
  },
  {
    id: 'cardio_081',
    name: 'Machine Assault Bike 30s Wingate Anaerobic Peak Power SIT',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Peak Anaerobic Power Output & Glycolytic Threshold (20.0+ METs) | Params: 5 Rounds × 30s Maximal Effort • 3.5 Min Easy Spin. Sprint from rolling 5s buildup hitting peak RPM and sustaining wattage through severe acidosis.'
  },
  {
    id: 'cardio_082',
    name: 'Barbell Thruster-to-Bar-Facing-Burpee High-Density AMRAP',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Extreme Whole-Body Metabolic Conditioning (12.5 METs) | Params: 4 Sets × 2 Min @ 45% 1RM • 90s Rest. Execute 5 crisp barbell thrusters directly into 5 lateral jump-over-bar burpees nonstop at peak respiratory turnover.'
  },
  {
    id: 'cardio_083',
    name: 'Machine Treadmill 15% Incline 30-30 Billat vVO2max Sprints',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Grade-Maximized VO2max Accumulation (13.0 METs) | Params: 10 Rounds × 30s Steep Sprint / 30s Side-Rail Rest. Step cleanly onto moving 15% grade belt driving fierce knee lift and powerful plantarflexion push-off.'
  },
  {
    id: 'cardio_084',
    name: 'Cable Heavy Alternating High-Speed Sled-Pull-Back Sprint',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Continuous Posterior-Upper Anaerobic Stamina (10.8 METs) | Params: 5 Sets × 45s Unbroken • 60s Rest. Stand deep in athletic hinge facing heavy stack; pull hand-over-hand explosively or alternate high-speed standing punches.'
  },
  {
    id: 'cardio_085',
    name: 'EZ-Bar Bear-Complex Continuous Barbell Flow (Clean-Squat-Press)',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Continuous Systemic Oxygen Uptake & Lactate Clearance (11.0 METs) | Params: 4 Sets × 90s Unbroken @ 45% 1RM • 90s Rest. Chain power clean -> front squat -> push press -> behind-neck squat press smoothly without setting bar down.'
  },
  // =========================================================================
  // ELITE TIER (15 Exercises: 11 Home, 4 Gym) | Score: 9.3 - 10.0
  // Hyper-advanced levers, severe mechanical disadvantage, hyper-advanced
  // high-intensity static-active cardio endurance holds under extreme vest/pack loads,
  // and MANDATORY Strict 1.5 Repetition Protocol exclusively on Elite tier.
  // =========================================================================
  {
    id: 'cardio_086',
    name: 'Weighted 26kg Backpack Rucking Sprints 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Extreme Pandolf Horizontal VO2max & Lower-Limb Lactate Clearance (14.5 METs) | Params: 6 Sets × 45s Max Shuttle • 120s Rest. Strict 1.5 Protocol wearing 26kg tight ballast vest/pack: sprint 20m maximally, drop into full weighted squat-jump + mandatory half-range isometric pulse catch at turnaround, and sprint violently back.'
  },
  {
    id: 'cardio_087',
    name: 'Hyper-Advanced High-Intensity Static-Active Cardio Endurance Hold 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Peak Cardiovascular & Isometric Lever Stamina Under Extreme Acidosis (13.8 METs) | Params: 5 Rounds × 60s Complex • 150s Rest. Strict 1.5 Protocol wearing 16kg ballast vest: hold 10s static-active straddle-planche/L-sit launch brace immediately into relentless 1.5-rep weighted tuck-jump burpees (full jump + half-squat mid-range pulse).'
  },
  {
    id: 'cardio_088',
    name: 'Hyper-Advanced Heavy-Vest Burpee Bar Muscle-Up Flow 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Peak Whole-Body VO2peak & Pull-Push Anaerobic Capacity (15.5 METs) | Params: 5 Rounds × 60s Max Output • 150s Rest. Strict 1.5 Protocol wearing 14kg ballast vest: execute chest-to-floor push-up + half-range mid-push-up pulse, explode straight into bar muscle-up, dip halfway down into pause, and lock out.'
  },
  {
    id: 'cardio_089',
    name: 'Weighted 24kg Norwegian 4x4 Stair-Ascent-to-Lunge Complex 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Extreme Diastolic Stroke Volume & Grade-Load Endurance (14.0 METs) | Params: 4 Rounds × 4 Min Sustained @ 92% HRmax • 3 Min Recovery. Strict 1.5 Protocol wearing 24kg ballast pack: sprint two flights of stairs hitting full deep step-lunge plus mandatory half-range bounce pulse every landing.'
  },
  {
    id: 'cardio_090',
    name: 'Hyper-Advanced Weighted Maltese-to-Burpee Tabata Shuttle 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Extreme Anterior-Lever Mechanical Disadvantage Tabata (14.8 METs) | Params: 8 Rounds × 20s All-Out / 10s Static Hold. Strict 1.5 Protocol wearing 12kg ballast vest on low parallettes: perform full pseudo-maltese push-up + half-range straight-arm hover pulse before snapping knees violently to chest jump.'
  },
  {
    id: 'cardio_091',
    name: 'Weighted 22kg Unilateral Pistol-Burpee Aerobic Threshold 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Unilateral Oxidative & Cardiovascular Peak Strain (13.6 METs) | Params: 5 Sets × 50s Work • 120s Rest. Strict 1.5 Protocol wearing 22kg ballast pack: descend into full single-leg pistol squat, rebound halfway up into rigid isometric burn pulse, complete standing lock, and snap into rapid burpee.'
  },
  {
    id: 'cardio_092',
    name: 'Heavy-Band Supramaximal Overspeed Wingate Shuttle Sprint 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Supramaximal Anaerobic Power & Glycolytic Acidosis Buffer (15.0 METs) | Params: 5 Rounds × 30s Maximal Burst • 180s Rest. Strict 1.5 Protocol under heavy anchor band: drive 10m against full elastic drag, execute full squat-sprawl + half-range mid-squat bounce pulse, and sprint explosively.'
  },
  {
    id: 'cardio_093',
    name: 'Hyper-Advanced Heavy-Vest Front-Lever-to-Tuck-Burpee Loop 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Extreme Posterior-Lever Isometric-Cardio Hypertrophy Strain (14.2 METs) | Params: 5 Rounds × 45s Continuous • 150s Rest. Strict 1.5 Protocol wearing 14kg vest: pull to crisp 3s front-lever static-active hold + half-range pull pulse, drop cleanly into weighted burpee tuck jump, and repeat.'
  },
  {
    id: 'cardio_094',
    name: 'Weighted 28kg Stair Double-Jump Tabata Endurance Protocol 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Extreme Vertical Metabolic Equivalent & Tendon Stiffness (14.4 METs) | Params: 8 Rounds × 20s Max Climb / 10s Static Squat Hold. Strict 1.5 Protocol wearing 28kg pack: leap up two stairs into full stand, dip halfway back into loaded squat pulse, and surge up next flight.'
  },
  {
    id: 'cardio_095',
    name: 'Hyper-Advanced Weighted Handstand-Burpee Wall-Pop Metcon 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Inverted Hemodynamic Redistribution Under Heavy Load (14.6 METs) | Params: 5 Sets × 45s Unbroken • 150s Rest. Strict 1.5 Protocol wearing 12kg ballast vest: drop into burpee, kick into wall HSPU lowering crown smoothly, press full lock + half-range bent-arm pulse, and cycle immediately.'
  },
  {
    id: 'cardio_096',
    name: 'Weighted 20kg Continuous Double-Under-to-Sprawl Complex 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Peak Calf-Cardio VO2max & Glycolytic Switching (15.2 METs) | Params: 6 Sets × 45s Continuous • 120s Rest. Strict 1.5 Protocol wearing 20kg tight vest/pack: perform 20 crisp weighted skips directly into weighted push-up sprawl with mandatory half-range bottom hold pulse.'
  },
  {
    id: 'cardio_097',
    name: 'Machine Assault Bike + Heavy Chain-Loaded Thruster Tabata 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Peak Whole-Body 22+ METs Supramaximal VO2peak & EPOC | Params: 6 Rounds × 40s Sprint-Thruster Complex • 120s Rest. Strict 1.5 Protocol alternating 20s all-out Assault Bike (>95 RPM) immediately into 20s heavy-chain barbell/Smith thrusters performing full thruster plus mandatory half-squat bounce pulse.'
  },
  {
    id: 'cardio_098',
    name: 'Barbell Heavy Clean-and-Jerk + RowErg Norwegian 4x4 Threshold 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Central Cardiac Stroke Volume & Heavy Olympic Conditioning (15.8 METs) | Params: 4 Rounds × 4 Min @ 94% HRmax • 3 Min Recovery. Strict 1.5 Protocol: execute 3 heavy barbell clean-and-jerks @ 75% 1RM with mandatory half-front-squat pulse after each clean, then sprint remaining minutes on RowErg.'
  },
  {
    id: 'cardio_099',
    name: 'Machine SkiErg Wingate 30s + Heavy Chain-Squat Cardio Complex 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Extreme Upper-Lower Anaerobic Capacity & Acidosis Buffer (15.0 METs) | Params: 5 Rounds × 45s Continuous • 150s Rest. Strict 1.5 Protocol: drive 30s all-out SkiErg (>52 SPM, Damper 8) immediately into heavy Smith/chain squats executing full squat + mandatory half-range isometric pulse.'
  },
  {
    id: 'cardio_100',
    name: 'Cable Heavy Chain-Resisted Sled-Sprint-to-Rotational Whip Metcon 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Peak Transverse-Chain Anaerobic Power Output (13.8 METs) | Params: 5 Sets × 45s/Side • 150s Rest. Strict 1.5 Protocol on heavy cable stack: whip full rotational chop across torso, absorb halfway back into rigid oblique stretch-hold pulse, whip cleanly again, and sprint in place.'
  },
  // =========================================================================
  // BATCH 2: CARDIO_101 - CARDIO_200 (100 Distinct Movements)
  // BEGINNER TIER (22 Exercises: 16 Home, 6 Gym) | Score: 4.0 - 6.0
  // Maffetone 180-formula aerobic base, Dallam nasal hypercapnic adaptation,
  // low-impact venous-return drills, and guided ergometer cadence pacing.
  // =========================================================================
  {
    id: 'cardio_101',
    name: 'Maffetone 180-Formula Aerobic Pace Corridor Walk',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.2,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Sub-Lactate Aerobic Function & Fat Oxidation (4.0 METs) | Params: 2 Sets × 10 Min Continuous • 60s Rest. Hold heart rate strictly below (180 minus age) bpm using smooth arm swing and crisp heel-to-toe stride around hallway perimeter.'
  },
  {
    id: 'cardio_102',
    name: 'Hypercapnic Nasal-Only Seated Arm-Swing Cardio Cadence',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.0,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Endogenous CO2 Tolerance & Ventilatory Economy (3.8 METs) | Params: 4 Sets × 90s Rapid Arm-Drive • 45s Nasal Recovery. Sit tall with upright posture; pump bent arms briskly at 100 strokes/min breathing strictly through nostrils.'
  },
  {
    id: 'cardio_103',
    name: 'Low-Impact Standing Cross-Crawl Elbow-to-Knee Aerobic March',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Contralateral Neuromuscular Aerobic Base (4.3 METs) | Params: 3 Sets × 60s Continuous • 30s Rest. Raise opposite knee smoothly toward rotated elbow without rounding lumbar spine keeping steady nasal-exhale cadence.'
  },
  {
    id: 'cardio_104',
    name: 'Wall-Supported Slow Calf-Pump & Toe-Tap Venous Return Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Lower-Limb Venous Pump & Joint-Friendly HR Rise (4.0 METs) | Params: 3 Sets × 75s Alternating Rhythm • 30s Rest. Lightly steady fingertips on wall; alternate brisk heel raises and alternating foot taps at metronome pace.'
  },
  {
    id: 'cardio_105',
    name: 'Incline-Counter Modified Tempo Jumping-Jack Step-Back',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Gentle Cardiac Output Escalation & Shoulder Rhythm (4.6 METs) | Params: 3 Sets × 50s Work • 40s Rest. Step one foot back into light toe touch while sweeping arms upward smoothly, alternating sides without jumping impact.'
  },
  {
    id: 'cardio_106',
    name: 'Light 5kg Backpack Figure-Eight Living-Room Ruck Loop',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Pandolf Turning-Stride Metabolic Base (4.8 METs) | Params: 3 Sets × 4 Min Continuous • 60s Rest. Secure snug 5kg pack high on upper back; walk smooth figure-eight floor path practicing balanced weight shifts and Zone 2 breathing.'
  },
  {
    id: 'cardio_107',
    name: 'Light Band Standing Overhead-Press-to-March Aerobic Cadence',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Combined Upper-Lower Capillary Recruitment (5.0 METs) | Params: 3 Sets × 60s Steady • 45s Rest. Stand on light band holding handles at shoulders; press overhead smoothly on every alternating knee march keeping ribs stacked.'
  },
  {
    id: 'cardio_108',
    name: 'Chair-Height Box Touch-and-Stand Steady Aerobic Tempo',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Sit-to-Stand Cardiovascular Economy (4.9 METs) | Params: 4 Sets × 45s Unbroken • 35s Rest. Lower hips smoothly over 2s to graze sturdy chair edge without plopping, then drive tall cleanly at 18-20 reps/min.'
  },
  {
    id: 'cardio_109',
    name: 'Light Band Seated Alternating Pallof-Punch Cardio Rhythm',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.5,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Anti-Rotation Core-Cardio Steady Output (4.5 METs) | Params: 3 Sets × 60s Work • 30s Rest. Anchor light band behind chair; punch alternating arms crisply straight ahead at steady rhythmic tempo keeping torso motionless.'
  },
  {
    id: 'cardio_110',
    name: 'Single-Step Lateral Tap-Over Metronome Base Interval',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Frontal-Plane Step Aerobic Endurance (5.5 METs) | Params: 4 Sets × 60s @ 40 Steps/Min • 40s Rest. Stand beside low 15cm household step; step briskly up and over side-to-side maintaining soft knee flexion and continuous breathing.'
  },
  {
    id: 'cardio_111',
    name: 'Light 6kg Backpack Slow-Tempo Farmer-Hike Indoor Loop',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Postural Axial Endurance & LT1 Oxygen Uptake (5.3 METs) | Params: 3 Sets × 5 Min Continuous • 60s Rest. Wear snug 6kg pack keeping chest proud; walk measured deliberate 1-second-per-step strides through living space.'
  },
  {
    id: 'cardio_112',
    name: 'Floor-Based Supine Alternating Dead-Bug Aerobic Cycle',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Spinal-Neutral Core Metabolic Conditioning (4.2 METs) | Params: 3 Sets × 60s Continuous • 30s Rest. Press lower back flat into floor; extend opposite arm and leg cleanly in steady continuous rhythm without breath-holding.'
  },
  {
    id: 'cardio_113',
    name: 'Shadow-Boxing Defensive Slip-and-Bob Endurance Rhythm',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.9,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Active Recovery Combat Aerobic Base (5.2 METs) | Params: 4 Sets × 90s Fluid Flow • 45s Rest. Weave head smoothly side-to-side dipping slightly through hips and knees with relaxed guard up to elevate heart rate cleanly.'
  },
  {
    id: 'cardio_114',
    name: 'Light Band Standing High-Row-to-Split-Stance Aerobic Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.1,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Scapular Posterior-Chain Aerobic Stamina (5.1 METs) | Params: 3 Sets × 60s Continuous • 45s Rest. Face door-anchored light band; step smoothly back into alternating shallow split stance while pulling elbows wide to chest height.'
  },
  {
    id: 'cardio_115',
    name: 'Controlled 1-Step Alternating Stair-Tap Aerobic Base',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Controlled Hip-Knee Cardiovascular Rhythm (5.8 METs) | Params: 4 Sets × 75s Work • 45s Rest. Tap alternating toes briskly onto bottom stair tread with light arm swing avoiding full vertical climb stress while building aerobic pace.'
  },
  {
    id: 'cardio_116',
    name: 'Light 7kg Backpack Nasal-Breathing Corridor Stride',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Dallam Nasal Hypercapnic Weighted Base (6.0 METs) | Params: 3 Sets × 4 Min Nasal-Only • 60s Rest. Carry snug 7kg pack at brisk walking pace strictly sealing lips to build diaphragmatic strength and CO2 tolerance.'
  },
  {
    id: 'cardio_117',
    name: 'Machine Recumbent Ergometer Zone 1-2 Cardiac Base Spin',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.5,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Back-Supported Parasympathetic Aerobic Recovery (4.5 METs) | Params: 20 Min Continuous @ 70-80 RPM (60-65% HRmax). Maintain smooth circular pedal stroke against light resistance focusing on steady nasal ventilation.'
  },
  {
    id: 'cardio_118',
    name: 'Machine Concept2 BikeErg Low-Damper Cadence Cruise',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.3,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Neuromuscular Cycling Economy & LT1 Base (5.5 METs) | Params: 15 Min Continuous @ Damper 2-3, 85 RPM. Spin evenly seated upright keeping quad burn minimal while cultivating smooth power transfer around dead spots.'
  },
  {
    id: 'cardio_119',
    name: 'Machine Treadmill Negative-Slope Recovery Walk Conditioning',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.3,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Eccentric Quad Endurance & Submaximal HR Pacing (4.0 METs) | Params: 15 Min Continuous @ 4.5 km/h (-2% to -3% Grade if supported, or 0% Slow). Walk with soft quiet heel landings maintaining conversational aerobic effort.'
  },
  {
    id: 'cardio_120',
    name: 'Cable Half-Kneeling Light Alternating Lat-Pulldown Aerobic Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.0,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Seated-Posture Upper Aerobic Endurance (4.8 METs) | Params: 3 Sets × 60s Continuous • 45s Rest. Kneel upright facing dual high pulleys; pull alternating handles smoothly to ribs keeping pelvis steady and breathing continuous.'
  },
  {
    id: 'cardio_121',
    name: 'EZ-Bar Light-Load High-Rep Curl-to-Press Tempo Conditioning',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.5,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Upper-Extremity Capillary Conditioning (5.4 METs) | Params: 3 Sets × 50s Unbroken • 60s Rest. Cycle light EZ-bar smoothly through biceps curl directly into controlled overhead press at 15-18 reps/min.'
  },
  {
    id: 'cardio_122',
    name: 'Barbell Empty-Bar Romanian-Deadlift-to-Shrug Aerobic Set',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Posterior-Chain Oxidative Endurance Priming (5.8 METs) | Params: 3 Sets × 45s Steady Tempo • 60s Rest. Hinge hips back smoothly keeping empty 20kg bar close to shins, stand tall into brisk trap shrug, and repeat rhythmically.'
  },
  // =========================================================================
  // INTERMEDIATE TIER (38 Exercises: 26 Home, 12 Gym) | Score: 6.1 - 8.0
  // Gibala 10x60s low-volume HIIT, Brooks lactate shuttle, pyramid intervals,
  // BikeErg, curved non-motorized treadmill, VersaClimber, & StairMaster Gauntlet.
  // =========================================================================
  {
    id: 'cardio_123',
    name: 'Gibala 10x60s Home High-Knee-to-Squat-Thrust HIIT',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Little-Gibala GLUT4 & Citrate Synthase Upregulation (10.5 METs) | Params: 10 Rounds × 60s Brisk (8 High-Knees + 2 Squat-Thrusts) • 60s Active Walk. Maintain ~90% HRmax across all 10 intervals driving mitochondrial biogenesis.'
  },
  {
    id: 'cardio_124',
    name: 'Lactate-Shuttle Active-Recovery Jog-to-Shadowbox Fartlek',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Brooks Intercellular MCT1/MCT4 Lactate Shuttle (8.6 METs) | Params: 6 Cycles × (45s Fast Punch-Sprint / 75s Light Bounce-Jog). Surge speed spontaneously during work bouts then stay moving at 45% VO2max to clear H+ ions.'
  },
  {
    id: 'cardio_125',
    name: '1-2-3-2-1 Minute Calisthenic Aerobic Pyramid Ladder',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Accumulated Time Near VO2max via Pyramid Pacing (9.2 METs) | Params: 1-2-3-2-1 Min Work (Alternating Jacks, Climbers, Air Squats) • 1:1 Active Recovery. Ascend and descend duration smoothly without pace decay.'
  },
  {
    id: 'cardio_126',
    name: 'Backpack 12kg Continuous Lateral-Step-Up Threshold Set',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Frontal-Plane Aerobic Threshold (8.4 METs) | Params: 4 Sets × 2 Min/Side (Alternating Every 60s) • 60s Rest. Wear tight 12kg pack; drive sideways onto sturdy 30cm box maintaining upright chest and steady 24-step/min cadence.'
  },
  {
    id: 'cardio_127',
    name: 'Hypercapnic Nasal-Restricted Alternating Skater Endurance Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Dallam Nasal Economy Under Lateral Power Demand (7.8 METs) | Params: 5 Sets × 90s Nasal-Only • 45s Rest. Bound crisply side-to-side keeping lips sealed to train ventilatory chemosensitivity and lower VE/VO2 ratio.'
  },
  {
    id: 'cardio_128',
    name: 'Jump Rope Crisscross-to-Single-Bounce Metabolic Pacing',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Coordinated Calf-Cardio High-MET Endurance (11.2 METs) | Params: 6 Sets × 90s Unbroken • 45s Rest. Weave 1 crisscross skip every 4 single bounces without breaking wrist rhythm maintaining 82% HRmax.'
  },
  {
    id: 'cardio_129',
    name: 'Speed-Rope 1-Minute High-Knee Running-Step Conditioning',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Herrmann Compendium High-Intensity Rope VO2 (12.0 METs) | Params: 8 Rounds × 60s Rapid Rope Sprint • 45s Rest. Drive knees to hip level each rope pass mimicking fast running turnover in minimal floor footprint.'
  },
  {
    id: 'cardio_130',
    name: 'Backpack 14kg Stair-Climb-to-Reverse-Lunge Aerobic Circuit',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Pandolf Grade + Unilateral Oxidative Stress (8.8 METs) | Params: 4 Sets × 2.5 Min Continuous • 75s Rest. Wear snug 14kg pack; ascend household stairs briskly, step cleanly off bottom step into 4 reverse lunges, and repeat.'
  },
  {
    id: 'cardio_131',
    name: 'Band-Anchored Resisted High-Speed Uppercut-Hook Flurry',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.7,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Upper-Torso Glycolytic Combat Conditioning (7.6 METs) | Params: 6 Sets × 45s Max Crisp Flurries • 30s Rest. Loop medium band under back foot or anchor behind torso; fire rhythmic alternating uppercuts and hooks.'
  },
  {
    id: 'cardio_132',
    name: 'Alternating Frogger-Jump-to-High-Plank Metabolic Loop',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Hip-Mobility Dynamic Metabolic Output (8.6 METs) | Params: 5 Sets × 45s Continuous • 40s Rest. Snap both feet wide outside hands into deep squat hold briefly lifting palms, plant palms, and snap back to rigid plank.'
  },
  {
    id: 'cardio_133',
    name: 'Switch-Foot Plyo-Step-Up Low-Box Aerobic Threshold',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rhythmic Elastic Step Cardio Endurance (8.4 METs) | Params: 5 Sets × 50s Continuous • 40s Rest. Keep one foot atop 25cm sturdy box and hop softly switching feet mid-air in continuous aerobic metronome flow.'
  },
  {
    id: 'cardio_134',
    name: 'Backpack 10kg 10-Meter Bear-Crawl-to-Walk-Back Ruck',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Quadrupedal Cardiovascular Conditioning (8.5 METs) | Params: 5 Sets × 60s Continuous • 60s Rest. Strap tight 10kg pack; bear-crawl briskly 10m across floor keeping hips low, stand immediately, and brisk-walk back.'
  },
  {
    id: 'cardio_135',
    name: 'Band-Resisted Forward-Backward Sprint-Shuffle Conditioning',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Bi-Directional Elastic Cardiovascular Drive (8.0 METs) | Params: 6 Sets × 40s Continuous • 35s Rest. Anchor medium waist band; burst forward 3m leaning into drive angle then backpedal swiftly under band recoil.'
  },
  {
    id: 'cardio_136',
    name: 'Continuous Drop-Squat-to-Calf-Bounce Rhythm Intervals',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rhythmic Lower-Limb Oxidative Stamina (7.6 METs) | Params: 5 Sets × 50s Continuous • 35s Rest. Execute 2 quick rhythmic pogo calf bounces followed immediately by snappy wide drop-squat floor touch.'
  },
  {
    id: 'cardio_137',
    name: 'V-Up-to-Tuck-Up-to-Standing-Sprint Core-Cardio Circuit',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Hydrostatic Posture-Shift Cardiovascular Conditioning (8.2 METs) | Params: 5 Sets × 50s Work • 40s Rest. Perform 2 crisp V-ups, roll cleanly up to feet without hands if possible, and sprint 20 high-knees in place.'
  },
  {
    id: 'cardio_138',
    name: 'Backpack 16kg Flat-Ground Rapid Farmer-March EMOM',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Pandolf Axial-Loaded High-Knee Endurance (8.2 METs) | Params: 10 Min EMOM × 40s Brisk 16kg March / 20s Rest. Drive knees to waist height briskly against pack inertia keeping lumbar spine braced upright.'
  },
  {
    id: 'cardio_139',
    name: 'Pendulum-Step Kickboxing Roundhouse-Shadow Aerobic Rounds',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.5,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Unilateral Hip-Cardio Combat Stamina (7.5 METs) | Params: 4 Rounds × 2.5 Min Continuous • 60s Rest. Bounce lightly on balls of feet throwing rapid waist-height shadow roundhouse snaps alternating jab-cross combos.'
  },
  {
    id: 'cardio_140',
    name: 'Band-Anchored Seated Rapid Bicycle-Row Aerobic Conditioning',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Simultaneous Upper-Pull & Hip-Flexor Cardio (7.2 METs) | Params: 5 Sets × 60s Unbroken • 40s Rest. Anchor band around feet seated upright; cycle feet smoothly in air while pulling alternating elbows past ribs.'
  },
  {
    id: 'cardio_141',
    name: 'Two-Foot Lateral Line-Hop Anaerobic-Aerobic Rhythm Block',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Reactive Ankle-Stiffness Cardiovascular Pacing (8.8 METs) | Params: 6 Sets × 45s Continuous @ 120 Hops/Min • 45s Rest. Rebound crisply side-to-side over floor tape line keeping ankles stiff and knees minimally flexed.'
  },
  {
    id: 'cardio_142',
    name: 'Backpack 12kg Split-Squat-Pulse-to-Step-Up Aerobic Chain',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Local Muscular Lactate Clearance & VO2 (7.9 METs) | Params: 4 Sets × 90s Continuous • 60s Rest. Wear tight 12kg pack; perform 2 crisp split-squats on floor directly into 2 box step-ups alternating sides seamlessly.'
  },
  {
    id: 'cardio_143',
    name: 'Prone-to-Standing Turkish-Get-Up-Free Fast Rollout Cardio',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Full-Body Ground-to-Standing Metabolic Turnover (8.0 METs) | Params: 5 Sets × 45s Continuous • 45s Rest. Lie flat prone chest on mat, press crisply to feet using alternating lunge step-up, reach overhead, and drop smoothly back.'
  },
  {
    id: 'cardio_144',
    name: 'Band-Resisted Standing Squat-to-Overhead-Press Metcon',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Band-Thruster Whole-Body Cardiovascular Load (8.2 METs) | Params: 5 Sets × 50s Continuous • 40s Rest. Stand hip-width on medium-heavy band; squat below parallel and drive explosively overhead into continuous thrusters.'
  },
  {
    id: 'cardio_145',
    name: 'Stairwell Double-Step Climb & Controlled Single-Step Recovery',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Brooks Active Recovery Stair Interval Protocol (9.0 METs) | Params: 6 Sets × 90s Ascent-Descent • 45s Rest. Power up skipping every other stair step driving glute extension, then walk gently single-step downward for lactate clearance.'
  },
  {
    id: 'cardio_146',
    name: 'Backpack 14kg Continuous Tempo Good-Morning-to-March Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Posterior-Chain & Axial Aerobic Stamina (7.4 METs) | Params: 4 Sets × 90s Unbroken • 45s Rest. Wear tight 14kg pack; alternate 1 crisp hip-hinge good morning with 6 high-knee marches maintaining smooth aerobic breathing.'
  },
  {
    id: 'cardio_147',
    name: 'Alternating Heel-Tap-to-Jumping-Jack Cadence Escalation',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Progressive Heart-Rate Reserve Conditioning (7.2 METs) | Params: 4 Sets × 75s Escalating Pace • 35s Rest. Alternate 4 rapid front heel taps with 4 crisp jumping jacks escalating tempo every 25 seconds.'
  },
  {
    id: 'cardio_148',
    name: 'Band-Anchored Standing Face-Pull-to-Squat Aerobic EMOM',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.6,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Postural Upper-Back & Lower-Body Conditioning (7.4 METs) | Params: 8 Min EMOM × 40s Unbroken / 20s Rest. Pull door-anchored band toward forehead squeezing external rotators while dropping cleanly into brisk bodyweight squat.'
  },
  {
    id: 'cardio_149',
    name: 'Machine Concept2 BikeErg Gibala 10x60s Low-Volume HIIT',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Little-Gibala 10x60s SIRT1/PGC-1alpha Activation (10.8 METs) | Params: 10 Rounds × 60s @ ~90% HRmax (Damper 5) • 60s Easy Spin. Deliver rapid mitochondrial biogenesis and GLUT4 upregulation in compact 20-minute session.'
  },
  {
    id: 'cardio_150',
    name: 'Machine Curved Non-Motorized Treadmill Zone 3 Tempo Cruise',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 8.0,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Self-Propelled Belt High-VO2 Tempo Cost (10.5 METs) | Params: 3 Sets × 5 Min Steady Run • 2 Min Walk. Drive curved slatted belt via midfoot-posterior chain striking slightly forward of crest to sustain upper Zone 3.'
  },
  {
    id: 'cardio_151',
    name: 'Machine VersaClimber Moderate-Stroke 3-Minute Climb Block',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Brahler-Blank Whole-Body Vertical Climbing VO2 (11.2 METs) | Params: 4 Sets × 3 Min @ 100-120 ft/min • 90s Rest. Synchronize full 30-45cm contralateral arm-leg strokes keeping heels unlocked and torso vertical.'
  },
  {
    id: 'cardio_152',
    name: 'Machine StairMaster Gauntlet Alternating Double-Step Tempo',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Gravity-Defying Vertical Hip Extension Conditioning (9.6 METs) | Params: 4 Sets × 3 Min Double-Steps • 90s Single-Step Recovery. Skip one step cleanly on revolving StairMaster without resting forearms on console rails.'
  },
  {
    id: 'cardio_153',
    name: 'Machine RowErg Negative-Split 500m Threshold Repeats',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Progressive Pacing Economy & LT2 Tolerance (10.4 METs) | Params: 5 Rounds × 500m (Drop 2s/500m Each Piece) • 90s Rest. Open cleanly at conservative threshold split and accelerate stroke power steadily across final 2 intervals.'
  },
  {
    id: 'cardio_154',
    name: 'Machine SkiErg 1-2-3-2-1 Minute Pyramidal Endurance Stack',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Upper-Torso Pyramidal VO2 Accumulation (9.8 METs) | Params: 1-2-3-2-1 Min Hard Pulls (@ 38-42 SPM) • 1:1 Easy Float. Maintain identical 500m split across ascending and descending pyramid legs.'
  },
  {
    id: 'cardio_155',
    name: 'Machine Assault Bike Lactate-Shuttle Active-Recovery Waves',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Brooks Active Lactate Clearance Between Surges (10.6 METs) | Params: 6 Cycles × (30s @ 75 RPM / 90s @ 50 RPM). Surge arms and legs briskly then pedal smoothly at 45% VO2max to oxidize circulating lactate.'
  },
  {
    id: 'cardio_156',
    name: 'Barbell Light-Load Javorek Complex #1 Aerobic Conditioning',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Whole-Body Barbell Sequence Metabolic Density (9.0 METs) | Params: 4 Rounds × (6 Upright Rows, 6 High Pulls, 6 Back Squats, 6 Push Press, 6 Bent Rows @ 30% 1RM) • 90s Rest. Never release bar during entire 30-rep complex.'
  },
  {
    id: 'cardio_157',
    name: 'Barbell Concentric-Biased Heavy Sled-Mimic High-Hip March',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Low-EIMD Concentric Cardiovascular Drive (8.8 METs) | Params: 5 Sets × 45s Continuous Drive • 75s Rest. Brace loaded barbell in high front-rack or zero-drop landmine push stance driving knees aggressively in place.'
  },
  {
    id: 'cardio_158',
    name: 'Cable Standing Alternating Battle-Wave Rope-Proxy Sprint',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Upper-Body High-Frequency Glycolytic Stamina (8.6 METs) | Params: 6 Sets × 35s Rapid Alternating Pumps • 40s Rest. Hold dual mid-pulley handles in quarter-squat; pump alternating arms rapidly with crisp shoulder stability.'
  },
  {
    id: 'cardio_159',
    name: 'EZ-Bar Continuous Upright-Row-to-Front-Squat Cardio Circuit',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Multi-Joint Peripheral Oxygen Demand (8.5 METs) | Params: 5 Sets × 50s Unbroken • 50s Rest. Pull moderate EZ-bar smoothly to clavicle height, flip cleanly onto anterior delts, squat deep, and repeat unbroken.'
  },
  {
    id: 'cardio_160',
    name: 'Cable Low-Pulley Continuous Squat-to-Row Metabolic Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Posterior-Anterior Aerobic Rhythm Conditioning (8.0 METs) | Params: 4 Sets × 60s Continuous • 45s Rest. Face low cable with neutral handle; sink smoothly into squat as arms extend, drive upright rowing powerfully to sternum.'
  },
  // =========================================================================
  // ADVANCED TIER (25 Exercises: 17 Home, 8 Gym) | Score: 8.1 - 9.2
  // Gibala 12x60s all-out HIIT, Dallam hypercapnic threshold, curved NMT
  // Wingate, VersaClimber VO2max, Cosgrove Evil-8 barbell complex, & 1-4-1 pyramids.
  // =========================================================================
  {
    id: 'cardio_161',
    name: 'Gibala 12x60s All-Out Burpee-Broad-Jump GLUT4 HIIT',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Maximal Gibala Low-Volume Mitochondrial & GLUT4 Surge (12.8 METs) | Params: 12 Rounds × 60s Maximal Pace • 75s Active March. Drop to chest-to-floor burpee and broad jump 1.5m forward/turn back relentlessly.'
  },
  {
    id: 'cardio_162',
    name: 'Hypercapnic Nasal-Only 4-Minute Stair-Climb Threshold Block',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Extreme Nasal Airflow Resistance & CO2 Threshold (11.2 METs) | Params: 4 Rounds × 4 Min Nasal-Only Stair Climb • 2 Min Nasal Walk. Sustain rapid ascending pace with mouth tightly sealed forcing diaphragmatic efficiency.'
  },
  {
    id: 'cardio_163',
    name: 'Backpack 22kg Pandolf Steep-Hill Power-Striding Intervals',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: High-Grade Pandolf Energy Expenditure Peak (11.8 METs) | Params: 5 Sets × 3 Min Vigorous Climb (12-15% Slope) • 90s Descent. Drive aggressively through glutes and calves under snug 22kg ballast load hitting 88-93% HRmax.'
  },
  {
    id: 'cardio_164',
    name: '1-2-3-4-3-2-1 Minute Maximal Burpee-to-Sprint Pyramid',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Prolonged VO2max Plateau & Lactate Tolerance (13.0 METs) | Params: Full 1-2-3-4-3-2-1 Min Pyramid (Alternating 5 Burpees / 15m Shuttle) • 1:1 Active Jog. Maintain split speed through descending legs despite acidosis.'
  },
  {
    id: 'cardio_165',
    name: 'All-Out 20m Suicide-Touch Anaerobic Shuttle Sprint Chain',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Repeated Eccentric Braking & VO2peak Surge (12.6 METs) | Params: 6 Sets × 40s (5m-10m-15m-20m Line Touches) • 90s Rest. Drop center of gravity fiercely at every turnaround executing explosive triple-extension reacceleration.'
  },
  {
    id: 'cardio_166',
    name: 'Backpack 20kg Continuous Box-Step-Over Threshold AMRAP',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Vertical-Work Lactate Threshold (10.8 METs) | Params: 4 Sets × 3 Min Unbroken • 90s Rest. Wear tight 20kg pack; step atop 45cm sturdy box and straight down opposite side alternating lead foot cleanly.'
  },
  {
    id: 'cardio_167',
    name: 'Plyo-Push-Up-to-Tuck-Jump-to-Sprawl 8x20s Tabata Chain',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Tabata ~170% VO2max Fast-Twitch Oxygen Debt (13.8 METs) | Params: 8 Rounds × 20s All-Out / 10s Rigid Plank Rest. Execute explosive clap push-up, tuck knees forcefully toward torso mid-air, and sprawl instantly.'
  },
  {
    id: 'cardio_168',
    name: 'Heavy Band Resisted Backward-Drag-to-Forward-Sprint Shuttle',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Concentric Quad-Drive & Sprint Conditioning (11.0 METs) | Params: 5 Sets × 45s Continuous • 75s Rest. Anchor heavy waist band; march backwards hard pulling slack taut then burst forward against sudden band snap.'
  },
  {
    id: 'cardio_169',
    name: 'Unweighted Pistol-Squat-to-Burpee Alternating VO2max Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Unilateral Strength Endurance & Cardiac Peak (11.4 METs) | Params: 5 Sets × 60s Unbroken • 60s Rest. Sink cleanly into deep single-leg pistol squat alternating legs, immediately snap into chest-to-floor burpee, and repeat.'
  },
  {
    id: 'cardio_170',
    name: 'Backpack 18kg Speed-Rope Alternating High-Step Interval',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Weighted Elastic Skipping Peak METs (13.2 METs) | Params: 6 Sets × 45s Fast High-Steps • 60s Rest. Strap tight 18kg vest/pack; sprint over speed rope driving knees high without heel drop or shoulder hike.'
  },
  {
    id: 'cardio_171',
    name: 'Continuous Clap-Burpee-to-180-Degree-Jump-Turn Metcon',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rotational Vestibular & Metabolic Conditioning (12.5 METs) | Params: 5 Sets × 45s Maximal Effort • 60s Rest. Snap plyometric hand-clap at push-up peak, jump 180° spinning cleanly mid-air, and drop straight into next rep.'
  },
  {
    id: 'cardio_172',
    name: 'Doorframe Bar Toes-to-Bar + Burpee-Sprawl 6-Minute EMOM',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Strict Core Compression & Glycolytic Turnover (11.6 METs) | Params: 6 Min EMOM × (6 Toes-to-Bar + 6 Fast Burpees). Transition zero-rest from hanging bar straight to floor keeping heart rate pinned above 88% HRmax.'
  },
  {
    id: 'cardio_173',
    name: 'Backpack 24kg Deep-Squat-Thrust-to-Farmer-Sprint Complex',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Heavy Axial-Load Anaerobic Threshold (12.2 METs) | Params: 5 Sets × 50s Unbroken • 75s Rest. Wear tight 24kg pack; hit 3 crisp weighted squat-thrusts directly into 20s rapid high-knee sprint.'
  },
  {
    id: 'cardio_174',
    name: 'Heavy Band Overhead-Slam-to-Fast-Feet Sprawl Conditioning',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Explosive Trunk-Upper Anaerobic Endurance (10.8 METs) | Params: 6 Sets × 40s Work • 50s Rest. Anchor heavy band high; rip 5 violent overhead crunch-slams directly into 1 rapid sprawl repeating nonstop.'
  },
  {
    id: 'cardio_175',
    name: 'Single-Leg Lateral-Skater-to-Burpee Supramaximal Tabata',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Lateral Deceleration & Whole-Body Glycolytic Debt (11.8 METs) | Params: 8 Rounds × 20s Max Bounds-to-Burpee / 10s Rest. Execute 2 maximum-width lateral bounds and drop cleanly into push-up burpee on every landing.'
  },
  {
    id: 'cardio_176',
    name: 'Backpack 20kg Norwegian 4x4 Alternating Step-Lunge Climb',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Helgerud-Hoff Stroke Volume Under 20kg Ballast (12.0 METs) | Params: 4 Rounds × 4 Min Sustained @ 90-95% HRmax • 3 Min Walk. Cycle deep weighted stair climbs and corridor walking lunges continuously.'
  },
  {
    id: 'cardio_177',
    name: 'Heavy Band Isometric Wall-Drive Sprinter Piston Endurance',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.2,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: High-Frequency Hip-Drive Anaerobic Power (10.6 METs) | Params: 6 Sets × 30s Maximal Piston Drives • 60s Rest. Brace palms against wall at 45° forward lean with heavy mini-band around feet; whip knees violently nonstop.'
  },
  {
    id: 'cardio_178',
    name: 'Machine Curved Non-Motorized Treadmill All-Out 30s Wingate',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.2,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Self-Propelled Peak Lactate & Supramaximal VO2 (16.5+ METs) | Params: 5 Rounds × 30s All-Out Sprint • 3 Min Passive/Slow Walk. Claw curved slats aggressively with midfoot generating maximal belt velocity without rail grip.'
  },
  {
    id: 'cardio_179',
    name: 'Machine VersaClimber High-Stroke VO2max Supramaximal Intervals',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.2,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Peak Systemic Vertical Climbing Oxygen Uptake (16.0 METs) | Params: 6 Rounds × 45s @ >160 ft/min • 90s Rest. Drive full-amplitude reciprocal arm-leg climbs keeping spine tall and breathing forcefully.'
  },
  {
    id: 'cardio_180',
    name: 'Machine Concept2 BikeErg High-Damper Critical-Power Tabata',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Supramaximal Torque-Pedal Anaerobic Power (15.0 METs) | Params: 8 Rounds × 20s All-Out (@ Damper 8-10) / 10s Static Coast. Mash heavy flywheel torque cleanly out of saddle keeping cadence above 95 RPM.'
  },
  {
    id: 'cardio_181',
    name: 'Machine StairMaster Gauntlet Hands-Free Sprint-Climb Intervals',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: High-MET Vertical Ascent Lactate Threshold (13.4 METs) | Params: 6 Sets × 90s @ Level 14-18 (Hands-Free) • 60s Level 4 Recovery. Drive fast crisp steps upright without touching side rails.'
  },
  {
    id: 'cardio_182',
    name: 'Barbell Heavy Cosgrove Evil-8 Continuous Cardio Complex',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Systemic 85-95% VO2max Barbell Conditioning (12.8 METs) | Params: Descending 6-5-4-3-2-1 Reps (Deadlift, RDL, Bent Row, Power Clean, Front Squat, Push Press, Back Squat, Good Morning @ 45% 1RM) • 90s Rest. Zero bar drops per round.'
  },
  {
    id: 'cardio_183',
    name: 'Machine Assault Bike 10x60s Peak-Wattage Lactate Clearing',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Gibala 10x60s Simultaneous Upper-Lower Peak Output (15.8 METs) | Params: 10 Rounds × 60s @ 110% Critical Power • 60s Gentle Pedal. Sustain crushing combined push-pull wattage across all ten 1-minute surges.'
  },
  {
    id: 'cardio_184',
    name: 'Cable Heavy High-Speed Battle-Pull-to-Sprawl Conditioning',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Whole-Body Explosive Pull & Glycolytic Transition (11.2 METs) | Params: 5 Sets × 45s Max Speed • 60s Rest. Execute 6 explosive standing alternating cable pulls directly into 2 crisp floor sprawls nonstop.'
  },
  {
    id: 'cardio_185',
    name: 'EZ-Bar Heavy Thruster-to-Bent-Row 6-Minute Lactate Ladder',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Escalating Acid-Base Buffering Endurance (11.5 METs) | Params: 6-Min Ladder (2-4-6-8-10+ Thrusters & Bent Rows @ 50% 1RM). Climb reps continuously against clock keeping breathing rhythmic under rising lactate.'
  },
  // =========================================================================
  // ELITE TIER (15 Exercises: 11 Home, 4 Gym) | Score: 9.3 - 10.0
  // Mandated Strict 1.5 Protocol exclusively on Elite tier, hyper-advanced
  // calisthenic levers, severe mechanical disadvantage, & heavy vest/chain loads.
  // =========================================================================
  {
    id: 'cardio_186',
    name: 'Hyper-Advanced Weighted Planche-Lean-to-Sprint-Burpee Hold 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Extreme Anterior-Lever Isometric-Cardio Acidosis (14.8 METs) | Params: 5 Rounds × 50s Max Flow • 150s Rest. Strict 1.5 Protocol wearing 16kg ballast vest: hold 8s hyper-advanced protractive planche lean on parallettes, perform full deep pseudo-planche push-up + half-range mid-push-up bounce pulse, and explode into weighted tuck burpee.'
  },
  {
    id: 'cardio_187',
    name: 'Weighted 26kg Curved-Flight Stair-Bound Norwegian 4x4 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Peak Stroke Volume Under Extreme Axial Load (14.4 METs) | Params: 4 Rounds × 4 Min Sustained @ 94% HRmax • 3 Min Recovery. Strict 1.5 Protocol wearing 26kg ballast pack: bound two steps up landing in deep split lunge + mandatory half-range isometric pulse every flight transition.'
  },
  {
    id: 'cardio_188',
    name: 'Hyper-Advanced Weighted Dragon-Flag-to-Tuck-Burpee Flow 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Severe Anterior-Chain Lever & Hydrostatic Switch (13.8 METs) | Params: 5 Sets × 45s Continuous • 150s Rest. Strict 1.5 Protocol wearing 14kg ballast vest: lower rigid dragon-flag body to 15° hover hold + half-range lift pulse, snap to feet, and launch into weighted tuck burpee.'
  },
  {
    id: 'cardio_189',
    name: 'Weighted 24kg Single-Leg Shrimp-Squat-to-Sprawl VO2max 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Peak Unilateral Mechanical Disadvantage Cardio (14.2 METs) | Params: 5 Sets × 50s Continuous • 140s Rest. Strict 1.5 Protocol wearing 24kg pack: descend into full shrimp squat kissing rear knee softly, bounce halfway up into isometric burn pulse, drive tall, and snap into weighted sprawl.'
  },
  {
    id: 'cardio_190',
    name: 'Hyper-Advanced Heavy-Vest Iron-Cross-Hold-to-Burpee Tabata 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Ultimate Straight-Arm Lever Static-Active Cardio Debt (15.4 METs) | Params: 8 Rounds × 20s All-Out / 10s Static Hold. Strict 1.5 Protocol wearing 14kg vest on low doorway rings: hold 4s hyper-advanced assisted/tuck iron-cross depression + half-range pull pulse before ripping into weighted chest-to-floor burpee.'
  },
  {
    id: 'cardio_191',
    name: 'Weighted 28kg Unbroken 3-Minute Maximal Burpee-Lunge Test 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Extreme EPOC & Whole-Body Oxidative Peak (15.0 METs) | Params: 2 Rounds × 3 Min Unbroken • 4 Min Recovery. Strict 1.5 Protocol wearing 28kg ballast vest/pack: execute chest-to-floor burpee + half-range push-up pulse, snap up into weighted jump lunge with mandatory half-range dip pulse.'
  },
  {
    id: 'cardio_192',
    name: 'Heavy-Band Resisted Pseudo-Planche-to-Shuttle-Sprint 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Elastic Overspeed Glycolytic & Anterior-Lever Flow (14.0 METs) | Params: 5 Sets × 45s All-Out • 150s Rest. Strict 1.5 Protocol under heavy waist band: hold severe forward-lean push-up + half-range bottom hover pulse, then burst 10m against full elastic drag.'
  },
  {
    id: 'cardio_193',
    name: 'Hyper-Advanced Heavy-Vest Human-Flag-Hold-to-Mountain-Climber 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Extreme Lateral-Lever Isometric Hold & HR Spike (14.4 METs) | Params: 5 Sets × 45s Continuous • 150s Rest. Strict 1.5 Protocol wearing 12kg ballast vest on sturdy vertical post: hold 5s straddle human-flag + half-range oblique press pulse, drop immediately into sprint mountain climbers.'
  },
  {
    id: 'cardio_194',
    name: 'Weighted 22kg Plyo-Archer-Push-Up-to-Jump-Squat Metcon 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Unilateral Chest-Drive & Explosive Lower-Body VO2 (13.8 METs) | Params: 5 Sets × 50s Work • 130s Rest. Strict 1.5 Protocol wearing 22kg pack: descend into deep archer push-up + half-range bottom hover pulse, spring onto feet, and perform weighted squat jump with half-squat rebound.'
  },
  {
    id: 'cardio_195',
    name: 'Hyper-Advanced Heavy-Vest Back-Lever-to-High-Knee-Sprint 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Posterior-Shoulder Lever Stamina & Oxygen Surge (14.0 METs) | Params: 5 Rounds × 45s Continuous • 150s Rest. Strict 1.5 Protocol wearing 14kg vest: extend cleanly into 4s static-active back-lever hold + half-range hip-extension pull pulse, drop cleanly, and sprint 25 high-knees.'
  },
  {
    id: 'cardio_196',
    name: 'Weighted 25kg Double-Under-to-Pistol-Jump-Up Complex 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Peak Calf Elastic VO2 & Single-Leg Power Endurance (14.6 METs) | Params: 6 Sets × 45s Unbroken • 135s Rest. Strict 1.5 Protocol wearing 25kg pack: whip 15 weighted double-unders immediately into alternating single-leg pistol squat + half-range isometric rebound hop.'
  },
  {
    id: 'cardio_197',
    name: 'Machine Curved NMT Sprint + Heavy Chain-Bear-Complex Tabata 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Ultimate Self-Propelled VO2peak & Chain Barbell Conditioning (18.0+ METs) | Params: 6 Rounds × 45s Sprint-Complex • 140s Rest. Strict 1.5 Protocol: drive 20s all-out curved NMT sprint immediately into heavy chain barbell clean-front-squat-press adding mandatory half-front-squat bounce pulse every rep.'
  },
  {
    id: 'cardio_198',
    name: 'Machine VersaClimber Peak-VO2 + Heavy Barbell-Thruster Flow 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Brahler-Blank Peak Vertical VO2 & Systemic Lactate Tolerance (17.2 METs) | Params: 5 Rounds × 50s All-Out • 150s Rest. Strict 1.5 Protocol: climb 25s max velocity on VersaClimber (>175 ft/min) then execute heavy barbell thrusters performing full deep thruster plus mandatory half-squat hold pulse.'
  },
  {
    id: 'cardio_199',
    name: 'Barbell Heavy Chain-Loaded Snatch-Grip Complex + BikeErg 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Posterior-Chain Peak Power & Cardiac Stroke Volume (15.5 METs) | Params: 5 Rounds × 60s Continuous • 150s Rest. Strict 1.5 Protocol: execute 3 chain-loaded snatch-grip high pulls + overhead squats adding mandatory half-depth isometric pulse per squat, then sprint BikeErg at Damper 9.'
  },
  {
    id: 'cardio_200',
    name: 'Cable Heavy Chain-Resisted Rotational-Slam-to-RowErg Sprint 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Peak Transverse-Core & Ergometer Supramaximal Output (14.8 METs) | Params: 5 Rounds × 50s Continuous • 140s Rest. Strict 1.5 Protocol on heavy cable stack: slam full diagonal rotational chop + mandatory half-range oblique isometric rebound pulse each side, then rip 25s all-out RowErg sprint.'
  },
  // =========================================================================
  // BATCH 3: CARDIO_201 - CARDIO_300 (100 Distinct Movements)
  // BEGINNER TIER (22 Exercises: 16 Home, 6 Gym) | Score: 4.0 - 6.0
  // Aerobic off-kinetics priming, rhythmic upper-limb cranking, joint-sparing
  // cadence walking, and foundational critical-velocity base blocks.
  // =========================================================================
  {
    id: 'cardio_201',
    name: 'Diaphragmatic Box-Step-Touch Aerobic Recovery March',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.1,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Parasympathetic Aerobic Base & Venous Return (4.0 METs) | Params: 3 Sets × 4 Min Continuous • 45s Rest. Step smoothly side-to-side touching trailing toe lightly behind heel while synchronizing 4-second nasal inhales and 4-second slow exhales.'
  },
  {
    id: 'cardio_202',
    name: 'Standing Alternating Arm-Crank Air-Circle Endurance Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.3,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Upper-Extremity Microvascular Conditioning (4.2 METs) | Params: 4 Sets × 60s Continuous (30s Forward / 30s Reverse) • 30s Rest. Spin closed fists in brisk 30cm circles at shoulder height mimicking arm crank ergometry pacing.'
  },
  {
    id: 'cardio_203',
    name: 'Kitchen-Counter Elevated Slow-Cadence Plank Knee-Tap Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Low-Load Core-Cardio Aerobic Rhythm (4.6 METs) | Params: 3 Sets × 50s Continuous • 35s Rest. Brace palms on kitchen counter in rigid plank; lift alternating knees lightly toward mid-torso at steady 40-rep/min conversational pace.'
  },
  {
    id: 'cardio_204',
    name: 'Light 4kg Backpack Rhythmic Living-Room Step-Touch Loop',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Gentle Axial-Loaded FatMax Pacing (4.5 METs) | Params: 3 Sets × 5 Min Continuous • 60s Rest. Wear tight 4kg pack; step briskly across living room weaving gentle 180° turns to hold heart rate steady at 60-65% HRmax.'
  },
  {
    id: 'cardio_205',
    name: 'Light Band Seated Alternating Triceps-Kickback Cardio Rhythm',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Local Upper-Limb Oxidative Endurance (4.4 METs) | Params: 3 Sets × 60s Continuous • 40s Rest. Sit hinged slightly forward gripping light band; extend alternating elbows smoothly back in crisp 50-stroke/min aerobic tempo.'
  },
  {
    id: 'cardio_206',
    name: 'Seated Chair Alternating Knee-Drive & Overhead Clap Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Non-Impact Hydrostatic Cardiovascular Priming (4.1 METs) | Params: 4 Sets × 60s Work • 30s Rest. Sit upright near front of sturdy chair; alternate lifting thighs crisply while clapping straight arms smoothly overhead.'
  },
  {
    id: 'cardio_207',
    name: 'Slow-Cadence Alternating Forward-Tap Lunging Arm-Swing Set',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Joint-Friendly Sagittal Cardiovascular Base (5.2 METs) | Params: 3 Sets × 75s Continuous • 45s Rest. Step lightly forward into shallow quarter-lunge tapping heel gently as arms swing to shoulder height, then return smoothly.'
  },
  {
    id: 'cardio_208',
    name: 'Light Band Standing Alternating Chest-Press Tempo March',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Simultaneous Upper-Push & Lower-Stride Oxygen Uptake (4.9 METs) | Params: 3 Sets × 60s Steady • 45s Rest. Loop light band behind upper back; punch alternating arms smoothly forward in sync with brisk in-place marches.'
  },
  {
    id: 'cardio_209',
    name: 'Light 6kg Backpack Slow-Tempo Hallway Backward-Walk Base',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.3,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Retro-Locomotion Metabolic Cost & Knee-Friendly Cardio (5.5 METs) | Params: 4 Sets × 2 Min Slow Retro-Stride • 60s Forward Walk. Carry snug 6kg pack stepping carefully toe-to-heel backward along clear hallway.'
  },
  {
    id: 'cardio_210',
    name: 'Shadow-Speedbag Continuous Standing Shoulder-Cardio Rhythm',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.7,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Upper-Shoulder Capillary & HR Base Conditioning (4.8 METs) | Params: 4 Sets × 60s Continuous • 30s Rest. Roll forearms rapidly in tight circles above chin level while shifting weight gently ball-to-ball in athletic stance.'
  },
  {
    id: 'cardio_211',
    name: 'Low-Step Alternating Heel-Drop & Reach Aerobic Base',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Eccentric-Controlled Step Endurance (5.3 METs) | Params: 3 Sets × 90s Steady • 45s Rest. Stand atop sturdy 15cm step; lower one heel softly to touch floor behind/beside step alternating legs cleanly at 30 steps/min.'
  },
  {
    id: 'cardio_212',
    name: 'Wall-Press Alternating Standing Sprinter Slow-March Set',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Angled Hip-Drive Cardiovascular Conditioning (5.0 METs) | Params: 4 Sets × 50s Continuous • 40s Rest. Brace palms firmly into wall at 30° lean; cycle knees smoothly up to hip line keeping ribs locked and ankle bounce light.'
  },
  {
    id: 'cardio_213',
    name: 'Light Band Standing Alternating Straight-Arm Pull-Down Rhythm',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.6,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Thoracic-Lat Endurance & Ventilatory Control (4.7 METs) | Params: 3 Sets × 60s Steady • 40s Rest. Anchor band overhead; sweep alternating straight arms smoothly from overhead to thighs at steady 50-rep/min pace.'
  },
  {
    id: 'cardio_214',
    name: 'Light 7kg Backpack Side-Step Corridor Shuffle Base',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Weighted Frontal-Plane Aerobic Conditioning (5.8 METs) | Params: 3 Sets × 2.5 Min Continuous • 60s Rest. Wear snug 7kg pack; step smoothly laterally back and forth across 5m floor track avoiding foot crossovers.'
  },
  {
    id: 'cardio_215',
    name: 'Floor-Based Glute-Bridge Marching Aerobic Tempo Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Posterior-Hip Local Oxidative Stamina (4.6 METs) | Params: 3 Sets × 60s Continuous • 45s Rest. Hold level supine glute bridge; alternate lifting knees cleanly toward chest at measured aerobic tempo without pelvic drop.'
  },
  {
    id: 'cardio_216',
    name: 'Low-Impact Wide-Squat-to-Lateral-Leg-Lift Aerobic Cadence',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Whole-Body Multi-Planar Zone 2 Elevation (5.6 METs) | Params: 4 Sets × 50s Continuous • 40s Rest. Sink softly into shallow sumo squat, drive tall lifting one straight leg laterally, and alternate smoothly without pause.'
  },
  {
    id: 'cardio_217',
    name: 'Machine Arm-Crank Upper-Body Ergometer Zone 2 Endurance Spin',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.0,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Seated Upper-Body Ergometry Capillary Density (4.8 METs) | Params: 3 Sets × 4 Min @ 60-70 RPM • 60s Rest. Spin UBE cranks forward for 2 min and reverse for 2 min keeping shoulders depressed and nasal-oral cadence steady.'
  },
  {
    id: 'cardio_218',
    name: 'Machine Air-Bike Arm-Only Isolated Aerobic Pacing Block',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.2,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Upper-Limb Cardiovascular Economy (~65% Leg VO2, 5.2 METs) | Params: 3 Sets × 3 Min Arms-Only • 60s Rest. Rest feet cleanly on front pegs; push and pull Assault Bike levers smoothly holding steady 50-55 RPM.'
  },
  {
    id: 'cardio_219',
    name: 'Machine Treadmill 6% Incline Retro-Walk Aerobic Base',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.4,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Low-Speed Grade-Elevated Aerobic Base (5.5 METs) | Params: 3 Sets × 3 Min Backward @ 2.8 km/h, 6% Grade • 90s Forward Walk. Step softly through forefoot-to-heel backward keeping light fingertip balance.'
  },
  {
    id: 'cardio_220',
    name: 'Cable Tall-Standing Alternating Face-Pull-to-Step Conditioning',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.9,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Upper-Back Oxidative Conditioning & Rhythm (4.8 METs) | Params: 3 Sets × 60s Continuous • 45s Rest. Step lightly back alternating feet while pulling light rope attachment cleanly toward brow height at steady aerobic beat.'
  },
  {
    id: 'cardio_221',
    name: 'EZ-Bar Light-Load High-Rep Front-Squat-to-Calf-Raise Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.7,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Lower-Limb Capillary Conditioning & Rhythm (5.8 METs) | Params: 3 Sets × 45s Unbroken • 60s Rest. Cradle light EZ-bar across clavicles; descend to comfortable depth and rise onto balls of feet smoothly.'
  },
  {
    id: 'cardio_222',
    name: 'Barbell Empty-Bar Continuous Good-Morning-to-Row Aerobic Set',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Posterior-Chain Endurance & Breathing Synchronization (5.9 METs) | Params: 3 Sets × 45s Smooth Tempo • 60s Rest. Hinge cleanly holding empty 20kg bar across upper back or bent hang, cycling continuous steady reps.'
  },
  // =========================================================================
  // INTERMEDIATE TIER (38 Exercises: 26 Home, 12 Gym) | Score: 6.1 - 8.0
  // Ronnestad 30/15 short intervals, Krustrup Yo-Yo IR pacing, Woorons
  // moderate VHL conditioning, UBE intervals, & Anaerobic Speed Reserve drills.
  // =========================================================================
  {
    id: 'cardio_223',
    name: 'Ronnestad 30/15 Short-Interval High-Knee-Burpee Threshold',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Ronnestad 30/15 Accumulated Time >90% VO2max (11.0 METs) | Params: 2 Series × (10 × 30s Fast High-Knee + 1 Burpee / 15s Light Step-Bounce) • 3 Min Walk. Keep 15s recoveries active at ~50% effort to prevent VO2 drop.'
  },
  {
    id: 'cardio_224',
    name: 'Krustrup Yo-Yo Intermittent Recovery Level-1 Shuttle Rhythm',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Krustrup Yo-Yo IR1 Aerobic-Anaerobic Shuttle Conditioning (10.6 METs) | Params: 12 Rounds × 40m Crisp Out-and-Back Shuttle • 10s Active 10m Jog Recovery. Decelerate cleanly on 20m line and maintain progressive pace.'
  },
  {
    id: 'cardio_225',
    name: 'Woorons VHL Expiratory-Hold Moderate Mountain-Climber Intervals',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Woorons Voluntary Hypoventilation Hypercapnic-Hypoxic Buffering (8.8 METs) | Params: 6 Sets × 40s (Exhale Halfway & Hold 4-5s per 10 Climbers) • 50s Normal Breathing. Induce mild controlled SaO2 drop safely.'
  },
  {
    id: 'cardio_226',
    name: 'Backpack 12kg 15-Meter ASR Pace-Targeted Corridor Shuttles',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Buchheit Anaerobic Speed Reserve Conditioning (9.0 METs) | Params: 6 Sets × 45s Crisp 15m Shuttles • 60s Rest. Carry snug 12kg pack running cleanly at MAS + 15% ASR pace with sharp low-center 180° turns.'
  },
  {
    id: 'cardio_227',
    name: 'Jump Rope Alternate-Foot-Sprint 30/15 Ronnestad Cadence',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: High-Frequency Calf-Cardio >90% VO2max Accumulation (11.8 METs) | Params: 2 Series × (10 × 30s Rapid Alternate-Step Skip / 15s Easy Heel-Tap Skip) • 3 Min Rest. Sustain ~160 RPM skipping during 30s work bouts.'
  },
  {
    id: 'cardio_228',
    name: 'Backpack 14kg Continuous Lateral-Shuffle-to-Squat Metcon',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Lateral Agility & Oxidative Stamina (8.4 METs) | Params: 5 Sets × 60s Continuous • 45s Rest. Wear tight 14kg pack; shuffle swiftly 4m laterally, hit 1 crisp squat, and shuffle back unbroken.'
  },
  {
    id: 'cardio_229',
    name: 'Band-Resisted Rapid Alternating Upper-Body Crank-Row Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.6,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Upper-Body High-Lactate Tolerance & UBE Proxy (7.4 METs) | Params: 5 Sets × 50s Rapid Crank Rows • 45s Rest. Anchor medium band forward at chest height; pump alternating circular rowing strokes nonstop.'
  },
  {
    id: 'cardio_230',
    name: 'Lateral Kick-Through Breakdancer Continuous Metabolic Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rotational Scapular-Core Cardiovascular Conditioning (8.8 METs) | Params: 5 Sets × 45s Continuous • 45s Rest. Hover knees 3cm off floor in quadrupedal beast; pivot briskly kicking opposite leg straight laterally side-to-side.'
  },
  {
    id: 'cardio_231',
    name: 'Backpack 10kg Stair-Ascent-to-Air-Squat 8-Minute AMRAP',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Continuous Pandolf Grade + Lower-Body Aerobic Density (8.9 METs) | Params: 8 Min Continuous (1 Flight Ascent/Descent + 8 Weighted Squats). Hold steady threshold pace avoiding anaerobic burnout.'
  },
  {
    id: 'cardio_232',
    name: 'Shadow-Boxing 1-Minute Speed-Flurry + 30s Active-Footwork Loop',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Upper-Lower Combat Lactate Shuttle Conditioning (8.0 METs) | Params: 6 Cycles × (60s Rapid Nonstop Hooks-Uppercuts / 30s Light Bounce Footwork). Clear arm acidosis during rhythmic bouncy footwork recovery.'
  },
  {
    id: 'cardio_233',
    name: 'Band-Anchored High-Cadence Pallof-Press-to-Squat-Jump Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Anti-Rotation Core-Cardio Metabolic Conditioning (8.0 METs) | Params: 4 Sets × 45s/Side • 45s Rest. Hold lateral band tension taut; perform 2 crisp chest press-outs directly into 1 light rebound squat jump.'
  },
  {
    id: 'cardio_234',
    name: 'Alternating Tuck-Slam-Free Broad-Jump & Backpedal Corridor Loop',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Horizontal Power-to-Aerobic Recovery Flow (8.5 METs) | Params: 6 Sets × 45s Continuous • 45s Rest. Perform 2 smooth rhythmic forward broad jumps across hallway then immediately crisp-backpedal to start.'
  },
  {
    id: 'cardio_235',
    name: 'Backpack 16kg Alternating Curtsy-Lunge-to-Step-Up Cardio',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Multi-Planar Hip-Glute Oxidative Endurance (8.2 METs) | Params: 4 Sets × 2 Min Unbroken • 60s Rest. Wear tight 16kg pack; step diagonally back into curtsy lunge then drive cleanly atop 30cm sturdy box.'
  },
  {
    id: 'cardio_236',
    name: 'Plyometric Seal-Jack-to-Squat-Pulse Aerobic Cadence Block',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Chest-Upper Back Rhythm & Heart Rate Reserve (7.8 METs) | Params: 5 Sets × 50s Continuous • 35s Rest. Clap hands across chest while hopping feet wide, sweep arms wide while hopping in, hitting squat pulse every 4th rep.'
  },
  {
    id: 'cardio_237',
    name: 'Band-Resisted Fast Lateral Bound-to-Sprint-In-Place Set',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Lateral Elastic Drive & Glycolytic Transition (8.2 METs) | Params: 5 Sets × 45s Continuous • 40s Rest. Loop medium band around thighs above knees; bound crisply side-to-side finishing each edge with 4 fast sprint steps.'
  },
  {
    id: 'cardio_238',
    name: 'Push-Up-to-Downward-Dog-Toe-Tap Aerobic Flow Circuit',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Upper-Torso Continuous Endurance Conditioning (7.4 METs) | Params: 4 Sets × 60s Continuous • 45s Rest. Execute crisp strict push-up, pike hips smoothly tapping opposite ankle cleanly, and cycle without lumbar sag.'
  },
  {
    id: 'cardio_239',
    name: 'Backpack 12kg Continuous Step-Up-to-Overhead-Press Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Whole-Body Weighted Vertical Conditioning (8.5 METs) | Params: 4 Sets × 90s Continuous • 60s Rest. Hold 12kg pack by side/top straps cleanly at chest; step onto 30cm box pressing pack overhead every ascent.'
  },
  {
    id: 'cardio_240',
    name: 'Double-Bounce Jump Rope Alternating Knee-Raise Threshold',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rhythmic Rope-Skipping Anaerobic-Aerobic Threshold (10.8 METs) | Params: 6 Sets × 90s Unbroken • 45s Rest. Alternate 2 crisp low rebounds per foot while snapping raised knee cleanly toward waist height every beat.'
  },
  {
    id: 'cardio_241',
    name: 'Band-Anchored High-Speed Overhead Woodchop Cardio Set',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.6,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Anterior-Oblique & Whole-Body Metabolic Output (7.6 METs) | Params: 5 Sets × 50s Continuous • 40s Rest. Anchor medium band overhead; pull hands forcefully down to floor stance mimicking kettlebell-free slam rhythm.'
  },
  {
    id: 'cardio_242',
    name: 'Continuous Hollow-Rock-to-V-Sit-Stand Conditioning Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Trunk-Hip Rapid Hydrostatic Conditioning (7.9 METs) | Params: 5 Sets × 45s Continuous • 45s Rest. Execute 3 smooth hollow-body rocks, tuck heels sharply under hips standing tall into light hop, and roll cleanly down.'
  },
  {
    id: 'cardio_243',
    name: 'Backpack 14kg Alternating 45-Degree Lateral Lunge Shuttle',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Multi-Directional Loaded Adductor-Glute Endurance (7.8 METs) | Params: 4 Sets × 90s Continuous • 50s Rest. Wear snug 14kg pack; alternate crisp 45° diagonal lunges across floor maintaining upright chest.'
  },
  {
    id: 'cardio_244',
    name: 'High-Tempo Switching Split-Jack + Jab-Cross Shadow Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.7,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Synchronized Foot-Hand Aerobic Turnover (8.0 METs) | Params: 6 Sets × 60s Continuous • 30s Rest. Switch feet rapidly fore-and-aft in crisp scissor jacks while firing sharp straight punches matching every foot switch.'
  },
  {
    id: 'cardio_245',
    name: 'Band-Resisted Standing Squat-to-Biceps-Curl Conditioning Loop',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Upper-Lower Peripheral Blood Flow Conditioning (7.2 METs) | Params: 4 Sets × 60s Unbroken • 45s Rest. Stand on medium band; perform brisk deep squat transitioning smoothly into crisp upright curl every stand.'
  },
  {
    id: 'cardio_246',
    name: 'Continuous Half-Kneeling-to-Standing Rapid Switch March',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Hip-Dominant Ground-to-Standing Aerobic Endurance (7.8 METs) | Params: 4 Sets × 60s Unbroken • 45s Rest. Drop softly one knee to padded mat then the other, step smoothly back up alternating lead legs nonstop.'
  },
  {
    id: 'cardio_247',
    name: 'Backpack 10kg 20-Second-On 10-Second-Off Stair-Tap Sprint',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Weighted Rapid Foot-Turnover Cardiovascular Surge (9.0 METs) | Params: 8 Rounds × 20s Max Bottom-Step Toe Taps / 10s Rest. Wear snug 10kg pack driving alternating balls of feet onto bottom step at max cadence.'
  },
  {
    id: 'cardio_248',
    name: 'Continuous Cossack-Squat-to-Lateral-Hop Aerobic Rhythm',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Hip-Mobility Metabolic Endurance & Adductor Stamina (7.4 METs) | Params: 4 Sets × 60s Unbroken • 45s Rest. Sink smoothly side-to-side into wide lateral squat adding small light spring hop across center transition.'
  },
  {
    id: 'cardio_249',
    name: 'Machine Concept2 RowErg Ronnestad 30/15 Short Intervals',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 8.0,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Ronnestad 30/15 Sustained >90% VO2max Stroke Output (11.5 METs) | Params: 2 Series × (13 × 30s @ 2K Split / 15s @ 50% Wattage Paddle) • 3 Min Rest. Keep flywheel spinning cleanly during 15s active float.'
  },
  {
    id: 'cardio_250',
    name: 'Machine Arm-Crank UBE 30s High-Cadence Lactate Threshold Repeats',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Upper-Limb Sweat/Blood Lactate Threshold (7.5 METs) | Params: 8 Rounds × 30s Hard Crank (@ 90-100 RPM) • 30s Slow Spin. Elevate localized upper-body glycolytic buffering without lower-limb fatigue.'
  },
  {
    id: 'cardio_251',
    name: 'Machine Concept2 BikeErg 1-2-3-2-1 Minute Ergometer Pyramid',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Pyramidal Critical-Power Accumulation (10.2 METs) | Params: 1-2-3-2-1 Min Hard Spin (@ 100-105% FTP) • 1:1 Easy Spin. Defend target wattage cleanly across peak 3-minute plateau and descending bouts.'
  },
  {
    id: 'cardio_252',
    name: 'Machine Curved NMT 30/15 Intermittent Anaerobic Speed Reserve',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: ASR-Calibrated Self-Propelled Running Intervals (12.0 METs) | Params: 2 Series × (10 × 30s Brisk Stride / 15s Side-Rail Pause) • 3 Min Walk. Strike curved belt forward of apex sustaining rhythmic forefoot turnover.'
  },
  {
    id: 'cardio_253',
    name: 'Machine SkiErg Woorons VHL Low-Lung-Volume Hypoxic Threshold',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Woorons VHL Hypoxic-Hypercapnic Glycolytic Buffering (9.6 METs) | Params: 6 Sets × 40s Crisp Pulls (4-Stroke Expiratory Hold Every 10 Strokes) • 50s Normal Breathing. Train respiratory chemoreceptor stability.'
  },
  {
    id: 'cardio_254',
    name: 'Machine StairMaster Gauntlet Alternating Side-Step Climb Block',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Lateral Hip-Glute Vertical Cardiovascular Strain (9.0 METs) | Params: 4 Sets × 3 Min (90s Left Lead / 90s Right Lead @ Level 8) • 60s Forward Step. Cross trailing foot cleanly over without touching console.'
  },
  {
    id: 'cardio_255',
    name: 'Machine VersaClimber Cross-Crawl 30/15 Rhythm Climb Stack',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Whole-Body Vertical Ronnestad Short Intervals (11.4 METs) | Params: 2 Series × (10 × 30s @ 130 ft/min / 15s @ 60 ft/min) • 3 Min Rest. Keep vertical rhythm fluid maximizing oxygen uptake across massive muscle mass.'
  },
  {
    id: 'cardio_256',
    name: 'Barbell Light-Load Hang-Snatch-to-Overhead-Squat Aerobic Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Technical Olympic-Complex Metabolic Conditioning (8.8 METs) | Params: 5 Sets × 45s Unbroken (@ 30% 1RM) • 60s Rest. Cycle crisp hang power snatch smoothly into deep overhead squat holding thoracic extension.'
  },
  {
    id: 'cardio_257',
    name: 'Cable Tall-Kneeling Rapid Alternating Battle-Pull Conditioning',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.7,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Trunk-Locked Upper Cardiovascular Stamina (7.6 METs) | Params: 5 Sets × 45s High-Speed Pulls • 45s Rest. Kneel upright facing dual mid pulleys; alternate ripping elbows cleanly backward at fast rhythmic pace.'
  },
  {
    id: 'cardio_258',
    name: 'EZ-Bar Continuous High-Pull-to-Reverse-Lunge Cardio Set',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Upper-Lower Unilateral Metabolic Endurance (8.2 METs) | Params: 5 Sets × 50s Unbroken • 50s Rest. Drive crisp upright high-pull cleanly into alternating step-back reverse lunge keeping unbroken pace.'
  },
  {
    id: 'cardio_259',
    name: 'Machine Spin Bike W-Prime Depletion & Reconstitution Waves',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Critical Power W-Prime Depletion-Reconstitution Kinetics (10.0 METs) | Params: 6 Cycles × (30s @ 125% CP / 60s @ 80% CP). Draw down finite anaerobic reserve then reconstitute smoothly right below CP.'
  },
  {
    id: 'cardio_260',
    name: 'Cable Standing Cross-Body Punch-to-Step-Back Cardio Circuit',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Rotational Combat Power-Endurance Pacing (7.4 METs) | Params: 4 Sets × 45s/Side Continuous • 40s Rest. Stand sideways to chest-height pulley; punch explosively across chest stepping briskly back into athletic base.'
  },
  // =========================================================================
  // ADVANCED TIER (25 Exercises: 17 Home, 8 Gym) | Score: 8.1 - 9.2
  // Elite-style Ronnestad 3x13x30/15, Woorons RSH-VHL maximal sprints,
  // Krustrup Yo-Yo IR2, heavy barbell/machine anaerobic speed reserve bouts.
  // =========================================================================
  {
    id: 'cardio_261',
    name: 'Ronnestad 3x13x30/15 Home Burpee-High-Knee VO2max Block',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Full Ronnestad 2020 Short-Interval VO2max Protocol (13.4 METs) | Params: 3 Series × (13 × 30s Maximal Burpee-to-High-Knee / 15s Active Bounce) • 3 Min Walk. Maintain relentless >92% HRmax ceiling across all 39 surges.'
  },
  {
    id: 'cardio_262',
    name: 'Woorons RSH-VHL Repeated-Sprint Burpee Hypoxic Protocol',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Woorons RSH-VHL Hypoxemic Acid-Base & Glycolytic Adaptation (13.2 METs) | Params: 2 Sets × (8 × 12s All-Out Burpee-Sprints Under Low-Lung Expiratory Hold / 20s Free Recovery) • 3 Min Rest. Trigger potent SaO2 drop safely.'
  },
  {
    id: 'cardio_263',
    name: 'Krustrup Yo-Yo IR2 High-Speed 20m Shuttle Exhaustive Protocol',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Krustrup Level-2 Maximal Anaerobic-Aerobic Turnover (13.6 METs) | Params: 10 Rounds × High-Speed 40m Shuttle • 10s Active Jog Recovery. Sprint near MSS with sharp low-center braking turns and minimal recovery.'
  },
  {
    id: 'cardio_264',
    name: 'Backpack 22kg W-Prime Depletion Stair-Climb Sprint Waves',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Above-CP W-Prime Exhaustion & Clearance (12.0 METs) | Params: 6 Cycles × (40s All-Out 22kg Stair Sprint / 50s Controlled Walking Step-Ups). Force rapid W-prime drainage followed by active oxidative recovery.'
  },
  {
    id: 'cardio_265',
    name: 'Heavy Band Resisted ASR 20m Overspeed-to-Resist Shuttle',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Buchheit ASR Peak Mechanical-Metabolic Strain (11.8 METs) | Params: 6 Sets × 35s Maximal Elastic Sprint • 85s Rest. Anchor heavy waist band; drive forward at MAS + 35% ASR effort until peak hip fatigue, then backpedal fast.'
  },
  {
    id: 'cardio_266',
    name: 'Backpack 20kg Ronnestad 30/15 Alternating Jump-Squat-to-March',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Weighted Short-Interval Diastolic Volume Surge (11.6 METs) | Params: 2 Series × (12 × 30s Weighted Squat Jumps / 15s Brisk Weighted March) • 3 Min Rest. Keep 20kg pack locked tight against upper back.'
  },
  {
    id: 'cardio_267',
    name: 'Continuous Dive-Bomber-Push-Up-to-Tuck-Jump Tabata Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Whole-Body Gymnastic Tabata ~170% VO2max Debt (12.8 METs) | Params: 8 Rounds × 20s All-Out / 10s High-Plank Hold. Swoop cleanly through deep spinal-wave dive-bomber push-up then snap feet forward into high tuck jump.'
  },
  {
    id: 'cardio_268',
    name: 'Doorframe Bar Explosive Muscle-Up-Attempt + Sprawl Conditioning',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Upper-Pull Explosive Power-Endurance & HR Peak (12.2 METs) | Params: 5 Sets × 50s Max Cycles • 70s Rest. Execute explosive chest-to-bar pull-up transitioning seamlessly to deep floor sprawl and jump clap.'
  },
  {
    id: 'cardio_269',
    name: 'Backpack 24kg Steep-Stair Skipping Double-Step 4x3-Min Block',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Extreme Pandolf Grade-Load Cardiovascular Output (12.4 METs) | Params: 4 Rounds × 3 Min Double-Step Ascent • 2 Min Controlled Descent. Carry snug 24kg pack powering upward cleanly on every double tread.'
  },
  {
    id: 'cardio_270',
    name: 'Heavy Band Resisted Alternating Rotational Punch-to-Sprawl Tabata',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Combat Metabolic Conditioning Under Heavy Elastic Drag (11.0 METs) | Params: 8 Rounds × 20s Max Flurry-to-Sprawl / 10s Guard Hold. Throw 6 heavy band-resisted punches then snap instantly into sprawl every sequence.'
  },
  {
    id: 'cardio_271',
    name: 'Single-Leg Tuck-Hop-to-Broad-Jump Alternating Corridor Sprint',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Unilateral Elastic Glycolytic Conditioning (11.2 METs) | Params: 6 Sets × 35s Work • 75s Rest. Bound explosively 4 unilateral hops per leg down hallway then snap into two-foot broad jump and brisk backpedal.'
  },
  {
    id: 'cardio_272',
    name: 'Backpack 18kg Woorons VHL Expiratory-Hold Box-Step-Sprint',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Weighted Hypoxic-Hypercapnic Lactate Tolerance (11.5 METs) | Params: 2 Sets × (8 × 15s VHL Fast 40cm Step-Ups / 20s Free Breath) • 2.5 Min Rest. Exhale to functional residual capacity prior to rapid 15s bout.'
  },
  {
    id: 'cardio_273',
    name: 'All-Out Plyo Spider-Man Crawl-to-Sprint-Shuttle 6-Minute EMOM',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Quadrupedal-to-Upright Supramaximal Turnover (11.8 METs) | Params: 6 Min EMOM × (10m Explosive Low Spider-Crawl + 20m Shuttle Sprint). Keep rest strictly to whatever seconds remain inside each minute.'
  },
  {
    id: 'cardio_274',
    name: 'Heavy Band Resisted Squat-Thrust-to-Broad-Jump Conditioning',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.2,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Horizontal Force-Maintained Glycolytic Debt (10.8 METs) | Params: 5 Sets × 40s Work • 60s Rest. Anchor heavy waist band behind hips; snap from rigid plank squat-thrust straight into forward resisted broad jump.'
  },
  {
    id: 'cardio_275',
    name: 'Backpack 22kg Continuous Burpee-to-Overhead-Press Complex',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Whole-Body VO2peak & Lactate Clearance (12.0 METs) | Params: 5 Sets × 45s Unbroken • 75s Rest. Drop hands beside 22kg pack into chest-to-floor burpee, stand gripping pack handles, and press cleanly overhead.'
  },
  {
    id: 'cardio_276',
    name: 'Speed-Rope Triple-Under-to-Tuck-Burpee Maximal Wingate 30s',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Supramaximal Anaerobic Power & Elastic Conditioning (13.4 METs) | Params: 5 Rounds × 30s All-Out (10 Double/Triple-Unders + 3 Tuck Burpees) • 2.5 Min Recovery. Sustain max rope velocity through acidosis.'
  },
  {
    id: 'cardio_277',
    name: 'Backpack 20kg Continuous Alternating Cossack-to-Jump-Lunge Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Multi-Planar Loaded Lower-Body Oxygen Uptake (10.9 METs) | Params: 5 Sets × 45s Unbroken • 60s Rest. Wear tight 20kg pack; alternate deep side-to-side Cossack squats directly into crisp split jump lunges.'
  },
  {
    id: 'cardio_278',
    name: 'Machine Concept2 RowErg Ronnestad 3x13x30/15 Elite Protocol',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.2,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Full Ronnestad 2020 3x13x30/15 Peak VO2max Stimulus (14.2 METs) | Params: 3 Series × (13 × 30s @ Maximal Sustainable Split / 15s @ 50% Wattage) • 3 Min Active Paddle. Maximize accumulated time >92% VO2max.'
  },
  {
    id: 'cardio_279',
    name: 'Machine Assault Bike Woorons RSH-VHL Supramaximal Hypoxic Sprints',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Woorons RSH-VHL Wingate-Level Hypoxemia & [La]max Boost (17.5 METs) | Params: 2 Sets × (8 × 10s All-Out Sprint Holding Low-Lung Exhalation / 20s Free Breath Spin) • 3 Min Easy Spin. Peak anaerobic buffering.'
  },
  {
    id: 'cardio_280',
    name: 'Machine Arm-Crank UBE Maximal 30s Wingate Anaerobic Sprints',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Peak Upper-Body Rate Pressure Product & Glycolytic Output (10.5 METs) | Params: 5 Rounds × 30s All-Out Crank (>120 RPM) • 2.5 Min Recovery. Rip high-resistance UBE cranks aggressively from standing/seated brace.'
  },
  {
    id: 'cardio_281',
    name: 'Machine Curved NMT ASR +130% Maximal Aerobic Speed Shuttles',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.2,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Buchheit Supramaximal ASR Curved-Belt Running (16.2 METs) | Params: 8 Rounds × 20s @ MAS + 35% ASR • 40s Slow Coast. Drive explosive posterior-chain foot strikes propelling non-motorized slats cleanly.'
  },
  {
    id: 'cardio_282',
    name: 'Machine VersaClimber 30s/15s Ronnestad Vertical VO2max Assault',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Brahler-Blank Whole-Body Ronnestad Short Intervals (15.5 METs) | Params: 2 Series × (12 × 30s @ >165 ft/min / 15s @ 75 ft/min) • 3 Min Rest. Sustain full vertical stroke range despite systemic oxygen debt.'
  },
  {
    id: 'cardio_283',
    name: 'Barbell Heavy Bear-Complex-to-Bar-Facing-Burpee 5-Round Sprint',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: High-Lactate (12+ mmol/L) Olympic-Metcon Crossover (12.8 METs) | Params: 5 Rounds × (3 Clean-Squat-Push-Press Complexes @ 55% 1RM + 6 Over-Bar Burpees) • 90s Rest. Zero bar rest within round.'
  },
  {
    id: 'cardio_284',
    name: 'Cable Heavy Sled-Drag-Proxy Backward Sprint + SkiErg Combo',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Low-EIMD Concentric Quad Drive & Upper Lactate Clear (11.8 METs) | Params: 5 Sets × 50s Alternating (25s Heavy Backward Cable March + 25s SkiErg Sprint) • 75s Rest. Sustain crisp thoracic posture.'
  },
  {
    id: 'cardio_285',
    name: 'EZ-Bar Heavy Hang-Clean-Thruster-to-StairMaster Climb Metcon',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Peripheral Acidosis & Gravity Step Endurance (11.4 METs) | Params: 4 Rounds × (10 Heavy EZ-Bar Hang-Clean Thrusters + 90s Hands-Free StairMaster Level 14) • 90s Rest. Transition smoothly without pause.'
  },
  // =========================================================================
  // ELITE TIER (15 Exercises: 11 Home, 4 Gym) | Score: 9.3 - 10.0
  // Mandated Strict 1.5 Protocol exclusively on Elite tier, hyper-advanced
  // levers, Woorons RSH-VHL hypoxia, Ronnestad 30/15, & extreme ballast loads.
  // =========================================================================
  {
    id: 'cardio_286',
    name: 'Hyper-Advanced Weighted Ring-L-Sit-to-Muscle-Up-Burpee 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Extreme Straight-Arm Lever Static-Active Cardio Strain (15.2 METs) | Params: 5 Rounds × 50s Continuous • 150s Rest. Strict 1.5 Protocol wearing 14kg ballast vest: hold 5s rigid ring L-sit, pull into strict muscle-up + mandatory half-range dip isometric pulse, drop cleanly, and hit weighted burpee.'
  },
  {
    id: 'cardio_287',
    name: 'Weighted 26kg Woorons RSH-VHL Hypoxic Stair-Sprint Protocol 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Peak VHL Hypoxemia Under Extreme Pandolf Grade Load (14.8 METs) | Params: 2 Series × (8 × 15s VHL Stair Sprints / 25s Free Breath) • 3 Min Rest. Strict 1.5 Protocol wearing 26kg ballast pack: exhale low-lung, sprint double steps landing in deep lunge + half-range isometric bounce pulse every landing.'
  },
  {
    id: 'cardio_288',
    name: 'Hyper-Advanced Heavy-Vest V-Sit-Planche-to-Tuck-Jump Tabata 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Ultimate Core-Anterior Lever Metabolic Conditioning (15.0 METs) | Params: 8 Rounds × 20s All-Out / 10s Static Hold. Strict 1.5 Protocol wearing 14kg vest: hold 4s hyper-advanced tucked-planche/V-sit static-active switch + half-range press pulse before exploding into weighted tuck-jump burpee.'
  },
  {
    id: 'cardio_289',
    name: 'Weighted 28kg Ronnestad 30/15 Box-Jump-Lunge VO2max Assault 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Ronnestad Short-Interval >94% VO2max Under 28kg Load (14.4 METs) | Params: 2 Series × (10 × 30s Maximal Work / 15s Weighted March) • 3 Min Walk. Strict 1.5 Protocol wearing 28kg ballast pack: box jump up into full stand, dip halfway back into rigid pause pulse, step down into weighted split lunge.'
  },
  {
    id: 'cardio_290',
    name: 'Hyper-Advanced Heavy-Vest One-Arm-Push-Up-to-Sprint Flow 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Severe Unilateral Mechanical Disadvantage Cardio (13.8 METs) | Params: 5 Rounds × 45s Continuous • 140s Rest. Strict 1.5 Protocol wearing 16kg ballast vest: grind full straddle one-arm push-up + mandatory half-range isometric hold pulse each side, snap to feet, and sprint 20m shuttle.'
  },
  {
    id: 'cardio_291',
    name: 'Weighted 24kg Krustrup Yo-Yo IR2 Shuttle + Pistol Squat 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Krustrup Level-2 Peak HR & Unilateral Acidosis Buffer (14.2 METs) | Params: 8 Rounds × High-Speed 40m Shuttle + 2 Pistols • 15s Jog. Strict 1.5 Protocol wearing 24kg ballast pack: sprint 40m shuttle turnaround into deep weighted pistol squat + mandatory half-range rebound pulse.'
  },
  {
    id: 'cardio_292',
    name: 'Heavy-Band Resisted Maltese-Push-Up-to-Bear-Sprint 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Extreme Anterior-Shoulder Lever & Elastic Sprint Debt (13.6 METs) | Params: 5 Sets × 45s All-Out • 140s Rest. Strict 1.5 Protocol under heavy anchor band: execute wide pseudo-maltese push-up + half-range mid-push-up pause pulse, then crawl-sprint 10m against full elastic drag.'
  },
  {
    id: 'cardio_293',
    name: 'Hyper-Advanced Heavy-Vest Hefesto-to-Mountain-Climber Flow 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Extreme Posterior-Biceps Straight-Arm Conditioning (14.4 METs) | Params: 5 Rounds × 45s Continuous • 150s Rest. Strict 1.5 Protocol wearing 12kg vest on low bar: pull crisp tucked-Hefesto + half-range bottom hold pulse, drop smoothly to floor, and rip 20 sprint mountain climbers.'
  },
  {
    id: 'cardio_294',
    name: 'Weighted 30kg Norwegian 4x4 Farmer-March-to-Squat-Jump 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Extreme Diastolic Stroke Volume Under 30kg Ballast (14.8 METs) | Params: 4 Rounds × 4 Min Sustained @ 93% HRmax • 3 Min Recovery. Strict 1.5 Protocol wearing 30kg pack: march briskly 30s then execute deep weighted squat jump adding mandatory half-squat isometric hold pulse.'
  },
  {
    id: 'cardio_295',
    name: 'Hyper-Advanced Heavy-Vest Victorian-Tuck-Hold-to-Burpee 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Extreme Supine-Lever Static-Active Endurance Debt (14.6 METs) | Params: 5 Rounds × 45s Max Flow • 150s Rest. Strict 1.5 Protocol wearing 14kg vest on low parallettes: hold 4s tucked-Victorian straight-arm depression + half-range press pulse before dropping straight into chest-to-floor burpee.'
  },
  {
    id: 'cardio_296',
    name: 'Weighted 25kg Triple-Under-to-Clap-Push-Up-Sprawl Metcon 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Peak Elastic Skipping VO2 & Explosive Push-Sprawl (14.5 METs) | Params: 6 Sets × 45s Continuous • 135s Rest. Strict 1.5 Protocol wearing 25kg tight pack: whip 15 high-speed skips into weighted clap push-up sprawl with mandatory half-range hover hold pulse.'
  },
  {
    id: 'cardio_297',
    name: 'Machine VersaClimber Ronnestad 30/15 + Chain Front-Squat 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Ultimate Whole-Body Vertical VO2max & Chain Squat Strain (18.5+ METs) | Params: 6 Rounds × 50s Complex • 140s Rest. Strict 1.5 Protocol: climb 25s all-out on VersaClimber (>180 ft/min) then execute heavy chain front squats adding mandatory half-depth isometric bounce pulse per rep.'
  },
  {
    id: 'cardio_298',
    name: 'Machine Curved NMT Woorons RSH-VHL + Heavy Barbell Clean 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Hypoxemic Self-Propelled Sprint & Power-Clean Conditioning (17.8 METs) | Params: 5 Rounds × 45s All-Out • 150s Rest. Strict 1.5 Protocol: sprint 20s curved NMT under low-lung VHL breath-hold then rip heavy barbell power cleans with mandatory half-squat catch pulse.'
  },
  {
    id: 'cardio_299',
    name: 'Barbell Heavy Chain-Loaded Cosgrove Complex + Assault Bike 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Peak 16+ mmol/L Lactate Buffer & 20+ METs Assault Output | Params: 5 Rounds × 60s Continuous • 150s Rest. Strict 1.5 Protocol: grind chain-loaded deadlift-clean-front-squat-push-press adding mandatory half-squat pulse every rep, then sprint 25s Assault Bike (>95 RPM).'
  },
  {
    id: 'cardio_300',
    name: 'Cable Heavy Chain-Resisted Sled-Pull-to-UBE Wingate Sprint 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Peak Upper-Lower Hemodynamic Rate-Pressure & VO2 Strain (14.8 METs) | Params: 5 Rounds × 50s Continuous • 140s Rest. Strict 1.5 Protocol on heavy cable stack: sprint-row full heavy pull + mandatory half-range scapular hold pulse each stroke, then crank 25s all-out UBE sprint.'
  },
  // =========================================================================
  // BATCH 4: CARDIO_301 - CARDIO_400 (100 Distinct Movements)
  // BEGINNER TIER (22 Exercises: 16 Home, 6 Gym) | Score: 4.0 - 6.0
  // Foster Talk Test (VT1 calibration), Guiraud 15s/15s gentle passive bouts,
  // low-impact peripheral capillary priming, and rhythmic step pacing.
  // =========================================================================
  {
    id: 'cardio_301',
    name: 'Foster Talk-Test VT1 Calibrated Hallway Stride Walk',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.1,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: First Ventilatory Threshold (VT1) Calibration & Polarized Zone 1 (4.0 METs) | Params: 3 Sets × 5 Min Brisk Stride • 45s Rest. Pace walking speed right below the point where speaking a 15-word paragraph becomes choppy.'
  },
  {
    id: 'cardio_302',
    name: 'Seated Towel-Wave Alternating Low-Impact Arm Conditioning',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.2,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Upper-Limb Rhythmic Capillary Recruitment (4.1 METs) | Params: 4 Sets × 60s Alternating Waves • 30s Rest. Hold rolled bath towels in each hand seated tall; whip gentle rhythmic alternating undulations keeping shoulders relaxed.'
  },
  {
    id: 'cardio_303',
    name: 'Guiraud 15s/15s Passive-Rest Gentle Knee-Lift Walk',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Guiraud Cardiac-Safe Short Bout & Low RPE (4.4 METs) | Params: 10 Rounds × 15s Brisk High-March / 15s Complete Passive Stand. Utilize full 15s stillness between gentle surges to extend cumulative aerobic volume safely.'
  },
  {
    id: 'cardio_304',
    name: 'Wall-Leaning Slow Alternating Heel-to-Glute Hamstring March',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Posterior-Thigh Venous Return & Mild HR Rise (3.9 METs) | Params: 3 Sets × 75s Steady Cadence • 30s Rest. Rest palms lightly on wall upright; curl alternating heels smoothly toward glutes at steady 50-rep/min rhythm.'
  },
  {
    id: 'cardio_305',
    name: 'Light 5kg Backpack Figure-Zero Room-Perimeter Pace Walk',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Pandolf Flat-Terrain Aerobic Lipid Oxidation (4.7 METs) | Params: 3 Sets × 5 Min Unbroken • 60s Rest. Strap tight 5kg pack high between scapulae; maintain crisp heel-strike posture walking steady clockwise and counter-clockwise laps.'
  },
  {
    id: 'cardio_306',
    name: 'Light Band Standing Alternating Reverse-Fly Cardio Rhythm',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.5,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Thoracic-Scapular Oxidative Conditioning (4.5 METs) | Params: 3 Sets × 60s Continuous • 45s Rest. Hold light band at shoulder width with soft elbows; pulse smoothly outward squeezing mid-back every beat while marching gently.'
  },
  {
    id: 'cardio_307',
    name: 'Sofa-Edge Assisted Controlled Squat-Stand-Reach Aerobic Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Joint-Supported Whole-Body Oxygen Uptake (4.8 METs) | Params: 3 Sets × 50s Controlled Tempo • 40s Rest. Tap glutes softly to sofa cushion over 2s descent, stand smoothly sweeping arms to Y-overhead, and repeat unbroken.'
  },
  {
    id: 'cardio_308',
    name: 'Light Band Floor-Seated Alternating Leg-Press Pedal Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.6,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Recumbent-Proxy Quad-Glute Aerobic Cycling (4.6 METs) | Params: 3 Sets × 60s Alternating Extensions • 40s Rest. Loop light band under soles seated upright; press alternating legs cleanly straight in rhythmic cycle-ergometer cadence.'
  },
  {
    id: 'cardio_309',
    name: 'Low-Step Diagonal Corner-to-Corner Cadence Step-Up',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Multi-Planar Submaximal Step Capacity (5.4 METs) | Params: 4 Sets × 60s Alternating Diagonals • 45s Rest. Stand behind low 15cm step; step diagonally onto right and left corners crisply keeping pelvis level and breathing smooth.'
  },
  {
    id: 'cardio_310',
    name: 'Shadow-Jump-Rope Alternating Heel-Toe Tap Cadence Drill',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.8,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Low-Impact Skip Coordination & Capillary Base (5.0 METs) | Params: 4 Sets × 45s Continuous • 30s Rest. Mimic small wrist rope circles while tapping alternating heels gently forward in light bouncy metronome rhythm.'
  },
  {
    id: 'cardio_311',
    name: 'Light 6kg Backpack Controlled Chair-Step-Up Aerobic Base',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Submaximal Gravity-Work Base (5.7 METs) | Params: 3 Sets × 2 Min @ 16 Steps/Min • 60s Rest. Wear snug 6kg pack; step smoothly onto low sturdy 20cm stool/step alternating lead legs with quiet controlled step-downs.'
  },
  {
    id: 'cardio_312',
    name: 'Incline-Bench Supported Slow Mountain-Tap Aerobic Rhythm',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Elevated-Trunk Core Aerobic Endurance (5.1 METs) | Params: 3 Sets × 50s Steady • 35s Rest. Place hands on sturdy chair/couch armrest; tap alternating knees lightly upward without hip bobbing keeping breath rhythmic.'
  },
  {
    id: 'cardio_313',
    name: 'Light Band Standing Side-Step & Biceps-Pump Endurance Set',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.1,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Frontal-Plane Peripheral Cardiovascular Flow (5.2 METs) | Params: 3 Sets × 60s Continuous • 45s Rest. Stand on light band holding handles; step briskly side-to-side across mat curling smoothly on every wide step.'
  },
  {
    id: 'cardio_314',
    name: 'Standing Alternating Cross-Jab & Pivot Aerobic Cadence',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.9,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Low-Impact Rotational Combat Aerobic Base (5.0 METs) | Params: 4 Sets × 60s Continuous • 30s Rest. Pivot softly on balls of feet throwing long controlled straight punches at steady Zone 2 rhythm without snapping elbows.'
  },
  {
    id: 'cardio_315',
    name: 'Light 7kg Backpack Hallway Slow-to-Brisk Pace Walk Waves',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Graded Pandolf Aerobic Reserve Priming (5.9 METs) | Params: 3 Sets × (60s Slow / 60s Brisk × 2) • 60s Rest. Carry snug 7kg pack modulating stride frequency smoothly between Zone 1 and upper Zone 2.'
  },
  {
    id: 'cardio_316',
    name: 'Supine Bridge-to-Alternating-March + Arm-Sweep Aerobic Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Posterior-Anterior Multi-Limb Floor Cardio (4.9 METs) | Params: 3 Sets × 60s Continuous • 40s Rest. Hold stable hip bridge while driving opposite knee upward and sweeping straight arms smoothly overhead to floor.'
  },
  {
    id: 'cardio_317',
    name: 'Machine Jacobs-Ladder-Proxy Slow Upright-Stair Step Base',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.5,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Low-G Whole-Body Climbing Capillary Base (5.6 METs) | Params: 3 Sets × 3 Min Steady @ Low Angle • 60s Rest. Ascend Jacobs Ladder or angled stepmill with rhythmic opposite arm-leg reach staying comfortably conversational.'
  },
  {
    id: 'cardio_318',
    name: 'Machine Air-Bike Guiraud 15s/15s Passive-Rest Base Spin',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.2,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Guiraud Low-RPE Short-Bout Cardiac Conditioning (5.4 METs) | Params: 12 Rounds × 15s Brisk Spin (@ 55 RPM) / 15s Complete Rest. Use passive pauses to maintain clean cardiac output without lactate buildup.'
  },
  {
    id: 'cardio_319',
    name: 'Machine Treadmill Foster Talk-Test VT1 5% Incline Walk',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.4,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: VT1-Locked Grade-Walk Mitochondrial Base (5.8 METs) | Params: 18 Min Continuous @ 5% Grade, ~5.0 km/h. Dial speed precisely where comfortable full sentences remain clear while heart rate holds Zone 2.'
  },
  {
    id: 'cardio_320',
    name: 'Cable Half-Kneeling Alternating Straight-Arm Ski Rhythm',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.8,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Core-Stabilized Upper Aerobic Conditioning (4.7 METs) | Params: 3 Sets × 60s Steady • 45s Rest. Kneel upright facing dual high cable handles; sweep straight arms smoothly past hips at 45-rep/min conversational pace.'
  },
  {
    id: 'cardio_321',
    name: 'EZ-Bar Light-Load High-Rep Upright-Row-to-Calf-Raise Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.6,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Upper-Lower Coordinated Oxidative Priming (5.6 METs) | Params: 3 Sets × 50s Unbroken • 60s Rest. Lift light EZ-bar smoothly toward lower chest while rising briskly onto toes in continuous unbroken aerobic tempo.'
  },
  {
    id: 'cardio_322',
    name: 'Barbell Empty-Bar Alternating Reverse-Lunge-to-Press Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Whole-Body Unloaded Barbell Aerobic Conditioning (6.0 METs) | Params: 3 Sets × 45s Smooth Tempo • 60s Rest. Step softly back into shallow lunge holding empty 20kg bar at chest, step tall, and press smoothly overhead.'
  },
  // =========================================================================
  // INTERMEDIATE TIER (38 Exercises: 26 Home, 12 Gym) | Score: 6.1 - 8.0
  // Metcalfe REHIT 2x20s SIT, Laursen-Jenkins fractional T_max, Buchheit
  // 30-15 IFT pacing, Stoggl-Sperlich polarized/pyramidal, & battle waves.
  // =========================================================================
  {
    id: 'cardio_323',
    name: 'Metcalfe REHIT 2x20s Maximal Home High-Knee-Burpee Protocol',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Metcalfe-Gillen Rapid Glycogen Depletion & VO2peak (11.5 METs) | Params: 2 Min Warm-Up Jog + 2 Rounds × 20s All-Out Burpee-Knees (2 Min Easy March Between) + 3 Min Cool-Down. Deliver potent cardiometabolic adaptation in 10 minutes.'
  },
  {
    id: 'cardio_324',
    name: 'Buchheit 30-15 IFT Progressive Corridor Shuttle Protocol',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Buchheit V_IFT Aerobic-Anaerobic Change-of-Direction Reserve (10.8 METs) | Params: 8 Rounds × 30s Progressive 15-20m Shuttles / 15s Passive Walk-Stand. Escalate shuttle pace smoothly across blocks calibrating turns tightly.'
  },
  {
    id: 'cardio_325',
    name: 'Guiraud 15s/15s Passive-Rest Jump-Squat Threshold Series',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Guiraud High-Power Intermittent Volume Extension (9.6 METs) | Params: 16 Rounds × 15s Brisk Low Jump-Squats / 15s Complete Passive Stand. Leverage passive 15s breaks to sustain crisp movement quality and high cumulative wattage.'
  },
  {
    id: 'cardio_326',
    name: 'Stoggl-Sperlich 80/20 Polarized Stair-Walk-to-Sprint Block',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Polarized TID (80% Easy Zone 1 / 20% Hard Zone 3, 9.2 METs) | Params: 4 Cycles × (2 Min Easy VT1 Hallway Walk + 30s Vigorous Stair Climb). Avoid moderate grey-zone drifting keeping easy truly easy and hard sharply crisp.'
  },
  {
    id: 'cardio_327',
    name: 'Backpack 12kg Continuous Forward-Step-Up-to-Knee-Drive Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Unilateral Loaded Hip-Drive Aerobic Threshold (8.4 METs) | Params: 4 Sets × 2 Min (60s/Leg) • 60s Rest. Wear tight 12kg pack; drive cleanly atop 30cm box pulling trailing knee to hip crease without momentum swing.'
  },
  {
    id: 'cardio_328',
    name: 'Band-Resisted Alternating Battle-Towel Double-Whip Metcon',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Upper-Torso Battle-Rope Proxy (9-12 mmol/L Lactate, 8.2 METs) | Params: 6 Sets × 30s Rapid Alternating Slams • 45s Rest. Loop twin medium bands around anchor; whip fast crisp waves in athletic half-squat stance.'
  },
  {
    id: 'cardio_329',
    name: 'Speed-Rope Boxer-Shuffle-to-Double-Under Alternating Threshold',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Compendium High-MET Skipping Polarized Conditioning (12.0 METs) | Params: 6 Sets × 90s (6 Boxer Shuffles + 2 Double-Unders Nonstop) • 45s Rest. Transition smoothly between light bounces and rapid double wrist snaps.'
  },
  {
    id: 'cardio_330',
    name: 'Laursen-Jenkins 60% T_max Burpee-High-Knee Threshold Bouts',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Laursen-Jenkins Fractional T_max VO2max Accumulation (10.2 METs) | Params: 5 Rounds × 90s Sustained Hard Pace • 90s Easy March. Maintain precise vVO2max effort for ~60% of maximal exhaustive duration per bout.'
  },
  {
    id: 'cardio_331',
    name: 'Backpack 14kg Continuous Corridor Duck-Walk-to-Fast-March',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Isometric-Dynamic Quad Oxidative Stress Conditioning (8.5 METs) | Params: 4 Sets × 60s (20s Low Duck Stride / 40s Brisk Upright March) • 60s Rest. Keep 14kg pack tight against torso forcing quad lactate clearance.'
  },
  {
    id: 'cardio_332',
    name: 'Shadow-Muay-Thai Teep-Knee-Elbow Continuous 2-Minute Rounds',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Whole-Body Combat Rhythm & Aerobic Reserve (8.0 METs) | Params: 5 Rounds × 2 Min Nonstop • 45s Rest. Alternate crisp lead push-kicks, driving switch-knees, and slashing elbows staying balanced on balls of feet.'
  },
  {
    id: 'cardio_333',
    name: 'Band-Anchored High-Speed Diagonal Anti-Rotation Chop Cardio',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.7,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Oblique-Core Rotational Glycolytic Stamina (7.6 METs) | Params: 4 Sets × 45s/Side Rapid Chops • 40s Rest. Anchor medium band high; slice arms crisply across hip line keeping knees bent and breathing synchronized.'
  },
  {
    id: 'cardio_334',
    name: 'Continuous Broad-Jump-to-Lateral-Bear-Crawl Corridor Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Multi-Planar Quadrupedal-Elastic Conditioning (8.8 METs) | Params: 5 Sets × 50s Continuous • 45s Rest. Spring smoothly 1.5m forward landing quietly, drop cleanly to bear crawl hovering shins 3cm, and crawl 3m laterally.'
  },
  {
    id: 'cardio_335',
    name: 'Backpack 10kg 30-Second Alternating Step-Down-Lunge Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Eccentric-Concentric Oxidative Endurance (8.0 METs) | Params: 4 Sets × 90s Continuous • 50s Rest. Stand atop 25cm box wearing 10kg pack; alternate slow controlled lateral step-downs and crisp backward lunges.'
  },
  {
    id: 'cardio_336',
    name: 'Rapid Plyometric Alternating Split-Squat-Touch Conditioning',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Lower-Limb Reactive Glycolytic Endurance (8.6 METs) | Params: 6 Sets × 40s Continuous • 40s Rest. Drop crisply into split stance touching floor lightly with opposite fingertips and spring cleanly switching feet mid-air.'
  },
  {
    id: 'cardio_337',
    name: 'Band-Resisted Fast Squat-to-High-Pull Metabolic Conditioning',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Sumo High-Pull Whole-Body Aerobic Turnover (8.0 METs) | Params: 5 Sets × 50s Unbroken • 45s Rest. Stand wide on medium-heavy band; drop cleanly into deep squat and snap upright pulling handles briskly to chin height.'
  },
  {
    id: 'cardio_338',
    name: 'Continuous Plank-to-Side-Plank-Reach Aerobic Core Circuit',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Trunk-Shoulder Continuous Metabolic Conditioning (7.2 METs) | Params: 4 Sets × 60s Unbroken • 40s Rest. Hold rigid high plank; rotate cleanly into crisp side plank reaching top arm skyward alternating sides at steady tempo.'
  },
  {
    id: 'cardio_339',
    name: 'Backpack 16kg Continuous Corridor Squat-Walk-to-Calf-Raise',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Heavy-Loaded Lower-Extremity Capillary Conditioning (8.2 METs) | Params: 4 Sets × 75s Continuous • 60s Rest. Wear snug 16kg pack; perform 3 deep walking squats directly into 3 crisp standing calf raises nonstop.'
  },
  {
    id: 'cardio_340',
    name: 'Speed-Rope Cross-Over + High-Knee 15s/15s Guiraud Interval',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Guiraud Passive-Rest Calf-Cardio Volume Accumulation (11.2 METs) | Params: 14 Rounds × 15s Max Rope Sprint / 15s Passive Stand. Recover cleanly in stillness for 15s enabling razor-sharp high-RPM wrist speed every bout.'
  },
  {
    id: 'cardio_341',
    name: 'Band-Anchored Rapid Standing Chest-Punch + Shuffle Ladder',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.6,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Coordinated Upper-Push & Agility Cardio Rhythm (7.6 METs) | Params: 5 Sets × 45s Continuous • 35s Rest. Loop band behind upper back; alternate 4 rapid fast-feet shuffles with 4 explosive straight punches nonstop.'
  },
  {
    id: 'cardio_342',
    name: 'Continuous Lateral Crab-Reach-to-Sit-Thru Aerobic Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Shoulder-Hip Rotational Aerobic Conditioning (7.4 METs) | Params: 4 Sets × 60s Unbroken • 40s Rest. Alternate seamless rotational sit-thrus from crab to beast hover keeping continuous cadence and calm rhythmic breathing.'
  },
  {
    id: 'cardio_343',
    name: 'Backpack 12kg Alternating Reverse-Lunge-to-High-Knee-Hop',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Unilateral Elastic Aerobic Conditioning (8.8 METs) | Params: 4 Sets × 45s/Side Continuous • 60s Rest. Wear tight 12kg pack; step deep back into lunge and drive knee sharply upward into small single-leg hop.'
  },
  {
    id: 'cardio_344',
    name: 'Continuous In-and-Out Squat-Jump-to-Floor-Tap Metcon',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rapid Adductor-Quad Glycolytic Conditioning (8.4 METs) | Params: 5 Sets × 45s Unbroken • 40s Rest. Hop feet narrow together standing tall, hop wide sinking cleanly to touch floor between heels, and cycle rhythmically.'
  },
  {
    id: 'cardio_345',
    name: 'Band-Resisted Standing Alternating Row-to-Sprawl Conditioning',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Horizontal Pull & Metabolic Switching Stamina (8.4 METs) | Params: 5 Sets × 45s Work • 45s Rest. Anchor medium band low; rip 4 brisk standing alternating rows then drop cleanly into quick sprawl repeating unbroken.'
  },
  {
    id: 'cardio_346',
    name: 'Continuous Stairwell Sprint-Up & Slow Nasal Walk-Down Set',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Stoggl-Sperlich High-Low Polarization on Household Stairs (9.8 METs) | Params: 8 Rounds × 20s Crisp Stair Ascent / 40s Nasal Descent. Drive briskly up steps then immediately seal lips descending calmly to train recovery.'
  },
  {
    id: 'cardio_347',
    name: 'Backpack 14kg 20m Corridor Shuttle + 5 Burpees EMOM',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Weighted Intermittent Shuttle & Whole-Body Turnaround (9.4 METs) | Params: 8 Min EMOM × (20m Brisk 14kg Shuttle + 5 Clean Burpees). Finish within 40s leaving structured 20s passive recovery every minute.'
  },
  {
    id: 'cardio_348',
    name: 'Continuous Pogo-Hop-to-Broad-Jump Corridor Rhythm Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Achilles-Elasticity & Horizontal Cardio Stamina (8.2 METs) | Params: 5 Sets × 50s Unbroken • 40s Rest. Perform 4 stiff-ankle vertical pogo hops straight into 1 smooth forward broad jump repeating cleanly across room.'
  },
  {
    id: 'cardio_349',
    name: 'Machine Concept2 BikeErg Gillen 3x20s REHIT Sprint Protocol',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Gillen 2014/2016 Citrate Synthase & 19% VO2peak Gain (13.5 METs) | Params: 2 Min Warm-Up + 3 Rounds × 20s All-Out Sprint (2 Min Easy Recovery Spin Between) + 3 Min Cool-Down. Achieve endurance-comparable mitochondrial boost in 10 min.'
  },
  {
    id: 'cardio_350',
    name: 'Machine Jacobs Ladder Steady-Threshold Continuous Climb',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Low-Impact Whole-Body Laddermill Aerobic Threshold (10.5 METs) | Params: 3 Sets × 4 Min @ 70-85 ft/min • 90s Rest. Climb smoothly maintaining steady waist-belt pace synchronizing opposite arm-leg rung reaches.'
  },
  {
    id: 'cardio_351',
    name: 'Machine RowErg Guiraud 15s/15s Passive-Rest High-Power Repeats',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Guiraud High-Stroke Output with Minimal Fatigue Accumulation (11.2 METs) | Params: 16 Rounds × 15s Hard Pull (@ 2K-5s Split) / 15s Hands-Off Passive Sit. Sustain clean technical catch across all 16 bouts.'
  },
  {
    id: 'cardio_352',
    name: 'Machine SkiErg Stoggl-Sperlich Polarized Pace-Change Cruise',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Polarized Upper-Torso Lactate Clearance & VO2 (9.8 METs) | Params: 4 Cycles × (2 Min Easy VT1 Pull @ 30 SPM + 40s Hard Pull @ 46 SPM). Keep easy segments strictly aerobic before snapping crisp threshold surges.'
  },
  {
    id: 'cardio_353',
    name: 'Machine Assault Bike Buchheit 30-15 IFT Escalating Ramp',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 8.0,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: 30-15 Intermittent Power Ramp Calibration (12.2 METs) | Params: 10 Rounds × 30s Progressive Wattage (+15W/Round) / 15s Complete Stop. Dial exact intermittent power threshold safely without knee impact.'
  },
  {
    id: 'cardio_354',
    name: 'Machine Battle-Rope-Proxy High-Speed Alternating Waves (Cable/Machine)',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: ACE-Validated Battle Wave Metabolic Conditioning (7.8 METs, 10 mmol/L Lactate) | Params: 6 Sets × 30s Rapid Alternating Waves • 45s Rest. Hold low athletic stance ripping rapid symmetric arm pumps against moderate stack.'
  },
  {
    id: 'cardio_355',
    name: 'Barbell Light-Load Concentric Sled-Push-Proxy Landmine Drive',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Minimal-EIMD Concentric Cardiovascular Conditioning (9.4 METs) | Params: 5 Sets × 45s Rapid Landmine Marching Drive • 60s Rest. Brace chest firmly behind padded landmine barbell driving alternating high knees explosively forward.'
  },
  {
    id: 'cardio_356',
    name: 'Machine Curved NMT Laursen-Jenkins 60% T_max Threshold Bouts',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Optimal 60% T_max Self-Propelled VO2max Accumulation (12.4 METs) | Params: 5 Rounds × 90s Crisp Belt Run • 90s Active Walk. Maintain constant target speed around vVO2max across all five non-motorized efforts.'
  },
  {
    id: 'cardio_357',
    name: 'Machine VersaClimber Alternating Short-Stroke 40-Second Sprints',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: High-Frequency Upper-Lower Cardiovascular Drive (11.6 METs) | Params: 6 Sets × 40s Fast Short-Stroke (@ 150-170 SPM) • 50s Rest. Pump crisp 20cm vertical strokes rapidly elevating minute ventilation.'
  },
  {
    id: 'cardio_358',
    name: 'EZ-Bar Continuous High-Pull-to-Split-Jump Metabolic Circuit',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Multi-Joint Glycolytic Switching Conditioning (8.8 METs) | Params: 5 Sets × 45s Unbroken • 55s Rest. Cycle 5 crisp moderate EZ-bar high pulls directly into 6 unweighted alternating split jumps nonstop.'
  },
  {
    id: 'cardio_359',
    name: 'Cable Tall-Standing Alternating Chest-Fly-Punch Cardio Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.7,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Upper-Torso Combat Endurance Pacing (7.5 METs) | Params: 5 Sets × 50s Rapid Alternating Punches • 40s Rest. Stand staggered facing away from dual mid pulleys; fire crisp continuous hooks and crosses.'
  },
  {
    id: 'cardio_360',
    name: 'Machine Treadmill 10% Incline Pyramidal TID 1-2-3-2-1 Cruise',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Pyramidal Training Intensity Distribution Grade Climb (9.8 METs) | Params: 1-2-3-2-1 Min Hard Climb (@ 10% Grade) • 1:1 Flat Walk. Hold rock-solid gait economy without grabbing handrails.'
  },
  // =========================================================================
  // ADVANCED TIER (25 Exercises: 17 Home, 8 Gym) | Score: 8.1 - 9.2
  // Supramaximal REHIT, Jacobs Ladder all-out VO2, Battle-Wave high lactate,
  // Buchheit 30-15 max V_IFT, Laursen 8x60% T_max, & heavy ruck conditioning.
  // =========================================================================
  {
    id: 'cardio_361',
    name: 'Gillen-Style 4x20s All-Out REHIT Burpee-Tuck Supramaximal SIT',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Peak Citrate Synthase, COX4 & Acute VO2peak Surge (13.8 METs) | Params: 4 Rounds × 20s All-Out Tuck-Jump Burpees • 2 Min Active Step Recovery. Attack maximal explosive cadence every 20s driving severe peripheral O2 extraction.'
  },
  {
    id: 'cardio_362',
    name: 'Buchheit 30-15 IFT Supramaximal V_IFT 20m Shuttle Protocol',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Maximal V_IFT Shuttle Deceleration & VO2max Strain (13.6 METs) | Params: 12 Rounds × 30s @ 95-100% V_IFT Shuttles / 15s Passive Stand. Sprint aggressively between 20m lines planting low at turnarounds and reaccelerating hard.'
  },
  {
    id: 'cardio_363',
    name: 'Laursen-Jenkins 8x60% T_max Maximal High-Knee-Sprawl VO2max',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Laursen-Jenkins Maximal VO2max Plateau Optimization (12.8 METs) | Params: 8 Rounds × 90s High-Density (12 Sprints + 2 Sprawls Cycle) • 90s Active Walk. Maintain maximal aerobic velocity threshold across all eight bouts.'
  },
  {
    id: 'cardio_364',
    name: 'Backpack 22kg Stoggl-Sperlich Polarized Max-Incline Stair Assault',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Heavy Pandolf Polarized Peak Stroke Volume (12.0 METs) | Params: 5 Rounds × 2 Min All-Out 22kg Stair Ascent • 2 Min Easy VT1 Flat Walk. Contrast explosive loaded vertical drive with calm VT1 recovery.'
  },
  {
    id: 'cardio_365',
    name: 'Guiraud 15s/15s Passive-Rest Chest-to-Floor Clap-Burpee Series',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Extreme Glycolytic Power via Short Passive Recovery (12.4 METs) | Params: 20 Rounds × 15s Max Clap-Burpees / 15s Complete Passive Stand. Hold relentless rep speed across all 20 rounds without pace decay.'
  },
  {
    id: 'cardio_366',
    name: 'Heavy Band Resisted Double-Arm Slam Battle-Wave 30s/30s',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: High Blood Lactate (12+ mmol/L) Upper-Core Conditioning (11.0 METs) | Params: 8 Rounds × 30s Violent Double-Arm Band Slams • 30s Rest. Rip twin thick bands downward explosively from athletic squat stance nonstop.'
  },
  {
    id: 'cardio_367',
    name: 'Backpack 20kg Continuous Alternating Jump-Lunge-to-Burpee Chain',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Whole-Body Anaerobic-Aerobic Crossover (12.2 METs) | Params: 5 Sets × 50s Unbroken • 70s Rest. Wear snug 20kg pack; chain 4 weighted split jump lunges directly into 2 weighted burpees nonstop.'
  },
  {
    id: 'cardio_368',
    name: 'Single-Leg Bound-to-360-Turn-Sprawl Supramaximal Corridor Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Unilateral Elastic & Vestibular Anaerobic Stress (11.6 METs) | Params: 5 Sets × 40s Work • 65s Rest. Bound explosively 4 unilateral hops, execute crisp 180-360° hop turn, drop into fast sprawl, and surge back.'
  },
  {
    id: 'cardio_369',
    name: 'Doorframe Bar Explosive L-Sit-Pull-Up + Fast-Burpee 8-Min EMOM',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Rigid Core-Upper Pull & Systemic Cardiovascular Peak (11.8 METs) | Params: 8 Min EMOM × (4 Strict L-Sit Pull-Ups + 6 Fast Burpees). Transition zero-rest from hanging L-compression to floor burpees.'
  },
  {
    id: 'cardio_370',
    name: 'Backpack 24kg Heavy Box-Step-Up-to-Thruster-Press AMRAP',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Extreme Axial Vertical Displacement & Upper-Drive VO2 (11.5 METs) | Params: 4 Sets × 2 Min Unbroken • 90s Rest. Hold heavy 24kg pack securely at chest; step atop 40cm box pressing pack overhead every stand.'
  },
  {
    id: 'cardio_371',
    name: 'Heavy Band Resisted 10m Crawl-Sprint-to-Lateral-Bound Shuttle',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Quadrupedal Elastic Drag & Multi-Planar Power Endurance (10.8 METs) | Params: 5 Sets × 40s Work • 60s Rest. Crawl violently forward 5m against anchored waist band, snap upright, and execute 2 maximal lateral bounds back.'
  },
  {
    id: 'cardio_372',
    name: 'Speed-Rope Triple-Under 15s/15s Guiraud All-Out Threshold',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Supramaximal Elastic Skipping VO2peak Accumulation (13.4 METs) | Params: 14 Rounds × 15s Max Double/Triple-Unders / 15s Passive Stand. Explode vertically with minimal ground contact time across all 14 bouts.'
  },
  {
    id: 'cardio_373',
    name: 'Backpack 18kg Foster VT2 Respiratory Compensation Stair Climb',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Second Ventilatory Threshold (VT2 / RCP) Loaded Ascent (11.4 METs) | Params: 4 Sets × 3 Min @ Steep VT2 Threshold • 90s Easy Descent. Hold climb speed right at respiratory compensation inflection point under 18kg pack.'
  },
  {
    id: 'cardio_374',
    name: 'Continuous Archer-Push-Up-to-Split-Switch-Jump Tabata Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Unilateral Upper-Lower Glycolytic Debt (11.2 METs) | Params: 8 Rounds × 20s All-Out / 10s Rigid Plank. Alternate deep wide archer push-ups directly into fast split switch lunge jumps.'
  },
  {
    id: 'cardio_375',
    name: 'Heavy Band Resisted Overhead-Sprint-March-to-Sprawl EMOM',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.2,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Shoulder-Locked Axial Stabilization Under Cardiac Strain (10.6 METs) | Params: 6 Min EMOM × (20s Overhead-Band Rapid March + 4 Sprawls). Lock stiff elbows overhead against heavy tension while pumping knees fast.'
  },
  {
    id: 'cardio_376',
    name: 'Backpack 22kg Alternating Pistol-Step-Down + Burpee Metcon',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Unilateral Eccentric Control & Extreme Metabolic Strain (11.8 METs) | Params: 4 Sets × 90s Continuous • 90s Rest. Wear tight 22kg pack atop 35cm box; lower single-leg heel tap cleanly, stand, and perform chest-to-floor burpee.'
  },
  {
    id: 'cardio_377',
    name: 'Continuous Plyo-Diamond-Push-Up-to-Tuck-Jump Aerobic Torture',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps-Chest Mechanical Disadvantage & Oxygen Debt (12.6 METs) | Params: 5 Sets × 40s Max Crisp Cycles • 60s Rest. Pop hands clear of mat from narrow diamond push-up then snap knees straight to chest mid-air.'
  },
  {
    id: 'cardio_378',
    name: 'Machine Jacobs Ladder Maximal 4-Minute VO2peak Ascent Protocol',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.2,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Whole-Body Laddermill Peak Oxygen Consumption (15.5 METs) | Params: 4 Rounds × 4 Min @ 110-130+ ft/min • 2.5 Min Rest. Climb relentlessly upright reaching cleanly overhead keeping waist harness taut.'
  },
  {
    id: 'cardio_379',
    name: 'Machine Assault Bike Gillen 4x20s All-Out REHIT Mitochondrial SIT',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.2,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Peak Citrate Synthase, GLUT4 & 20+ METs Supramaximal Power | Params: 4 Rounds × 20s All-Out Sprint (>95 RPM) • 2 Min Gentle Pedal. Unleash maximal combined push-pull wattage from 5s rolling build.'
  },
  {
    id: 'cardio_380',
    name: 'Machine RowErg Laursen-Jenkins 8x60% T_max Maximal VO2max',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Laursen-Jenkins 60% T_max Central Cardiac Output Plateau (14.0 METs) | Params: 8 Rounds × 90s @ 2K Pace • 90s Easy Paddle. Sustain uniform split time and crisp 28-30 SPM stroke mechanics.'
  },
  {
    id: 'cardio_381',
    name: 'Machine Curved NMT Buchheit 30-15 IFT Supramaximal Ramp',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Maximal V_IFT Self-Propelled Belt Conditioning (15.8 METs) | Params: 12 Rounds × 30s Maximal Slatted-Belt Run / 15s Side-Rail Stand. Claw belt briskly at upper ASR velocity with upright running mechanics.'
  },
  {
    id: 'cardio_382',
    name: 'Cable Heavy Double-Arm Battle-Wave Tabata + Sprawl Metcon',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: ACE-Calibrated 12+ mmol/L Glycolytic Acidosis Buffer (11.8 METs) | Params: 8 Rounds × 20s All-Out Cable Slams-to-Sprawl / 10s Rest. Rip 8 violent double-arm slams directly into 1 crisp floor sprawl nonstop.'
  },
  {
    id: 'cardio_383',
    name: 'Barbell Heavy Concentric Landmine Sprint-March + Clean Thruster',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: High-Lactate Low-EIMD Concentric Conditioning (12.4 METs) | Params: 5 Rounds × 45s Continuous • 75s Rest. Drive 20s violent landmine sled-proxy march directly into 6 crisp heavy barbell thrusters.'
  },
  {
    id: 'cardio_384',
    name: 'Machine SkiErg Guiraud 15s/15s Passive-Rest Supramaximal Pulls',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: High-Wattage Upper-Body Intermittent Volume Extension (13.2 METs) | Params: 20 Rounds × 15s All-Out (>54 SPM, Damper 7) / 15s Passive Hang. Keep handles snapping aggressively downward every single rep.'
  },
  {
    id: 'cardio_385',
    name: 'EZ-Bar Heavy High-Density Hang-Clean-to-Box-Jump Metcon',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Explosive Upper-Lower Oxidative Power Switching (11.6 METs) | Params: 5 Rounds × (8 Heavy EZ-Bar Hang-Clean Thrusters + 8 Explosive Box Jumps) • 75s Rest. Maintain crisp vertical triple extension under fatigue.'
  },
  // =========================================================================
  // ELITE TIER (15 Exercises: 11 Home, 4 Gym) | Score: 9.3 - 10.0
  // Mandated Strict 1.5 Protocol exclusively on Elite tier, hyper-advanced
  // levers, Gillen REHIT / Buchheit 30-15 / Jacobs Ladder, & heavy loads.
  // =========================================================================
  {
    id: 'cardio_386',
    name: 'Hyper-Advanced Weighted Handstand-Hold-to-Tuck-Burpee Tabata 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Extreme Inverted Hemodynamic Shift & Static-Active Cardio (14.8 METs) | Params: 8 Rounds × 20s All-Out / 10s Static Hold. Strict 1.5 Protocol wearing 14kg ballast vest: hold 4s freestanding/wall-tap handstand, descend full HSPU + half-range mid-arm hover pulse, snap out into weighted tuck burpee.'
  },
  {
    id: 'cardio_387',
    name: 'Weighted 26kg Buchheit 30-15 IFT Shuttle + Split-Jump Complex 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Peak V_IFT Intermittent Conditioning Under 26kg Ballast (14.4 METs) | Params: 10 Rounds × 30s Shuttle-Jump Complex / 15s Passive Brace. Strict 1.5 Protocol wearing 26kg pack: sprint 20m shuttle into deep weighted split jump + mandatory half-range isometric bounce pulse every turnaround.'
  },
  {
    id: 'cardio_388',
    name: 'Hyper-Advanced Heavy-Vest Straddle-Planche-to-Sprawl Flow 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Ultimate Anterior-Lever Mechanical Disadvantage Cardio (15.5 METs) | Params: 5 Rounds × 45s Max Flow • 150s Rest. Strict 1.5 Protocol wearing 12kg ballast vest on low parallettes: hold 4s straddle/tucked planche + half-range press pulse, snap straight back into weighted floor sprawl jump.'
  },
  {
    id: 'cardio_389',
    name: 'Weighted 28kg Gillen REHIT 4x20s Stair-Sprint-Lunge Protocol 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Peak Supramaximal Citrate Synthase & Axial Stamina (14.6 METs) | Params: 4 Rounds × 20s All-Out 28kg Climb • 2 Min Active Walk. Strict 1.5 Protocol wearing 28kg ballast pack: sprint double flights landing deep in weighted lunge + mandatory half-range isometric pulse each top platform.'
  },
  {
    id: 'cardio_390',
    name: 'Hyper-Advanced Heavy-Vest One-Arm-Chin-Pull-to-Burpee Flow 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Extreme Unilateral Pull Lever & Whole-Body Acidosis (14.4 METs) | Params: 5 Rounds × 50s Continuous • 150s Rest. Strict 1.5 Protocol wearing 14kg vest: execute assisted one-arm/archer pull-up + mandatory half-range lockoff pulse per arm, drop smoothly, and rip weighted burpee.'
  },
  {
    id: 'cardio_391',
    name: 'Weighted 24kg Guiraud 15s/15s Box-Jump-to-Pistol-Squat SIT 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Extreme Unilateral Power Extension via Passive Recovery (14.0 METs) | Params: 14 Rounds × 15s Max Work / 15s Passive Stand. Strict 1.5 Protocol wearing 24kg pack: bound atop 40cm box landing on single leg, descend into pistol squat + half-range bounce pulse, and stand tall.'
  },
  {
    id: 'cardio_392',
    name: 'Heavy-Band Resisted Dragon-Press-to-Sprint-Shuttle Metcon 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Extreme Anterior-Core Lever & Elastic Sprint Conditioning (13.8 METs) | Params: 5 Sets × 45s All-Out • 140s Rest. Strict 1.5 Protocol under heavy anchor band: execute dragon-flag lever drop + half-range lift pulse, snap to feet, and sprint 10m against full band tension.'
  },
  {
    id: 'cardio_393',
    name: 'Hyper-Advanced Heavy-Vest Ring-Muscle-Up-to-Sled-Sprint-Proxy 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Peak Ring Stability & Whole-Body Glycolytic Debt (15.0 METs) | Params: 5 Rounds × 50s Continuous • 150s Rest. Strict 1.5 Protocol wearing 14kg ballast vest: pull strict ring muscle-up, sink into deep dip + half-range bottom bounce pulse, lock out, and sprint 30 high-knees.'
  },
  {
    id: 'cardio_394',
    name: 'Weighted 30kg Laursen-Jenkins 60% T_max Squat-Jump Climb 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Prolonged >93% VO2max Plateau Under 30kg Ballast (14.5 METs) | Params: 6 Rounds × 75s Hard Work • 90s Easy Walk. Strict 1.5 Protocol wearing 30kg tight pack: execute deep weighted squat jump adding mandatory half-squat isometric hold pulse between double-stair climbs.'
  },
  {
    id: 'cardio_395',
    name: 'Hyper-Advanced Heavy-Vest Front-Lever-Row-to-Clap-Burpee 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Extreme Horizontal-Pull Lever & Explosive Metcon (14.6 METs) | Params: 5 Rounds × 45s Max Flow • 150s Rest. Strict 1.5 Protocol wearing 14kg vest: row tucked/straddle front-lever to bar + mandatory half-range isometric hold pulse, drop crisply, and rip clap-push-up burpee.'
  },
  {
    id: 'cardio_396',
    name: 'Weighted 25kg Speed-Rope Double-Under + Shrimp-Squat Complex 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Peak Calf Elastic VO2 & Single-Leg Mechanical Disadvantage (14.2 METs) | Params: 6 Sets × 45s Continuous • 135s Rest. Strict 1.5 Protocol wearing 25kg vest/pack: whip 15 weighted double-unders straight into weighted shrimp squat + half-range isometric pulse.'
  },
  {
    id: 'cardio_397',
    name: 'Machine Jacobs Ladder Max-VO2 + Heavy Chain-Squat-Thruster 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Ultimate Laddermill Oxygen Consumption & Chain Thruster Debt (18.0 METs) | Params: 5 Rounds × 50s Complex • 145s Rest. Strict 1.5 Protocol: sprint 25s on Jacobs Ladder (>140 ft/min) then execute heavy chain thrusters adding mandatory half-squat bounce pulse every rep.'
  },
  {
    id: 'cardio_398',
    name: 'Machine Assault Bike Gillen REHIT + Heavy Chain Clean-Squat 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Peak 22+ METs Supramaximal Power & Mitochondrial Biogenesis | Params: 4 Rounds × 45s All-Out Complex • 150s Rest. Strict 1.5 Protocol: sprint 20s all-out Assault Bike (>95 RPM) immediately into heavy chain barbell hang cleans with mandatory half-front-squat catch pulse.'
  },
  {
    id: 'cardio_399',
    name: 'Barbell Heavy Chain-Loaded Landmine Drive + RowErg Wingate 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Peak Concentric Sled-Proxy Acidosis & RowErg Lactate Clear (15.8 METs) | Params: 5 Rounds × 50s Continuous • 140s Rest. Strict 1.5 Protocol: execute heavy chain barbell front-squat + half-range isometric pulse directly into 25s all-out RowErg sprint.'
  },
  {
    id: 'cardio_400',
    name: 'Cable Heavy Chain-Resisted Battle-Slam + SkiErg Tabata Complex 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Peak 15+ mmol/L Upper-Core Lactate & SkiErg VO2peak (15.0 METs) | Params: 5 Rounds × 50s Continuous • 140s Rest. Strict 1.5 Protocol on heavy dual cable stack: whip double-arm overhead slams adding mandatory half-range mid-pull isometric pulse, then sprint SkiErg.'
  },
  // =========================================================================
  // BATCH 5: CARDIO DOMAIN EXPANSION (cardio_401 - cardio_500)
  // Grounded in San Millan Zone 2/MCT1, Bakken/Ingebrigtsen Norwegian Threshold,
  // Seiler 4x8m Intervals, Midgley T@VO2max, Holmer Fartlek, Coggan Over-Under,
  // Fox-Mathews 1:1/1:2, Minetti Extreme Slopes, Looney LCDA, Harvard/Queens Step,
  // Astrand-Rhyming, Leger 20m, Cooper 12-Min, & Bruce Graded Stage Research.
  // =========================================================================
  // =========================================================================
  // BEGINNER TIER (22 Exercises: 16 Home, 6 Gym) | Score: 4.0 - 6.0
  // =========================================================================
  {
    id: 'cardio_401',
    name: 'San Millan Zone 2 Nasal Corridor Fat-Oxidation Walk',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.4,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: San Millan MCT1 Lactate Clearance (<2.0 mmol/L) & Fat Oxidation (4.3 METs) | Params: 3 Sets × 6 Min Steady Stride • 60s Easy Pause. Maintain unbroken nose-only cadence at calm conversational effort across flat hallway.'
  },
  {
    id: 'cardio_402',
    name: 'Queens College Low-Riser 88-BPM Aerobic Step Drill',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Submaximal Cardiac Output & Step Cadence Calibration (5.2 METs) | Params: 3 Sets × 3 Min @ 88 BPM • 90s Rest. Step up-up-down-down smoothly onto sturdy 20cm household platform keeping knee tracking clean.'
  },
  {
    id: 'cardio_403',
    name: 'Chair-Seated Alternating Punch-and-Knee-Tap Aerobic Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Zero-Impact Joint-Spared Micro-Circulation & Upper-Lower Rhythm (4.0 METs) | Params: 4 Sets × 75s Continuous • 30s Rest. Sit upright tall without backrest; coordinate crisp alternating straight punches with opposite knee lifts.'
  },
  {
    id: 'cardio_404',
    name: 'Wall-Supported Slow Sprinter Knee-Drive Rhythm Walk',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Hip Flexor Stamina & Ankle Dorsiflexion Base Conditioning (4.6 METs) | Params: 4 Sets × 60s Controlled March • 45s Rest. Lean palms firmly at chest height against solid wall driving knees smoothly to hip level with 1s eccentric foot placement.'
  },
  {
    id: 'cardio_405',
    name: 'Light 4kg Backpack Slow-Grade Stairwell Single-Step March',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.3,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Looney LCDA Mild Graded Axial Endurance Base (5.4 METs) | Params: 4 Sets × 2 Min Single-Flight Climb • 60s Descent Recovery. Wear snug 4kg pack ascending one stair per beat without handrail pulling.'
  },
  {
    id: 'cardio_406',
    name: 'Light Band Standing Alternating Straight-Arm Lat-Sweep Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.5,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Upper-Torso Endurance & Scapular Aerobic Rhythm (4.4 METs) | Params: 4 Sets × 60s Alternating Sweeps • 40s Rest. Anchor light band high; pull straight arms alternately past hips breathing evenly.'
  },
  {
    id: 'cardio_407',
    name: 'Modified Countertop No-Push-Up Walk-Out Step-Back',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Foundational Full-Body Transition & Core-Cardio Stability (4.8 METs) | Params: 4 Sets × 50s Steady Reps • 40s Rest. Place hands on sturdy counter, step feet smoothly into inclined plank, step forward, and reach arms overhead.'
  },
  {
    id: 'cardio_408',
    name: 'Light Band Seated Upright Row-to-Overhead-Press Tempo',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Upper-Body Aerobic Capillary Supply & Shoulder Endurance (4.2 METs) | Params: 3 Sets × 75s Continuous • 45s Rest. Anchor light band underfoot seated tall; row cleanly to collarbone then press smoothly overhead in even 2-second beats.'
  },
  {
    id: 'cardio_409',
    name: 'Box-Height Controlled Alternating Side-Step Touch Loop',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Frontal-Plane Glute Medius & Submaximal Aerobic Flow (4.7 METs) | Params: 4 Sets × 75s Unbroken • 45s Rest. Stand beside low 15cm step; step up-over and touch opposite toe cleanly with soft knees.'
  },
  {
    id: 'cardio_410',
    name: 'Shadow-Rope Dual-Arm Wrist Circle & Calf-Raise March',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.4,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Zero-Impact Achilles Venous Pump & Rhythm Coordination (4.3 METs) | Params: 4 Sets × 60s Smooth Rolls • 35s Rest. Spin tight phantom wrist circles while lifting alternating heels sharply off floor without leaving mat.'
  },
  {
    id: 'cardio_411',
    name: 'Light 5kg Backpack Standing Step-Out Squat-Stand Loop',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Lower-Limb Oxidative Stamina & Postural Brace Base (5.5 METs) | Params: 4 Sets × 60s Continuous • 50s Rest. Wear snug 5kg pack; step out laterally into quarter-to-half squat, return centered tall, and alternate sides.'
  },
  {
    id: 'cardio_412',
    name: 'High-Plank Slow Alternating Shoulder-Tap Aerobic Brace',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Trunk Anti-Rotation & Upper-Body Aerobic Support (4.6 METs) | Params: 4 Sets × 45s Controlled Taps • 40s Rest. Hold wide-foot plank over knees or toes tapping opposite shoulder smoothly on 2-second cadence.'
  },
  {
    id: 'cardio_413',
    name: 'Light Band Standing Side-Step Monster-Reach Aerobic Set',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Hip Abductor Endurance & Peripheral Blood Flow Base (4.9 METs) | Params: 4 Sets × 60s Lateral Loops • 45s Rest. Place light mini-band above ankles; step cleanly 4 paces left then 4 right maintaining soft athletic bend.'
  },
  {
    id: 'cardio_414',
    name: 'Standing Alternating Kick-Back & Arm-Swing Aerobic Drill',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.2,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Posterior-Chain Micro-Circulation & Diaphragmatic Pacing (4.1 METs) | Params: 4 Sets × 75s Rhythmic Flow • 30s Rest. Extend one heel smoothly backward squeezing glute while driving opposite arm forward smoothly.'
  },
  {
    id: 'cardio_415',
    name: 'Light 6kg Backpack Slow Stair-Tap & Pivot Aerobic Circuit',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Foundational Vertical Load Carriage Conditioning (5.7 METs) | Params: 4 Sets × 75s Work • 55s Rest. Wear tight 6kg pack; tap alternating forefoot atop bottom household step pivoting hips smoothly.'
  },
  {
    id: 'cardio_416',
    name: 'Supine Alternating Dead-Bug Press-Out Core-Cardio Cycle',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Anterior Core Aerobic Stabilization & Controlled Breathing (4.2 METs) | Params: 4 Sets × 60s Smooth Extensions • 35s Rest. Press low back flat into mat cycling opposite arm and heel extensions on calm exhale.'
  },
  {
    id: 'cardio_417',
    name: 'Machine Astrand-Rhyming 60-RPM Steady-State Base Test Spin',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.4,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Astrand-Rhyming Submaximal Heart-Rate Steady State (5.5 METs) | Params: 2 Sets × 6 Min @ 60 RPM Light-Moderate Load • 2 Min Easy Spin. Keep HR steady in Zone 2 tracking consistent wattage output.'
  },
  {
    id: 'cardio_418',
    name: 'Machine Treadmill Bruce Stage-1 10% Incline Aerobic Walk',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.6,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Clinical Bruce Stage-1 Graded Aerobic Base (4.8–5.6 METs) | Params: 3 Sets × 4 Min @ 1.7–2.2 mph / 10% Incline • 90s Flat Walk. Stride upright without gripping side rails building graded cardiac efficiency.'
  },
  {
    id: 'cardio_419',
    name: 'Machine Concept2 RowErg Low-Drag 20-SPM Technical Cruise',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.8,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Kane Ergometer Low-Drag Technical Economy Base (6.0 METs) | Params: 3 Sets × 5 Min @ Drag 100, 20 SPM • 90s Rest. Drive smoothly through heels before hinged torso lean and crisp handle finish.'
  },
  {
    id: 'cardio_420',
    name: 'Machine Elliptical Arm-Push & Glide Zone 2 Base Loop',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.2,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Zero-Impact Multi-Limb Aerobic Base Conditioning (5.2 METs) | Params: 3 Sets × 6 Min Steady Glide • 60s Easy Coast. Synchronize smooth upper push-pull lever arcs with even pedal cadence.'
  },
  {
    id: 'cardio_421',
    name: 'Cable Half-Kneeling Light Alternating Face-Pull Aerobic Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.8,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Upper-Back Postural Endurance & Peripheral Perfusion (4.7 METs) | Params: 4 Sets × 60s Steady Alternations • 45s Rest. Kneel half-tall with light rope pulley pulling cleanly past ears in crisp rhythmic alternation.'
  },
  {
    id: 'cardio_422',
    name: 'EZ-Bar Empty-Bar High-Rep Curl-to-Good-Morning Cardio Base',
    muscleGroup: 'Cardio',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.1,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Light-Load Compound Aerobic Rhythm & Hinge Economy (5.0 METs) | Params: 4 Sets × 60s Unbroken • 50s Rest. Cycle 4 smooth light curls directly into 4 controlled hip-hinge good mornings nonstop.'
  },
  // =========================================================================
  // INTERMEDIATE TIER (38 Exercises: 26 Home, 12 Gym) | Score: 6.1 - 8.0
  // =========================================================================
  {
    id: 'cardio_423',
    name: 'Harvard Step-Test 30-SPM 5-Minute Platform Conditioning',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Brouha 1943 Physical Fitness Index & Stroke Volume (8.5 METs) | Params: 2 Sets × 5 Min @ 30 Steps/Min on 40-50cm Box • 3 Min Recovery Monitoring. Stand tall locking hips fully on every top step cleanly.'
  },
  {
    id: 'cardio_424',
    name: 'Midgley T@VO2max 60s/30s Home Burpee-Sprint Accumulation',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Midgley Elevated VO2 Kinetics Maintenance (10.5 METs) | Params: 8 Rounds × 60s Continuous Squat-Thrusts & High-Knees / 30s Active Jog. Keep recovery brisk so VO2 re-spikes swiftly each bout.'
  },
  {
    id: 'cardio_425',
    name: 'Bakken Norwegian Sub-Threshold 5x3-Min Stair-Climb Repeats',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Bakken-Ingebrigtsen 2.5-3.5 mmol/L Lactate Control (9.6 METs) | Params: 5 Rounds × 3 Min Controlled Brisk Stair Ascent • 60s Calm Walk-Down. Sustain crisp threshold rhythm just below heavy burn.'
  },
  {
    id: 'cardio_426',
    name: 'Holmer Fartlek 12-Min Alternating Corridor Jog-to-Surge Play',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Gosta Holmer Aerobic-Anaerobic Shuttle Clearing (8.6 METs) | Params: 12 Min Continuous (45s Steady In-Place Jog ↔ 15s Crisp Knee-Sprint Surges). Blend seamless speed transitions without stopping.'
  },
  {
    id: 'cardio_427',
    name: 'Fox-Mathews 1:1 Intensive High-Knee-Sprawl Interval Stack',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Fox-Mathews 1:1 Glycolytic & Lactate Tolerance Ratio (9.4 METs) | Params: 8 Rounds × 45s Crisp Sprawl-to-High-Knees / 45s Active March. Maintain identical output across all eight equal-ratio intervals.'
  },
  {
    id: 'cardio_428',
    name: 'Fox-Mathews 1:2 Extensive Explosive Split-Jump Shuttle',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Fox-Mathews 1:2 ATP-PCr Power-Endurance Replenishment (8.9 METs) | Params: 8 Rounds × 30s Crisp Split-Jump Shuttles / 60s Active Walk. Explode cleanly upright on every bound taking full 60s reset.'
  },
  {
    id: 'cardio_429',
    name: 'Backpack 12kg Minetti Optimal-Climb-Grade Stair Cadence',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Minetti 20-30% Optimal Vertical Ascent Economy (9.2 METs) | Params: 4 Sets × 3 Min Steep Double-Step Ascent • 75s Controlled Descent. Drive cleanly through whole midfoot keeping 12kg pack tight to ribs.'
  },
  {
    id: 'cardio_430',
    name: 'Leger 20m Beep-Test Escalating Stage Conditioning (Home Space)',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Leger +0.5 km/h/Min Progressive MAS Escalation (10.2 METs) | Params: 8 Progressive 1-Min Stages (8.5 to 12.0 km/h Corridor Shuttles). Touch turning marker crisply on beat without overrun.'
  },
  {
    id: 'cardio_431',
    name: 'San Millan Zone 2 14kg Backpack Extended Stair-Step-Up Block',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: San Millan Mitochondrial Density & FatMax Under Load (8.4 METs) | Params: 3 Sets × 5 Min Steady Box-Step-Up • 60s Easy Walk. Keep nasal breathing unbroken under snug 14kg pack throughout.'
  },
  {
    id: 'cardio_432',
    name: 'Band-Resisted Fast Lateral Shuffle-to-Skater-Tap Loop',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Multi-Planar Hip-Drive Stamina & Anaerobic Readiness (8.2 METs) | Params: 5 Sets × 45s Rapid Lateral Work • 45s Rest. Loop medium band around waist anchored sideways; shuffle fast 3 steps into sharp skater reach.'
  },
  {
    id: 'cardio_433',
    name: 'Speed-Rope Continuous 140-RPM Alternate-Step Aerobic Block',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Vigorous Skipping Metabolic Cost (~10.5 METs) | Params: 5 Sets × 90s High-Cadence Skip (@ ~140 RPM) • 45s Rest. Stay low off floor spinning wrists compactly with rhythmic ankle stiffness.'
  },
  {
    id: 'cardio_434',
    name: 'Chest-to-Floor Push-Up + Tuck-Knee Climber 10-Min Alternating Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Upper-Core Oxidative Switching & Trunk Stamina (8.8 METs) | Params: 5 Rounds × 60s (2 Clean Push-Ups + 8 Fast Tuck Climbers Cycle) • 45s Rest. Keep ribs pinned avoiding lumbar sag.'
  },
  {
    id: 'cardio_435',
    name: 'Backpack 15kg Corridor Farmer-Carry-to-Squat-Jump Metcon',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Looney LCDA Axial Load + Lower-Limb Power Stamina (9.0 METs) | Params: 5 Sets × 50s Work • 50s Rest. Stride 20m fast holding 15kg pack, stop cleanly, perform 4 controlled squat jumps, and turn.'
  },
  {
    id: 'cardio_436',
    name: 'Shadow-Boxing 3-Minute Round Slip-Roll-Combo Cardio',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Rotational Trunk Speed & Aerobic Shoulder Stamina (8.3 METs) | Params: 4 Rounds × 3 Min High-Output Boxing Footwork • 60s Active Bounce. Chain 4-punch combinations with crisp defensive slips.'
  },
  {
    id: 'cardio_437',
    name: 'Band-Anchored High-Speed Squat-to-Overhead-Press Tempo',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Vertical Push-Squat Glycolytic Conditioning (8.0 METs) | Params: 5 Sets × 45s Crisp Thrusters • 45s Rest. Stand on medium band at shoulder rack; drop cleanly to parallel and drive straight overhead fast.'
  },
  {
    id: 'cardio_438',
    name: 'Continuous Reverse-Lunge-to-Sprawl-to-Reach Aerobic Ladder',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Unilateral Hip-Extension & Full-Body Metabolic Flow (8.5 METs) | Params: 5 Sets × 50s Unbroken • 40s Rest. Alternate 2 crisp reverse lunges directly into 1 clean sprawl-and-reach smoothly.'
  },
  {
    id: 'cardio_439',
    name: 'Backpack 12kg Continuous Lateral Box-Step-Over Tempo Set',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Lateral Stepping Hip-Abductor Oxidative Endurance (8.7 METs) | Params: 4 Sets × 75s Unbroken Cross-Overs • 45s Rest. Step sideways atop and across sturdy 30cm box under tight 12kg pack.'
  },
  {
    id: 'cardio_440',
    name: 'Band-Resisted Standing Alternating Single-Arm Punch-Sprint',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.6,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Upper-Torso High-Cadence Anaerobic-Aerobic Stamina (7.8 METs) | Params: 5 Sets × 45s Rapid Punches • 40s Rest. Anchor medium band behind shoulders; drive blistering straight crosses syncing brisk in-place foot shuffle.'
  },
  {
    id: 'cardio_441',
    name: 'Alternating Frog-Jump-to-Backward-Bear-Crawl Corridor Set',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Hip-Power Burst & Quadrupedal Shoulder-Core Cardio (8.9 METs) | Params: 5 Sets × 45s Work • 45s Rest. Bound forward 3 low frog hops then crawl briskly backward hovering knees 3cm above mat.'
  },
  {
    id: 'cardio_442',
    name: 'Backpack 16kg Alternating Curtsy-to-Forward-Lunge Conditioning',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Multi-Angle Glute Oxidative Capacity Under Load (8.4 METs) | Params: 4 Sets × 60s Continuous • 50s Rest. Keep chest tall under 16kg pack transitioning directly from diagonal curtsy into crisp forward lunge.'
  },
  {
    id: 'cardio_443',
    name: 'Speed-Rope Double-Bounce-to-Criss-Cross Alternating Intervals',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Neuromuscular Jump Rhythm & Cardiovascular Endurance (9.0 METs) | Params: 6 Sets × 60s Skips • 40s Rest. Alternate 8 brisk single bounces with 4 clean arm criss-crosses smoothly maintaining steady rope arc.'
  },
  {
    id: 'cardio_444',
    name: 'Band-Anchored High-Speed Reverse-Lunge-to-Row Conditioning',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.7,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Posterior-Chain Pull-Hinge Metabolic Flow (7.9 METs) | Params: 5 Sets × 50s Rapid Alternations • 40s Rest. Anchor band at chest height; step back into crisp lunge while rowing handles firmly to ribs.'
  },
  {
    id: 'cardio_445',
    name: 'Continuous Star-Jump-to-Squat-Thrust 8-Minute AMRAP Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: High-Density Whole-Body Calisthenic Oxygen Uptake (9.5 METs) | Params: 8 Min Steady AMRAP × (4 Crisp Star Jumps + 4 Clean Squat-Thrusts). Pace transitions evenly avoiding early redline.'
  },
  {
    id: 'cardio_446',
    name: 'Backpack 14kg Queens College 96-BPM Loaded Step-Up Block',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Submaximal Step Kinetics & Lactate Clearance (9.3 METs) | Params: 4 Sets × 3 Min @ 96 BPM on 35cm Platform • 75s Rest. Maintain strict upright posture under 14kg pack matching metronome clicks.'
  },
  {
    id: 'cardio_447',
    name: 'Band-Resisted Forward-Sprint-March-to-Plank-Jack Circuit',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Hip-Drive Tension & Core-Abductor Conditioning (8.3 METs) | Params: 5 Sets × 45s Work • 45s Rest. Wrap medium band across waist; drive 12 rapid marching sprints forward then drop into 8 crisp plank jacks.'
  },
  {
    id: 'cardio_448',
    name: 'Continuous Plyo-Skate-Hop-to-Side-Plank-Reach Cardio Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Lateral Stability & Rotational Core Cardiovascular Flow (8.1 METs) | Params: 5 Sets × 50s Continuous • 40s Rest. Skate cleanly 4 lateral hops then drop into crisp alternating side-plank reach cycles.'
  },
  {
    id: 'cardio_449',
    name: 'Machine Concept2 RowErg Seiler 4x8-Min Maximal Threshold Stack',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 8.0,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Seiler 2013 Optimal 4x8m Accumulated VO2peak & Lactate Power (11.5 METs) | Params: 4 Rounds × 8 Min @ 88-90% HRmax (24-26 SPM) • 2 Min Active Paddle. Maximize central aerobic adaptation without premature acidosis.'
  },
  {
    id: 'cardio_450',
    name: 'Machine Assault Bike Coggan Sweet-Spot 88-94% FTP Cruise',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Coggan 88-94% FTP Mitochondrial & Stroke-Volume Zone (10.6 METs) | Params: 3 Sets × 6 Min @ Sustainable High Tempo • 90s Easy Pedal. Hold steady RPM and fan wattage smoothly without upper-limb burnout.'
  },
  {
    id: 'cardio_451',
    name: 'Machine SkiErg Midgley T@VO2max 60s/30s Interval Accumulation',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Midgley High-VO2 Retention on Upper-Torso Ergometer (10.8 METs) | Params: 8 Rounds × 60s Crisp Double-Pole Pull (@ 44 SPM) / 30s Easy Pull. Keep stroke rhythm compact preventing triceps lockup.'
  },
  {
    id: 'cardio_452',
    name: 'Machine Spin Bike Coggan 105%/85% FTP Over-Under Shuttle',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Brooks MCT1/MCT4 Lactate Shuttle Under Alternating Load (10.8 METs) | Params: 3 Sets × 6 Min (1 Min @ 105% FTP ↔ 2 Min @ 85% FTP) • 2 Min Easy Spin. Clear accumulated H+ actively during under-threshold phases.'
  },
  {
    id: 'cardio_453',
    name: 'Machine Treadmill Bruce Stages 1-2-3 Progressive Climb',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Clinical Bruce Graded Metabolic Scaling (5→7→10 METs) | Params: 2 Cycles × (3 Min @ 10% 1.7 mph → 3 Min @ 12% 2.5 mph → 3 Min @ 14% 3.4 mph) • 2 Min Recovery Walk. Hands off handrails throughout.'
  },
  {
    id: 'cardio_454',
    name: 'Machine RowErg Drag-Factor 115 vs 135 Kinematics Economy Block',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Kane Ergometer Constant-Wattage Stroke Rate Adaptation (9.4 METs) | Params: 4 Sets × 4 Min Matching Identical Target Watts Across Low/High Damper • 90s Rest. Control SPM cleanly to preserve VO2 economy.'
  },
  {
    id: 'cardio_455',
    name: 'Machine StairMaster Gauntlet Bakken Sub-Threshold 5x3-Min Climb',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Ingebrigtsen-Bakken Controlled 3.0 mmol/L Step Ascent (9.8 METs) | Params: 5 Rounds × 3 Min @ Level 9-11 Upright Climb • 60s Level 3 Recovery. Maintain tall spine with zero wrist weight on console.'
  },
  {
    id: 'cardio_456',
    name: 'Machine Concept2 BikeErg Holmer Fartlek 12-Minute Surge Session',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Holmer Aerobic-to-Surge Lactate Turnover Cycling (9.6 METs) | Params: 12 Min Continuous (90s @ 70% FTP ↔ 30s Standing Attack @ 125% FTP). Smooth cadence transitions keep peripheral oxygen delivery high.'
  },
  {
    id: 'cardio_457',
    name: 'Barbell Light-Load Javorek Complex #2 Continuous Conditioning',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Javorek Barbell Complex Systemic Oxygen Uptake (8.8 METs) | Params: 4 Sets × (6 High Pulls + 6 Hang Snatches + 6 Overhead Squats + 6 Behind-Neck Presses) • 90s Rest. Never release bar mid-round.'
  },
  {
    id: 'cardio_458',
    name: 'Cable Tall-Kneeling Rapid Alternating Battle-Rope Wave Proxy',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Dual-Pulley Upper-Core Metabolic Endurance (7.9 METs) | Params: 6 Sets × 40s Rapid Waves • 45s Rest. Kneel tall gripping twin mid pulleys; pump rapid crisp alternating strokes locking pelvis neutral.'
  },
  {
    id: 'cardio_459',
    name: 'EZ-Bar Continuous Romanian-Deadlift-to-Curl-to-Push-Press Loop',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Full-Chain Glycolytic-Oxidative Conditioning Flow (8.2 METs) | Params: 5 Sets × 45s Unbroken Complexes • 60s Rest. Smoothly link crisp hip hinge, curl, and overhead press at steady breathing pace.'
  },
  {
    id: 'cardio_460',
    name: 'Machine Curved NMT Fox-Mathews 1:1 Intensive Shuttle Run',
    muscleGroup: 'Cardio',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Self-Propelled Belt 1:1 Lactate Tolerance Conditioning (11.2 METs) | Params: 8 Rounds × 40s Crisp Hard Stride / 40s Easy Belt Walk. Hold upright mid-belt stance driving smooth high turnover.'
  },
  // =========================================================================
  // ADVANCED TIER (25 Exercises: 17 Home, 8 Gym) | Score: 8.1 - 9.2
  // =========================================================================
  {
    id: 'cardio_461',
    name: 'Seiler 4x8-Min Maximal Effort Stair-and-Sprint Conditioning',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Seiler 2013 Peak VO2 & 4 mmol/L Threshold Surge (12.8 METs) | Params: 4 Rounds × 8 Min High-Density (60s Brisk Stairs + 20s Fast High-Knees Loop) • 2 Min Active Walk. Sustain maximal tolerable 8-minute average pace.'
  },
  {
    id: 'cardio_462',
    name: 'Backpack 22kg Looney LCDA Steep Stair-Ascent + Eccentric Descent',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Minetti Extreme Slope & LCDA Thermal-Work Strain (12.2 METs) | Params: 5 Rounds × 3 Min Fast 22kg Stair Ascent & Controlled Braking Descent • 75s Rest. Manage eccentric quadriceps torque cleanly.'
  },
  {
    id: 'cardio_463',
    name: 'Midgley T@VO2max 60s/30s All-Out Clap-Burpee & Tuck-Jump Stack',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Supramaximal T@VO2max Accumulation & Systemic Acidosis (13.6 METs) | Params: 10 Rounds × 60s High-Output Clap-Burpee/Tuck-Jumps / 30s Brisk Shuttle Jog. Maintain >90% HRmax throughout all ten intervals.'
  },
  {
    id: 'cardio_464',
    name: 'Tabata 170%-VO2max All-Out Burpee-Broad-Jump Protocol',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Tabata +28% Anaerobic Capacity & Simultaneous VO2peak (13.8 METs) | Params: 8 Rounds × 20s Supramaximal Chest-Burpee-to-Broad-Jump / 10s Static Ready Stance. Exhaustive glycolytic-aerobic bridge.'
  },
  {
    id: 'cardio_465',
    name: 'Cooper 12-Min Maximal High-Density Shuttle & Step Test Pace',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Maximal 12-Minute Aerobic Power & Pacing Economy (12.0 METs) | Params: 1 Continuous 12-Min Timed Block Alternating 20m Fast Shuttles & Crisp Box Step-Ups. Distribute effort evenly avoiding early blowup.'
  },
  {
    id: 'cardio_466',
    name: 'Backpack 20kg Leger Escalating 20m Shuttle Beep Ramp',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Maximal Aerobic Speed & Turnaround Braking (12.4 METs) | Params: Progressive 1-Min Stages Under Snug 20kg Pack Until Terminal Stage Pace. Drop hips low cleanly into every 180° plant.'
  },
  {
    id: 'cardio_467',
    name: 'Harvard Step-Test Weighted 16kg 30-SPM Double-Block Challenge',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Cardiac Output & Accelerated Recovery Index (11.2 METs) | Params: 2 Rounds × 5 Min @ 30 Steps/Min Wearing 16kg Pack on 45cm Box • 3 Min Rest. Lock full knee extension atop box cleanly.'
  },
  {
    id: 'cardio_468',
    name: 'Heavy Band Resisted Fox-Mathews 1:1 30s Sprint-Pull-to-Sprawl',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Heavy Elastic Drag 1:1 Glycolytic Exhaustion (11.0 METs) | Params: 10 Rounds × 30s Explosive Resisted Sprint-Sprawls / 30s Active March. Fight full band pullback throughout entire work bout.'
  },
  {
    id: 'cardio_469',
    name: 'Speed-Rope Double-Under + Triple-Under 15-mmol/L Lactate Stack',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Elite Calisthenic Metabolic Cost (13.8 METs, >12 mmol/L Lactate) | Params: 8 Rounds × 30s Continuous Double/Triple-Unders • 30s Active Calf Shakeout. Minimize ground contact keeping torso stacked tall.'
  },
  {
    id: 'cardio_470',
    name: 'Doorframe Bar Explosive Muscle-Up-Burpee 10-Minute EMOM',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Extreme Upper-Lower Glycolytic Switching & VO2 (12.0 METs) | Params: 10 Min EMOM × (3 Explosive Chest-to-Bar/Muscle-Up Pulls + 6 Tuck Burpees). Complete briskly within 38s each minute.'
  },
  {
    id: 'cardio_471',
    name: 'Backpack 24kg Minetti +30% Steep Stair-Bound-to-Lunge Chain',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Peak Weighted Vertical Work Cost & Glute Stamina (12.2 METs) | Params: 5 Rounds × 90s Continuous 24kg Double-Stair Bounds • 75s Rest. Absorb top landing softly stepping straight into crisp forward lunge.'
  },
  {
    id: 'cardio_472',
    name: 'Heavy Band Resisted Squat-Thrust-to-Broad-Jump-to-Backpedal',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Multi-Planar Elastic Acceleration & Oxygen Debt (10.9 METs) | Params: 6 Sets × 40s Max Chains • 50s Rest. Anchor heavy waist band; execute thrust, explode forward broad jump against peak stretch, backpedal fast.'
  },
  {
    id: 'cardio_473',
    name: 'Unweighted Pistol-Squat-to-Plyo-Push-Up-to-Tuck-Jump Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Extreme Unilateral Strength-Endurance & Anaerobic Strain (11.8 METs) | Params: 5 Sets × 50s Continuous • 60s Rest. Chain 1 pistol squat per leg straight into explosive plyo push-up and vertical tuck jump.'
  },
  {
    id: 'cardio_474',
    name: 'Backpack 20kg Bakken Double-Threshold 6x2-Min Stair Assault',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Norwegian Threshold Lactate Turnover (11.8 METs) | Params: 6 Rounds × 2 Min Hard Controlled 20kg Stair Ascent • 45s Brisk Walk-Down. Keep lactate hovering cleanly near 3.8 mmol/L without blowup.'
  },
  {
    id: 'cardio_475',
    name: 'Continuous Pseudo-Planche-Push-Up-to-Split-Jump Tabata Flow',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Anterior-Shoulder Lever Disadvantage & Systemic VO2 (11.5 METs) | Params: 8 Rounds × 20s Max Cycles / 10s Protracted Lean Plank. Lean wrists back behind ribs pressing into rapid split switch jumps.'
  },
  {
    id: 'cardio_476',
    name: 'Heavy Band Resisted Rotational Battle-Slam + Shuttle Burpee',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.2,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: High-Torque Trunk Conditioning & Whole-Body VO2 (10.7 METs) | Params: 6 Sets × 45s Work • 45s Rest. Rip heavy band violently across diagonal hip line 8 times then execute 2 rapid floor burpees nonstop.'
  },
  {
    id: 'cardio_477',
    name: 'Backpack 22kg Continuous Dive-Bomber-to-High-Knee-Sprint Chain',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Shoulder-Thoracic Endurance & Glycolytic Debt (11.9 METs) | Params: 5 Sets × 50s Continuous • 65s Rest. Swoop cleanly through weighted dive-bomber arc then pop up sprinting 20 high knees.'
  },
  {
    id: 'cardio_478',
    name: 'Machine Assault Bike Tabata 170% VO2max All-Out 8x20s/10s',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.2,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Classic Tabata 170% VO2max Supramaximal Peak (19.5+ METs) | Params: 8 Rounds × 20s Maximal Sprint (>95 RPM) / 10s Complete Stop. Hold maximal anaerobic power output despite severe H+ accumulation.'
  },
  {
    id: 'cardio_479',
    name: 'Machine Concept2 RowErg Midgley T@VO2max 10x60s/30s',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Maximum Cumulative Time >=95% VO2max (14.2 METs) | Params: 10 Rounds × 60s Hard Pull (@ 2K-2s Split, 30 SPM) / 30s Active Cruise. Re-elevate VO2 immediately on each restart.'
  },
  {
    id: 'cardio_480',
    name: 'Machine Treadmill Bruce Stage 4-5-6 Steep-Run Supramaximal Ramp',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: High-Stage Bruce Maximal Cardiac Output (13.5-17+ METs) | Params: 3 Sets × (2 Min Stage-4 16% 4.2 mph → 2 Min Stage-5 18% 5.0 mph) • 2 Min Active Recovery. Maintain pure upright stride off rails.'
  },
  {
    id: 'cardio_481',
    name: 'Machine SkiErg Seiler 4x8-Min Maximal Upper-Torso Threshold',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Seiler 8-Min Sweet Spot Upper-Body Endurance (12.8 METs) | Params: 4 Rounds × 8 Min Maximal Sustainable Pulls (@ 42-46 SPM) • 2 Min Easy Pull. Sustain crisp core compression without lower-back drift.'
  },
  {
    id: 'cardio_482',
    name: 'Barbell Heavy Bear-Complex 5-Rep Unbroken 6-Round Conditioning',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Peak Bear-Complex 85% VO2max & >13 mmol/L Lactate (12.5 METs) | Params: 6 Rounds × 5 Continuous Chains (Clean-Front Squat-Push Press-Back Squat-BN Push Press) • 90s Rest.'
  },
  {
    id: 'cardio_483',
    name: 'Machine Curved NMT Bakken 6x3-Min Lactate-Calibrated Repeats',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Bakken-Ingebrigtsen Lactate Threshold Control on Curved Belt (13.4 METs) | Params: 6 Rounds × 3 Min High-Threshold Self-Propelled Run • 60s Brisk Walk. Hold exact crisp belt position throughout.'
  },
  {
    id: 'cardio_484',
    name: 'Cable Heavy Dual-Arm Overhead Slam-to-Reverse-Lunge Tabata',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Dual-Stack Battle-Wave Lactate & Lunge Stamina (11.2 METs) | Params: 8 Rounds × 20s All-Out Cable Slams-to-Lunges / 10s Rest. Rip handles cleanly downward stepping sharply into alternating reverse lunges.'
  },
  {
    id: 'cardio_485',
    name: 'EZ-Bar Heavy Hang-Snatch-to-Sprawl-Jump High-Density Metcon',
    muscleGroup: 'Cardio',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Ballistic Posterior-Chain Power Endurance & VO2 (11.6 METs) | Params: 5 Rounds × 50s (6 Heavy Hang-Snatch-High-Pulls + 4 Crisp Floor Sprawls) • 70s Rest.'
  },
  // =========================================================================
  // ELITE TIER (15 Exercises: 11 Home, 4 Gym) | Score: 9.3 - 10.0
  // Mandated Strict 1.5 Repetition Protocol exclusively on Elite tier,
  // hyper-advanced levers, severe mechanical disadvantage, and hyper-advanced
  // static-active cardio endurance holds under heavy vest/pack/chain loads.
  // =========================================================================
  {
    id: 'cardio_486',
    name: 'Hyper-Advanced Heavy-Vest Planche-Push-Up-to-Sprint Hold 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Extreme Horizontal-Lever Disadvantage & Static-Active Cardio (15.4 METs) | Params: 5 Rounds × 50s Flow • 150s Rest. Strict 1.5 Protocol wearing 14kg vest: hold 4s tucked/straddle planche, sink full planche push-up + half-range mid-hover pulse, snap to feet and sprint.'
  },
  {
    id: 'cardio_487',
    name: 'Weighted 28kg Minetti Steep-Stair Climb + Split-Jump Complex 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Extreme LCDA Vertical Work & Eccentric Acidosis (14.8 METs) | Params: 5 Rounds × 60s Climb Complex • 140s Rest. Strict 1.5 Protocol wearing 28kg ballast pack: sprint double flights into deep weighted split jump + mandatory half-range isometric pulse on each landing.'
  },
  {
    id: 'cardio_488',
    name: 'Hyper-Advanced Heavy-Vest Front-Lever-Pull-to-Tuck-Burpee 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Extreme Posterior-Lever Stamina & Whole-Body VO2peak (15.0 METs) | Params: 5 Rounds × 45s Max Flow • 150s Rest. Strict 1.5 Protocol wearing 14kg vest: pull straddle front lever to bar + half-range isometric lockoff pulse, drop cleanly, and rip weighted tuck burpee.'
  },
  {
    id: 'cardio_489',
    name: 'Weighted 26kg Seiler 4x8-Min Stair-Squat VO2max Torture 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Sustained Central Cardiac Stroke Volume Under 26kg Ballast (14.4 METs) | Params: 4 Rounds × 6 Min Hard Work • 2 Min Active Walk. Strict 1.5 Protocol wearing 26kg pack: climb double stairs every 10 steps dropping into deep squat + half-range bottom bounce pulse.'
  },
  {
    id: 'cardio_490',
    name: 'Hyper-Advanced Heavy-Vest Handstand-Walk-to-Clap-Burpee 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Extreme Inverted Hemodynamic Shift & Upper-Core Debt (14.9 METs) | Params: 5 Rounds × 50s Complex • 150s Rest. Strict 1.5 Protocol wearing 12kg vest: execute 4m handstand shoulder-shift walk, lower full HSPU + half-range hover pulse, and explode into weighted clap burpee.'
  },
  {
    id: 'cardio_491',
    name: 'Weighted 30kg Tabata 170%-VO2max Box-Jump-Pistol Complex 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Supramaximal Unilateral Anaerobic Capacity Under 30kg (14.8 METs) | Params: 8 Rounds × 20s Max Complex / 10s Static Squat Hold. Strict 1.5 Protocol wearing 30kg pack: bound atop 40cm box landing single-leg into pistol squat + half-range isometric pulse.'
  },
  {
    id: 'cardio_492',
    name: 'Heavy-Band Resisted Maltese-Hold-to-Sprawl-Sprint Metcon 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Extreme Wide-Angle Shoulder Torque & Elastic Sprint VO2 (14.2 METs) | Params: 5 Sets × 45s All-Out • 140s Rest. Strict 1.5 Protocol on low parallettes under heavy anchor band: press wide Maltese lean + half-range mid-dip pulse, snap up, and sprint against full tension.'
  },
  {
    id: 'cardio_493',
    name: 'Hyper-Advanced Heavy-Vest L-Sit-Muscle-Up-to-Shuttle Flow 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Peak Ring/Bar Transition Compression & Metabolic Strain (15.1 METs) | Params: 5 Rounds × 50s Continuous • 150s Rest. Strict 1.5 Protocol wearing 14kg vest: execute rigid L-sit muscle-up + mandatory half-range dip hold pulse, drop briskly, and sprint 20m shuttles.'
  },
  {
    id: 'cardio_494',
    name: 'Weighted 24kg Midgley T@VO2max Speed-Rope + Shrimp-Squat 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Sustained >=95% VO2max Under Unilateral Disadvantage (14.3 METs) | Params: 8 Rounds × 50s Continuous / 25s Active March. Strict 1.5 Protocol wearing 24kg pack: whip 20 weighted double-unders straight into weighted shrimp squat + half-range isometric pulse.'
  },
  {
    id: 'cardio_495',
    name: 'Hyper-Advanced Heavy-Vest Dragon-Flag-to-Broad-Jump Sprint 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Peak Spinal-Lever Anti-Extension & Ballistic Cardio (14.1 METs) | Params: 5 Rounds × 45s Max Flow • 140s Rest. Strict 1.5 Protocol wearing 14kg ballast vest: lower full rigid dragon flag + half-range isometric pause pulse, snap upright, and chain 3 weighted broad jumps.'
  },
  {
    id: 'cardio_496',
    name: 'Weighted 25kg Holmer Fartlek-to-Plyo-Archer-Push-Up Flow 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Extreme Unilateral Push & Loaded Aerobic Surge Switching (14.0 METs) | Params: 5 Rounds × 60s Continuous • 135s Rest. Strict 1.5 Protocol wearing 25kg tight pack: sprint 15s high-knees straight into plyo archer push-up + half-range bottom bounce pulse per side.'
  },
  {
    id: 'cardio_497',
    name: 'Machine Assault Bike Tabata + Heavy Chain-Bear-Complex 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Ultimate 21+ METs Supramaximal Cardiac Output & Acidosis | Params: 5 Rounds × 50s Complex • 150s Rest. Strict 1.5 Protocol: unleash 20s all-out Assault Bike sprint (>95 RPM) immediately into heavy chain barbell clean-thruster adding half-squat bounce pulse every rep.'
  },
  {
    id: 'cardio_498',
    name: 'Machine RowErg Midgley T@VO2max + Heavy Chain Front-Squat 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Peak 16.0 METs Central Stroke Volume & Chain Lactate Load | Params: 6 Rounds × 55s Continuous • 140s Rest. Strict 1.5 Protocol: rip 30s all-out RowErg sprint (<1:35 split) then hoist heavy chain barbell for deep front squat + half-range bottom pause pulse.'
  },
  {
    id: 'cardio_499',
    name: 'Barbell Heavy Chain-Loaded Javorek #1 + Curved NMT Wingate 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Peak Free-Weight Oxygen Debt & ASR Belt Exhaustion (16.5 METs) | Params: 5 Rounds × 50s Complex • 145s Rest. Strict 1.5 Protocol: chain heavy chain barbell clean-press-squat with mandatory half-range isometric catch pulse, then hit 20s all-out Curved NMT sprint.'
  },
  {
    id: 'cardio_500',
    name: 'Cable Heavy Chain-Resisted Battle-Slam + Jacobs Ladder Sprint 1.5',
    muscleGroup: 'Cardio',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Peak 17.5 METs Whole-Body Laddermill & Dual-Cable Acidosis | Params: 5 Rounds × 50s Continuous • 150s Rest. Strict 1.5 Protocol on heavy dual stack: rip double-arm slams adding mandatory half-range mid-pull isometric hold pulse, then sprint Jacobs Ladder.'
  }
];
