import { ExerciseEntity } from './types';

export const EXPLOSIVENESS_EXERCISES: ExerciseEntity[] = [
  // =========================================================================
  // BEGINNER TIER (22 Exercises: 16 Home, 6 Gym) | Score: 4.0 - 6.0
  // Initial training age 1-1.5 months: wall/step/box support, low axial loading,
  // controlled eccentric tempos, foundational SSC & RFD motor patterns.
  // =========================================================================
  {
    id: 'explosiveness_001',
    name: 'Wall-Supported Bilateral Calf Pogo Pulse',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Gastrocnemius-Soleus Complex, Achilles Spring | Params: 3 Sets × 12 Contacts • 60s Rest. Rest fingertips lightly on wall for postural balance; perform low-amplitude stiff-ankle vertical bounces minimizing ground contact time (<250ms) to prime fast stretch-shortening cycle (SSC) neural stiffness.'
  },
  {
    id: 'explosiveness_002',
    name: 'Low-Step Alternating Propulsion Step-Up',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Quadriceps, Gluteus Maximus, Plantarflexors | Params: 3 Sets × 8 Reps/Side • 60s Rest. Place lead foot on a sturdy 15-20cm household step; lower smoothly over 2s then drive explosively upward clearing the step by 3-5cm with rapid hip-knee-ankle triple extension.'
  },
  {
    id: 'explosiveness_003',
    name: 'Wall-Rebound Chest Plyo Push-Off',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.2,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Pectoralis Major, Anterior Deltoids, Triceps | Params: 3 Sets × 8 Reps • 60s Rest. Stand arm-length facing wall; absorb forward lean over 2s until elbows reach 90°, then drive palms explosively off wall to train early-phase upper-body Rate of Force Development (RFD).'
  },
  {
    id: 'explosiveness_004',
    name: 'Counter-Height Incline Explosive Push-Off',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Pectoralis Major, Serratus Anterior, Triceps | Params: 3 Sets × 6 Reps • 75s Rest. Place hands on sturdy kitchen counter or stable table edge; descend controlled for 2s and violently push hands 5-10cm clear of surface before catching softly.'
  },
  {
    id: 'explosiveness_005',
    name: 'Bilateral Tall-to-Short Altitude Snap-Down',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.9,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Eccentric Braking Chain, Glutes, Quadriceps | Params: 3 Sets × 6 Reps • 60s Rest. Rise high onto tiptoes with arms overhead; whip arms downward and drop instantaneously into a stiff quarter-squat athletic absorption stance, freezing for 2s to master rapid eccentric deceleration.'
  },
  {
    id: 'explosiveness_006',
    name: 'Seated Couch-Edge Box Squat Vertical Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Concentric Knee & Hip Extensors | Params: 3 Sets × 6 Reps • 75s Rest. Lower gently over 2s onto a solid chair or couch edge to eliminate stretch-reflex momentum; pause 1s then explode vertically off the seat focusing purely on starting concentric RFD.'
  },
  {
    id: 'explosiveness_007',
    name: 'Two-Inch Line Lateral Ski Hopper',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.5,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Peroneals, Gluteus Medius, Ankle Complex | Params: 3 Sets × 12 Hops • 60s Rest. Place feet hip-width beside a floor tape line; rebound cleanly side-to-side over the line on forefoot balls keeping knees soft and ground contact crisp.'
  },
  {
    id: 'explosiveness_008',
    name: 'Light Band Hip-Hinge Explosive Snap Pull',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Posterior Chain, Gluteus Maximus, Hamstrings | Params: 3 Sets × 8 Reps • 60s Rest. Anchor light band beneath mid-feet; hinge hips back controlled over 2s with flat spine, then snap hips aggressively forward to full glute lockout maximizing horizontal-to-vertical power transfer.'
  },
  {
    id: 'explosiveness_009',
    name: 'Light Band Supine Rapid Chest Punch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.7,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Fast-Twitch Pectorals, Triceps Brachii | Params: 3 Sets × 8 Reps • 60s Rest. Lie supine pinning light resistance band across upper back; lower elbows smoothly for 2s then punch fists skyward at maximal concentric velocity without losing scapular contact.'
  },
  {
    id: 'explosiveness_010',
    name: 'Supported Staircase Double-Foot Hop Ascent',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Quadriceps, Calves, Ankle Tendon Stiffness | Params: 3 Sets × 6 Steps • 75s Rest. Lightly graze stairwell handrail for guidance; rebound smoothly up one low stair riser at a time using minimal descent depth to reduce eccentric landing impulse.'
  },
  {
    id: 'explosiveness_011',
    name: 'Quarter-Squat Pause-to-Jump Floor Reset',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Type IIx Thigh Fibers, Triple Extension | Params: 3 Sets × 5 Reps • 75s Rest. Descend slowly over 2s to quarter-squat depth; hold static 1s to dissipate elastic energy then leap straight up, landing silently on midfoot and resetting cleanly.'
  },
  {
    id: 'explosiveness_012',
    name: 'Wall-Supported Split-Stance Ankle Scissor Switch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Hip Flexors, Gastrocnemius, Frontal Stabilizers | Params: 3 Sets × 10 Switches • 60s Rest. Lightly touch wall in shallow split stance; perform low-height alternating forefoot switches keeping torso upright and quick ankle stiffness.'
  },
  {
    id: 'explosiveness_013',
    name: 'Light Band Band-Assisted Vertical Jump',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.5,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Overspeed Neuromuscular Firing, Lower Limb Power | Params: 3 Sets × 5 Reps • 75s Rest. Hold overhead anchored light band removing ~10-15% bodyweight load; dip controlled and jump upward experiencing overspeed concentric velocity and feather-light landing mechanics.'
  },
  {
    id: 'explosiveness_014',
    name: 'Kneeling Forward Chest Fall-and-Catch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Pectoral-Triceps Amortization, Wrist Complex | Params: 3 Sets × 6 Reps • 60s Rest. Kneel tall on soft mat; fall straight forward from knees, catch floor actively with slightly bent elbows, and instantaneously rebound back up to kneeling.'
  },
  {
    id: 'explosiveness_015',
    name: 'Light Backpack Slow-Lower Fast-Stand Thruster',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Global Triple-Extension Drive, Shoulder Complex | Params: 3 Sets × 6 Reps • 75s Rest. Hold light 4kg backpack at chest; sit back over 2s into partial squat then violently drive legs and press pack overhead in one fluid non-impact motion.'
  },
  {
    id: 'explosiveness_016',
    name: 'Light Band Standing Speed-Row Snap',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.2,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Posterior Deltoids, Rhomboids, Latissimus Dorsi | Params: 3 Sets × 8 Reps • 60s Rest. Anchor light band at chest level; extend arms smoothly over 2s then violently rip elbows rearward squeezing shoulder blades to cultivate pulling RFD.'
  },
  {
    id: 'explosiveness_017',
    name: 'Smith Machine Pin-Stopped Light Jump Shrug',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.7,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Upper Trapezius, Hip-Ankle Triple Extension | Params: 3 Sets × 6 Reps • 75s Rest. Set safety pins at mid-thigh using empty/light guided bar; lower smoothly to pins, then violently shrug and rise onto balls of feet without bar impact.'
  },
  {
    id: 'explosiveness_018',
    name: 'Cable Tall-Kneeling Chest Pass Thrust',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Pectorals, Triceps, Anterior Core Brace | Params: 3 Sets × 8 Reps • 60s Rest. Kneel tall facing away from dual-pulley chest setup with light stack; control eccentric return over 2s then punch handles straight forward with maximal intent.'
  },
  {
    id: 'explosiveness_019',
    name: 'Seated Leg Press Controlled Plyo Toe-Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.8,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Quadriceps, Plantarflexors, Achilles Elastic Recoil | Params: 3 Sets × 8 Reps • 75s Rest. Load light sled weight (~30% BW) on horizontal leg press; unlock safeties, flex knees slightly over 2s, and push rapidly so balls of feet briefly skim off sled plate.'
  },
  {
    id: 'explosiveness_020',
    name: 'Empty Barbell Mid-Thigh RDL Power Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Gluteus Maximus, Hamstrings, Erector Spinae | Params: 3 Sets × 6 Reps • 75s Rest. Hold light 15-20kg barbell at thighs; hinge hips back controlled for 2s to knee top, then fire hips forward to crisp standing extension with subtle heel lift.'
  },
  {
    id: 'explosiveness_021',
    name: 'EZ-Bar Seated Overhead Concentric Speed Press',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.4,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Anterior Deltoids, Upper Pectorals, Triceps | Params: 3 Sets × 6 Reps • 60s Rest. Sit upright with back pad support; lower light EZ-bar over 2s to collarbone level then accelerate bar skyward at maximal bar velocity.'
  },
  {
    id: 'explosiveness_022',
    name: 'Cable Half-Kneeling Horizontal Row Burst',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.6,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Mid-Back, Lats, Anti-Rotation Core | Params: 3 Sets × 8 Reps/Side • 60s Rest. Assume half-kneeling stance facing low-moderate pulley; lengthen arm controlled for 2s then snap handle explosively to ribcage without torso twist.'
  },

  // =========================================================================
  // INTERMEDIATE TIER (38 Exercises: 26 Home, 12 Gym) | Score: 6.1 - 8.0
  // Training age 3-4 months: unassisted bodyweight control & moderate ballistics,
  // depth jumps, broad jumps, countermovement vertical jumps, dynamic bar/cable.
  // =========================================================================
  {
    id: 'explosiveness_023',
    name: 'Unassisted Bilateral Vertical Depth Jump',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Fast-SSC Reactive Strength Index (RSI), Quadriceps | Params: 4 Sets × 5 Reps • 120s Rest. Step off 30cm sturdy step; hit floor on midfeet and rebound skyward immediately minimizing ground contact (<200ms) for peak vertical displacement.'
  },
  {
    id: 'explosiveness_024',
    name: 'Horizontal Max-Distance Standing Broad Jump',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Horizontal GRF, Hip Extensors, Glutes (Morin/Samozino) | Params: 4 Sets × 4 Reps • 120s Rest. Swing arms forcefully rearward while dipping hips; project body forward at ~45° projection angle reaching full horizontal triple extension before absorbing cleanly.'
  },
  {
    id: 'explosiveness_025',
    name: 'Floor Clap Plyometric Push-Up',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Pectoralis Major, Triceps, Upper-Body PAPE Primer | Params: 4 Sets × 5 Reps • 120s Rest. Descend rapidly from rigid plank; reverse momentum instantaneously propelling torso high enough for one crisp mid-air hand clap before soft elbow catch.'
  },
  {
    id: 'explosiveness_026',
    name: 'Continuous Countermovement Squat Jump',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Slow-SSC Leg Power, Peak Propulsive Velocity | Params: 4 Sets × 6 Reps • 90s Rest. Sink swiftly into quarter-half squat using full arm swing; rebound continuously upon landing into maximum vertical takeoff maintaining crisp posture.'
  },
  {
    id: 'explosiveness_027',
    name: 'Kneeling-to-Feet Explosive Hip Snap Jump',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Hip Flexor-Extensor Snap, Rate of Force Development | Params: 4 Sets × 5 Reps • 90s Rest. Sit hips back onto heels in tall kneel; violently snap hips upward and swing arms forward tucking shins underneath to land squarely in athletic squat.'
  },
  {
    id: 'explosiveness_028',
    name: 'Alternating Split-Lunge Vertical Propulsion Jump',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Unilateral Hip/Knee Power, Dynamic Trunk Control | Params: 4 Sets × 8 Alternating Reps • 90s Rest. Drop rapidly into lunge depth; drive straight upward switching legs mid-air and landing softly into opposite lunge with instantaneous upward rebound.'
  },
  {
    id: 'explosiveness_029',
    name: 'Stair-Drop Rapid Vertical Tuck Rebound',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Fast-SSC Amortization, Hip Flexors, Calves | Params: 4 Sets × 5 Reps • 120s Rest. Step off 30-40cm solid riser; absorb impact through stiff ankles and immediately snap knees toward chest at apex before quiet landing.'
  },
  {
    id: 'explosiveness_030',
    name: 'Wall-Anchored Band Resisted Sprint Drive',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Horizontal F0 Force Production, Ankle Stiffness | Params: 4 Sets × 12s Burst • 90s Rest. Loop medium-heavy band around waist anchored behind; lean into 45° acceleration angle and drive piston-like high-knee sprint steps rapidly against horizontal tension.'
  },
  {
    id: 'explosiveness_031',
    name: 'Backpack-Weighted Countermovement Vertical Jump',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Force-Dominant Vertical Power (~10% BW Load) | Params: 4 Sets × 5 Reps • 120s Rest. Secure tight 8-10kg backpack against upper torso; execute crisp dip and maximal vertical takeoff focusing on high force impulse through midfoot.'
  },
  {
    id: 'explosiveness_032',
    name: 'Broad-Jump to Instantaneous Vertical Rebound',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Multi-Vector SSC Redirection, Achilles Elastic Recoil | Params: 4 Sets × 4 Reps • 120s Rest. Execute forceful horizontal broad jump; upon two-foot strike, rapidly convert forward momentum into maximal vertical jump with minimal braking time.'
  },
  {
    id: 'explosiveness_033',
    name: 'Backpack-Loaded Ballistic Pendulum Swing',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Posterior Chain Hip-Snap RFD, Glutes | Params: 4 Sets × 10 Reps • 90s Rest. Grip reinforced 12kg backpack top strap between stance; hinge torso deeply keeping shins vertical, then snap hips aggressively propelling pack weightlessly to chest height.'
  },
  {
    id: 'explosiveness_034',
    name: 'Resistance-Band Overspeed Horizontal Broad Jump',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Supramaximal Horizontal Velocity, Neural Firing Rate | Params: 4 Sets × 4 Reps • 90s Rest. Anchor medium band forward pulling waist horizontally; execute broad jump riding band assistance to train faster hip extension and landing stabilization.'
  },
  {
    id: 'explosiveness_035',
    name: 'Staggered-Hand Explosive Plyo Switch Push-Up',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Asymmetric Pectoral-Triceps Power, Anti-Rotation Core | Params: 4 Sets × 6 Switches • 90s Rest. Start with one hand forward and one back; drive explosively upward swapping hand stagger cleanly mid-air before immediate descent.'
  },
  {
    id: 'explosiveness_036',
    name: 'Standing Rotational Band Hip-Whip Chop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Hip-Shoulder Separation, Obliques, Rotational SSC | Params: 4 Sets × 6 Reps/Side • 75s Rest. Anchor medium band laterally; initiate movement with back-hip drive delaying torso turn until final snap, whipping arms across body at maximal speed.'
  },
  {
    id: 'explosiveness_037',
    name: 'Prone Floor-to-Standing Burpee Broad Launch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Full-Body Metabolic RFD, Horizontal Projection | Params: 4 Sets × 5 Reps • 90s Rest. Drop chest to floor, snap feet forward beneath hips in one explosive whip, and immediately unleash maximal standing broad jump.'
  },
  {
    id: 'explosiveness_038',
    name: 'Bilateral Zig-Zag 45-Degree Reactive Bound',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Multi-Planar SSC, Ankle & Knee Stiffness | Params: 4 Sets × 8 Bounds • 90s Rest. Bound diagonally forward-left then forward-right at 45° angles on two feet continuously, minimizing lateral roll and ground contact duration.'
  },
  {
    id: 'explosiveness_039',
    name: 'Backpack-Weighted Low-Step Rapid Drive-Up',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Unilateral Concentric Quad-Glute Power | Params: 4 Sets × 6 Reps/Leg • 90s Rest. Wear 10kg backpack; mount one foot atop 25cm step and drive vertically clearing top foot 15cm above step height on every rep.'
  },
  {
    id: 'explosiveness_040',
    name: 'Band-Resisted Countermovement Vertical Jump',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Accommodating Resistance Terminal Triple Extension | Params: 4 Sets × 5 Reps • 120s Rest. Stand atop heavy loop band looped over shoulders; execute crisp countermovement jump accelerating forcefully all the way through peak band tension at apex.'
  },
  {
    id: 'explosiveness_041',
    name: 'Hindu Dive-Bomber Explosive Push-Back',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Anterior Deltoids, Triceps, Scapular Upward Drive | Params: 4 Sets × 6 Reps • 90s Rest. Swoop chest low from pike position; at upward apex violently punch torso back into pike stance clearing palms slightly off floor.'
  },
  {
    id: 'explosiveness_042',
    name: 'Lateral Depth-Drop from Step to Skater Freeze',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Frontal-Plane SSC Deceleration, Gluteus Medius | Params: 4 Sets × 5 Reps/Side • 90s Rest. Step sideways off 25cm platform onto outside leg; immediately rebound laterally across 1.5m into crisp single-leg stick.'
  },
  {
    id: 'explosiveness_043',
    name: 'Backpack-Weighted Split-Squat Jump Reset',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Asymmetric Loaded Power, Knee & Hip Extensors | Params: 4 Sets × 5 Reps/Leg • 90s Rest. Wear 8kg pack; sink into split stance and drive vertically clearing floor maximally, absorbing softly into identical stance before repeating.'
  },
  {
    id: 'explosiveness_044',
    name: 'Resistance Band Chest-Pass Punch-Out Sprint',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.5,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Fast-Twitch Horizontal Push Velocity, Core Bracing | Params: 4 Sets × 8 Reps • 75s Rest. Anchor band behind torso at chest level; step into split stance and unleash consecutive maximal-velocity horizontal punches with crisp 1s resets.'
  },
  {
    id: 'explosiveness_045',
    name: 'Elevated-Feet Countermovement Plyo Push-Up',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Clavicular Pectorals, Anterior Deltoid RFD | Params: 4 Sets × 5 Reps • 120s Rest. Elevate toes 30cm on couch or step; drop rapidly toward floor and explode palms clear of ground maintaining locked trunk.'
  },
  {
    id: 'explosiveness_046',
    name: 'Continuous Backward-to-Forward Reactive Hop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.4,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Tibialis-Achilles Co-Contraction, Reactive Balance | Params: 4 Sets × 10 Contacts • 75s Rest. Bounce stiffly on balls of feet alternating small 30cm backward and forward rebounds with <200ms ground contact time.'
  },
  {
    id: 'explosiveness_047',
    name: 'Backpack One-Arm Explosive Pendulum Snatch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Unilateral Triple Extension, Overhead Punch-Through | Params: 4 Sets × 5 Reps/Arm • 90s Rest. Swing 10kg loaded backpack handle between legs with single hand; drive hips violently and punch arm vertically catching overhead in tight power stance.'
  },
  {
    id: 'explosiveness_048',
    name: 'Dual-Band Diagonal High-to-Low Woodchop Slam',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Lats, Obliques, Downward Ballistic Velocity | Params: 4 Sets × 8 Reps/Side • 75s Rest. Anchor band high overhead; pivot trailing hip violently whipping hands diagonally downward past opposite knee simulating explosive overhead slam.'
  },
  {
    id: 'explosiveness_049',
    name: 'Barbell Push Jerk Triple-Extension Drive',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Lower-to-Upper Kinetic Chain, Deltoids, Quadriceps | Params: 4 Sets × 4 Reps • 120s Rest. Rack barbell on anterior delts; perform sharp quarter-dip SSC, drive barbell vertically with hips/legs, and punch rapidly underneath into athletic quarter-squat catch.'
  },
  {
    id: 'explosiveness_050',
    name: 'Barbell Above-Knee Hang Power Snatch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 8.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Second-Pull Peak Power, Posterior Chain, Traps | Params: 4 Sets × 3 Reps • 150s Rest. Hold snatch-grip barbell just above kneecaps; initiate violent triple extension brushing upper thighs and pull cleanly underneath into high overhead catch.'
  },
  {
    id: 'explosiveness_051',
    name: 'Barbell Optimum-Load Ballistic Jump Squat',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Mean Propulsive Velocity (~1.0 m/s Optimal Load Zone) | Params: 4 Sets × 4 Reps • 120s Rest. Load barbell at 25-35% 1RM across upper traps (Loturco/Gonzalez-Badillo); dip swiftly and jump vertically keeping bar pinned tight to shoulders on takeoff and landing.'
  },
  {
    id: 'explosiveness_052',
    name: 'Smith Machine Ballistic Bench Press Throw',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Upper-Body Peak Power Output (30-40% 1RM), Pectorals | Params: 4 Sets × 4 Reps • 120s Rest. Position bench under Smith bar; lower light load cleanly to chest and accelerate maximally launching bar cleanly out of hands at lockout before soft catch.'
  },
  {
    id: 'explosiveness_053',
    name: 'Barbell Push Press Explosive Drive',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Vertical Drive RFD, Deltoids, Triceps | Params: 4 Sets × 5 Reps • 120s Rest. Unrack barbell in front rack; perform rapid shallow knee dip and instantly drive barbell upward to full overhead lockout without re-dipping knees.'
  },
  {
    id: 'explosiveness_054',
    name: 'Cable Athletic Stance Rotational Torso Whip',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Contralateral External Oblique (>100% MVC), Hip Separation | Params: 4 Sets × 6 Reps/Side • 90s Rest. Stand perpendicular to mid-height cable stack; initiate turn from rear hip while torso lags briefly before exploding horizontally across chest.'
  },
  {
    id: 'explosiveness_055',
    name: 'Barbell Floor-to-Chest Clean Pull Shrug',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: First-to-Second Pull Transition, Triple Extension | Params: 4 Sets × 4 Reps • 120s Rest. Pull barbell smoothly past knees, sweep torso upright into power position, and violently triple-extend ankles/knees/hips with explosive vertical shrug.'
  },
  {
    id: 'explosiveness_056',
    name: 'EZ-Bar Hang High-Pull Explosive Snap',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Posterior Deltoids, Upper Traps, Hip Snap | Params: 4 Sets × 5 Reps • 90s Rest. Hinge EZ-bar to mid-thigh; fire hips explosively and whip elbows skyward bringing bar rapidly to upper sternum without lumbar hyperextension.'
  },
  {
    id: 'explosiveness_057',
    name: 'Machine Seated Chest Press Ballistic Punch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Fast-Twitch Horizontal Push Acceleration | Params: 4 Sets × 5 Reps • 90s Rest. Set light-moderate pin weight (40% 1RM); press handles explosively forward from stretched starting position prioritizing peak concentric velocity.'
  },
  {
    id: 'explosiveness_058',
    name: 'Cable High-Pulley Explosive Pullover Slam',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Latissimus Dorsi, Long-Head Triceps, Anterior Core | Params: 4 Sets × 6 Reps • 90s Rest. Grip straight attachment overhead facing high pulley; initiate with sharp crunch driving stiff arms violently down to thighs mimicking ball slam.'
  },
  {
    id: 'explosiveness_059',
    name: 'EZ-Bar Explosive Lying Triceps Power Throw',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.7,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii Fast-Twitch Lockout Velocity | Params: 4 Sets × 6 Reps • 90s Rest. Lower light EZ-bar smoothly toward forehead on flat bench; reverse direction instantaneously with maximal elbow-extension speed while keeping upper arms fixed.'
  },
  {
    id: 'explosiveness_060',
    name: 'Cable Low-Pulley Single-Arm Step-and-Punch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Kinetic Chain Ground-to-Fist Force Transfer | Params: 4 Sets × 6 Reps/Side • 90s Rest. Face away from mid-low cable holding D-handle at shoulder; drive forward off back foot rotating hip and punching straight through target line.'
  },

  // =========================================================================
  // ADVANCED TIER (25 Exercises: 17 Home, 8 Gym) | Score: 8.1 - 9.2
  // 3-4 years training history: high mechanical disadvantage, unilateral load,
  // complex neuromuscular coordination, single-leg step/depth hops, clean-and-jerks.
  // =========================================================================
  {
    id: 'explosiveness_061',
    name: 'Single-Leg High-Step Explosive Ascent',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Unilateral Vertical Impulse, Single-Leg Triple Extension | Params: 4 Sets × 4 Reps/Leg • 150s Rest. Stand facing 45-55cm sturdy step/bench; drive off single foot absorbing minimal pre-stretch and launching straight onto target surface on same leg.'
  },
  {
    id: 'explosiveness_062',
    name: 'Plyometric Bar Muscle-Up Explosive Transition',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: High-Velocity Latissimus Drive, Triceps Dip Transition | Params: 4 Sets × 3 Reps • 180s Rest. From dead hang on pull-up bar, initiate hollow kip-pull driving hips aggressively toward bar; pop chest over and snap elbows into straight-arm support.'
  },
  {
    id: 'explosiveness_063',
    name: 'Unilateral Depth-Drop to Horizontal Single-Leg Bound',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Unilateral Horizontal RSI (hRSI), Achilles Tendon Stiffness | Params: 4 Sets × 4 Reps/Leg • 150s Rest. Step off 35cm elevation onto single midfoot; absorb instantaneously (<210ms) and project forward maximally down lane before balanced stick.'
  },
  {
    id: 'explosiveness_064',
    name: 'Explosive Archer Plyo Push-Up Lateral Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Unilateral Pectoral-Triceps Overload, Scapular Stability | Params: 4 Sets × 4 Reps/Side • 150s Rest. Take wide-arm push-up stance; shift weight onto left arm while keeping right straight, then explode upward gliding body sideways onto right arm.'
  },
  {
    id: 'explosiveness_065',
    name: 'Heavy Backpack 20kg Depth-Drop Vertical Jump',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Supramaximal Eccentric-Concentric Coupling, Type IIx Motor Units | Params: 4 Sets × 4 Reps • 180s Rest. Strap snug 20kg backpack across shoulders; drop off 30cm step and violently redirect loaded downward momentum into max vertical rebound.'
  },
  {
    id: 'explosiveness_066',
    name: 'Plyometric Handstand Wall-Bounce Push-Off',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Deltoid-Triceps Vertical RFD, Trunk Co-Contraction | Params: 4 Sets × 4 Reps • 150s Rest. Kick into wall-facing handstand; descend rapidly bending elbows 30-45° then punch floor forcefully clearing palms 3-5cm cleanly off mat.'
  },
  {
    id: 'explosiveness_067',
    name: 'Rear-Hip Clapping Superman Plyo Push-Up',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Whole-Body Flight Impulse, Pectoral Peak Power | Params: 4 Sets × 4 Reps • 150s Rest. From rigid plank, drive palms violently off floor propelling entire body airborne horizontal to ground; clap thighs or behind back and land softly.'
  },
  {
    id: 'explosiveness_068',
    name: 'French Contrast Home Complex: Isometric-Plyo-Sprint',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Full Force-Velocity Spectrum PAPE (Dietz/Cometti) | Params: 3 Rounds • 180s Rest. Execute 5s max isometric wall push-drive, rest 10s, perform 4 depth jumps, 4 band-resisted speed squat jumps, and 4 band-assisted overspeed jumps.'
  },
  {
    id: 'explosiveness_069',
    name: 'Alternating Single-Leg Bounding Max Stride Series',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Peak Horizontal Sprint Power (Pmax), Hip Flexor Snap | Params: 4 Sets × 6 Continuous Bounds • 150s Rest. Drive knee high and project maximally from single leg to opposite leg across 20m lane emphasizing crisp <180ms ground strikes.'
  },
  {
    id: 'explosiveness_070',
    name: 'Backpack 18kg Single-Leg Countermovement Jump',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Unilateral Loaded Power Output, Hip/Knee Stability | Params: 4 Sets × 4 Reps/Leg • 150s Rest. Balance on one foot wearing tight 18kg backpack; dip smoothly and fire vertically without valgus collapse.'
  },
  {
    id: 'explosiveness_071',
    name: 'Aztec Explosive Pike-Toe Touch Push-Up',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Anterior Chain Snap, Explosive Push-Pike Coupling | Params: 4 Sets × 3 Reps • 150s Rest. Launch violently off floor from push-up; snap hips into airborne V-pike tapping fingertips to toes mid-air before snapping legs back into plank landing.'
  },
  {
    id: 'explosiveness_072',
    name: 'Heavy Band Double-Foot Overspeed Depth Rebound',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Supramaximal Shortening Velocity, Fast-SSC Threshold | Params: 4 Sets × 4 Reps • 150s Rest. Hold overhead heavy-tension band unloading ~20% BW; drop off 40cm riser and rocket vertically at maximal takeoff velocity.'
  },
  {
    id: 'explosiveness_073',
    name: 'Explosive Pseudo-Planche Lean Plyo Hop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Anterior Deltoids, Biceps Tendon, Straight-Arm Press Leverage | Params: 4 Sets × 5 Reps • 150s Rest. Lean shoulders forward well past fingertips in protraction; bend arms slightly and punch floor explosively hopping forward-upward 5cm.'
  },
  {
    id: 'explosiveness_074',
    name: 'Backpack 15kg Single-Leg Broad Hop-to-Vertical',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Multi-Planar Loaded Unilateral SSC Redirection | Params: 4 Sets × 3 Reps/Leg • 150s Rest. Wear 15kg pack; perform single-leg horizontal hop and instantaneously convert braking impulse into maximal vertical takeoff on same leg.'
  },
  {
    id: 'explosiveness_075',
    name: 'Heavy Band Anchor Explosive Rotational Hip Toss',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Transverse Kinetic Chain, Oblique Peak Angular Velocity | Params: 4 Sets × 5 Reps/Side • 120s Rest. Stack two heavy resistance bands laterally; load back hip deeply and unleash violent rotational drive rotating trailing heel cleanly.'
  },
  {
    id: 'explosiveness_076',
    name: 'Explosive Pull-Up Belly-to-Bar Dynamic Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Lats, Teres Major, Elbow Flexor High-Velocity Pull | Params: 4 Sets × 4 Reps • 150s Rest. From dead hang, initiate violent lat depression and whip torso straight upward until lower sternum/navel clears pull-up bar height.'
  },
  {
    id: 'explosiveness_077',
    name: 'Backpack 20kg Broad-to-Tuck Continuous Bound',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Dual-Vector Elastic Power | Params: 4 Sets × 3 Complexes • 180s Rest. Wearing strapped 20kg pack, execute max broad jump and immediately rebound upward tucking knees high before absorbing cleanly.'
  },
  {
    id: 'explosiveness_078',
    name: 'Barbell Full Floor Clean and Split Jerk',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.2,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Peak Systemic Power (W/kg), Triple Extension, Overhead Split | Params: 5 Sets × 2 Reps • 180s Rest. Clean barbell cleanly from floor into front rack; dip shallowly and drive bar overhead splitting feet rapidly into rock-solid overhead lock.'
  },
  {
    id: 'explosiveness_079',
    name: 'Barbell Low-Block Explosive Power Snatch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Peak Rate of Force Development from Dead-Stop Blocks | Params: 4 Sets × 3 Reps • 150s Rest. Rest barbell on blocks below knee eliminating eccentric rebound; generate instantaneous concentric triple extension snatching overhead.'
  },
  {
    id: 'explosiveness_080',
    name: 'Barbell Contrast: Heavy Squat + Depth Jump',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Post-Activation Performance Enhancement (Seitz & Haff) | Params: 4 Rounds × (2 Squats @ 87% 1RM + 4m Rest + 4 Depth Jumps) • 180s Rest. Heavy axial squat excites high-threshold motor units driving superior jump power.'
  },
  {
    id: 'explosiveness_081',
    name: 'Barbell Split Snatch Overhead Catch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Asymmetric Foot-Speed Transition, Second-Pull RFD | Params: 4 Sets × 3 Reps • 150s Rest. Execute maximal second-pull hip brush and snap legs swiftly into fore-aft split receiving wide-grip barbell overhead.'
  },
  {
    id: 'explosiveness_082',
    name: 'Cable Unilateral Split-Stance Explosive Chop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.3,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Unilateral Hip-Torso Rotational Separation | Params: 4 Sets × 5 Reps/Side • 120s Rest. Hold heavy-moderate high cable in narrow split stance; violently snap torso and arm diagonally across lead knee maintaining razor balance.'
  },
  {
    id: 'explosiveness_083',
    name: 'Machine Single-Leg Hack Squat Plyo Push-Off',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Unilateral Guided Ballistic Knee-Hip Extension | Params: 4 Sets × 5 Reps/Leg • 120s Rest. Set moderate sled load on 45° hack squat; lower cleanly to 75° knee angle then fire single leg launching foot briefly off footplate.'
  },
  {
    id: 'explosiveness_084',
    name: 'EZ-Bar Contrast Floor Press + Clap Push-Up',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Upper-Body PAPE Complex, Peak Triceps-Pec Drive | Params: 4 Rounds × (3 Heavy EZ Press + 4m Rest + 4 Clap Push-Ups) • 180s Rest. Heavy pin-stop press potentiates myosin phosphorylation boosting subsequent clap flight height.'
  },
  {
    id: 'explosiveness_085',
    name: 'Cable Heavy Low-to-High Sled-Step Pull Drive',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Triple-Extension Pulling Power, Posterior Oblique Sling | Params: 4 Sets × 5 Reps/Side • 120s Rest. Start crouched facing low heavy pulley; drive violently rearward through lead heel and pull handle explosively past hip.'
  },

  // =========================================================================
  // ELITE TIER (15 Exercises: 11 Home, 4 Gym) | Score: 9.3 - 10.0
  // Peak human anatomy tiers: hyper-advanced levers, severe mechanical
  // disadvantage, static-active launch holds, heavy backpack/vest load,
  // EXCLUSIVE Strict 1.5 Protocol ('1.5' in name & 'Strict 1.5 Protocol' in instructions).
  // =========================================================================
  {
    id: 'explosiveness_086',
    name: 'Hyper-Advanced Explosive Maltese Press-Out 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Anterior Deltoids, Coracobrachialis, Pec-Biceps Tendon Lever | Params: 4 Sets × 3 Reps • 240s Rest. Strict 1.5 Protocol wearing 12kg ballast vest/pack on wide low parallette blocks: lower straight-arm wide maltese lever smoothly, press explosively to full height, dip halfway back into peak torque disadvantage, and drive violently to lockout.'
  },
  {
    id: 'explosiveness_087',
    name: 'Weighted 28kg Depth Jumps 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Maximal Fast-SSC Achilles & Patellar Elastic Recoil | Params: 4 Sets × 3 Reps • 240s Rest. Strict 1.5 Protocol wearing 28kg tight ballast pack: step off 45cm step, rebound explosively with <190ms contact to full vertical height, immediately drop into half-depth loaded tuck bounce, and fire a second max vertical jump.'
  },
  {
    id: 'explosiveness_088',
    name: 'Hyper-Advanced Weighted Planche-to-Handstand Pop 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Deltoids, Triceps, Serratus Severe Mechanical Lever | Params: 4 Sets × 3 Reps • 240s Rest. Strict 1.5 Protocol wearing 10kg ballast vest/pack: hold 2s static-active straddle planche launch, explode smoothly overhead to handstand, lower halfway back into bent-arm planche hover, and fire violently back to lockout.'
  },
  {
    id: 'explosiveness_089',
    name: 'Weighted 24kg Single-Leg Step Depth Jump 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Unilateral Peak Power & Tendon Stiffness | Params: 4 Sets × 3 Reps/Leg • 210s Rest. Strict 1.5 Protocol wearing 24kg backpack: drop off 35cm step onto single foot, rebound explosively upward, drop into crisp half-squat reactive pulse, and launch straight onto high target box.'
  },
  {
    id: 'explosiveness_090',
    name: 'Hyper-Advanced Heavy-Vest Plyo Muscle-Up 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Latissimus Dorsi, Pectorals, Triceps Ballistic Transition | Params: 4 Sets × 3 Reps • 240s Rest. Strict 1.5 Protocol wearing 16kg pack: explode from dead hang over bar to straight-arm lock, drop halfway into deep chest-to-bar transition pause, and punch violently back overhead.'
  },
  {
    id: 'explosiveness_091',
    name: 'Weighted 20kg One-Arm Plyo Push-Up Drive 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Unilateral Pectoral-Triceps Extreme RFD | Params: 4 Sets × 3 Reps/Arm • 210s Rest. Strict 1.5 Protocol wearing 20kg vest/pack: descend deep single-arm push-up, drive palm cleanly airborne, absorb into half-depth static-active bounce, and fire maximally back up.'
  },
  {
    id: 'explosiveness_092',
    name: 'Hyper-Advanced Front-Lever Explosive Pull-Pop 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Horizontal Lat-Scapular Ballistic Lever | Params: 4 Sets × 3 Reps • 240s Rest. Strict 1.5 Protocol with 8kg vest/pack: freeze 2s horizontal front lever, pull explosively touching hips to bar, release halfway back into horizontal torque freeze, and snap violently back to bar.'
  },
  {
    id: 'explosiveness_093',
    name: 'Static-Active Iso-Launch 30kg Broad Bound 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Horizontal F0 Force Impulse, Hip Extensors | Params: 4 Sets × 3 Reps • 210s Rest. Strict 1.5 Protocol wearing 30kg ballast pack: hold 3s deep isometric crouch launch stance, explode maximally horizontally, rebound instantaneously from half-squat stick, and fire forward again.'
  },
  {
    id: 'explosiveness_094',
    name: 'Heavy-Band Supramaximal Overspeed Depth Rebound 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Extreme Fast-SSC Velocity Threshold (<170ms GCT) | Params: 4 Sets × 3 Reps • 210s Rest. Strict 1.5 Protocol gripping overhead dual heavy bands: drop off 50cm riser, rocket vertically at overspeed, drop halfway into stiff knee rebound, and launch maximally again.'
  },
  {
    id: 'explosiveness_095',
    name: 'Hyper-Advanced Freestanding HSPU Plyo Pop 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Extreme Overhead Vertical Ballistics & Balance | Params: 4 Sets × 2 Reps • 240s Rest. Strict 1.5 Protocol in freestanding handstand: drop deep head-to-floor, punch hands cleanly off mat catching balance, dip halfway down into active hover, and explode back to vertical lock.'
  },
  {
    id: 'explosiveness_096',
    name: 'Weighted 26kg Single-Leg Broad-to-Vertical Bound 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Multi-Vector Unilateral Peak Power Output | Params: 4 Sets × 3 Reps/Leg • 210s Rest. Strict 1.5 Protocol wearing 26kg pack: launch single-leg horizontal hop, rebound vertically with minimal ground contact, drop into half-depth loaded pulse, and drive straight up.'
  },
  {
    id: 'explosiveness_097',
    name: 'Heavy Power Clean 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Maximal Systemic Triple Extension, Peak Wattage Output | Params: 5 Sets × 2 Reps • 240s Rest. Strict 1.5 Protocol @ 82-88% 1RM: explode barbell from floor into crisp power-clean rack catch, drop halfway into front-squat braking hold, drive upward, and re-dip violently into final rack lock.'
  },
  {
    id: 'explosiveness_098',
    name: 'Barbell Heavy Split Jerk Overhead Lock 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Lower-to-Upper Peak Power Transfer, Split Foot Speed | Params: 5 Sets × 2 Reps • 240s Rest. Strict 1.5 Protocol @ 85% 1RM: drive bar violently off clavicles into deep split catch, absorb halfway down into static-active overhead lunge pause, and drive forcefully back up to feet-together lock.'
  },
  {
    id: 'explosiveness_099',
    name: 'Smith Machine Heavy Ballistic Bench Throw 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.4,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Peak Upper-Body Velocity & Power (50% 1RM), Pec-Triceps | Params: 4 Sets × 3 Reps • 210s Rest. Strict 1.5 Protocol in guided Smith rack: lower barbell smoothly to sternum, explode bar airborne out of fingertips, catch descending load into half-range isometric braking pulse, and rocket up again.'
  },
  {
    id: 'explosiveness_100',
    name: 'Cable Heavy Rotational Kinetic Whip Drive 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.3,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Supramaximal Transverse-Plane Kinetic Chain Power | Params: 4 Sets × 3 Reps/Side • 180s Rest. Strict 1.5 Protocol on heavy cable stack: initiate explosive rear-hip whip launching handle across trunk, absorb halfway back into peak oblique stretch-pause, and fire violently through full extension.'
  },

  // =========================================================================
  // BATCH 2: BEGINNER TIER (22 Exercises: 16 Home, 6 Gym) | Score: 4.0 - 6.0
  // Foundational ballistic-intent overcoming pulses, penultimate-step braking,
  // cluster-rest plyo rebounds, and supported low-impact SSC patterns.
  // =========================================================================
  {
    id: 'explosiveness_101',
    name: 'Doorframe Overcoming Isometric Vertical Pulse',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.5,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Early-Phase Neural Drive (0-100ms RFD), Deltoids (Tillin/Folland) | Params: 4 Sets × 5×1s Pulses • 60s Rest. Stand inside sturdy doorframe pressing wrists upward against top lintel; fire maximal ballistic-intent 1-second bursts rather than slow ramps to sharpen motor unit discharge rate without joint impact.'
  },
  {
    id: 'explosiveness_102',
    name: 'Penultimate-Step Two-Foot Brake-to-Stick Drill',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.8,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Penultimate Braking Impulse, Eccentric Quads (Dos Santos/Nimphius) | Params: 3 Sets × 6 Reps • 60s Rest. Jog two brisk steps forward across room; drop center of mass sharply onto penultimate stride heel-to-midfoot and freeze cleanly in two-foot athletic crouch.'
  },
  {
    id: 'explosiveness_103',
    name: 'Cluster-Rest Split-Switch Pogo Bounce',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Phosphocreatine Preservation, Ankle Elasticity (Tufano/Haff) | Params: 3 Sets × (2+2+2) Reps • 15s Intra-Set Rest. Perform two crisp low-height split-stance forefoot switches, pause 15s to clear acute fatigue, and repeat keeping ground contact brisk.'
  },
  {
    id: 'explosiveness_104',
    name: 'Chair-Assisted Single-Leg Step-Off Soft Stick',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Unilateral Eccentric Force Absorption, Hip Stabilizers | Params: 3 Sets × 6 Drops/Side • 60s Rest. Rest fingertips lightly on chair back; step forward off 15cm thick book or low step and land quietly onto single midfoot holding solid knee alignment for 2s.'
  },
  {
    id: 'explosiveness_105',
    name: 'Towel-Anchor Ballistic-Intent Row Twitch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.4,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Posterior Shoulder & Lat Early-Phase RFD (Lum/Barbosa) | Params: 4 Sets × 5×1s Pulls • 60s Rest. Loop sturdy bath towel around closed doorknob/post; pull violently with instant ballistic intent for 1s bursts without body lean.'
  },
  {
    id: 'explosiveness_106',
    name: 'Light Band Band-Driven Overhead Slam Whip',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.1,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Latissimus Dorsi, Rectus Abdominis, Downward Acceleration | Params: 3 Sets × 8 Reps • 60s Rest. Anchor light band overhead above doorway; raise arms slowly over 2s then violently rip hands down toward front pockets snapping hips slightly back.'
  },
  {
    id: 'explosiveness_107',
    name: 'Floor Prone Scapular Punch-Up Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Serratus Anterior, Pectoral Starting Drive | Params: 3 Sets × 8 Reps • 60s Rest. Start with knees down in modified plank; sink chest gently toward floor over 2s then punch hands upward cleanly breaking floor contact slightly.'
  },
  {
    id: 'explosiveness_108',
    name: 'Light Backpack Eccentric-Slow Vertical Rise',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.2,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Concentric Triple Extension, Ankle-Knee Drive | Params: 3 Sets × 6 Reps • 75s Rest. Wear snug 5kg backpack; lower 3s into quarter-squat then fire upward onto high tiptoes at maximum concentric velocity without leaving floor.'
  },
  {
    id: 'explosiveness_109',
    name: 'Low-Step Lateral Two-Foot Hop-Over Drill',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Frontal-Plane Peroneal-Achilles Spring | Params: 3 Sets × 10 Hops • 60s Rest. Stand beside rolled bath towel or 8cm foam block; hop lightly side-to-side with knees soft and stiff ankles maintaining uniform bounce rhythm.'
  },
  {
    id: 'explosiveness_110',
    name: 'Supine Bridge Single-Leg Heel Drive Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Unilateral Gluteus Maximus & Hamstring Concentric RFD | Params: 3 Sets × 8 Reps/Leg • 60s Rest. Lie supine with one heel planted and opposite knee tucked; lower hips 2s almost to mat then violently snap hips to full bridge extension.'
  },
  {
    id: 'explosiveness_111',
    name: 'Light Band Seated Upright Speed Face-Pull',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.5,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Rear Deltoids, External Rotators, Mid-Trapezius | Params: 3 Sets × 8 Reps • 60s Rest. Sit upright holding light band anchored ahead; extend forward controlled for 2s then snap wrists swiftly toward forehead elbows high.'
  },
  {
    id: 'explosiveness_112',
    name: 'Wall-Supported Rapid Calf-Drop-to-Rebound',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Achilles Fast-SSC Braking & Recoil | Params: 3 Sets × 8 Contacts • 60s Rest. Hold wall lightly on high tiptoes; snap heels downward nearly touching ground and immediately rebound onto balls of feet.'
  },
  {
    id: 'explosiveness_113',
    name: 'Light Band Lateral Shuffle Resistance Burst',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Hip Abductors, Lateral Push-Off Impulse | Params: 3 Sets × 6 Steps/Side • 75s Rest. Anchor light band laterally at waist; sink into athletic crouch and explode sideways for two rapid shuffles before controlled reset.'
  },
  {
    id: 'explosiveness_114',
    name: 'Floor Quadruped Rapid Shoulder-Tap Snap',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Upper-Limb Reactive Stability, Serratus, Core Anti-Rotation | Params: 3 Sets × 10 Taps • 60s Rest. Hold knees hovering 3cm off floor in bear plank; explosively lift one hand to tap opposite shoulder and plant immediately without hip sway.'
  },
  {
    id: 'explosiveness_115',
    name: 'Light Backpack Hip-Snap Good Morning Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Spinal Erectors, Hamstrings, Posterior Hip RFD | Params: 3 Sets × 6 Reps • 75s Rest. Wear snug 5kg backpack; hinge torso forward smoothly over 2s then drive hips forward at maximal crisp speed ending tall.'
  },
  {
    id: 'explosiveness_116',
    name: 'Standing Arm-Swing Countermovement Rehearsal Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.2,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Proximal-to-Distal Arm-Leg Coordination | Params: 3 Sets × 8 Reps • 60s Rest. Practice synchronized downward arm whip into quarter-squat followed by rapid upward arm swing onto tiptoes without full takeoff.'
  },
  {
    id: 'explosiveness_117',
    name: 'Rack-Pinned Overcoming Isometric Mid-Thigh Pulse',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Peak Systemic Early RFD (Lum/Barbosa/Haff) | Params: 4 Sets × 4×1s Pulses • 90s Rest. Set unloaded barbell beneath immovable mid-thigh safety pins; pull upward with instantaneous maximal ballistic intent for crisp 1s bursts.'
  },
  {
    id: 'explosiveness_118',
    name: 'Cable Seated V-Bar Concentric Speed Row',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.6,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Latissimus Dorsi, Rhomboids, Pulling Velocity | Params: 3 Sets × 8 Reps • 75s Rest. Select light stack; stretch lats smoothly over 2s then violently pull handle to lower sternum decelerating cleanly at pause.'
  },
  {
    id: 'explosiveness_119',
    name: 'Machine Assisted Dip Explosive Upward Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.5,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Lower Pectorals, Triceps Brachii Concentric Velocity | Params: 3 Sets × 6 Reps • 75s Rest. Set generous counterweight assistance; descend controlled for 2s to 90° elbow angle then accelerate violently to top lockout.'
  },
  {
    id: 'explosiveness_120',
    name: 'EZ-Bar Standing Controlled-Dip Speed Curl',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.2,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Elbow Flexor Concentric Acceleration, Brachioradialis | Params: 3 Sets × 8 Reps • 60s Rest. Hold light EZ-bar at thighs; lower 2s cleanly then flex elbows at peak crisp velocity stopping cleanly at top without torso swing.'
  },
  {
    id: 'explosiveness_121',
    name: 'Machine Seated Calf Raise Concentric Toe-Snap',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.3,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Soleus Fast-Twitch Drive, Plantarflexion RFD | Params: 3 Sets × 8 Reps • 60s Rest. Load light plate weight; lower heels smoothly for 2s into deep dorsiflexion stretch then snap upward explosively onto high toes.'
  },
  {
    id: 'explosiveness_122',
    name: 'Cable High-Pulley Straight-Arm Speed Chop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.7,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Lats, Teres Major, Anterior Core Brace | Params: 3 Sets × 8 Reps • 60s Rest. Stand facing high pulley with light straight bar; raise arms slowly over 2s then chop bar swiftly down to thighs keeping elbows locked.'
  },

  // =========================================================================
  // INTERMEDIATE TIER (38 Exercises: 26 Home, 12 Gym) | Score: 6.1 - 8.0
  // Cluster-rest jump maintenance, accommodating band velocity curves,
  // lateral penultimate-step cuts, explosive push-up variations, VBT barbells.
  // =========================================================================
  {
    id: 'explosiveness_123',
    name: 'Cluster-Set Countermovement Jump Velocity Block',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Peak Jump Power Preservation (Tufano/Haff) | Params: 4 Sets × (2+2+2) Reps • 15s Intra-Set Rest. Perform two all-out vertical jumps, rest strictly 15s to resynthesize ATP-PCr, and repeat twice more maintaining >95% apex height.'
  },
  {
    id: 'explosiveness_124',
    name: 'Penultimate-Step Lateral 90-Degree Cut Burst',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Horizontal-to-Lateral Braking & Re-Acceleration (Dos Santos) | Params: 4 Sets × 4 Cuts/Side • 90s Rest. Sprint 3 rapid steps forward, plant hard on penultimate heel lowering hips, pivot 90°, and explode laterally for 3m.'
  },
  {
    id: 'explosiveness_125',
    name: 'Dive-Drop Reactive Chest-Clap Push-Up',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Upper-Body Fast-SSC Amortization, Pectoral Peak Power | Params: 4 Sets × 4 Reps • 120s Rest. Start crouched on high fingertips or elevated fists; drop torso briskly onto flat palms and explode into forceful chest-height clap.'
  },
  {
    id: 'explosiveness_126',
    name: 'Band-Loaded Accommodating Speed Push-Up',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Accommodating Terminal Velocity, Triceps-Pec Drive (Suchomel) | Params: 4 Sets × 6 Reps • 90s Rest. Loop medium resistance band across shoulder blades pinned under palms; descend fast and accelerate through rising band tension cleanly.'
  },
  {
    id: 'explosiveness_127',
    name: 'Static-to-Explosive Dead-Start Squat Jump',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Pure Concentric Starting RFD (Zero Pre-Stretch) | Params: 4 Sets × 5 Reps • 120s Rest. Sink to parallel squat, hold completely motionless for 2 full seconds eliminating elastic energy, then blast vertically off floor.'
  },
  {
    id: 'explosiveness_128',
    name: 'Split-Stance Band-Resisted Vertical Acceleration Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Unilateral Hip-Knee Accommodating Drive | Params: 4 Sets × 5 Reps/Leg • 90s Rest. Pin heavy band beneath lead foot looping over shoulders; drop into split lunge and drive lead hip vertically against rising band force.'
  },
  {
    id: 'explosiveness_129',
    name: 'Backpack 12kg Continuous Ankle Stiffness Pogo',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Achilles Tendon Stiffness, Sub-200ms Ground Contact | Params: 4 Sets × 10 Contacts • 90s Rest. Wear snug 12kg backpack; bounce rhythmically on balls of feet with minimal knee bend maximizing vertical height per contact.'
  },
  {
    id: 'explosiveness_130',
    name: 'Lateral Crossover-Step Explosive First-Step Launch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Lateral-to-Sprint Hip Opening, Adductor-Glute Power | Params: 4 Sets × 4 Launches/Side • 90s Rest. Hold low athletic stance; drive off trailing inside edge crossing lead leg forcefully across body into violent 3-step horizontal burst.'
  },
  {
    id: 'explosiveness_131',
    name: 'Backpack 10kg Broad-Jump Soft-Stick Cluster',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Horizontal Loaded Impulse Preservation (Tufano) | Params: 4 Sets × (2+2) Reps • 20s Intra-Set Rest. Wearing snug 10kg pack, execute two maximal broad jumps separated by 20s recovery preserving peak horizontal distance.'
  },
  {
    id: 'explosiveness_132',
    name: 'Two-Point Stance Reactive Audio-Cue Sprint Burst',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Reactive Neuromuscular Readiness, F0 Horizontal Drive | Params: 4 Sets × 4 Starts • 90s Rest. Hold coiled two-point sprinter lean; on timer beep, violently drive trailing shin low and forward executing 4 explosive piston strides.'
  },
  {
    id: 'explosiveness_133',
    name: 'Explosive Diamond-to-Wide Plyo Push-Up',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Triceps-to-Pectoral Dynamic Width Transfer | Params: 4 Sets × 6 Reps • 90s Rest. Press explosively from narrow diamond hand position catching cleanly in wide stance, then explode back inward to narrow stance.'
  },
  {
    id: 'explosiveness_134',
    name: 'Backpack 14kg Bulgarian Split Concentric Jump',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Unilateral Loaded Hip-Knee Power Output | Params: 4 Sets × 5 Reps/Leg • 120s Rest. Rest rear instep on couch edge wearing tight 14kg pack; lower smoothly and launch front foot cleanly 10-15cm off floor.'
  },
  {
    id: 'explosiveness_135',
    name: 'Band-Resisted Backpedal-to-Forward Break Burst',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Penultimate Posterior-to-Anterior Redirection (Dos Santos) | Params: 4 Sets × 4 Reps • 90s Rest. Anchor band ahead at waist; backpedal 3 brisk steps, plant rear foot hard flexing knee/ankle, and explode forward riding band pull.'
  },
  {
    id: 'explosiveness_136',
    name: 'Stair-Height Box-to-Box Continuous Jump Sequence',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Repeated Fast-SSC Lower-Limb Stiffness | Params: 4 Sets × 4 Sequences • 120s Rest. Leap explosively up two stair risers, immediately rebound off step landing up next two risers minimizing mid-step dwell time.'
  },
  {
    id: 'explosiveness_137',
    name: 'Prone Floor-Launch Explosive Tuck-Up Snap',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Anterior Trunk Flexion RFD, Iliopsoas, Rectus Abdominis | Params: 4 Sets × 6 Reps • 75s Rest. Lie flat hollow-body extended; violently snap ribs and shins skyward simultaneously meeting fingertips at toes in crisp V-snap.'
  },
  {
    id: 'explosiveness_138',
    name: 'Resistance Band High-Pull Vertical Triple Extension',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Proximal-to-Distal Pull Sequencing, Traps, Hip Extensors | Params: 4 Sets × 6 Reps • 90s Rest. Stand wide atop heavy loop band; hinge to mid-shin then fire ankles, knees, and hips upward driving elbows high above clavicles.'
  },
  {
    id: 'explosiveness_139',
    name: 'Doorframe Pull-Up Bar Explosive Chest-Snap',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Fast-Twitch Latissimus Dorsi, Scapular Depressors | Params: 4 Sets × 4 Reps • 120s Rest. Hang from pull-up bar with zero swing; pull violently straight upward driving upper sternum cleanly toward bar releasing fingertips briefly at peak.'
  },
  {
    id: 'explosiveness_140',
    name: 'Backpack 12kg Rotational Step-Out Power Chop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Transverse Kinetic Chain Braking & Acceleration | Params: 4 Sets × 6 Reps/Side • 90s Rest. Grip loaded 12kg pack handles; coil back over rear hip, step out aggressively, and whip pack horizontally stopping crisply with obliques.'
  },
  {
    id: 'explosiveness_141',
    name: 'Continuous Lateral Skater-to-Vertical Hop Complex',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Multi-Planar SSC Vector Redirection, Gluteus Medius | Params: 4 Sets × 4 Reps/Side • 90s Rest. Bound laterally 1.5m onto outside foot; instantly absorb and rocket straight vertically off that same single leg.'
  },
  {
    id: 'explosiveness_142',
    name: 'Dual-Band Explosive Squat Thrust-to-Overhead Drive',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Global Triple-Extension Power, Shoulder Lockout Velocity | Params: 4 Sets × 6 Reps • 90s Rest. Stand atop medium band racked at shoulders; dip sharply into half-squat and blast legs + arms upward punching skyward.'
  },
  {
    id: 'explosiveness_143',
    name: 'Wall-Facing Lateral Crossover Hip-Turn Burst',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.7,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Rotational Pelvis-Shoulder Dissociation, Sprint Start | Params: 4 Sets × 5 Starts/Side • 75s Rest. Stand sideways to clear floor lane; snap back hip rapidly 90° and fire two explosive acceleration steps forward.'
  },
  {
    id: 'explosiveness_144',
    name: 'Backpack 10kg 180-Degree Jump-Turn Stick',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Rotational Takeoff Impulse & Torsional Landing Braking | Params: 4 Sets × 4 Jumps/Dir • 90s Rest. Wear snug 10kg backpack; dip rapidly, explode vertically rotating 180° mid-air, and absorb silently in balanced stance.'
  },
  {
    id: 'explosiveness_145',
    name: 'Elevated-Hand Reverse-Angle Explosive Push-Up',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Clavicular Pectorals, Serratus Upward Launch | Params: 4 Sets × 6 Reps • 90s Rest. Place hands atop sturdy 25cm step; drop chest rapidly and drive palms violently off surface aiming for maximal shoulder elevation.'
  },
  {
    id: 'explosiveness_146',
    name: 'Heavy Band Resisted Horizontal Frog-Jump Bound',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Deep-Flexion Glute-Hamstring Horizontal F0 Power | Params: 4 Sets × 5 Bounds • 90s Rest. Anchor waist band behind; drop into deep sumosquat with arms back and leap forcefully forward resisting escalating elastic pull.'
  },
  {
    id: 'explosiveness_147',
    name: 'Backpack 12kg Single-Arm Clean-to-Split Catch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Unilateral Hip-Extension Pull, Anti-Lateral-Flexion Core | Params: 4 Sets × 5 Reps/Arm • 90s Rest. Swing 12kg backpack handle from mid-shin; fire hip aggressively and punch elbow forward catching pack at shoulder in crisp shallow split.'
  },
  {
    id: 'explosiveness_148',
    name: 'Rapid Double-Hop Over 20cm Hurdle-to-Sprint',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Vertical-to-Horizontal Transition RFD | Params: 4 Sets × 4 Sequences • 120s Rest. Rebound swiftly over two 20cm household hurdles/cushions on two feet and immediately drop torso into 3-step maximal sprint drive.'
  },
  {
    id: 'explosiveness_149',
    name: 'Barbell Cluster-Set Optimum-Power Jump Squat',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: MPV ~1.0 m/s Cluster Maintenance (Tufano/Loturco) | Params: 4 Sets × (2+2) Reps • 20s Intra-Set Rest. Load 30% 1RM across upper traps; execute 2 maximal jump squats, rack bar for 20s ATP-PCr recovery, then blast 2 more reps.'
  },
  {
    id: 'explosiveness_150',
    name: 'Barbell Band-Accommodated Speed Back Squat',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Variable Resistance Acceleration, Knee-Hip RFD (Suchomel) | Params: 4 Sets × 4 Reps • 120s Rest. Combine 50% 1RM bar weight with ~20% accommodating band tension; descend crisp 2s and drive maximally through entire lockout without heel lift.'
  },
  {
    id: 'explosiveness_151',
    name: 'Barbell Mid-Hang Power Clean from Blocks',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 8.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Dead-Stop Second-Pull Power, Vertical Bar Velocity | Params: 4 Sets × 3 Reps • 150s Rest. Rest barbell on mid-thigh blocks eliminating countermovement; fire ankles, knees, and hips explosively racking bar cleanly on anterior deltoids.'
  },
  {
    id: 'explosiveness_152',
    name: 'Barbell Overhead Push Press from Pins',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Concentric Shoulder-Triceps Starting RFD | Params: 4 Sets × 4 Reps • 120s Rest. Set barbell on rack pins at chin level; brace core tight beneath bar and launch straight overhead at peak concentric bar speed.'
  },
  {
    id: 'explosiveness_153',
    name: 'Cable Half-Kneeling Explosive Oblique Anti-Chop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Diagonal Kinetic Sling, External Oblique RFD | Params: 4 Sets × 6 Reps/Side • 90s Rest. Kneel perpendicular to low-to-high cable; initiate from rear glute firing handle diagonally upward across shoulder with locked hip.'
  },
  {
    id: 'explosiveness_154',
    name: 'Machine Horizontal Leg Press Ballistic Launch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Lower-Body Peak Concentric Power (40% 1RM) | Params: 4 Sets × 5 Reps • 120s Rest. Flex knees to 90° on guided leg press; drive maximally projecting entire sled upward so feet briefly lose plate contact before soft catch.'
  },
  {
    id: 'explosiveness_155',
    name: 'EZ-Bar Explosive Upright Row-to-Overhead Catch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Upper Trapezius, Deltoids, Hip-to-Shoulder Drive | Params: 4 Sets × 5 Reps • 90s Rest. Hinge EZ-bar to mid-thigh; fire hips explosively pulling bar past chest and punch cleanly underneath into crisp overhead lock.'
  },
  {
    id: 'explosiveness_156',
    name: 'Barbell Speed Deadlift with Band Resistance',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Starting Strength + Peak Lockout RFD (55% 1RM + Bands) | Params: 5 Sets × 2 Reps • 90s Rest. Pin resistance bands over barbell anchored beneath rack; pull maximally off floor accelerating straight through top lockout.'
  },
  {
    id: 'explosiveness_157',
    name: 'Cable Split-Stance Double-Arm Explosive Chest Punch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Horizontal Pushing Power, Ground-to-Palm Impulse | Params: 4 Sets × 6 Reps • 90s Rest. Face away from dual mid-pulley cables in split stance; drive off back ball of foot punching both handles forward at peak speed.'
  },
  {
    id: 'explosiveness_158',
    name: 'Machine Pendulum Squat Controlled-Drop Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Deep-Knee Concentric Acceleration, Quadriceps RFD | Params: 4 Sets × 5 Reps • 120s Rest. Lower briskly to full flexion on pendulum squat using 45% 1RM; violently reverse direction popping heels briefly onto toes at top.'
  },
  {
    id: 'explosiveness_159',
    name: 'EZ-Bar Bench-Supported Explosive Bent-Over Row',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Mid-Back Fast-Twitch Fibers, Posterior Deltoid Drive | Params: 4 Sets × 6 Reps • 90s Rest. Support chest on 30° incline bench holding EZ-bar; pull explosively upward touching bench bottom at maximal velocity.'
  },
  {
    id: 'explosiveness_160',
    name: 'Barbell Dynamic Behind-Neck Push Jerk',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Pure Vertical Bar Path Power, Thoracic Extension | Params: 4 Sets × 4 Reps • 120s Rest. Rest barbell across upper traps; execute sharp vertical dip-drive and drop crisply beneath bar locking elbows straight overhead.'
  },

  // =========================================================================
  // ADVANCED TIER (25 Exercises: 17 Home, 8 Gym) | Score: 8.1 - 9.2
  // 3-4 years training history: overcoming-iso contrast complexes, unilateral
  // high-velocity SSC hops, explosive gymnastic pulls/pushes, heavy Olympic complexes.
  // =========================================================================
  {
    id: 'explosiveness_161',
    name: 'Overcoming-Iso + Depth Jump Home PAPE Complex',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Early-Phase Neural Potentiation & Fast-SSC (Lum/Seitz) | Params: 4 Rounds × (3s Max Wall-Push Drive + 3m Rest + 4 Depth Jumps) • 180s Rest. Maximal isometric push excites high-threshold motor units driving superior jump RSI.'
  },
  {
    id: 'explosiveness_162',
    name: 'Explosive Single-Arm Clap Plyo Push-Up Attempt',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Unilateral Pectoral-Triceps Peak Power, Trunk Anti-Rotation | Params: 4 Sets × 3 Reps/Arm • 150s Rest. Plant one hand centerline and rest opposite behind back; drop into deep single-arm push-up and fire palm cleanly 10-15cm airborne.'
  },
  {
    id: 'explosiveness_163',
    name: 'Backpack 18kg Penultimate-Cut Lateral Single-Leg Hop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Unilateral Braking Impulse & Re-Acceleration | Params: 4 Sets × 4 Cuts/Side • 150s Rest. Wear snug 18kg pack; bound swiftly forward onto penultimate leg, plant aggressively lowering hips, and explode 90° sideways on outside foot.'
  },
  {
    id: 'explosiveness_164',
    name: 'Explosive High-Pull Switch-Grip Bar Muscle-Up',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Ballistic Latissimus Pull, Mid-Air Pronate-to-False-Grip Snap | Params: 4 Sets × 3 Reps • 180s Rest. Pull explosively from dead hang past sternum; momentarily unweight hands at apex rotating straight into deep ring/bar dip lockout.'
  },
  {
    id: 'explosiveness_165',
    name: 'Cluster-Set Single-Leg Depth-Drop Box Launch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Unilateral RSI Preservation (Tufano/Haff) | Params: 4 Sets × (2+2) Reps/Leg • 20s Intra-Set Rest. Drop off 30cm step onto single foot and rocket instantaneously onto 50cm bench; rest 20s keeping every single contact crisp.'
  },
  {
    id: 'explosiveness_166',
    name: 'Heavy Band Overspeed Unilateral Hop-to-Sprint',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Supramaximal Unilateral Horizontal Firing Rate | Params: 4 Sets × 3 Bounds/Leg • 150s Rest. Anchor heavy waist band ahead pulling horizontally; perform two consecutive single-leg bounds launching straight into full-speed 10m burst.'
  },
  {
    id: 'explosiveness_167',
    name: 'Backpack 22kg Dead-Start Concentric Jump Squat',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Pure Starting RFD (Zero Elastic Stretch) | Params: 4 Sets × 4 Reps • 150s Rest. Wear 22kg tight pack; pause completely static 2s in parallel squat then explode vertically clearing ground maximally.'
  },
  {
    id: 'explosiveness_168',
    name: 'Double-Clap Chest-and-Behind-Back Plyo Push-Up',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Peak Upper-Body Flight Impulse & Hand Speed | Params: 4 Sets × 3 Reps • 180s Rest. Drive floor violently away launching whole torso high airborne; clap palms once behind hips then forward in front of chest before absorbing softly.'
  },
  {
    id: 'explosiveness_169',
    name: 'Explosive Tuck-Planche-to-Handstand Dynamic Snap',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Anterior Deltoids, Serratus, Straight-Arm Press Leverage | Params: 4 Sets × 3 Reps • 180s Rest. Hold solid 2s tuck planche protraction; bend arms minimally to load stretch reflex and punch straight upward snapping hips into handstand.'
  },
  {
    id: 'explosiveness_170',
    name: 'Backpack 16kg Alternating Single-Leg Triple Bound',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Horizontal F0/Pmax Stride Power | Params: 4 Sets × 3 Complexes • 180s Rest. Wearing 16kg pack, execute three continuous maximal alternating single-leg bounds driving knees aggressively upward on sub-200ms ground strikes.'
  },
  {
    id: 'explosiveness_171',
    name: 'Heavy Band Resisted Standing Broad-to-Lateral Cut',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Multi-Vector Accommodating Braking & Redirection | Params: 4 Sets × 4 Reps/Side • 150s Rest. Anchor heavy band behind waist; execute forceful broad jump, absorb penultimate plant against elastic pullback, and cut 90° sharply.'
  },
  {
    id: 'explosiveness_172',
    name: 'Explosive Pull-Up Behind-Neck Clap-Drop Catch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Extreme Ballistic Lat-Biceps Acceleration | Params: 4 Sets × 3 Reps • 180s Rest. Pull violently chest past bar; release bar briefly tapping fingertips behind neck/head and re-grip cleanly absorbing smoothly back to dead hang.'
  },
  {
    id: 'explosiveness_173',
    name: 'Backpack 20kg Continuous Stair Double-Step Bound',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Concentric-Eccentric Stair Propulsion | Params: 4 Sets × 5 Bounds • 150s Rest. Wear 20kg pack at base of staircase; bound continuously upward skipping two stair steps per contact with crisp ankle stiffness.'
  },
  {
    id: 'explosiveness_174',
    name: 'Unilateral Single-Leg Lateral Depth-Drop-to-Box',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Frontal-to-Vertical Single-Leg SSC Redirection | Params: 4 Sets × 4 Reps/Leg • 150s Rest. Step sideways off 30cm riser onto outside foot; instantly reverse lateral collapse shooting vertically onto 45cm sturdy platform.'
  },
  {
    id: 'explosiveness_175',
    name: 'Heavy Band Supramaximal Chest-Pass Plyo Push-Up',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Accommodating Upper-Body RFD, Pectoral-Triceps Snap | Params: 4 Sets × 5 Reps • 120s Rest. Double heavy resistance band across upper back pinned under hands; drive violently upward breaking hand contact despite peak top tension.'
  },
  {
    id: 'explosiveness_176',
    name: 'Backpack 18kg Single-Leg Broad-Jump Dead Stick',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Unilateral Horizontal Projection & Braking | Params: 4 Sets × 4 Reps/Leg • 150s Rest. Wear 18kg pack; project forward maximally off single leg and absorb full loaded horizontal momentum onto same foot for 2s.'
  },
  {
    id: 'explosiveness_177',
    name: 'Explosive Pike Handstand-Push-Up Depth Drop Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Overhead Fast-SSC Deltoid-Triceps Elasticity | Params: 4 Sets × 4 Reps • 150s Rest. Start with feet elevated on couch in steep pike and hands atop 10cm blocks; drop palms off blocks to floor and immediately rocket back onto blocks.'
  },
  {
    id: 'explosiveness_178',
    name: 'Barbell Eccentric-Overload Chain Jump Squat',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Accommodating Resistance Peak Power & Braking (Suchomel/Beato) | Params: 4 Sets × 3 Reps • 180s Rest. Load 40% 1RM plus heavy deloading chains; absorb rapid descent then rocket vertically accelerating past top chain lift.'
  },
  {
    id: 'explosiveness_179',
    name: 'Barbell French Contrast: Heavy Clean Pull + Depth + Jump + Band',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.2,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: 4-Phase Force-Velocity Spectrum PAPE (Dietz/Cormier) | Params: 3 Rounds • 240s Rest. Execute 2 heavy clean pulls (90% 1RM), 4 depth jumps, 3 barbell jump squats (30% 1RM), and 4 band-assisted overspeed jumps with 15s intra-transitions.'
  },
  {
    id: 'explosiveness_180',
    name: 'Barbell Hang Snatch + Overhead Squat Complex',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Peak Snatch Triple Extension & Instant Overhead Braking | Params: 4 Sets × 2 Complexes • 180s Rest. Rip barbell explosively from mid-thigh into power snatch catch, drop swiftly into deep overhead squat stability pause, and stand crisply.'
  },
  {
    id: 'explosiveness_181',
    name: 'Barbell Cluster-Set Heavy Push Jerk (80% 1RM)',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: High-Load Peak Bar Velocity Maintenance (Tufano/Haff) | Params: 4 Sets × (1+1+1) Singles • 20s Intra-Set Rest. Drive 80% 1RM overhead with explosive dip, re-rack 20s to clear neural fatigue, and repeat three maximal singles.'
  },
  {
    id: 'explosiveness_182',
    name: 'Machine Smith Single-Leg Ballistic Squat Launch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Guided Unilateral Peak Propulsive Power | Params: 4 Sets × 4 Reps/Leg • 150s Rest. Support light-moderate Smith bar across upper traps balanced on single leg; descend rapidly to 75° and fire foot airborne cleanly.'
  },
  {
    id: 'explosiveness_183',
    name: 'Cable Heavy Split-Stance Double-Pull Rotational Snap',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: High-Load Hip-Shoulder Separation Velocity | Params: 4 Sets × 4 Reps/Side • 150s Rest. Anchor heavy D-handle laterally; drop into deep staggered coil and snap back hip explosively rotating trunk across target plane.'
  },
  {
    id: 'explosiveness_184',
    name: 'EZ-Bar Ballistic Incline Bench Throw (Smith/Spots)',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Clavicular Pectoral Peak Power Output (35% 1RM) | Params: 4 Sets × 4 Reps • 150s Rest. Lower light EZ-bar onto 30° incline chest with spotter/rack rails; accelerate maximally launching bar 10cm clear of palms before controlled catch.'
  },
  {
    id: 'explosiveness_185',
    name: 'Barbell Mid-Shin Deficit Explosive Clean Pull',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Extended First-to-Second Pull Impulse Generation | Params: 4 Sets × 3 Reps • 150s Rest. Stand atop 5cm plate deficit; pull smoothly past knees then unleash violent hip-knee-ankle extension and high trap shrug.'
  },

  // =========================================================================
  // ELITE TIER (15 Exercises: 11 Home, 4 Gym) | Score: 9.3 - 10.0
  // Hyper-advanced levers, severe mechanical disadvantage, isometric launch holds,
  // heavy vest/ballast loading, EXCLUSIVE Strict 1.5 Protocol.
  // =========================================================================
  {
    id: 'explosiveness_186',
    name: 'Hyper-Advanced Heavy-Vest Straddle Planche Plyo Pop 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Extreme Anterior Deltoid & Serratus Lever Torque | Params: 4 Sets × 3 Reps • 240s Rest. Strict 1.5 Protocol wearing 12kg ballast pack: freeze 2s static-active straddle planche hold, snap palms violently off floor clearing 5cm airborne, dip halfway into deep hover torque, and explode airborne again.'
  },
  {
    id: 'explosiveness_187',
    name: 'Weighted 30kg French-Contrast Depth Rebound 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Peak Fast-SSC Achilles Stiffness & Neural Potentiation | Params: 4 Sets × 3 Reps • 240s Rest. Strict 1.5 Protocol wearing 30kg ballast pack after 3s overcoming wall-drive: step off 50cm platform, explode skyward (<185ms contact), drop into half-depth loaded bounce, and rocket upward again.'
  },
  {
    id: 'explosiveness_188',
    name: 'Hyper-Advanced Explosive Iron-Cross Ring Pop 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Severe Pec-Lat-Biceps Lever Disadvantage | Params: 4 Sets × 2 Reps • 240s Rest. Strict 1.5 Protocol with 8kg vest/pack on low gymnastics rings: hold 2s wide-arm iron-cross launch tension, explode violently upward to top ring support, drop halfway into deep straight-arm cross lever, and drive back up.'
  },
  {
    id: 'explosiveness_189',
    name: 'Weighted 28kg Unilateral Step-Drop-to-High-Box 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Unilateral Loaded Fast-SSC Power & Tendon Recoil | Params: 4 Sets × 3 Reps/Leg • 210s Rest. Strict 1.5 Protocol wearing 28kg ballast pack: drop off 40cm riser onto single foot, rebound onto 60cm platform, sink halfway into crisp reactive knee pulse, and pop cleanly upward.'
  },
  {
    id: 'explosiveness_190',
    name: 'Hyper-Advanced Heavy-Vest One-Arm Pull-Up Pop 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Unilateral Latissimus-Brachialis Supramaximal RFD | Params: 4 Sets × 2 Reps/Arm • 240s Rest. Strict 1.5 Protocol wearing 10kg ballast vest/pack: explode from dead hang touching chest to single hand, drop halfway into 90° isometric braking hold, and snap chin violently back past bar.'
  },
  {
    id: 'explosiveness_191',
    name: 'Static-Active Iso-Pin 32kg Jump Squat Launch 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Pure Starting Concentric RFD Under Extreme Load | Params: 4 Sets × 3 Reps • 210s Rest. Strict 1.5 Protocol wearing 32kg pack: hold 3s static-active parallel crouch launch stance, explode vertically to full extension, drop halfway into stiff eccentric catch, and fire a second maximal vertical leap.'
  },
  {
    id: 'explosiveness_192',
    name: 'Hyper-Advanced Weighted Aztec Pike Clap Push-Up 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Extreme Whole-Body Ballistic Flight Impulse | Params: 4 Sets × 3 Reps • 240s Rest. Strict 1.5 Protocol wearing 12kg tight vest/pack: launch airborne snapping hands to toes mid-air, land into half-depth push-up hover pause, and explode violently into second chest-clap.'
  },
  {
    id: 'explosiveness_193',
    name: 'Weighted 24kg Penultimate-Cut Lateral Single-Leg Bound 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Unilateral Braking & Lateral Re-Acceleration | Params: 4 Sets × 3 Cuts/Side • 210s Rest. Strict 1.5 Protocol wearing 24kg pack: sprint-plant hard on penultimate foot, explode 90° sideways onto single leg, absorb halfway into stiff ankle brake, and rebound laterally again.'
  },
  {
    id: 'explosiveness_194',
    name: 'Hyper-Advanced Heavy-Vest Front-Lever Clap-Row Pop 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Horizontal Lever Ballistic Scapular-Lat Drive | Params: 4 Sets × 3 Reps • 240s Rest. Strict 1.5 Protocol wearing 10kg ballast vest/pack: lock 2s horizontal front lever, row explosively popping palms briefly off bar, catch halfway into rigid lever pause, and blast hips back to bar.'
  },
  {
    id: 'explosiveness_195',
    name: 'Heavy-Band Supramaximal Overspeed Unilateral Bound 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Extreme Unilateral Horizontal Firing Velocity | Params: 4 Sets × 3 Bounds/Leg • 210s Rest. Strict 1.5 Protocol tethered to forward dual heavy bands: project maximally on single leg at overspeed, absorb halfway into stiff knee stick, and launch violently forward again.'
  },
  {
    id: 'explosiveness_196',
    name: 'Hyper-Advanced Maltese-to-Handstand Ballistic Press 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Extreme Straight-Arm Shoulder Leverage & Overhead Power | Params: 4 Sets × 2 Reps • 240s Rest. Strict 1.5 Protocol on low wide parallettes: hold 2s wide maltese horizontal launch tension, press explosively straight upward to freestanding handstand, lower halfway back into bent-arm maltese hover, and explode back to lockout.'
  },
  {
    id: 'explosiveness_197',
    name: 'Barbell Heavy Hang Power Snatch Cluster 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Supramaximal Second-Pull Peak Wattage & Overhead Lock | Params: 5 Sets × 2 Reps • 240s Rest. Strict 1.5 Protocol @ 80-85% 1RM: snap barbell from above-knee hang into crisp power snatch catch, drop halfway into overhead squat braking pause, drive tall, and re-dip violently into lockout.'
  },
  {
    id: 'explosiveness_198',
    name: 'Barbell Chain-Accommodated Heavy Clean and Jerk 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Full Force-Velocity Spectrum Olympic Peak Power | Params: 5 Sets × 2 Reps • 240s Rest. Strict 1.5 Protocol @ 82% 1RM + heavy chains: clean barbell cleanly from floor, drive forcefully into split jerk catch, sink halfway into active overhead lunge pause, and explode back to lock.'
  },
  {
    id: 'explosiveness_199',
    name: 'Machine Heavy Chain-Loaded Leg Press Plyo Launch 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Accommodating Lower-Limb Peak Propulsive Output | Params: 4 Sets × 3 Reps • 210s Rest. Strict 1.5 Protocol on heavy leg press: drive 70% 1RM sled explosively projecting feet off footplate, catch descending sled smoothly into half-depth braking pulse, and blast sled upward again.'
  },
  {
    id: 'explosiveness_200',
    name: 'EZ-Bar Heavy PAPE Smith Bench Ballistic Throw 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.4,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Upper-Body Triceps-Pec Peak Velocity Output | Params: 4 Sets × 3 Reps • 210s Rest. Strict 1.5 Protocol after heavy isometric pin press: lower 45% 1RM EZ-bar swiftly to sternum, throw bar explosively airborne toward spotter-guarded rails, absorb halfway down into isometric catch, and punch up again.'
  },

  // =========================================================================
  // BATCH 3: BEGINNER TIER (22 Exercises: 16 Home, 6 Gym) | Score: 4.0 - 6.0
  // Foundational double-peak pulse mechanics, low 10cm ODH reactive hops,
  // wicket dribble ankle stiffness drills, and controlled concentric RFD pops.
  // =========================================================================
  {
    id: 'explosiveness_201',
    name: 'Shadow-Strike Double-Peak Snap Jab Pulse',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.4,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Double-Peak Core Stiffening-Relaxation-Bracing (McGill/Lenetsky) | Params: 3 Sets × 8 Strikes/Side • 60s Rest. Stand in boxer guard; fire short core anchor pulse, relax shoulder completely to whip fist rapidly forward, and execute microsecond second-pulse lock at full reach.'
  },
  {
    id: 'explosiveness_202',
    name: '10cm Step Optimal-Height Two-Foot RSI Rebound',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Introductory Optimal Drop Height (ODH) Fast-SSC (Flanagan) | Params: 3 Sets × 6 Drops • 75s Rest. Step off low 10cm curb or thick book; maintain rigid ankle spring popping cleanly upward in <230ms without knee collapse.'
  },
  {
    id: 'explosiveness_203',
    name: 'Living-Room Ankle-Dribble Wicket Cadence Run',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.7,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Plantarflexor Elastic Recoil, Front-Side Mechanics (Dorn/Bezodis) | Params: 3 Sets × 12 Contacts • 60s Rest. Step briskly over spaced floor markers cycling ankles cleanly beneath hips with rigid forefoot strike and rapid elastic rebound.'
  },
  {
    id: 'explosiveness_204',
    name: 'Table-Edge Leaning Concentric Calf-Whip Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Soleus-Gastrocnemius Concentric Acceleration | Params: 3 Sets × 8 Reps • 60s Rest. Lean forearms lightly onto counter at 30° sprint angle; sink heels low controlled for 2s then violently snap heels skyward rising sharply onto big toes.'
  },
  {
    id: 'explosiveness_205',
    name: 'Light Band Standing Anti-Rotation Snap-Lock',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Oblique Double-Peak Bracing RFD | Params: 3 Sets × 8 Reps/Side • 60s Rest. Anchor light band laterally at sternum; push handles swiftly straight forward from chest triggering instantaneous torso stiffening pause before returning slowly.'
  },
  {
    id: 'explosiveness_206',
    name: 'Half-Kneeling Hip-Extension Forward Drive Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.5,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Gluteus Maximus Concentric Hip Torque | Params: 3 Sets × 8 Reps/Side • 60s Rest. Start in half-kneel with rear toe tucked; sit glute backward 2s then violently drive hips forward into upright vertical lock without arching lower back.'
  },
  {
    id: 'explosiveness_207',
    name: 'Wall-Supported Heel-Drop-to-Single-Ankle Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Unilateral Plantarflexor Stiffness, Achilles Recoil | Params: 3 Sets × 6 Contacts/Leg • 60s Rest. Rest hands lightly on wall standing on one foot; dip heel 2cm and snap instantly up onto ball of foot maintaining crisp ankle spring.'
  },
  {
    id: 'explosiveness_208',
    name: 'Light Band Supine Rapid Hip-Flexor Knee Drive',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Iliopsoas Sprint Recovery Velocity, Anterior Core | Params: 3 Sets × 8 Drives/Leg • 60s Rest. Loop light band around arches lying supine; extend one leg long controlled for 2s then violently snap opposite knee past hip crease.'
  },
  {
    id: 'explosiveness_209',
    name: 'Split-Stance Low-Step Concentric Back-Leg Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Horizontal-to-Vertical Split Acceleration | Params: 3 Sets × 6 Reps/Leg • 60s Rest. Place front foot on 15cm step; lower rear knee smoothly 2s toward floor then fire upward straightening lead leg cleanly onto front tiptoe.'
  },
  {
    id: 'explosiveness_210',
    name: 'Light Backpack Supported Step-Back-to-Drive',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.3,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Unilateral Concentric Quad-Glute Drive | Params: 3 Sets × 6 Reps/Leg • 75s Rest. Wear snug 5kg pack touching doorway lightly for balance; step backward into controlled 2s reverse lunge then blast upward driving knee swiftly high.'
  },
  {
    id: 'explosiveness_211',
    name: 'Kneeling Double-Arm Slap-Down Ground Rebound',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Upper-Body Amortization Stiffness, Triceps | Params: 3 Sets × 6 Reps • 60s Rest. Start upright on knees facing soft mat; tip forward slapping palms onto mat with bent elbows and instantly push back up cleanly.'
  },
  {
    id: 'explosiveness_212',
    name: 'Light Band Seated Upright Explosive Scapular Punch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.6,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Serratus Anterior, Anterior Deltoid Protraction RFD | Params: 3 Sets × 8 Reps • 60s Rest. Sit tall wrapping light band across shoulder blades; lock elbows straight and punch shoulders forward rapidly isolating protraction snap.'
  },
  {
    id: 'explosiveness_213',
    name: 'Bilateral 10cm Line Forward-Backward Ankle Rebound',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.7,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Anterior-Posterior Foot-Complex Elasticity | Params: 3 Sets × 12 Contacts • 60s Rest. Bounce lightly forward and backward across floor tape strip keeping knees barely bent and heels off ground throughout.'
  },
  {
    id: 'explosiveness_214',
    name: 'Light Backpack Pause-Squat Concentric Heel-Lift',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Pure Concentric Triple-Extension Intent | Params: 3 Sets × 6 Reps • 75s Rest. Wear 6kg backpack; lower 2s to parallel, pause 1s removing bounce, and stand explosively finishing high on balls of feet.'
  },
  {
    id: 'explosiveness_215',
    name: 'Standing Wall-Hand-Brace Rapid Knee Switch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Sprint Acceleration Piston Posture, Hip Flexors | Params: 3 Sets × 8 Switches • 60s Rest. Lean palms firmly into wall at 45° body angle; hold one knee up and snap-switch legs explosively on command holding rigid torso.'
  },
  {
    id: 'explosiveness_216',
    name: 'Floor Prone Superman Instantaneous Snap-Lift',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.5,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Erector Spinae & Glute Posterior Ignition | Params: 3 Sets × 8 Reps • 60s Rest. Lie face down relaxed; simultaneously fire glutes, hamstrings, and thoracic extensors lifting chest and thighs cleanly 5cm off floor at crisp speed.'
  },
  {
    id: 'explosiveness_217',
    name: 'Smith Machine Guided Calf-Raise Concentric Snap',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.5,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Gastrocnemius Concentric Power, Standing Ankle Torque | Params: 3 Sets × 8 Reps • 75s Rest. Place forefoot balls on low block under light Smith bar; sink heels 2s then explode vertically onto high toes without bouncing off bottom.'
  },
  {
    id: 'explosiveness_218',
    name: 'Cable Tall-Kneeling Rapid Pulldown Snap',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.6,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Latissimus Dorsi Concentric Acceleration, Trunk Bracing | Params: 3 Sets × 8 Reps • 75s Rest. Kneel tall beneath high cable attachment; extend arms slowly 2s overhead then pull bar briskly toward upper chest maintaining vertical ribs.'
  },
  {
    id: 'explosiveness_219',
    name: 'EZ-Bar Seated Pin-Stopped Overhead Speed Drive',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.7,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Anterior Deltoid & Triceps Starting RFD | Params: 3 Sets × 6 Reps • 75s Rest. Rest light EZ-bar on rack safety pins at forehead height while seated upright; drive bar explosively to overhead lock stopping cleanly.'
  },
  {
    id: 'explosiveness_220',
    name: 'Machine Seated Row Concentric Blast-Back',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.4,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Rhomboids, Mid-Trapezius, Horizontal Pull RFD | Params: 3 Sets × 8 Reps • 60s Rest. Brace chest firmly on pad with light weight pin; extend forward controlled 2s then drive elbows violently rearward.'
  },
  {
    id: 'explosiveness_221',
    name: 'Barbell Empty-Bar Hang Shrug Triple-Extend',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Proximal-to-Distal Triple Extension Sequencing | Params: 3 Sets × 6 Reps • 75s Rest. Hold light 15-20kg barbell at mid-thigh; dip knees smoothly 10cm then fire hips, knees, ankles, and traps upward cleanly.'
  },
  {
    id: 'explosiveness_222',
    name: 'Cable Standing Hip-Extension Explosive Kickback',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.3,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Gluteus Maximus Horizontal Sprint Extension Torque | Params: 3 Sets × 8 Reps/Leg • 60s Rest. Strap ankle cuff to low pulley facing machine; pull knee softly forward 2s then drive heel violently straight back.'
  },

  // =========================================================================
  // INTERMEDIATE TIER (38 Exercises: 26 Home, 12 Gym) | Score: 6.1 - 8.0
  // Double-peak rotational/striking ballistics, individualized ODH rebounds,
  // wicket sprint elastic bounds, Cormie/McBride optimal-load push/jump splits.
  // =========================================================================
  {
    id: 'explosiveness_223',
    name: 'Double-Peak Banded Cross-Punch Whip Strike',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Double-Peak Effective Mass & Trunk Lock (McGill/Lenetsky) | Params: 4 Sets × 6 Strikes/Arm • 90s Rest. Hold light-medium band behind lead shoulder; fire hip anchor pulse, whip relaxed fist forward at max speed, and lock core at final extension.'
  },
  {
    id: 'explosiveness_224',
    name: 'Progressive 30cm ODH Drop-Jump Reactive Max',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Individualized Optimal Drop Height RSI (Ramirez-Campillo) | Params: 4 Sets × 5 Drops • 120s Rest. Step off 30cm step matching peak RSI profile; rebound instantaneously skyward keeping ground contact <210ms without deep squat sink.'
  },
  {
    id: 'explosiveness_225',
    name: 'Wicket-Spaced High-Knee Elastic Sprint Dribble',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Stance-Phase Plantarflexor Recoil (Dorn/Schache) | Params: 4 Sets × 16m Runs • 90s Rest. Place low floor markers 1.2m apart; run upright stepping over markers whipping midfoot directly beneath hip at minimal ground contact.'
  },
  {
    id: 'explosiveness_226',
    name: 'Optimum-Load 12kg Backpack Countermovement Jump',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Load-Power Peak Sweet Spot (~15% BW, Cormie/McBride) | Params: 4 Sets × 5 Reps • 120s Rest. Wear snug 12kg pack; dip rapidly into partial quarter-squat and jump maximally preserving >90% unloaded takeoff velocity.'
  },
  {
    id: 'explosiveness_227',
    name: 'Explosive Hindu Squat-to-Broad Leap Transition',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Heel-Rise Ankle Elasticity & Horizontal Projection | Params: 4 Sets × 5 Leaps • 90s Rest. Drop swiftly onto balls of feet swinging arms back, then whip arms forward projecting horizontally into crisp two-foot athletic catch.'
  },
  {
    id: 'explosiveness_228',
    name: 'Band-Resisted Staggered-Stance Explosive Hip Snap',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Sprint Acceleration Hip Extension Torque (Bezodis) | Params: 4 Sets × 6 Reps/Leg • 90s Rest. Anchor medium band waist-high behind; lean into 45° sprint angle and violently drive trailing hip through full extension against tension.'
  },
  {
    id: 'explosiveness_229',
    name: 'Plyometric Chest-Tap Push-Up Rapid Cadence',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Pectoral-Triceps Fast-SSC Flight Time | Params: 4 Sets × 5 Reps • 120s Rest. Launch torso forcefully off floor from rigid push-up; slap both palms smartly against chest mid-air and re-plant immediately into next descent.'
  },
  {
    id: 'explosiveness_230',
    name: 'Backpack 10kg Penultimate-Step 180-Degree Pivot Burst',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded 180° Braking & Re-Acceleration Impulse | Params: 4 Sets × 4 Pivots/Side • 120s Rest. Wear 10kg pack; sprint 3 steps forward, plant hard on penultimate heel, pivot 180°, and drive straight back to start line.'
  },
  {
    id: 'explosiveness_231',
    name: 'Continuous Single-Leg Forward Line Hop Cadence',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Unilateral Ankle-Achilles Horizontal Stiffness | Params: 4 Sets × 8 Hops/Leg • 90s Rest. Hop continuously forward on one ball of foot across 8m lane keeping heel elevated and ground contact under 200ms.'
  },
  {
    id: 'explosiveness_232',
    name: 'Resistance Band Rotational Uppercut Snap-Drive',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Ground-to-Fist Vertical-Rotational Kinetic Chain | Params: 4 Sets × 6 Reps/Side • 90s Rest. Pin medium band under rear foot; drop back hip slightly then drive through heel rotating trunk and snapping fist violently upward.'
  },
  {
    id: 'explosiveness_233',
    name: 'Drop-to-Lateral Shuffle Instantaneous Rebound',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Vertical-to-Lateral Fast-SSC Redirection | Params: 4 Sets × 4 Reps/Side • 90s Rest. Step off 25cm box landing squarely on two feet; instantaneously push laterally off inside foot driving across 3 rapid explosive shuffles.'
  },
  {
    id: 'explosiveness_234',
    name: 'Backpack 14kg Split-Squat Optimal-Load Vertical Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Unilateral Split Load-Power Curve (Cormie/McBride) | Params: 4 Sets × 5 Reps/Leg • 120s Rest. Wear snug 14kg backpack in split stance; dip rapidly and jump vertically switching neither foot while clearing floor cleanly.'
  },
  {
    id: 'explosiveness_235',
    name: 'Doorframe Pull-Up Bar Scapular Snap-to-Chest Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Scapular Depression RFD, Latissimus Velocity | Params: 4 Sets × 5 Reps • 120s Rest. Hang completely dead; violently depress shoulder blades and whip elbows down pulling clavicles briskly past bar.'
  },
  {
    id: 'explosiveness_236',
    name: 'Band-Resisted Lateral Skater Bound Stick',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Frontal-Plane Accommodating Push-Off Power | Params: 4 Sets × 5 Bounds/Side • 90s Rest. Loop lateral waist band anchored opposite travel direction; bound forcefully away from anchor landing stably on outside foot.'
  },
  {
    id: 'explosiveness_237',
    name: 'Sprawl-to-Tuck-Jump Combat Reactive Burst',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Hip-Heist Extension Speed, Multi-Phase RFD | Params: 4 Sets × 5 Reps • 120s Rest. Snap hips sharply downward into athletic combat sprawl, pop feet back beneath torso immediately, and explode straight into high tuck jump.'
  },
  {
    id: 'explosiveness_238',
    name: 'Backpack 10kg Single-Arm Overhead Push-Press Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Unilateral Leg-to-Shoulder Vertical Drive | Params: 4 Sets × 5 Reps/Arm • 90s Rest. Rack 10kg loaded pack strap on single shoulder; dip knees sharply 10cm and drive legs violently punching arm cleanly overhead.'
  },
  {
    id: 'explosiveness_239',
    name: 'Double-Pulse Banded Low-to-High Diagonal Rip',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Diagonal Core Anchor-Accelerate-Lock Sequence | Params: 4 Sets × 6 Reps/Side • 90s Rest. Pin medium band under outside foot; fire hip anchor, rip handle diagonally past opposite ear, and lock ribs crisply at peak.'
  },
  {
    id: 'explosiveness_240',
    name: 'Counter-Edge Dip Explosive Straight-Arm Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Lower Pectorals, Triceps Brachii Vertical Launch | Params: 4 Sets × 5 Reps • 120s Rest. Support torso between two sturdy chairs or kitchen corner counters; dip swiftly to 90° and blast upward clearing palms briefly off supports.'
  },
  {
    id: 'explosiveness_241',
    name: 'Backpack 12kg Stiff-Ankle Lateral Box Hop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Lateral SSC Stiffness | Params: 4 Sets × 5 Reps/Side • 90s Rest. Stand beside 25cm sturdy step wearing 12kg pack; rebound sideways onto step and immediately drop back off continuing crisp elastic bounces.'
  },
  {
    id: 'explosiveness_242',
    name: 'Two-Step Approach Max-Touch Vertical Leap',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Penultimate Plant-to-Vertical Conversion (Dos Santos) | Params: 4 Sets × 4 Jumps • 120s Rest. Take two brisk approach steps, execute low penultimate stride into violent two-foot plant, and launch maximally reaching overhead.'
  },
  {
    id: 'explosiveness_243',
    name: 'Heavy Band Resisted Standing Calf Ankle-Snap',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Accommodating Plantarflexion RFD | Params: 4 Sets × 8 Reps • 75s Rest. Stand atop heavy loop band stretched over shoulders; drop into subtle knee/ankle coil and snap forcefully into airborne low-amplitude toe hop.'
  },
  {
    id: 'explosiveness_244',
    name: 'Elevated-Feet Staggered-Grip Clap Plyo Push-Up',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Asymmetric Clavicular Pectoral Power & Flight Impulse | Params: 4 Sets × 4 Reps/Side • 120s Rest. Elevate toes 25cm with staggered hand layout; explode floorward clearing chest high for single clap before switching lead arm next rep.'
  },
  {
    id: 'explosiveness_245',
    name: 'Backpack 14kg Reverse-Lunge Knee-Drive Hop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Unilateral Loaded Hip-Knee Triple Extension | Params: 4 Sets × 5 Reps/Leg • 90s Rest. Wear 14kg backpack; step cleanly into deep reverse lunge and explode straight upward driving back knee high and hopping off stance foot.'
  },
  {
    id: 'explosiveness_246',
    name: 'Resistance Band Horizontal Broad-Hop Cluster',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Accommodating Horizontal F0 Preservation (Tufano) | Params: 4 Sets × (2+2) Reps • 20s Intra-Set Rest. Anchor medium waist band behind; execute 2 maximal horizontal leaps, rest strictly 20s, and execute 2 more without velocity fade.'
  },
  {
    id: 'explosiveness_247',
    name: 'Rapid Floor-to-Step Alternating Toe-Tap Plyo',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: High-Frequency Ankle Elasticity & Hip Flexor Turnover | Params: 4 Sets × 12s Burst • 75s Rest. Face 20cm household step; switch feet explosively tapping top step edge with forefoot balls at maximal rapid cadence.'
  },
  {
    id: 'explosiveness_248',
    name: 'Backpack 12kg Explosive Squat-to-Overhead Toss',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Full-Body Ballistic Release Acceleration | Params: 4 Sets × 5 Reps • 120s Rest. Grip padded 12kg backpack securely with both hands between knees; drop into athletic squat and launch pack cleanly straight skyward releasing slightly before catch.'
  },
  {
    id: 'explosiveness_249',
    name: 'Barbell Cormie-Optimal 30% Split Squat Jump',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Unilateral Ballistic Load-Power Peak (Cormie/McBride) | Params: 4 Sets × 4 Reps/Leg • 120s Rest. Load 25-30% 1RM across upper traps in split stance; dip swiftly and launch both feet cleanly airborne landing smoothly.'
  },
  {
    id: 'explosiveness_250',
    name: 'Barbell Hang Power Clean-to-Push Press Complex',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 8.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Sequential Lower-to-Upper Triple Extension Power | Params: 4 Sets × 3 Complexes • 150s Rest. Snap barbell from above-knee hang into crisp rack catch, then immediately dip-drive bar explosively overhead.'
  },
  {
    id: 'explosiveness_251',
    name: 'Cable Double-Peak Horizontal Cross-Punch Drive',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Kinetic Chain Effective Mass Strike (McGill/Lenetsky) | Params: 4 Sets × 6 Reps/Side • 90s Rest. Hold light-moderate mid-height D-handle in split stance; fire rear-hip anchor, accelerate fist explosively forward, and brace hard at extension.'
  },
  {
    id: 'explosiveness_252',
    name: 'Machine Smith Half-Squat Pin-to-Jump Launch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Dead-Stop Concentric Peak Power Output | Params: 4 Sets × 4 Reps • 120s Rest. Rest 35% 1RM Smith bar on safety stops at 110° knee angle; brace under bar and fire straight upward launching feet off ground.'
  },
  {
    id: 'explosiveness_253',
    name: 'EZ-Bar Explosive Seated Upright-to-Press Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Shoulder-Triceps Fast-Twitch Vertical Turnover | Params: 4 Sets × 5 Reps • 90s Rest. Seated tall with EZ-bar at thighs; whip elbows upward violently to collarbone height, flip wrists beneath, and punch overhead.'
  },
  {
    id: 'explosiveness_254',
    name: 'Barbell Dynamic Box-Squat Speed Drive (50% 1RM)',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Concentric RFD Break-Off from Box Pause | Params: 5 Sets × 2 Reps • 90s Rest. Sit controlled onto parallel box maintaining tight trunk tension; pause 0.5s breaking eccentric stretch then explode upward at >0.9 m/s.'
  },
  {
    id: 'explosiveness_255',
    name: 'Cable High-Pulley Double-Arm Downward Slam',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Latissimus, Anterior Core, Downward Ballistic Power | Params: 4 Sets × 6 Reps • 90s Rest. Grip rope overhead facing high pulley; snap ribs downward driving fists forcefully past hips simulating medicine-ball slam.'
  },
  {
    id: 'explosiveness_256',
    name: 'Machine Hack Squat Concentric Toe-Pop Drive',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Quadriceps-Plantarflexor Guided Concentric RFD | Params: 4 Sets × 5 Reps • 120s Rest. Load 45% 1RM on 45° hack squat; lower swiftly to parallel and fire sled forcefully upward rising high onto toes.'
  },
  {
    id: 'explosiveness_257',
    name: 'Barbell Snatch-Grip Push Press from Back Rack',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Upper-Back Overhead Drive & Shoulder Speed | Params: 4 Sets × 4 Reps • 120s Rest. Hold wide snatch grip resting bar on upper traps; dip sharply 10cm and blast legs launching bar smoothly overhead.'
  },
  {
    id: 'explosiveness_258',
    name: 'EZ-Bar Explosive Lying Decline Chest Throw',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Sternal Pectorals Peak Velocity Output (30% 1RM) | Params: 4 Sets × 5 Reps • 120s Rest. Lower light EZ-bar briskly to lower sternum on decline bench inside spotter rails; accelerate violently releasing fingertips 5cm at peak.'
  },
  {
    id: 'explosiveness_259',
    name: 'Cable Low-Pulley Staggered-Stance Hip-Snap Row',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Posterior Oblique Sling Pulling Velocity | Params: 4 Sets × 6 Reps/Side • 90s Rest. Hold single D-handle in staggered athletic crouch; drive front heel downward snapping torso tall while ripping handle past hip.'
  },
  {
    id: 'explosiveness_260',
    name: 'Barbell Knee-Height Block Pull Power Shrug',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Second-Pull Peak Rate of Force Development | Params: 4 Sets × 4 Reps • 120s Rest. Rest 70% 1RM barbell on blocks at kneecap height; sweep bar slightly back into thigh pocket and execute violent triple-extension shrug.'
  },

  // =========================================================================
  // ADVANCED TIER (25 Exercises: 17 Home, 8 Gym) | Score: 8.1 - 9.2
  // High ODH 45-50cm depth drops, double-peak combat kick/sprawl complexes,
  // unilateral loaded hops, high-velocity gymnastic rings & barbell complexes.
  // =========================================================================
  {
    id: 'explosiveness_261',
    name: 'Peak 45cm ODH Drop-Jump Sub-190ms Rebound',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Peak Individualized Fast-SSC RSI (Flanagan/Ramirez-Campillo) | Params: 4 Sets × 4 Drops • 150s Rest. Step off 45cm sturdy platform; keep heel lifted slightly striking forefoot stiffly (<190ms contact) and rocket straight skyward.'
  },
  {
    id: 'explosiveness_262',
    name: 'Backpack 18kg Wicket-Style High-Speed Bounding',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Stance-Phase Hip Torque & Ankle Recoil (Dorn) | Params: 4 Sets × 20m Bounds • 150s Rest. Wearing snug 18kg pack, bound rhythmically over spaced 1.5m markers projecting horizontally off stiff plantarflexors.'
  },
  {
    id: 'explosiveness_263',
    name: 'Explosive Ring-Dip-to-Chest-Clap Launch Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Unstable Upper-Body SSC Power & Triceps Lock | Params: 4 Sets × 4 Reps • 150s Rest. Drop swiftly into deep gymnastics ring dip; reverse momentum violently launching palms clean off rings to tap chest before re-catching.'
  },
  {
    id: 'explosiveness_264',
    name: 'Backpack 16kg Two-Step Approach Max Vertical Jump',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Penultimate Plant-to-Vertical Conversion | Params: 4 Sets × 4 Jumps • 150s Rest. Wear tight 16kg pack; execute aggressive penultimate stride braking into two-foot launch reaching peak loaded vertical height.'
  },
  {
    id: 'explosiveness_265',
    name: 'Double-Peak Banded Sprawl-to-Switch-Knee Strike',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Multi-Phase Combat RFD & Rate of Relaxation (McGill) | Params: 4 Sets × 4 Strikes/Side • 150s Rest. Anchor waist band behind; drop into explosive sprawl, snap feet under torso, and whip trailing knee forward with crisp terminal brace.'
  },
  {
    id: 'explosiveness_266',
    name: 'Single-Leg 35cm Step-Drop-to-Lateral Bound',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Unilateral Vertical-to-Lateral Fast-SSC | Params: 4 Sets × 4 Reps/Leg • 150s Rest. Drop off 35cm step onto single foot; absorb instantaneously (<200ms) and explode sideways 1.6m sticking opposite single-leg landing cleanly.'
  },
  {
    id: 'explosiveness_267',
    name: 'Explosive Straight-Arm Front-Lever Pull-to-Touch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Straight-Arm Latissimus Ballistic Torque | Params: 4 Sets × 3 Reps • 180s Rest. From dead hang on bar/rings with locked elbows, violently whip straight torso upward tapping shins cleanly to bar overhead.'
  },
  {
    id: 'explosiveness_268',
    name: 'Backpack 20kg Cluster-Set Split-Squat Jump Block',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Unilateral Power Maintenance (Cormie/Tufano) | Params: 4 Sets × (2+2) Reps/Leg • 20s Intra-Set Rest. Wearing 20kg pack, execute two all-out split jumps, rest strictly 20s, and repeat maintaining peak clearance.'
  },
  {
    id: 'explosiveness_269',
    name: 'Heavy Band Overspeed Double-Clap Plyo Push-Up',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Supramaximal Upper-Body Takeoff Velocity | Params: 4 Sets × 4 Reps • 150s Rest. Loop overhead assisted band around waist unloading ~15% chest weight; drive palms maximally off floor clapping twice rapidly before landing.'
  },
  {
    id: 'explosiveness_270',
    name: 'Explosive Typewriter-to-Plyo Archer Push-Up Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Unilateral Horizontal-to-Vertical Pectoral Power | Params: 4 Sets × 4 Switches • 150s Rest. Glide low laterally into deep archer flexion then violently punch floor launching entire torso sideways onto opposite bent arm.'
  },
  {
    id: 'explosiveness_271',
    name: 'Backpack 22kg Broad-Jump-to-High-Box Rebound',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Multi-Vector Fast-SSC Redirection | Params: 4 Sets × 3 Complexes • 180s Rest. Wearing 22kg pack, leap forcefully forward 1.8m and instantaneously redirect landing momentum straight up onto 45cm sturdy bench.'
  },
  {
    id: 'explosiveness_272',
    name: 'Unilateral Single-Leg 180-Degree Rotational Hop Stick',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Unilateral Torsional Takeoff & Braking Impulse | Params: 4 Sets × 4 Hops/Leg • 120s Rest. Balance on one foot; dip rapidly, explode vertically spinning 180° mid-air, and absorb solidly on exact same foot.'
  },
  {
    id: 'explosiveness_273',
    name: 'Heavy Band Resisted Two-Point Sprint Start Burst',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Maximal F0 Horizontal Force Production (Morin/Samozino) | Params: 4 Sets × 4 Starts • 150s Rest. Wrap two heavy bands around waist anchored behind; coil deep into 45° sprinter angle and explode forward for 4 forceful piston strides.'
  },
  {
    id: 'explosiveness_274',
    name: 'Explosive L-Sit-to-Handstand Dynamic Snap-Up',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Serratus-Deltoid Lever Speed & Hip Compression Snap | Params: 4 Sets × 3 Reps • 180s Rest. Hold crisp L-sit atop parallettes; lean shoulders forward, bend elbows minimally, and punch hips violently skyward into handstand lock.'
  },
  {
    id: 'explosiveness_275',
    name: 'Backpack 18kg Penultimate-Cut Diagonal 45-Degree Burst',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Penultimate Deceleration & Diagonal Cut (Dos Santos) | Params: 4 Sets × 4 Cuts/Side • 150s Rest. Wear 18kg pack; sprint 3 steps forward, brake steeply on penultimate foot, and cut explosively at 45° angle.'
  },
  {
    id: 'explosiveness_276',
    name: 'Heavy Band Accommodated Single-Leg Step Launch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Unilateral Accommodating Vertical Impulse | Params: 4 Sets × 4 Reps/Leg • 150s Rest. Anchor heavy band beneath 30cm step foot looping over shoulders; drive lead leg violently skyward accelerating through rising tension.'
  },
  {
    id: 'explosiveness_277',
    name: 'Explosive Clap Pull-Up-to-L-Sit Bar Catch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Ballistic Lat Acceleration + Core Anti-Swing Snap | Params: 4 Sets × 3 Reps • 180s Rest. Pull violently chest past bar, clap hands cleanly at apex, re-grip bar, and immediately snap straight legs horizontally into crisp L-sit.'
  },
  {
    id: 'explosiveness_278',
    name: 'Barbell Cormie-Optimal Squat + Unloaded Depth Jump',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Heavy-to-Light Power Contrast (Cormie/Seitz) | Params: 4 Rounds × (3 Squats @ 85% 1RM + 4m Rest + 4 Depth Jumps) • 180s Rest. Heavy squats maximize neural drive boosting subsequent drop-jump RSI.'
  },
  {
    id: 'explosiveness_279',
    name: 'Barbell Hang Power Clean + Split Jerk Complex',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.2,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Combined Olympic Second-Pull & Overhead Split Power | Params: 5 Sets × 2 Complexes • 180s Rest. Rip barbell cleanly from mid-thigh hang into power clean rack, reset breath 1s, and drive forcefully into crisp split jerk lock.'
  },
  {
    id: 'explosiveness_280',
    name: 'Machine Smith Alternating Split Jump Throw',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Guided Unilateral Ballistic Velocity (30% 1RM) | Params: 4 Sets × 4 Switches/Leg • 150s Rest. Position light-moderate Smith bar across traps in split stance; dip swiftly and drive vertically switching legs cleanly mid-air.'
  },
  {
    id: 'explosiveness_281',
    name: 'Cable Heavy Double-Peak Combat Hook Rotation',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Transverse Effective Mass Torque (McGill/Lenetsky) | Params: 4 Sets × 4 Strikes/Side • 150s Rest. Hold heavy chest-level D-handle with bent 90° elbow; fire lead-hip anchor, whip arm horizontally across centerline, and snap core rigid.'
  },
  {
    id: 'explosiveness_282',
    name: 'Barbell Deficit Snatch Pull-to-High Catch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Extended Pull Acceleration & Overhead Speed | Params: 4 Sets × 3 Reps • 150s Rest. Stand on 5cm plate with wide snatch grip; pull smoothly past knees then violently triple-extend catching bar smoothly overhead.'
  },
  {
    id: 'explosiveness_283',
    name: 'EZ-Bar Heavy Speed Floor Press + Band Tension',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Concentric Triceps-Pec Starting & Lockout RFD | Params: 4 Sets × 3 Reps • 150s Rest. Anchor bands beneath floor rack over 60% 1RM EZ-bar; settle triceps firmly on mat breaking momentum then blast bar to lockout.'
  },
  {
    id: 'explosiveness_284',
    name: 'Cable Unilateral Split-Stance Explosive Pull-Through',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.3,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Unilateral Hip-Extension Horizontal Force Torque | Params: 4 Sets × 5 Reps/Side • 120s Rest. Straddle low heavy cable facing away in split stance; hinge deeply then snap rear glute forward firing handle rapidly past thigh.'
  },
  {
    id: 'explosiveness_285',
    name: 'Barbell Behind-Neck Snatch-Grip Push Jerk',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Wide-Grip Vertical Drive & Rapid Overhead Drop | Params: 4 Sets × 3 Reps • 150s Rest. Rack barbell across traps in snatch grip; dip sharply and punch violently beneath bar catching smoothly in stable quarter-squat.'
  },

  // =========================================================================
  // ELITE TIER (15 Exercises: 11 Home, 4 Gym) | Score: 9.3 - 10.0
  // Hyper-advanced levers, severe mechanical disadvantage, isometric static-active
  // launch holds, heavy vest/ballast integration, EXCLUSIVE Strict 1.5 Protocol.
  // =========================================================================
  {
    id: 'explosiveness_286',
    name: 'Hyper-Advanced Heavy-Vest Full Planche Push-Off Pop 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Extreme Straight-Arm Anterior Lever & Deltoid RFD | Params: 4 Sets × 2 Reps • 240s Rest. Strict 1.5 Protocol wearing 10kg ballast vest/pack: hold 2s full horizontal planche launch tension, snap palms airborne 5cm off floor, sink halfway into bent-arm planche hover, and fire airborne again.'
  },
  {
    id: 'explosiveness_287',
    name: 'Weighted 32kg Peak-ODH 50cm Depth Jump 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Supramaximal Fast-SSC Tendon Stiffness & RSI (Flanagan) | Params: 4 Sets × 3 Drops • 240s Rest. Strict 1.5 Protocol wearing 32kg snug ballast pack: step off 50cm box, explode vertically (<185ms contact), drop swiftly into half-squat loaded bounce, and rocket skyward again.'
  },
  {
    id: 'explosiveness_288',
    name: 'Hyper-Advanced Weighted Ring Maltese Press-Out 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Severe Ring Lever Mechanical Disadvantage | Params: 4 Sets × 2 Reps • 240s Rest. Strict 1.5 Protocol wearing 8kg ballast vest/pack on low wide rings: hold 2s straight-arm maltese cross launch tension, explode violently upward to support lock, lower halfway into cross lever pause, and drive back up.'
  },
  {
    id: 'explosiveness_289',
    name: 'Weighted 26kg Wicket-Burst Single-Leg Bound 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Plantarflexor Recoil & Hip Torque (Dorn/Bezodis) | Params: 4 Sets × 3 Bounds/Leg • 210s Rest. Strict 1.5 Protocol wearing 26kg pack: project forward off single stiff ankle, absorb halfway into reactive knee-ankle stick, and fire forward explosively again.'
  },
  {
    id: 'explosiveness_290',
    name: 'Hyper-Advanced Heavy-Vest Ring Muscle-Up Clap Pop 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Unstable Ballistic Latissimus-to-Dip Power | Params: 4 Sets × 2 Reps • 240s Rest. Strict 1.5 Protocol wearing 14kg vest/pack on rings: rip violently through false-grip pull into top dip pop, lower halfway into deep transition hover, and blast back to straight lock.'
  },
  {
    id: 'explosiveness_291',
    name: 'Static-Active Iso-Launch 34kg Split Squat Pop 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Extreme Unilateral Starting RFD (Lum/Cormie) | Params: 4 Sets × 3 Reps/Leg • 210s Rest. Strict 1.5 Protocol wearing 34kg ballast pack: hold 3s static-active low split crouch, blast straight airborne clearing ground, sink halfway into reactive lunge brake, and fire vertically again.'
  },
  {
    id: 'explosiveness_292',
    name: 'Hyper-Advanced Weighted One-Arm Front-Lever Pull Pop 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Unilateral Horizontal Scapular-Lat Torque | Params: 4 Sets × 2 Reps/Arm • 240s Rest. Strict 1.5 Protocol wearing 8kg pack: lock 2s one-arm assisted-band or tuck front-lever hold, rip hips violently toward bar, release halfway into horizontal freeze, and snap back up.'
  },
  {
    id: 'explosiveness_293',
    name: 'Weighted 28kg Two-Step Approach Max Vertical Launch 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Penultimate Braking-to-Vertical Impulse | Params: 4 Sets × 3 Jumps • 210s Rest. Strict 1.5 Protocol wearing 28kg pack: take two explosive steps, brake hard on penultimate stride into max jump, drop halfway into stiff bounce, and launch straight skyward again.'
  },
  {
    id: 'explosiveness_294',
    name: 'Hyper-Advanced Weighted Superman Behind-Back Clap Push-Up 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Extreme Pectoral-Triceps Flight Impulse | Params: 4 Sets × 3 Reps • 240s Rest. Strict 1.5 Protocol wearing 14kg tight vest/pack: explode whole body airborne clapping behind hips, land smoothly into half-depth hover pause, and launch violently into second clap.'
  },
  {
    id: 'explosiveness_295',
    name: 'Heavy-Band Supramaximal Overspeed Depth-to-Broad 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Extreme Horizontal-Vertical Overspeed SSC (<175ms) | Params: 4 Sets × 3 Complexes • 210s Rest. Strict 1.5 Protocol tethered forward by dual heavy bands: drop off 45cm step, shoot horizontally forward, absorb halfway into stiff stick, and project maximally forward again.'
  },
  {
    id: 'explosiveness_296',
    name: 'Hyper-Advanced Inverted Victorian-to-Handstand Pop 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Peak Posterior Deltoid, Lat & Shoulder-Extension Lever | Params: 4 Sets × 2 Reps • 240s Rest. Strict 1.5 Protocol on low parallettes: hold 2s elevated victorian inverted-cross launch tension, explode smoothly into vertical handstand, lower halfway into deep bent-arm cross hover, and press back to lock.'
  },
  {
    id: 'explosiveness_297',
    name: 'Barbell Heavy Low-Block Power Clean Cluster 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Peak Concentric Second-Pull Wattage (85% 1RM) | Params: 5 Sets × 2 Reps • 240s Rest. Strict 1.5 Protocol from below-knee blocks: rip barbell into crisp rack catch, sink halfway into front-squat braking pause, drive tall, and snap violently back into power lock.'
  },
  {
    id: 'explosiveness_298',
    name: 'Barbell Heavy Snatch-Grip Behind-Neck Split Jerk 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Supramaximal Wide-Grip Overhead Split Power | Params: 5 Sets × 2 Reps • 240s Rest. Strict 1.5 Protocol @ 80-85% 1RM: launch barbell off upper traps into rapid split catch, drop halfway into overhead split braking hold, and drive forcefully back to vertical lock.'
  },
  {
    id: 'explosiveness_299',
    name: 'Machine Smith Heavy Chain-Loaded Jump Squat 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Accommodating Guided Peak Power Output | Params: 4 Sets × 3 Reps • 210s Rest. Strict 1.5 Protocol @ 50% 1RM + heavy chains: dip rapidly and blast Smith bar launching feet cleanly off floor, catch halfway down into isometric brake, and jump explosively again.'
  },
  {
    id: 'explosiveness_300',
    name: 'Cable Heavy Double-Peak Combat Uppercut Whip 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.3,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Peak Ground-to-Fist Rotational Effective Mass (McGill) | Params: 4 Sets × 3 Strikes/Side • 180s Rest. Strict 1.5 Protocol on heavy low pulley: fire rear hip launching D-handle explosively upward, absorb halfway back into oblique stretch-pause, and whip violently through full extension.'
  },
  // =========================================================================
  // BATCH 4 — BEGINNER TIER (22 Exercises: 16 Home, 6 Gym) | Score: 4.0 - 6.0
  // Foundational concentric RFD, PIMA priming, EUR baseline control, & PFC braking.
  // =========================================================================
  {
    id: 'explosiveness_301',
    name: 'Chair-Assisted Concentric-Only Squat Jump Start',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Pure Concentric Quad-Glute Impulse (EUR Baseline) | Params: 3 Sets × 6 Reps • 75s Rest. Sit onto sturdy chair with vertical shins, pause 2s to eliminate stretch-shortening elastic recoil, and blast upward cleanly off floor with controlled quiet landing.'
  },
  {
    id: 'explosiveness_302',
    name: 'Wall-PIMA Overcoming Chest Push-to-Step Back',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.4,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Pushing Isometric Muscle Action (PIMA) Upper RFD | Params: 3 Sets × 6 Reps • 60s Rest. Press palms maximally against solid wall for 3s without joint motion, then snap immediately into a brisk explosive push-off back to upright athletic stance.'
  },
  {
    id: 'explosiveness_303',
    name: '15cm Step Alternating Toe-Spring Switch Bounce',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Fast-SSC Ankle Stiffness (<250ms GCT) | Params: 3 Sets × 12 Switches • 60s Rest. Tap alternating forefeet rapidly atop a 15cm riser while keeping heels elevated and knees springy to build rapid plantarflexor stretch-reflex coordination.'
  },
  {
    id: 'explosiveness_304',
    name: 'Light Band Anchored Half-Kneeling Pallof Snap',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.7,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Anti-Rotation Transverse Core RFD | Params: 3 Sets × 8 Punches/Side • 60s Rest. Kneel perpendicular to anchor with light band at sternum; violently punch hands forward to full elbow lock in under 200ms while bracing obliques against rotation.'
  },
  {
    id: 'explosiveness_305',
    name: 'Incline Sofa Countermovement Elastic Push-Off',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Pectoralis-Triceps Electromechanical Delay Reduction | Params: 3 Sets × 8 Reps • 75s Rest. Place hands on sturdy sofa edge; lower chest smoothly over 2s, dip rapidly at bottom transition, and drive palms clear off surface with upright posture.'
  },
  {
    id: 'explosiveness_306',
    name: 'Light 5kg Backpack Isometric Quarter-Squat Calf Rise',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Gastrocnemius-Soleus Concentric Impulse | Params: 3 Sets × 10 Reps • 60s Rest. Wear snug 5kg pack; hold crisp quarter-squat isometric brace and snap both heels violently skyward without allowing knees to rise.'
  },
  {
    id: 'explosiveness_307',
    name: 'Two-Foot Diagonal Zigzag Ankle Line Rebound',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Multi-Planar Ankle Elastic Stiffness | Params: 3 Sets × 12 Hops • 60s Rest. Hop diagonally forward-left and forward-right over a floor tape line keeping feet together, stiff ankles, and ground contact times under 240ms.'
  },
  {
    id: 'explosiveness_308',
    name: 'Light Band Seated Bilateral Lat Straight-Arm Whip',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Latissimus Dorsi Humeral Extension Velocity | Params: 3 Sets × 10 Reps • 60s Rest. Sit upright facing high door anchor; keeping elbows near-straight, whip light bands explosively down to hips and control a 2s upward return.'
  },
  {
    id: 'explosiveness_309',
    name: 'Wall-Facing Rapid Heel-Snap Dorsiflexion Switch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Hip-Flexor & Tibialis Anterior Sprint Switching | Params: 3 Sets × 10 Switches/Side • 60s Rest. Brace palms against wall at 45° sprint lean; snap alternating knees upward with sharply dorsiflexed ankles before firing ball of foot straight down.'
  },
  {
    id: 'explosiveness_310',
    name: 'Standing Penultimate-Brake Stomp-to-Stick Drill',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.3,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Penultimate Foot Contact (PFC) Braking Mechanics | Params: 3 Sets × 6/Side • 60s Rest. Step briskly forward dropping center of mass onto flat penultimate heel-to-midfoot and freeze plant leg rock-solid with zero knee valgus drift.'
  },
  {
    id: 'explosiveness_311',
    name: 'Half-Kneeling Unilateral Hip-Flexor Snap-to-Stand',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Concentric Triple-Extension Acceleration Priming | Params: 3 Sets × 6/Side • 75s Rest. From dead-stop half-kneeling split, violently drive front foot downward while snapping trailing knee upward to standing balance in one crisp surge.'
  },
  {
    id: 'explosiveness_312',
    name: 'Light 6kg Backpack Slow-Lower-to-Tip-Toe Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Controlled Eccentric-to-Concentric Triple Extension | Params: 3 Sets × 8 Reps • 75s Rest. Wearing tight 6kg pack, descend over 3s to parallel squat, then explode upward aggressively onto high tip-toes without losing heel balance.'
  },
  {
    id: 'explosiveness_313',
    name: 'Light Band Supine Floor Chest-Pass Release Pulse',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Open-Chain Horizontal Pushing RFD | Params: 3 Sets × 8 Reps • 60s Rest. Lie supine over anchored light band held across upper chest; blast arms straight upward at peak velocity without stopping early through full lockout.'
  },
  {
    id: 'explosiveness_314',
    name: 'Table-Braced Single-Leg Calf Drop-to-Rebound',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Unilateral Achilles Spring Elasticity | Params: 3 Sets × 8 Reps/Leg • 75s Rest. Support fingertips lightly on sturdy table; drop single heel swiftly 3cm below neutral and snap immediately upward into brief single-leg air clearance.'
  },
  {
    id: 'explosiveness_315',
    name: 'Floor Quadruped Rapid Knee-Tuck Hover Snap',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Hip Flexor-Core Concentric Acceleration | Params: 3 Sets × 8 Reps • 60s Rest. Start in bear hover with shins 3cm above floor; violently hop both knees 10cm forward and immediately snap back to neutral quadruped control.'
  },
  {
    id: 'explosiveness_316',
    name: 'Light Band Standing Overhead Split-Dip Punch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Lower-to-Upper Kinetic Linking Velocity | Params: 3 Sets × 8/Side • 75s Rest. Stand on light band in staggered stance holding handle at shoulder; perform quick 10cm dip and punch handle explosively overhead in sync with back-hip drive.'
  },
  {
    id: 'explosiveness_317',
    name: 'Machine Horizontal Sled-Press Controlled Calf Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.1,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Guided Plantarflexor Ballistic Propulsion | Params: 3 Sets × 10 Reps • 60s Rest. Set light sled load on horizontal leg press with forefeet on bottom edge; lower heels 2s then extend ankles explosively to launch sled smoothly.'
  },
  {
    id: 'explosiveness_318',
    name: 'Cable High-Pulley Kneeling Triceps Ballistic Press-Down',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.9,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Triceps Brachii Concentric RFD | Params: 3 Sets × 8 Reps • 60s Rest. Pin elbows firmly to ribs with light straight bar; drive bar downward at maximum speed to full extension and control a slow 2s return.'
  },
  {
    id: 'explosiveness_319',
    name: 'Barbell Empty-Bar Mid-Thigh Isometric Pull-to-Shrug',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.5,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Second-Pull Power Position & Trap Impulse | Params: 3 Sets × 6 Reps • 75s Rest. Pause empty 20kg bar at mid-thigh power position for 2s with lats tight, then fire hips forward and shrug shoulders explosively to ears.'
  },
  {
    id: 'explosiveness_320',
    name: 'EZ-Bar Seated Supported Overhead Speed Push',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.2,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Anterior Deltoid-Triceps Concentric Velocity | Params: 3 Sets × 8 Reps • 75s Rest. Sit upright against high bench with light EZ-bar at clavicle; punch bar explosively overhead chasing peak bar speed without lumbar arch.'
  },
  {
    id: 'explosiveness_321',
    name: 'Cable Standing Chest-Height Unilateral Speed Punch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.4,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Unilateral Horizontal Push RFD | Params: 3 Sets × 8/Side • 60s Rest. Stand in split athletic stance holding light cable handle at chest; drive fist forward explosively through full arm extension with zero torso twist.'
  },
  {
    id: 'explosiveness_322',
    name: 'Machine Assisted Dip Controlled-Pause-to-Drive',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.7,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Dead-Stop Vertical Pushing Power | Params: 3 Sets × 6 Reps • 75s Rest. Lower smoothly on assisted dip counterweight to 90° elbow flexion, pause 1s to erase elastic bounce, and blast upward rapidly to lockout.'
  },
  // =========================================================================
  // INTERMEDIATE TIER (38 Exercises: 26 Home, 12 Gym) | Score: 6.1 - 8.0
  // Cluster-rest PCr recovery, horizontal RBC bounding, PIMA-PAPE, PFC cuts, & Olympic hangs.
  // =========================================================================
  {
    id: 'explosiveness_323',
    name: 'Cluster-Rest Concentric Squat Jump Velocity Series',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: PCr-Preserved Pure Concentric Peak Power | Params: 3 Sets × (3+3) Cluster Reps (15s Intra-Rest) • 120s Rest. Pause 2s at parallel bottom eliminating SSC before blasting maximally vertically; rest 15s between mini-clusters.'
  },
  {
    id: 'explosiveness_324',
    name: 'Continuous 4-Bound Horizontal Speed RBC Run',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Reactive Bounding Coefficient (<180ms GCT) | Params: 4 Sets × 4 Continuous Bounds • 120s Rest. Attack horizontal ground with active stiff ankle and paw-back hamstring sweep across four consecutive single-leg bounds before decelerating cleanly.'
  },
  {
    id: 'explosiveness_325',
    name: 'Band-Resisted Staggered-Stance Crossover Cut Burst',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Crossover-Step Horizontal Braking & Propulsion | Params: 4 Sets × 5/Side • 90s Rest. Anchor medium band laterally at waist; brake onto inside penultimate edge and snap outside leg across into rapid 3-step lateral crossover sprint.'
  },
  {
    id: 'explosiveness_326',
    name: 'Clapping Hindu Push-Up Dynamic Transition Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Multi-Angle Shoulder-Pectoral Ballistic Propulsion | Params: 4 Sets × 6 Reps • 90s Rest. Swoop chest low from pike through arc and explode upward off floor clapping hands rapidly at chest height before catching smoothly.'
  },
  {
    id: 'explosiveness_327',
    name: 'Backpack 12kg Dead-Stop Squat Jump to Box-Stick',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Concentric RFD & Soft Landing Absorption | Params: 4 Sets × 5 Reps • 120s Rest. Wear tight 12kg pack; pause 2s at parallel depth facing 45cm sturdy box, then drive vertically landing silently atop box in quarter-squat.'
  },
  {
    id: 'explosiveness_328',
    name: 'Wall-PIMA 3s Push-to-Lateral Shuffle Explosion',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Lateral Hip Abductor PAPE Transition | Params: 4 Sets × 4/Side • 90s Rest. Drive outside foot hard into immovable wall base for 3s maximum PIMA effort, then push off instantly into a 3m violent lateral sprint burst.'
  },
  {
    id: 'explosiveness_329',
    name: 'Dual-Band Standing Horizontal Chest-Pass Snap Cluster',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Accommodating Elastic Open-Chain Velocity | Params: 4 Sets × (3+3) Cluster Reps (15s Intra-Rest) • 90s Rest. Anchor dual medium bands behind back; accelerate hands violently forward through full extension without deceleration.'
  },
  {
    id: 'explosiveness_330',
    name: '35cm Stair Step-Drop to Quick Split-Lunge Stick',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: High-Impulse Eccentric Braking Stability | Params: 4 Sets × 5/Side • 90s Rest. Step smoothly off 35cm stair, drop into crisp split stance mid-air, and absorb landing forces instantly with vertical shin and zero knee collapse.'
  },
  {
    id: 'explosiveness_331',
    name: 'Backpack 10kg Speed Lateral Skater Hop-to-Hold',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Frontal-Plane Braking Ground Reaction Force | Params: 4 Sets × 6/Side • 90s Rest. Wear 10kg pack; bound maximally laterally off outside glute-hip complex and freeze landing rock-solid on opposite single leg for 1s.'
  },
  {
    id: 'explosiveness_332',
    name: 'Inverted Pike Shoulder-Tap Plyo Rebound Push-Off',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Vertical Deltoid-Serratus Fast-SSC Rebound | Params: 4 Sets × 6 Reps • 90s Rest. Hold steep pike push-up position; lower crown rapidly toward mat and rebound explosively off palms tapping opposite shoulder mid-flight.'
  },
  {
    id: 'explosiveness_333',
    name: 'Band-Anchored Backpedal-to-90-Degree Cut Sprint',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Retro-to-Lateral PFC Deceleration Transition | Params: 4 Sets × 4/Side • 120s Rest. Backpedal briskly against waist-tethered band, plant deep penultimate foot to arrest backward momentum, and explode 90° laterally.'
  },
  {
    id: 'explosiveness_334',
    name: 'Seated-on-Chair Concentric Broad-Jump Launch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Zero-Countermovement Horizontal Impulse | Params: 4 Sets × 5 Reps • 90s Rest. Sit upright on low chair edge with torso angled 45°; initiate with zero backward rock and launch horizontally at full hip extension.'
  },
  {
    id: 'explosiveness_335',
    name: 'Backpack 14kg Continuous Tuck-Knee Pogo Sequence',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Reactive Vertical Stiffness | Params: 4 Sets × 6 Contacts • 120s Rest. Secure 14kg pack tightly with sternum strap; bounce off stiff ankles snapping knees high each rep while holding ground contact under 220ms.'
  },
  {
    id: 'explosiveness_336',
    name: 'Doorframe Bar Chin-Grip Isometric-to-Chest Snap',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Dead-Stop Biceps-Lat Pull RFD | Params: 4 Sets × 5 Reps • 120s Rest. Hold active 90° supinated pause below bar for 2s to erase momentum, then pull explosively aiming sternum violently toward bar top.'
  },
  {
    id: 'explosiveness_337',
    name: 'Band-Resisted Half-Kneeling Overhead Rotational Slam',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Transverse-to-Sagittal Core-Lat Whip | Params: 4 Sets × 8/Side • 90s Rest. Anchor medium band high diagonally behind; kneel tall and rip handle explosively down across opposite hip using McGill double-peak abdominal pulse.'
  },
  {
    id: 'explosiveness_338',
    name: 'Single-Leg Forward-Lateral-Backward Triangle Hop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Multi-Vector Sub-250ms Ankle Stiffness | Params: 4 Sets × 3 Loops/Leg • 90s Rest. Hop continuously around three floor markers on one leg minimizing ground contact duration while maintaining rigid knee alignment.'
  },
  {
    id: 'explosiveness_339',
    name: 'Backpack 12kg Reverse-Drop Lunge into Broad Hop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Unilateral Braking-to-Horizontal Power Switch | Params: 4 Sets × 5/Leg • 120s Rest. Wear 12kg pack; drop rapidly into reverse lunge loading lead glute, then drive aggressively forward-upward into single-leg horizontal bound.'
  },
  {
    id: 'explosiveness_340',
    name: 'Explosive Wide-to-Diamond-to-Wide Staggered Plyo',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Multi-Width Chest-Triceps Reactive Switching | Params: 4 Sets × 6 Cycles • 90s Rest. Launch off floor from wide push-up grip catching softly in diamond stance, immediately rebound wide again with crisp elbow recoil.'
  },
  {
    id: 'explosiveness_341',
    name: 'Band-Assisted Overspeed Bilateral Ankle Pogo Set',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Supramaximal Cadence Neural Firing | Params: 4 Sets × 12 Contacts • 90s Rest. Suspend thick band from overhead pull-up bar around torso unloading 15% bodyweight; perform hyper-fast rhythmic ankle rebounds (<160ms GCT).'
  },
  {
    id: 'explosiveness_342',
    name: 'Prone Superman-to-Tuck-Push-Up Ground Bounce',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Posterior-to-Anterior Full-Body Explosive Switch | Params: 4 Sets × 6 Reps • 90s Rest. Snap chest/thighs upward in prone extension, slap palms beneath shoulders on descent, and immediately blast hips into explosive tuck-squat stance.'
  },
  {
    id: 'explosiveness_343',
    name: 'Backpack 10kg 45-Degree Penultimate-Cut Sprint Burst',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Angled Braking-to-Propulsion GRF Orientation | Params: 4 Sets × 4 Cuts/Side • 120s Rest. Jog into 45° marker wearing snug 10kg pack; sink hips into forceful penultimate heel brake and violently reaccelerate along new vector.'
  },
  {
    id: 'explosiveness_344',
    name: 'Single-Arm Wall-Rebound Rotational Chest Push-Off',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Unilateral Transverse Closed-Chain SSC | Params: 4 Sets × 8/Side • 90s Rest. Fall diagonally toward solid wall catching on single outstretched palm; absorb shoulder rotation smoothly and blast back to tall athletic stance.'
  },
  {
    id: 'explosiveness_345',
    name: 'Heavy Band Resisted Standing Broad-Jump Stick',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Accommodating Horizontal Impulse Overload | Params: 4 Sets × 5 Jumps • 120s Rest. Loop heavy band around waist anchored behind; sink swiftly and leap maximally forward against rising tension sticking a quiet two-foot hold.'
  },
  {
    id: 'explosiveness_346',
    name: 'Low-Hurdle 25cm Continuous Double-Leg Tuck Bounce',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Fast-SSC Hurdle Clearance without Heel Drop | Params: 4 Sets × 6 Hurdles • 120s Rest. Clear row of 25cm household boxes/cones continuously rebounding off rigid balls of feet (<190ms GCT) pulling knees high overhead.'
  },
  {
    id: 'explosiveness_347',
    name: 'Backpack 14kg Single-Leg Step-Up to Vertical Knee Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Unilateral Triple Extension under Axial Ballast | Params: 4 Sets × 5/Leg • 120s Rest. Place lead foot on sturdy 40cm box wearing 14kg pack; stamp downward vertically launching standing leg into air with aggressive trailing knee drive.'
  },
  {
    id: 'explosiveness_348',
    name: 'Sprawl-to-180-Degree Combat Turn-and-Leap',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Multi-Planar Combat Transition Power | Params: 4 Sets × 5 Reps • 90s Rest. Snap hips to floor in crisp sprawl, blast feet back beneath center of mass, and leap vertically executing a controlled 180° air turn.'
  },
  {
    id: 'explosiveness_349',
    name: 'Barbell Below-Knee Hang Clean Pull-to-High Catch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Second-Pull Impulse & Turnover Speed | Params: 4 Sets × 4 Reps @ 65% 1RM • 120s Rest. Hinge bar just below patella keeping lats engaged; sweep bar violently up thighs into full triple extension and snap elbows fast into high power catch.'
  },
  {
    id: 'explosiveness_350',
    name: 'Barbell Low-Pin Isometric Squat + Unloaded Jump Complex',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Rack-Pinned PIMA Post-Activation Potentiation | Params: 4 Sets × (4s Iso + 4 Jumps) • 180s Rest. Drive unloaded-rack bar hard upward into immovable safety pins at 110° knee angle for 4s, rest 4 minutes or 30s acute window, and execute max CMJs.'
  },
  {
    id: 'explosiveness_351',
    name: 'Cable Split-Stance Transverse Woodchop Whip (30% Load)',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Kinetic-Link Rotational Peak Torque | Params: 4 Sets × 6/Side • 90s Rest. Pivot rear hip forcefully while snapping mid-pulley cable across chest through transverse plane with maximal exit speed and controlled eccentric return.'
  },
  {
    id: 'explosiveness_352',
    name: 'EZ-Bar Dynamic-Effort Floor Press Speed Cluster',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Zero-Velocity-Loss Triceps-Pec Drive | Params: 4 Sets × (3+3) Cluster Reps @ 50% 1RM • 120s Rest. Touch upper arms softly to floor pausing 1s to erase bounce, then blast EZ-bar upward at maximum velocity; take 15s intra-set rest.'
  },
  {
    id: 'explosiveness_353',
    name: 'Machine Smith Bench Isometric-Pin-to-Explosive Launch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Dead-Stop Upper-Body Concentric RFD | Params: 4 Sets × 4 Reps @ 35% 1RM • 120s Rest. Rest Smith bar cleanly on chest-level safety stops; press upward at peak speed launching bar cleanly above palms with catch control.'
  },
  {
    id: 'explosiveness_354',
    name: 'Barbell Knee-Block Power Snatch (65% 1RM)',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Concentric Block-Start Snatch Impulse | Params: 4 Sets × 3 Reps • 150s Rest. Set barbell on knee-height blocks removing eccentric stretch; drive legs through floor into violent vertical hip extension punching straight into crisp overhead power catch.'
  },
  {
    id: 'explosiveness_355',
    name: 'Cable Staggered Low-Pulley Explosive Hip-Snap Drive',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Posterior-Chain Horizontal Acceleration Vector | Params: 4 Sets × 6/Side • 90s Rest. Step forward away from low pulley holding strap between thighs; hinge hips back and snap glutes into violent upright extension at peak velocity.'
  },
  {
    id: 'explosiveness_356',
    name: 'Machine Pendulum Squat Concentric-Pause Toe Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Guided Triple-Extension Rate of Force Development | Params: 4 Sets × 5 Reps @ 45% 1RM • 120s Rest. Pause 2s at 100° knee flexion eliminating SSC, then blast sled upward finishing on full plantarflexion toe pop.'
  },
  {
    id: 'explosiveness_357',
    name: 'Barbell Cluster-Set Push Press Speed Block (60% 1RM)',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: High-Power Overhead Triple Extension | Params: 4 Sets × (2+2+2) Cluster Reps (15s Intra-Rest) • 150s Rest. Perform crisp shallow dip and violent vertical leg drive propelling bar straight overhead with zero velocity decay.'
  },
  {
    id: 'explosiveness_358',
    name: 'EZ-Bar Explosive Lying Pullover-to-Chest Throw',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Lat-Triceps Sagittal Overhead Whip | Params: 4 Sets × 6 Reps • 90s Rest. Lower light EZ-bar behind head over bench stretching lats cleanly, then whip elbows violently forward over chest chasing peak angular velocity.'
  },
  {
    id: 'explosiveness_359',
    name: 'Cable High-Pulley Split-Stance Straight-Arm Slam',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: McGill Double-Peak Anterior Core-Lat Pulse | Params: 4 Sets × 6/Side • 90s Rest. Brace split stance under high pulley; whip straight arms downward to hips triggering explosive core contraction-relaxation-contraction stiffening.'
  },
  {
    id: 'explosiveness_360',
    name: 'Barbell Band-Accommodated Hang High-Pull Speed Set',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Accommodating Late-Phase Vertical Pull Power | Params: 4 Sets × 4 Reps @ 45% 1RM + Bands • 120s Rest. Loop light floor bands over barbell ends; accelerate through mid-thigh hang pulling elbows high and wide against rising band tension.'
  },
  // =========================================================================
  // ADVANCED TIER (25 Exercises: 17 Home, 8 Gym) | Score: 8.1 - 9.2
  // 4-phase French Contrast, supramaximal pulls, severe mechanical levers, & COD bounds.
  // =========================================================================
  {
    id: 'explosiveness_361',
    name: 'French Contrast Home: 20kg Iso-Wall Squat + Depth + Jump + Band',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: 4-Phase Cometti-Dietz Force-Velocity Spectrum | Params: 4 Rounds • 240s Rest. Chain 5s wall-PIMA squat w/20kg pack -> 3 depth jumps -> 3 loaded 20kg jump squats -> 4 band-assisted overspeed pogos with 15s between phases.'
  },
  {
    id: 'explosiveness_362',
    name: 'Single-Leg 40cm Depth-Drop to Crossover Cut Bound',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Unilateral Vertical-to-Lateral PFC Propulsion | Params: 4 Sets × 4/Side • 150s Rest. Step off 40cm box landing on single outside foot; minimize amortization (<210ms) and drive explosively across body into maximal crossover bound.'
  },
  {
    id: 'explosiveness_363',
    name: 'Ring Explosive Muscle-Up to Support-Dip Clap Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: High-Instability RMU Co-Activation & Push Power | Params: 4 Sets × 3 Reps • 180s Rest. Rip rings explosively from dead hang through false-grip transition to support, drop swiftly into dip, and blast hands clear clapping mid-air.'
  },
  {
    id: 'explosiveness_364',
    name: 'Heavy Band Supramaximal Overspeed Unilateral Hop Cluster',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Supramaximal Unloaded Fast-SSC Neural Speed | Params: 4 Sets × (3+3) Hops/Leg • 120s Rest. Suspend heavy band from overhead bar unloading ~25% bodyweight; strike floor on single leg chasing sub-160ms ground contact times.'
  },
  {
    id: 'explosiveness_365',
    name: 'Backpack 18kg Penultimate-Brake to 180-Degree Single-Leg Cut',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: High-GRF Unilateral 180° Reversal Propulsion | Params: 4 Sets × 4/Side • 150s Rest. Approach marker briskly wearing 18kg pack; sink deep penultimate brake, plant single outside foot, and fire maximally back 180°.'
  },
  {
    id: 'explosiveness_366',
    name: 'Explosive Tuck-Planche-to-Bent-Arm-Press Clap Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Severe Mechanical Disadvantage Anterior Shoulder RFD | Params: 4 Sets × 4 Reps • 150s Rest. Hold 1s static-active tucked planche lean on floor, lower elbows into deep protraction dip, and explode clear for rapid chest clap.'
  },
  {
    id: 'explosiveness_367',
    name: 'Single-Arm Archer-to-Single-Arm Explosive Plyo Push-Up',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: High Unilateral Closed-Chain Push Impulse | Params: 4 Sets × 4/Side • 150s Rest. Lower deeply over working arm with opposite hand light on fingertips; drive violently upward launching working palm 15cm off floor.'
  },
  {
    id: 'explosiveness_368',
    name: 'Backpack 22kg Dead-Stop Single-Leg Step-Box Vertical Launch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Pure Unilateral Concentric Peak Power | Params: 4 Sets × 4/Leg • 150s Rest. Stand on single foot atop 35cm sturdy box wearing tight 22kg pack; pause 2s at 90° single-leg squat then launch cleanly into air.'
  },
  {
    id: 'explosiveness_369',
    name: 'Explosive Front-Lever Pull-to-Touch-Bar Dynamic Snap',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Straight-Arm Scapular-Lat Concentric Velocity | Params: 4 Sets × 4 Reps • 150s Rest. Pause 1s in tucked or advanced-tuck front lever, then snap hips and torso explosively upward kissing shins/hips straight to pull-up bar.'
  },
  {
    id: 'explosiveness_370',
    name: 'Heavy Band Resisted Depth-Jump-to-Broad-Jump Series',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Vertical-to-Horizontal Fast-SSC Vector Switch | Params: 4 Sets × 4 Reps • 150s Rest. Anchor heavy band behind waist atop 40cm riser; step off, absorb vertical drop instantaneously (<200ms GCT), and project maximally forward.'
  },
  {
    id: 'explosiveness_371',
    name: 'Continuous 5-Hurdle 40cm Alternating Single-Leg Bound',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Horizontal Speed Bounding RBC (<170ms GCT) | Params: 4 Sets × 5 Bounds • 150s Rest. Clear five evenly spaced 40cm obstacles using forceful alternating single-leg strikes maximizing horizontal projection and minimal braking impulse.'
  },
  {
    id: 'explosiveness_372',
    name: 'Backpack 20kg Countermovement + Concentric EUR Contrast Set',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Eccentric-vs-Concentric Power Optimization | Params: 4 Sets × (3 Dead-Stop SJ + 3 CMJ) • 180s Rest. Perform 3 dead-stop 20kg squat jumps immediately followed after 20s by 3 rapid countermovement 20kg jumps.'
  },
  {
    id: 'explosiveness_373',
    name: 'Freestanding Wall-Tap Handstand Drop-to-Rebound Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Vertical Inverted Upper-Body Fast-SSC | Params: 4 Sets × 4 Reps • 150s Rest. Balance upright inverted tapping heels lightly on wall; drop crown rapidly 15cm toward mat and rebound off palms catching crisp inverted extension.'
  },
  {
    id: 'explosiveness_374',
    name: 'Heavy Band Accommodated One-Arm Explosive Door-Row',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: High-Velocity Unilateral Transverse Pulling Power | Params: 4 Sets × 5/Side • 120s Rest. Brace split stance gripping heavy anchored band; initiate from scapular stretch and whip elbow violently past ribcage against rising tension.'
  },
  {
    id: 'explosiveness_375',
    name: 'Explosive L-Sit-to-Straddle-Planche Ring Launch Hold',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Instability-Amplified Shoulder Lever Transition | Params: 4 Sets × 3 Reps • 180s Rest. Hold 2s ring L-sit, sweep legs explosively backward pressing shoulders rapidly forward over wrists to catch a crisp 1s straddle planche hover.'
  },
  {
    id: 'explosiveness_376',
    name: 'Backpack 18kg Reactive Stair Triple-Step Double Bound',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Axial-Loaded Multi-Step Vertical-Horizontal Impulse | Params: 4 Sets × 4 Bounds • 150s Rest. Wear tight 18kg pack; blast upward clearing three stairs per jump with continuous reactive ankle-knee recoil (<210ms contact).'
  },
  {
    id: 'explosiveness_377',
    name: 'Behind-Back-to-Chest-Double-Clap Decline Plyo Push-Up',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Extreme Flight-Time Upper-Body Peak RFD | Params: 4 Sets × 3 Reps • 180s Rest. Elevate toes 30cm; drop chest rapidly, explode maximally clear clapping hands once behind back and once across chest before catching softly.'
  },
  {
    id: 'explosiveness_378',
    name: 'Barbell Supramaximal Clean Pull from Floor (105% 1RM)',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Overloaded Second-Pull Impulse without Catch | Params: 4 Sets × 3 Reps @ 105% Clean 1RM • 180s Rest. Accelerate barbell off floor smoothly through knee pass, then erupt into maximal triple extension and high shrug.'
  },
  {
    id: 'explosiveness_379',
    name: 'Barbell French Contrast: 85% Squat + Hurdle + Jump + Band',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.2,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Full 4-Phase Force-Velocity Power Complex | Params: 4 Rounds • 240s Rest. Execute 2 Back Squats @ 85% 1RM -> 3 hurdle hops -> 3 30% Barbell Jump Squats -> 4 band-unloaded overspeed jumps.'
  },
  {
    id: 'explosiveness_380',
    name: 'Barbell Mid-Thigh Block Snatch + Overhead Squat Cluster',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Concentric Block-Start Snatch & Catch Absorption | Params: 4 Sets × (1+1) Cluster Reps @ 80% 1RM • 180s Rest. Blast bar straight upward from mid-thigh blocks into crisp squat snatch catch, stand cleanly, then perform rapid rebound overhead squat.'
  },
  {
    id: 'explosiveness_381',
    name: 'Machine Smith Band-Accommodated Single-Leg Jump Throw',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Unilateral Guided Peak Power without Deceleration | Params: 4 Sets × 4/Leg • 150s Rest. Loop bands over Smith bar @ 35% 1RM; descend onto single leg and drive violently upward launching bar to peak apex.'
  },
  {
    id: 'explosiveness_382',
    name: 'Cable Heavy Unilateral Split-Stance Rotational Whip Cluster',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: PCr-Rested Maximal Transverse Rotational Torque | Params: 4 Sets × (3+3) Cluster Strikes/Side (15s Intra-Rest) • 150s Rest. Anchor heavy mid-cable; whip D-handle explosively across trunk using rapid hip-core double pulse.'
  },
  {
    id: 'explosiveness_383',
    name: 'Barbell Deficit Power Clean + Split Jerk Complex',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Extended-ROM First/Second Pull into Split Lock | Params: 4 Sets × (1+2) Reps @ 82% 1RM • 180s Rest. Stand on 5cm plates pulling bar cleanly into explosive high power clean catch, then fire two snappy split jerks.'
  },
  {
    id: 'explosiveness_384',
    name: 'EZ-Bar Heavy Chain-Loaded Ballistic Bench Throw',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Accommodating Resistance Zero-Deceleration Throw | Params: 4 Sets × 4 Reps @ 45% 1RM + Chains • 150s Rest. Inside power-rack spotter rails, lower EZ-bar rapidly and hurl bar clear above hands as chains uncoil off floor.'
  },
  {
    id: 'explosiveness_385',
    name: 'Barbell Snatch Pull from 10cm Deficit (100% 1RM)',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Deep-Angle Triple-Extension Snatch Impulse | Params: 4 Sets × 3 Reps • 180s Rest. Stand atop 10cm sturdy blocks holding snatch grip; drive powerfully through floor sweeping bar cleanly into violent vertical extension.'
  },
  // =========================================================================
  // ELITE TIER (15 Exercises: 11 Home, 4 Gym) | Score: 9.3 - 10.0
  // Hyper-advanced levers, severe mechanical disadvantage, extreme axial/vest loads,
  // and MANDATORY Strict 1.5 Repetition Protocol exclusively on Elite tier.
  // =========================================================================
  {
    id: 'explosiveness_386',
    name: 'Hyper-Advanced Heavy-Vest Ring Maltese-to-Planche Pop 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Severe Anterior Shoulder-Biceps Lever Torque | Params: 4 Sets × 2 Reps • 240s Rest. Strict 1.5 Protocol wearing 12kg ballast vest/pack on wide low rings: hold 1s straight-arm maltese cross, explode smoothly up into full planche, dip halfway back into agonizing mid-lever hover, and pop violently back to peak lock.'
  },
  {
    id: 'explosiveness_387',
    name: 'Weighted 34kg French-Contrast Depth-to-Hurdle Rebound 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Supramaximal Fast-SSC Vertical Reactive Power | Params: 4 Sets × 3 Reps • 240s Rest. Strict 1.5 Protocol wearing 34kg snug ballast pack: step off 45cm box, strike floor (<185ms GCT) leaping over 50cm hurdle, drop halfway into loaded tuck-pulse, and fire second max rebound.'
  },
  {
    id: 'explosiveness_388',
    name: 'Hyper-Advanced Weighted Victorian Ring Lever Pop 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Extreme Posterior Deltoid-Lat Lever Propulsion | Params: 4 Sets × 2 Reps • 240s Rest. Strict 1.5 Protocol wearing 10kg ballast vest on rings: hold 1s supine inverted victorian horizontal alignment, snap violently upward toward support cross, lower halfway into quivering mid-range hold, and blast back to top.'
  },
  {
    id: 'explosiveness_389',
    name: 'Weighted 28kg Unilateral Penultimate-Cut Triple Bound 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Extreme Unilateral Horizontal Braking-Propulsion | Params: 4 Sets × 3 Bounds/Leg • 210s Rest. Strict 1.5 Protocol wearing 28kg ballast pack: sink forceful penultimate brake into rapid single-leg forward launch, absorb halfway into single-leg quarter-drop pulse, and erupt forward again.'
  },
  {
    id: 'explosiveness_390',
    name: 'Hyper-Advanced Heavy-Vest One-Arm Bar Muscle-Up Pop 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Unilateral Explosive Pull-to-Press Bar Transition | Params: 4 Sets × 2/Arm • 240s Rest. Strict 1.5 Protocol wearing 10kg ballast vest: rip explosively up single arm snapping chest over bar into straight-arm support, lower halfway through asymmetric transition hold, and punch violently back to lock.'
  },
  {
    id: 'explosiveness_391',
    name: 'Static-Active PIMA 34kg Dead-Start Squat Launch 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Maximal Isometric-to-Concentric Lower RFD | Params: 4 Sets × 3 Reps • 240s Rest. Strict 1.5 Protocol wearing 34kg ballast pack: hold 2s maximum-tension isometric bottom pause, explode vertically off floor, drop halfway into stiff eccentric catch, and jump violently again.'
  },
  {
    id: 'explosiveness_392',
    name: 'Hyper-Advanced Weighted Full-Planche Clap-Hop Drive 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Supramaximal Horizontal-Lever Closed-Chain RFD | Params: 4 Sets × 3 Reps • 240s Rest. Strict 1.5 Protocol wearing 12kg ballast vest: stabilize 1s straight-body planche, launch palms clear of floor with crisp air clap, absorb halfway into bent-arm planche hover, and pop skyward again.'
  },
  {
    id: 'explosiveness_393',
    name: 'Weighted 26kg Single-Leg 45cm Drop-to-Box Rebound 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Unilateral Extreme Tendon Stiffness & Impulse | Params: 4 Sets × 3/Leg • 210s Rest. Strict 1.5 Protocol wearing 26kg pack: step off 45cm riser onto single foot, rebound explosively onto 55cm box, sink halfway into single-leg catch hold, and pop cleanly upward.'
  },
  {
    id: 'explosiveness_394',
    name: 'Heavy-Band Supramaximal Overspeed Unilateral Depth-to-Sprint 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Extreme Fast-SSC Vector Reorientation (<150ms GCT) | Params: 4 Sets × 3/Leg • 210s Rest. Strict 1.5 Protocol under overhead heavy overspeed band: drop off 40cm step onto single leg, snap violently into 10m horizontal sprint, brake halfway into single-leg reactive pulse, and reaccelerate maximally.'
  },
  {
    id: 'explosiveness_395',
    name: 'Hyper-Advanced Weighted Freestanding HSPU Depth Pop 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Peak Inverted Vertical Shoulder-Triceps Ballistics | Params: 4 Sets × 3 Reps • 240s Rest. Strict 1.5 Protocol wearing 14kg vest on low parallettes: drop smoothly between blocks to full shoulder depth, blast palms off handles mid-air, catch halfway into rigid bent-arm hold, and punch straight to handstand lock.'
  },
  {
    id: 'explosiveness_396',
    name: 'Hyper-Advanced Heavy-Vest Full Front-Lever Clap-Touch 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Peak Straight-Arm Scapular-Lat Ballistic Pull | Params: 4 Sets × 3 Reps • 240s Rest. Strict 1.5 Protocol wearing 14kg ballast vest: freeze 1s full horizontal front lever, pull explosively releasing bar briefly for crisp air clap, catch halfway down in lever tension, and drive hips back to bar.'
  },
  {
    id: 'explosiveness_397',
    name: 'Barbell Supramaximal Clean Pull + Banded Power Clean 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Maximal Triple-Extension PAPE & Catch Velocity | Params: 5 Sets × 2 Reps • 240s Rest. Strict 1.5 Protocol @ 90-95% 1RM + heavy floor bands: blast bar violently from floor into full power clean catch, drop halfway into tight front-rack quarter-squat hold, and explode forcefully upright.'
  },
  {
    id: 'explosiveness_398',
    name: 'Barbell Chain-Accommodated Heavy Deficit Snatch-to-Split 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Extended-ROM Overhead Split Peak Impulse | Params: 5 Sets × 2 Reps • 240s Rest. Strict 1.5 Protocol @ 80-85% 1RM + heavy chains from 5cm deficit: launch bar cleanly overhead into split snatch catch, sink halfway into braced overhead split hold, and punch powerfully back upright.'
  },
  {
    id: 'explosiveness_399',
    name: 'Machine Smith Heavy Band-Loaded Unilateral Jump Launch 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Unilateral Guided Supramaximal Peak Power | Params: 4 Sets × 3/Leg • 210s Rest. Strict 1.5 Protocol @ 55% 1RM + heavy bands on Smith machine: dip rapidly onto single leg blasting foot clean off floor, absorb halfway into rigid isometric catch, and fire straight upward again.'
  },
  {
    id: 'explosiveness_400',
    name: 'EZ-Bar Heavy PAPE Chain-Loaded Ballistic Incline Throw 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.4,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Accommodating Upper-Chest Ballistic Impulse | Params: 4 Sets × 3 Reps • 210s Rest. Strict 1.5 Protocol @ 50% 1RM + heavy chains inside Smith/spotter frame: hurl EZ-bar cleanly off hands at peak speed, catch halfway into rigid mid-range braking pause, and re-accelerate through full lockout.'
  },
  // =========================================================================
  // BATCH 5 — BEGINNER TIER (22 Exercises: 16 Home, 6 Gym) | Score: 4.0 - 6.0
  // Foundational F0/V0 velocity drills, Serape diagonal priming, & low-load AEL sticks.
  // =========================================================================
  {
    id: 'explosiveness_401',
    name: 'Wall-Supported Serape Hip-Shoulder Separation Drill',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.2,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Proximal-to-Distal Pelvis-Thorax Dissociation | Params: 3 Sets × 8/Side • 60s Rest. Hold wall lightly at shoulder height to keep upper torso squared; snap trailing hip explosively forward rotating pelvis 45° beneath stable ribcage to prime elastic serape recoil.'
  },
  {
    id: 'explosiveness_402',
    name: 'Low-Step Heel-Drop Eccentric-to-Ankle Snap Priming',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.5,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Foundational Accentuated Eccentric Ankle Stiffness | Params: 3 Sets × 10 Contacts • 60s Rest. Stand on 12cm stair edge; drop heels briskly 3cm below riser and snap immediately onto high forefeet clearing step cleanly with quiet rebound.'
  },
  {
    id: 'explosiveness_403',
    name: 'Light Band Staggered-Stance F0 Acceleration Drive',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.8,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Early-Acceleration Horizontal Ratio of Force (RFmax) | Params: 3 Sets × 8 Drives/Side • 60s Rest. Anchor light band behind waist; lean torso cleanly at 45° and drive rear leg violently forward into high-knee sprint lock without upright bounce.'
  },
  {
    id: 'explosiveness_404',
    name: 'Counter-Edge Split-Grip Alternating Hand Release Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Unilateral-Biased Pectoral RFD Conditioning | Params: 3 Sets × 8 Reps • 75s Rest. Place one hand slightly forward on sturdy counter edge; lower smoothly over 2s and blast torso upward clearing both palms 4cm off edge.'
  },
  {
    id: 'explosiveness_405',
    name: 'Light 5kg Backpack Assisted Drop-to-Pause Squat Stick',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.1,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Controlled Eccentric Deceleration Impulse | Params: 3 Sets × 8 Reps • 75s Rest. Wear tight 5kg pack; drop rapidly from tall tip-toes into sturdy quarter-squat catch freezing hips and knees rock-solid within 200ms.'
  },
  {
    id: 'explosiveness_406',
    name: 'Two-Foot Lateral Tape-Line V0 Speed Switch Hop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Low-Load High-Velocity Frontal Ankle Cadence | Params: 3 Sets × 12 Switches • 60s Rest. Hop laterally back and forth across a floor tape line keeping knees slightly soft, heels off floor, and ground contact times below 220ms.'
  },
  {
    id: 'explosiveness_407',
    name: 'Light Band Standing Overhead Serape Whip-to-Hip',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Rhomboid-Serratus-Oblique Cross-Body Sling RFD | Params: 3 Sets × 8/Side • 60s Rest. Anchor light band high right; rotate hips first toward left while lagging shoulders, then whip arm diagonally down to left pocket in one elastic snap.'
  },
  {
    id: 'explosiveness_408',
    name: 'Seated Couch-Edge Single-Leg Rapid Knee-Drive Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Concentric Unilateral Hip-Knee Extension | Params: 3 Sets × 6/Leg • 75s Rest. Sit forward on low sofa edge holding one foot slightly raised; drive planted foot cleanly into floor launching upward to full standing leg lock.'
  },
  {
    id: 'explosiveness_409',
    name: 'Wall-Supported Rapid Alternate Scissor Switch Run',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Sprint Strike V0 Switching Velocity | Params: 3 Sets × 10 Switches • 60s Rest. Brace hands on wall in 45° sprint angle; drop raised thigh straight down striking forefoot aggressively while snapping opposite knee up simultaneously.'
  },
  {
    id: 'explosiveness_410',
    name: 'Light 6kg Backpack Concentric-Start Calf-to-Reach Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.3,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Zero-Countermovement Lower Triple Extension | Params: 3 Sets × 8 Reps • 75s Rest. Hold half-squat dead-stop pause wearing 6kg pack for 2s, then explode vertically onto high balls of feet reaching arms skyward.'
  },
  {
    id: 'explosiveness_411',
    name: 'Light Band Supine Bilateral Punch-Out Velocity Burst',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.2,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Horizontal Upper-Body V0 Acceleration | Params: 3 Sets × 8 Reps • 60s Rest. Route light band beneath upper back gripping ends at sternum; blast both fists simultaneously ceiling-ward chasing peak lockout speed.'
  },
  {
    id: 'explosiveness_412',
    name: 'Doorframe-Assisted Soft-Catch Single-Leg Drop Stick',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.3,
    equipmentNeeded: 'None',
    environment: 'Home',
    instructions: 'Targets: Unilateral Eccentric Force Absorption Control | Params: 3 Sets × 6/Leg • 60s Rest. Hold doorframe lightly for stability; lift onto single toe and drop rapidly into balanced 25° knee-bend catch without pelvic drop.'
  },
  {
    id: 'explosiveness_413',
    name: 'Floor Kneeling Hip-Snap-to-Tall-Kneel Arm Swing',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Gluteus Maximus Concentric Horizontal RFD | Params: 3 Sets × 8 Reps • 60s Rest. Sit hips smoothly onto heels from tall kneel; pause 1s then fire glutes forward violently while whipping arms cleanly to shoulder height.'
  },
  {
    id: 'explosiveness_414',
    name: 'Light Band Seated Upright Explosive Scapular Pull-Apart',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.5,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Posterior Deltoid-Mid-Trap Horizontal Speed | Params: 3 Sets × 10 Reps • 60s Rest. Hold light band shoulder-width straight ahead; violently snap arms wide into full scapular retraction and control 2s return.'
  },
  {
    id: 'explosiveness_415',
    name: '10cm Step Two-Foot Forward-Backward Elastic Shuttle',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Continuous Ankle-Tendon Elasticity (<240ms GCT) | Params: 3 Sets × 10 Cycles • 60s Rest. Hop forward onto 10cm low riser and rebound immediately backward to floor on crisp balls of feet with upright posture.'
  },
  {
    id: 'explosiveness_416',
    name: 'Incline Bed-Frame Staggered Explosive Push-Off',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Asymmetric Pectoral-Anterior Deltoid Impulse | Params: 3 Sets × 8/Side • 75s Rest. Set hands staggered on stable bed rail or bench; lower smoothly over 2s and blast hands clear off rail switching stagger cleanly.'
  },
  {
    id: 'explosiveness_417',
    name: 'Machine Seated Leg-Curl Concentric Speed Snap',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.1,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Hamstring F0 Posterior-Chain Acceleration RFD | Params: 3 Sets × 8 Reps • 75s Rest. Set light pin load on seated leg curl; snap heels downward violently toward glutes from full extension and control slow 2s upward return.'
  },
  {
    id: 'explosiveness_418',
    name: 'Cable Tall-Kneeling Anti-Rotation Serape Chop Snap',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 4.9,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Diagonal Trunk Stability & Shoulder Speed | Params: 3 Sets × 8/Side • 60s Rest. Kneel perpendicular to mid-pulley gripping light rope; fire arms explosively across midline without letting pelvis or lumbar spine twist.'
  },
  {
    id: 'explosiveness_419',
    name: 'Barbell Empty-Bar Below-Knee Controlled Pause Shrug',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.6,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Triple-Extension Second-Pull Timing Pattern | Params: 3 Sets × 6 Reps • 75s Rest. Lower unloaded 20kg bar slowly below knee, sweep back to mid-thigh power pocket, and snap hips and traps explosively skyward.'
  },
  {
    id: 'explosiveness_420',
    name: 'EZ-Bar Standing Controlled-Eccentric Ballistic Push-Out',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.2,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Open-Chain Anterior Shoulder-Chest Velocity | Params: 3 Sets × 8 Reps • 75s Rest. Hold light EZ-bar tucked tight against sternum; punch bar explosively horizontally straight ahead and pull smoothly back in over 2s.'
  },
  {
    id: 'explosiveness_421',
    name: 'Machine Smith Supported Split-Stance Calf-Pop Drive',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.5,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Unilateral-Biased Plantarflexor Propulsion | Params: 3 Sets × 8/Side • 75s Rest. Rest light Smith bar across upper traps in crisp split stance; drop front heel slightly and fire explosively upward onto front ball of foot.'
  },
  {
    id: 'explosiveness_422',
    name: 'Cable Low-Pulley Staggered Upright-Row Speed Pull',
    muscleGroup: 'Explosiveness',
    difficulty: 'Beginner',
    scientificEffectivenessScore: 5.4,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Vertical Trap-Deltoid Concentric Acceleration | Params: 3 Sets × 8/Side • 60s Rest. Stand in split stance facing low cable with single handle; drive rear hip into extension while snapping elbow rapidly upward past shoulder line.'
  },
  // =========================================================================
  // INTERMEDIATE TIER (38 Exercises: 26 Home, 12 Gym) | Score: 6.1 - 8.0
  // Morin-Samozino F0/V0 targeted sets, Vdec zone sprints, AEL release jumps, & Serape whips.
  // =========================================================================
  {
    id: 'explosiveness_423',
    name: 'Backpack 12kg Accentuated-Eccentric Drop-to-Unloaded Jump',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Accentuated Eccentric Loading (AEL) SSC Potentiation | Params: 4 Sets × 5 Reps • 120s Rest. Hold 12kg pack in hands during rapid squat descent, drop pack smoothly onto mat at bottom inflection, and blast upward maximally unloaded with minimal amortization.'
  },
  {
    id: 'explosiveness_424',
    name: 'Heavy Band 35%-Vdec Horizontal Sprint Acceleration Drive',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Morin F0 Horizontal Force-Deficit Overload (~35% Vdec) | Params: 4 Sets × 10m Burst • 120s Rest. Loop heavy waist band anchored behind; lean deep into 40° shin angle and drive forceful piston strides overcoming heavy horizontal drag.'
  },
  {
    id: 'explosiveness_425',
    name: 'Serape-Effect Staggered Rotational Shadow-Strike Whip',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.7,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Hip-to-Shoulder Separation Rotational Power | Params: 4 Sets × 6 Strikes/Side • 90s Rest. Fire rear foot and pelvis forward while holding lead shoulder momentarily back to pre-stretch oblique serape sling before snapping cross punch violently.'
  },
  {
    id: 'explosiveness_426',
    name: 'Continuous 3-Bounce Alternating Single-Leg Horizontal Bound',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Horizontal Reactive Strength & Stride Impulse | Params: 4 Sets × 3 Bounds • 120s Rest. Launch off crisp single-leg split stance driving horizontally across three rapid alternating single-leg strikes (<185ms GCT) before controlled stick.'
  },
  {
    id: 'explosiveness_427',
    name: 'Backpack 10kg Samozino-Optimal Loaded Jump Squat Series',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: F-v Profile Pmax Lower-Limb Peak Output | Params: 4 Sets × 5 Reps • 120s Rest. Wear tight 10kg pack optimizing mid-curve velocity; perform snappy countermovement jumps chasing maximum vertical displacement every single rep.'
  },
  {
    id: 'explosiveness_428',
    name: 'Light Band <10%-Vdec Overspeed High-Knee Sprint Burst',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: V0 Maximal Velocity Preservation (<10% Vdec) | Params: 4 Sets × 12s Sprint • 120s Rest. Attach light band pulling gently forward from front anchor; unleash hyper-fast leg turnover preserving crisp upright sprint posture and forefoot strike.'
  },
  {
    id: 'explosiveness_429',
    name: '30cm Step-Off Single-Leg 90-Degree Lateral Cut Stick',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Vertical Braking into Orthogonal COD Impulse | Params: 4 Sets × 5/Side • 90s Rest. Step off 30cm box onto outside foot, instantly orient shin laterally, and fire explosively 90° sideways into balanced single-leg freeze.'
  },
  {
    id: 'explosiveness_430',
    name: 'Explosive Fingertip-to-Palm Staggered Clap Push-Up',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Digital Flexor Tension into Closed-Chain Upper RFD | Params: 4 Sets × 5 Reps • 90s Rest. Descend smoothly on rigid fingertips, drive violently upward clapping hands cleanly mid-air, and catch softly on flat palms.'
  },
  {
    id: 'explosiveness_431',
    name: 'Backpack 14kg Split-Stance Zero-Countermovement Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Unilateral Concentric F0 Acceleration Force | Params: 4 Sets × 4/Leg • 120s Rest. Sink into deep split lunge wearing 14kg pack, freeze 2s eliminating SSC stretch, and launch both feet cleanly off floor.'
  },
  {
    id: 'explosiveness_432',
    name: 'Band-Resisted Half-Kneeling Double-Peak Uppercut Drive',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: McGill Double-Peak Core-Shoulder Strike Velocity | Params: 4 Sets × 6/Side • 90s Rest. Anchor medium band beneath lead knee; initiate with sharp hip extension and oblique pulse driving fist violently upward to chin level.'
  },
  {
    id: 'explosiveness_433',
    name: 'Continuous 20cm Low-Hurdle Lateral-to-Forward Hop Flow',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Multi-Directional Fast-SSC Reactive Stiffness | Params: 4 Sets × 4 Loops • 90s Rest. Rebound laterally over 20cm cone and immediately snap forward over second cone holding sub-200ms ground contacts throughout.'
  },
  {
    id: 'explosiveness_434',
    name: 'Doorframe Bar Explosive Chest-to-Bar Switching Grip Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Maximal Lat-Biceps Pulling Impulse | Params: 4 Sets × 4 Reps • 120s Rest. Pull explosively from dead hang launching upper chest past bar; briefly pop hands clear mid-air switching from pronated to neutral/mixed catch.'
  },
  {
    id: 'explosiveness_435',
    name: 'Backpack 12kg Broad-Jump-to-Backward-Pogo Rebound',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Anterior-to-Posterior Reactive Braking Switch | Params: 4 Sets × 5 Reps • 120s Rest. Wear tight 12kg pack; leap maximally forward, absorb landing instantaneously on stiff forefeet, and fire immediately into crisp backward hop.'
  },
  {
    id: 'explosiveness_436',
    name: 'Band-Assisted Supramaximal Inverted Pike Clap Push-Up',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Deltoid-Triceps V0 Overspeed Vertical Pop | Params: 4 Sets × 5 Reps • 90s Rest. Loop thick overhead band around hips unloading pelvis in steep pike; drop crown rapidly and rebound high enough for crisp chest clap.'
  },
  {
    id: 'explosiveness_437',
    name: 'Single-Leg PIMA 3s Wall-Push into Vertical Step Launch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Unilateral Isometric-to-Ballistic PAPE Priming | Params: 4 Sets × 4/Leg • 120s Rest. Drive forefoot maximally downward/forward against immovable wall base for 3s, then instantly fire single-leg vertical hop clearing 30cm height.'
  },
  {
    id: 'explosiveness_438',
    name: 'Backpack 10kg Continuous Alternating Split-Lunge Switch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Axial-Loaded Unilateral SSC Cadence | Params: 4 Sets × 8 Switches • 120s Rest. Secure 10kg pack tightly; drop crisply into shallow split stance and fire continuously swapping feet mid-air with sub-220ms ground dwell.'
  },
  {
    id: 'explosiveness_439',
    name: 'Dual-Band Standing Bilateral Explosive Row-to-Hip Snap',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.0,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Posterior-Chain & Scapular Horizontal Velocity | Params: 4 Sets × 8 Reps • 90s Rest. Brace athletic hinge facing anchored medium-heavy bands; snap hips forward while violently driving elbows past ribs against rising tension.'
  },
  {
    id: 'explosiveness_440',
    name: 'Floor Prone-to-Lateral-Roll Explosive Tuck Launch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.6,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Combat Scramble Multi-Planar Power Burst | Params: 4 Sets × 4/Side • 90s Rest. From prone chest-on-floor position, explosively slap hands, whip hips laterally through 90° roll, and launch upright into crisp athletic sprint stance.'
  },
  {
    id: 'explosiveness_441',
    name: 'Backpack 14kg 35cm Box Step-Off to Vertical CMJ Max',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Fast-SSC Optimal Drop Height Impulse | Params: 4 Sets × 4 Reps • 150s Rest. Wear tight 14kg pack; step gently off 35cm step, rebound off stiff balls of feet (<200ms GCT), and reach maximum vertical peak.'
  },
  {
    id: 'explosiveness_442',
    name: 'Band-Resisted Staggered Serape Diagonal Upper Rip',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Low-to-High Cross-Body Elastic Recoil | Params: 4 Sets × 6/Side • 90s Rest. Anchor medium band low beside rear ankle; lead rotation with front hip opening while lagging shoulders before ripping band diagonally skyward.'
  },
  {
    id: 'explosiveness_443',
    name: 'Explosive Pseudo-Maltese Wide-Hand Floor Launch Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Straight-Arm Biceps-Shoulder Anterior RFD | Params: 4 Sets × 5 Reps • 120s Rest. Turn palms out 45° beside ribs leaning shoulders slightly forward; absorb rapid 10cm dip and launch torso violently upward off palms.'
  },
  {
    id: 'explosiveness_444',
    name: 'Backpack 12kg Penultimate-Cut Diagonal 135-Degree Burst',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Acute-Angle PFC Horizontal Braking & Reacceleration | Params: 4 Sets × 4/Side • 120s Rest. Jog briskly forward wearing 12kg pack, sink sharp penultimate heel brake, plant outside edge, and blast 135° back diagonally.'
  },
  {
    id: 'explosiveness_445',
    name: 'Band-Resisted Seated Explosive Anti-Rotation Chest Press',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 6.9,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Transverse Core Stiffness Under Ballistic Push | Params: 4 Sets × 8/Side • 90s Rest. Sit tall sideways to anchor gripping heavy band at sternum; drive hands violently straight forward resisting lateral torque throughout extension.'
  },
  {
    id: 'explosiveness_446',
    name: 'Continuous 6-Contact Single-Leg Lateral Pogo Zigzag',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Unilateral Frontal-Plane Stiffness (<190ms GCT) | Params: 4 Sets × 6 Contacts/Leg • 120s Rest. Hop diagonally left-right along hallway on single rigid ankle keeping knee aligned over midfoot and minimal vertical drop.'
  },
  {
    id: 'explosiveness_447',
    name: 'Backpack 14kg Reverse-Lunge-to-High-Box Step Launch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Unilateral Eccentric-to-Concentric Step Power | Params: 4 Sets × 5/Leg • 120s Rest. Step down backward off 30cm box into crisp reverse lunge wearing 14kg pack, then stamp lead foot violently onto box launching upright.'
  },
  {
    id: 'explosiveness_448',
    name: 'Explosive Close-Grip Triceps-Push-Up-to-Wide-Catch Flow',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Elbow Extensor Transition Speed & Impact Stiffness | Params: 4 Sets × 6 Reps • 90s Rest. Blast upward from narrow diamond push-up snapping palms wide mid-air to absorb landing, then pop immediately back narrow.'
  },
  {
    id: 'explosiveness_449',
    name: 'Barbell Mid-Shin Pause Clean Pull (85% 1RM)',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: First-to-Second Pull Transition Impulse | Params: 4 Sets × 4 Reps • 150s Rest. Pull barbell smoothly to mid-shin holding 2s tension pause, then sweep knees back and erupt into maximal triple-extension power shrug.'
  },
  {
    id: 'explosiveness_450',
    name: 'Barbell Optimum-Power Push Press from High Blocks (65% 1RM)',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.7,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Cormie Peak-Power Overhead Drive | Params: 4 Sets × 4 Reps • 150s Rest. Unrack from shoulder-level blocks; execute crisp shallow knee dip and blast legs violently upward accelerating bar into crisp straight-arm overhead lock.'
  },
  {
    id: 'explosiveness_451',
    name: 'Cable Staggered-Stance Serape Rotational Punch (35% Load)',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.3,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Ground-to-Fist Serape Kinetic Chain Torque | Params: 4 Sets × 6/Side • 90s Rest. Initiate with violent rear-hip internal pivot lagging ribcage momentarily, then whip chest-height cable D-handle through full punching extension.'
  },
  {
    id: 'explosiveness_452',
    name: 'Machine Smith Accentuated-Eccentric Squat-to-Jump Release',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.6,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Guided Supramaximal Eccentric-to-Ballistic Drive | Params: 4 Sets × 4 Reps • 150s Rest. Lower briskly @ 45% 1RM on Smith bar catching rapid eccentric deceleration against partner/assisted band tension or crisp pin tap, then jump explosively clear.'
  },
  {
    id: 'explosiveness_453',
    name: 'EZ-Bar Hang High-Pull + Band Resistance (50% 1RM)',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Accommodating Late-Phase Trap-Deltoid Velocity | Params: 4 Sets × 5 Reps • 120s Rest. Anchor light floor band under feet onto EZ-bar; initiate brisk hip snap driving elbows forcefully above clavicles against rising tension.'
  },
  {
    id: 'explosiveness_454',
    name: 'Barbell Below-Knee Hang Power Snatch (60% 1RM)',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Extended-Hang Snatch Impulse & Overhead Punch | Params: 4 Sets × 3 Reps • 150s Rest. Hinge bar just below patella keeping shins vertical; sweep smoothly into hip pocket and erupt overhead into fast partial-squat catch.'
  },
  {
    id: 'explosiveness_455',
    name: 'Cable High-Pulley Double-Peak Overhead Ski Slam',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.2,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Bilateral Latissimus-Core Pulsed Power Output | Params: 4 Sets × 6 Reps • 90s Rest. Grip heavy rope overhead; slam hands violently past hips with quick McGill core double-pulse before riding controlled upward return.'
  },
  {
    id: 'explosiveness_456',
    name: 'Machine Hack Squat Cluster-Set Concentric Pop (50% 1RM)',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.5,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: PCr-Rested Pure Concentric Knee-Hip Impulse | Params: 4 Sets × (2+2+2) Cluster Reps (15s Intra-Rest) • 150s Rest. Pause 1s on bottom stops eliminating SSC, then blast sled upward finishing on rapid ankle pop.'
  },
  {
    id: 'explosiveness_457',
    name: 'Barbell Dynamic Box-Squat + Hurdle Hop Contrast',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 8.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Force-Velocity Complex Pairing | Params: 4 Rounds × (3 Speed Squats @ 55% + 3 Hurdle Hops) • 180s Rest. Fire off parallel box at maximum bar speed, rack cleanly, rest 20s, and attack three crisp fast-SSC hurdle hops.'
  },
  {
    id: 'explosiveness_458',
    name: 'EZ-Bar Explosive Bench-Pin Dead-Stop Launch (45% 1RM)',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.1,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Concentric-Only Upper-Body RFD without Rebound | Params: 4 Sets × 4 Reps • 120s Rest. Rest loaded EZ-bar cleanly on chest-height power-rack pins; explode bar violently upward to peak arm extension without early braking.'
  },
  {
    id: 'explosiveness_459',
    name: 'Cable Unilateral Low-to-High Serape Uppercut Rip',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.4,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Transverse-Vertical Ground-to-Fist Power Whip | Params: 4 Sets × 6/Side • 90s Rest. Stand in split athletic base beside low pulley; rotate rear hip forcefully first creating trunk lag, then whip handle violently upward.'
  },
  {
    id: 'explosiveness_460',
    name: 'Barbell Cluster-Set Hang Power Clean (70% 1RM)',
    muscleGroup: 'Explosiveness',
    difficulty: 'Intermediate',
    scientificEffectivenessScore: 7.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Velocity-Preserved Olympic Pull & Catch Turnover | Params: 4 Sets × (2+2) Cluster Reps (20s Intra-Rest) • 180s Rest. Execute crisp mid-thigh hang power cleans maintaining peak bar velocity across every single repetition.'
  },
  // =========================================================================
  // ADVANCED TIER (25 Exercises: 17 Home, 8 Gym) | Score: 8.1 - 9.2
  // Supramaximal AEL home/gym overloads, heavy F0 50%+ Vdec, French contrast, & ring/bar levers.
  // =========================================================================
  {
    id: 'explosiveness_461',
    name: 'Backpack 22kg AEL Drop-Release into 55cm Box Jump',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Accentuated Eccentric Overload (AEL) Vertical Impulse | Params: 4 Sets × 4 Reps • 180s Rest. Hold heavy 22kg pack during fast eccentric squat dip, release cleanly beside feet at bottom inflection, and rocket onto 55cm high box unloaded.'
  },
  {
    id: 'explosiveness_462',
    name: 'Heavy Band 55%-Vdec Maximal Lean Sprint Push Burst',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Extreme F0 Early-Acceleration Overload (>=50% Vdec) | Params: 4 Sets × 8m Heavy Drive • 180s Rest. Anchor heavy thick band at waist; sink into 35° horizontal sprint angle hammering full triple-extension pistons against maximal tension.'
  },
  {
    id: 'explosiveness_463',
    name: 'Explosive Bar Muscle-Up-to-Straight-Bar Clap Support Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Maximal Multi-Phase Bar Pull-to-Press Impulse | Params: 4 Sets × 3 Reps • 180s Rest. Launch violently from hang straight over bar into straight-bar dip, drop rapidly to chest, and blast palms clear for quick air clap.'
  },
  {
    id: 'explosiveness_464',
    name: 'Single-Leg 45cm Drop-to-180-Degree Crossover Bound',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: High-GRF Unilateral Drop into Rotational Reversal | Params: 4 Sets × 3/Side • 150s Rest. Step off 45cm box onto single foot; absorb vertical impulse (<200ms GCT) while whipping pelvis 180° into explosive single-leg reverse bound.'
  },
  {
    id: 'explosiveness_465',
    name: 'Backpack 20kg French Contrast: Iso + Broad + Jump + Band',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Horizontal Force-Velocity Spectrum Integration | Params: 4 Rounds • 240s Rest. Chain 5s wall-PIMA lunge w/20kg pack -> 3 single-leg broad bounds -> 3 20kg split squat jumps -> 4 band-assisted overspeed bounds.'
  },
  {
    id: 'explosiveness_466',
    name: 'Explosive Straddle-Planche Lean-to-Pike-Clap Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.2,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Severe Mechanical Disadvantage Anterior Shoulder Launch | Params: 4 Sets × 3 Reps • 180s Rest. Hold 1s straddle-planche forward lean, dip elbows swiftly into protracted pocket, and blast torso high clapping hands cleanly.'
  },
  {
    id: 'explosiveness_467',
    name: 'Heavy Band Resisted Alternating Single-Leg 5-Bound Series',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Loaded Horizontal Reactive Bounding Coefficient | Params: 4 Sets × 5 Bounds • 150s Rest. Anchor heavy waist band behind; drive forcefully across five consecutive single-leg bounds overcoming rising horizontal tension.'
  },
  {
    id: 'explosiveness_468',
    name: 'Ring Explosive Chest-to-Neck-to-Chest Transition Muscle-Up',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: High-Instability Ring Pull-Dip Kinetic Transfer | Params: 4 Sets × 3 Reps • 180s Rest. Pull rings explosively upward clearing clavicle through instant false-grip turnover, blast straight to support lock, and control strict eccentric.'
  },
  {
    id: 'explosiveness_469',
    name: 'Backpack 18kg Single-Leg Penultimate-Brake-to-Vertical Leap',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Approach Braking-to-Vertical Impulse Conversion | Params: 4 Sets × 4/Leg • 150s Rest. Stride into takeoff wearing 18kg pack; slam penultimate heel into forceful horizontal brake and convert momentum skyward off single takeoff foot.'
  },
  {
    id: 'explosiveness_470',
    name: 'Explosive Hefesto-Transition Low-Hang Reverse Muscle-Up Pop',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Extreme Biceps-Shoulder Supinated Rear-Support Impulse | Params: 4 Sets × 3 Reps • 180s Rest. From controlled rear-support German hang entry on low bar/rings, fire biceps and posterior deltoids violently driving hips up over wrist turn.'
  },
  {
    id: 'explosiveness_471',
    name: 'Heavy Band Overspeed Depth-Drop-to-Lateral-Cut Sprint',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Supramaximal Unloaded COD Fast-SSC (<165ms GCT) | Params: 4 Sets × 4/Side • 150s Rest. Use overhead heavy band unloading 20% bodyweight; step off 35cm box and snap violently laterally off rigid ankle into crisp sprint.'
  },
  {
    id: 'explosiveness_472',
    name: 'Backpack 22kg Single-Leg Concentric-Only Squat Jump Cluster',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Loaded Unilateral Concentric F0 Power Output | Params: 4 Sets × (2+2) Cluster Reps/Leg • 180s Rest. Rest lightly on 45cm box wearing 22kg pack eliminating eccentric stretch, then explode vertically on single leg.'
  },
  {
    id: 'explosiveness_473',
    name: 'Explosive Dragon-Flag-to-Candlestick Hip-Pop Snap',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.4,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Extreme Anterior Core Lever Concentric Acceleration | Params: 4 Sets × 5 Reps • 150s Rest. Lower rigid straight body slowly to 15° above floor gripping sturdy anchor behind head, pause 1s, and whip hips explosively vertical.'
  },
  {
    id: 'explosiveness_474',
    name: 'Explosive One-Arm Assisted-Finger Plyo Pull-Up Switch',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: High Unilateral Vertical Pulling RFD | Params: 4 Sets × 4/Side • 150s Rest. Grip bar firmly with primary hand and one finger of assist hand on wrist/bar; rip explosively upward popping primary hand briefly above bar.'
  },
  {
    id: 'explosiveness_475',
    name: 'Backpack 18kg Continuous 4-Hurdle 35cm Stiff-Ankle Rebound',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Axial-Loaded Fast-SSC Hurdle Rhythm (<200ms GCT) | Params: 4 Sets × 4 Hurdles • 150s Rest. Wear tight 18kg pack; bound continuously over four 35cm cones minimizing knee flexion and holding heels clear of ground.'
  },
  {
    id: 'explosiveness_476',
    name: 'Heavy Band Accommodated Rotational Serape Chop Slam',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.3,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: High-Torque Transverse Core-Shoulder Recoil | Params: 4 Sets × 5/Side • 120s Rest. Anchor thick heavy band high diagonally behind; drive hip rotation before shoulder snap whipping band violently across opposite hip.'
  },
  {
    id: 'explosiveness_477',
    name: 'Explosive Handstand Wall-Drop-to-Single-Arm-Tap Rebound',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Bodyweight',
    environment: 'Home',
    instructions: 'Targets: Inverted Vertical Fast-SSC Unilateral Catch Stiffness | Params: 4 Sets × 4 Reps • 150s Rest. From crisp wall handstand, drop elbows rapidly 15cm, blast upward clearing one palm to tap shoulder, and catch rigid lockout.'
  },
  {
    id: 'explosiveness_478',
    name: 'Barbell Supramaximal Clean Pull from Knee Blocks (110% 1RM)',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Supramaximal Concentric Second-Pull Triple Extension | Params: 4 Sets × 3 Reps @ 110% Clean 1RM • 180s Rest. Set barbell on knee blocks removing eccentric stretch; violently extend ankles, knees, and hips with maximal trap shrug.'
  },
  {
    id: 'explosiveness_479',
    name: 'Barbell AEL Weight-Releaser/Band Jump Squat (30% + 20% Drop)',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.2,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Accentuated Eccentric Barbell Power Amplification | Params: 4 Sets × 3 Reps • 210s Rest. Descend briskly against eccentric overload releasers/partner drop at 50% total downward load, and blast upward cleanly @ 30% bar weight.'
  },
  {
    id: 'explosiveness_480',
    name: 'Barbell Snatch-Grip Behind-Neck Push Press + Overhead Squat',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.8,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Wide-Grip Overhead Impulse & Dynamic Stability | Params: 4 Sets × (2+1) Reps @ 75% 1RM • 180s Rest. Dip crisply and drive bar explosively off upper traps into locked overhead snatch stance, finishing with rapid rebound squat.'
  },
  {
    id: 'explosiveness_481',
    name: 'Machine Smith French Contrast: 85% Squat + Drop + Jump + Band',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.0,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Guided 4-Phase Force-Velocity Power Complex | Params: 4 Rounds • 240s Rest. Perform 2 heavy Smith Squats @ 85% -> 3 40cm depth jumps -> 3 30% Smith jump throws -> 4 band-assisted overspeed jumps.'
  },
  {
    id: 'explosiveness_482',
    name: 'Cable Heavy Split-Stance Serape Hip-to-Fist Hook Whip',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.6,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Peak Transverse-Plane Combat Strike RFD | Params: 4 Sets × 5/Side • 150s Rest. Set chest-height pulley heavy; trigger rear-leg drive and pelvic rotation before whipping bent-elbow hook explosively across centerline.'
  },
  {
    id: 'explosiveness_483',
    name: 'Barbell Low-Block Power Clean + Front Squat + Split Jerk',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 9.1,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Multi-Phase Concentric Triple Extension & Split Lock | Params: 4 Sets × (1+1+1) Reps @ 82% 1RM • 180s Rest. Blast bar off low 10cm blocks into high power clean, ride bottom rebound squat explosively upward, and drive crisp split jerk.'
  },
  {
    id: 'explosiveness_484',
    name: 'EZ-Bar Heavy Band-Accommodated Speed Floor Press Cluster',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.5,
    equipmentNeeded: 'EZ-Bar',
    environment: 'Gym',
    instructions: 'Targets: Accommodating Zero-Velocity-Loss Triceps-Chest Power | Params: 4 Sets × (2+2+2) Cluster Reps (15s Intra-Rest) • 150s Rest. Pause 1s on upper arms against heavy band load @ 50% 1RM, then accelerate violently through lockout.'
  },
  {
    id: 'explosiveness_485',
    name: 'Barbell Mid-Thigh Deficit Hang Snatch Pull (105% 1RM)',
    muscleGroup: 'Explosiveness',
    difficulty: 'Advanced',
    scientificEffectivenessScore: 8.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Supramaximal Snatch Triple-Extension Impulse | Params: 4 Sets × 3 Reps • 180s Rest. Standing on 5cm plates, sweep snatch-grip bar slowly down to mid-shin and erupt through mid-thigh power pocket to peak extension.'
  },
  // =========================================================================
  // ELITE TIER (15 Exercises: 11 Home, 4 Gym) | Score: 9.3 - 10.0
  // Hyper-advanced levers, severe mechanical disadvantage, extreme axial/vest loads,
  // and MANDATORY Strict 1.5 Repetition Protocol exclusively on Elite tier.
  // =========================================================================
  {
    id: 'explosiveness_486',
    name: 'Hyper-Advanced Heavy-Vest Ring Maltese Press-to-Handstand 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Peak Anterior Shoulder-Biceps Straight-Arm Lever Power | Params: 4 Sets × 2 Reps • 240s Rest. Strict 1.5 Protocol wearing 12kg ballast vest/pack on wide rings: hold 1s straight-arm maltese cross, press explosively straight overhead to handstand, lower halfway back into agonizing mid-planche lever pause, and drive back to peak lock.'
  },
  {
    id: 'explosiveness_487',
    name: 'Weighted 36kg AEL Drop-Release Depth-to-High-Box Launch 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Supramaximal Fast-SSC & Accentuated Eccentric Impulse | Params: 4 Sets × 3 Reps • 240s Rest. Strict 1.5 Protocol wearing 36kg ballast load: step off 45cm box, rebound explosively (<180ms GCT) atop 65cm high box, absorb halfway down into rigid quarter-squat hold, and pop cleanly upward.'
  },
  {
    id: 'explosiveness_488',
    name: 'Hyper-Advanced Heavy-Vest Hefesto-to-Muscle-Up Ring Pop 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Extreme Rear-Support Biceps-Deltoid Explosive Torque | Params: 4 Sets × 2 Reps • 240s Rest. Strict 1.5 Protocol wearing 10kg ballast vest on low rings: pull violently out of rear-hang through wrist turn into support dip, lower halfway into quivering mid-transition hold, and punch forcefully upright.'
  },
  {
    id: 'explosiveness_489',
    name: 'Weighted 30kg Unilateral F0 Heavy Sprint-Cut-to-Bound 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Peak Unilateral Horizontal Force-Deficit COD Output | Params: 4 Sets × 3/Leg • 210s Rest. Strict 1.5 Protocol wearing 30kg tight ballast pack: accelerate 3 heavy steps, brake forcefully on single penultimate foot launching laterally upward, sink halfway into single-leg catch hold, and blast off again.'
  },
  {
    id: 'explosiveness_490',
    name: 'Hyper-Advanced Weighted One-Arm Planche-Dip Clap Pop 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Supramaximal Unilateral Horizontal Lever RFD | Params: 4 Sets × 2/Arm • 240s Rest. Strict 1.5 Protocol wearing 10kg ballast vest: hold 1s straddle-planche lean over primary arm, dip smoothly and launch torso clear of floor with crisp chest slap, catch halfway down in bent-arm hold, and press back upright.'
  },
  {
    id: 'explosiveness_491',
    name: 'Static-Active PIMA 36kg French-Contrast Jump Squat Launch 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Maximal Isometric-to-Concentric Triple Extension | Params: 4 Sets × 3 Reps • 240s Rest. Strict 1.5 Protocol wearing 36kg ballast pack: hold 2s maximum-tension bottom pause, explode skyward off floor, sink halfway into stiff eccentric brake, and blast vertically again.'
  },
  {
    id: 'explosiveness_492',
    name: 'Hyper-Advanced Weighted Victorian-to-Planche Ring Drive 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Extreme Antagonist-Agonist Straight-Arm Ring Torque | Params: 4 Sets × 2 Reps • 240s Rest. Strict 1.5 Protocol wearing 10kg ballast vest on rings: stabilize 1s horizontal supine victorian hold, whip hips explosively through support to straddle planche, lower halfway into mid-cross pause, and punch back to peak hold.'
  },
  {
    id: 'explosiveness_493',
    name: 'Weighted 28kg Single-Leg 50cm Depth-to-Hurdle Rebound 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Extreme Unilateral Fast-SSC Achilles Stiffness | Params: 4 Sets × 3/Leg • 210s Rest. Strict 1.5 Protocol wearing 28kg ballast pack: step off 50cm riser onto single foot, clear 45cm hurdle instantaneously (<185ms GCT), sink halfway into single-leg catch pulse, and pop upward.'
  },
  {
    id: 'explosiveness_494',
    name: 'Heavy-Band Supramaximal Overspeed Serape Cut-to-Broad 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.6,
    equipmentNeeded: 'Resistance Bands',
    environment: 'Home',
    instructions: 'Targets: Supramaximal Horizontal-Rotational V0 Vector Switch | Params: 4 Sets × 3/Side • 210s Rest. Strict 1.5 Protocol under heavy overspeed diagonal band assist: execute violent 90° lateral cut into maximal broad leap, absorb halfway into rigid split catch, and fire second explosive bound.'
  },
  {
    id: 'explosiveness_495',
    name: 'Hyper-Advanced Weighted Freestanding Full-Planche-to-HSPU 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.8,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Peak Inverted Vertical-to-Horizontal Lever Impulse | Params: 4 Sets × 3 Reps • 240s Rest. Strict 1.5 Protocol wearing 12kg ballast vest on low blocks: press explosively from full planche hover straight into freestanding handstand, drop halfway into bent-arm planche hover, and pop vertically back upright.'
  },
  {
    id: 'explosiveness_496',
    name: 'Hyper-Advanced Heavy-Vest One-Arm Front-Lever Pull-to-Bar 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.7,
    equipmentNeeded: 'Backpack-weighted',
    environment: 'Home',
    instructions: 'Targets: Unilateral Straight-Arm Scapular-Lat Ballistic Pull | Params: 4 Sets × 2/Arm • 240s Rest. Strict 1.5 Protocol wearing 10kg ballast vest: stabilize tucked one-arm front-lever tension, whip hips violently up kissing bar height, lower halfway into rigid mid-lever pause, and pull explosively back.'
  },
  {
    id: 'explosiveness_497',
    name: 'Barbell Supramaximal Block Power Clean + Chain Split Jerk 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 10.0,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Peak Concentric Olympic Triple-Extension & Lockout | Params: 5 Sets × 2 Reps • 240s Rest. Strict 1.5 Protocol @ 90% 1RM + heavy chains from knee blocks: rip barbell into crisp front-rack power clean, drop halfway into split jerk dip-drive lock, lower halfway to forehead hover, and punch back straight.'
  },
  {
    id: 'explosiveness_498',
    name: 'Barbell AEL Heavy Chain Deficit Snatch + Overhead Launch 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.9,
    equipmentNeeded: 'Barbell',
    environment: 'Gym',
    instructions: 'Targets: Extended-ROM Accommodating Snatch Peak Impulse | Params: 5 Sets × 2 Reps • 240s Rest. Strict 1.5 Protocol @ 82-85% 1RM + heavy chains from 5cm deficit: launch bar into high power snatch catch, drop halfway into braced overhead quarter-squat hold, and drive forcefully upright.'
  },
  {
    id: 'explosiveness_499',
    name: 'Machine Smith Heavy Band-Loaded AEL Jump Squat Launch 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.5,
    equipmentNeeded: 'Machine',
    environment: 'Gym',
    instructions: 'Targets: Guided Supramaximal Eccentric-Concentric Peak Power | Params: 4 Sets × 3 Reps • 210s Rest. Strict 1.5 Protocol @ 55% 1RM + heavy bands on Smith machine: drop fast into bottom catch blasting feet cleanly off floor, absorb halfway down into rigid pause, and jump straight upward again.'
  },
  {
    id: 'explosiveness_500',
    name: 'Cable Heavy Serape Rotational Split-Stance Combat Whip 1.5',
    muscleGroup: 'Explosiveness',
    difficulty: 'Elite',
    scientificEffectivenessScore: 9.4,
    equipmentNeeded: 'Cable',
    environment: 'Gym',
    instructions: 'Targets: Peak Ground-to-Fist Kinetic Chain Effective Mass | Params: 4 Sets × 3/Side • 210s Rest. Strict 1.5 Protocol on heavy mid-pulley: initiate hip-to-shoulder separation launching violent cross strike, absorb halfway back into tight oblique coil pause, and snap forcefully through lockout.'
  }
];

