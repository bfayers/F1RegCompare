// Complete verified technical diff:
// FIA 2026 F1 Regulations - Section C [Technical] - Iss 21 (2026-10-19)
// vs
// FIA 2027 F1 Regulations - Section C [Technical] - Iss 04 (2026-10-19)

window.F1_REG_DATA = {
  themes: [
    {
      tag: "Aerodynamics · C3.5 / C3.6 / App. C2",
      title: "300 mm Rearward Shift of Front Floor, Bib & Plank",
      summary: "The entire leading floor bib, plank nose, front plank hole, pocketing limit, slip sensor volume, and bib stay shift rearward by 300 mm, while the Floor Leading Edge Device is narrowed from Y=600 to Y=480 and cut from 5 to 3 sections.",
      delta: "XF = 425/430/500 → 725/730/800 mm · LED Y ≤ 480 mm"
    },
    {
      tag: "Active Aero & Flex · C3.10 / C3.11 / C3.18",
      title: "Faster Active Aero (300 ms) & Tighter Front Wing Flex",
      summary: "Both Front and Rear Wing Straight↔Corner Mode transitions must now complete in ≤ 300 ms (down from 400 ms). Front wing vertical deflection limits tighten by 5 mm, while Rear Wing profiles rise 20 mm and gain a new Pylon Brace.",
      delta: "Transition 400→300 ms · FW Flex 15/20→10/15 mm · RW Z=725→745"
    },
    {
      tag: "Power Unit & ERS · C5.2 / C5.3 / C5.4",
      title: "Higher Fuel Flow, 375 kW ERS-K & Tiered Propulsion Caps",
      summary: "ICE fuel energy flow rises 5% to 3150 MJ/h, turbo boost to 5.0 barA, ES delta SoC to 4.5 MJ, and ERS-K DC ceiling to 375 kW. Hardcoded speed-taper equations are replaced by 350/300/250 kW session/Overtake tiers + FIA-F1-DOC-111 curves.",
      delta: "3000→3150 MJ/h · 350→375 kW · 4.0→4.5 MJ · 4.8→5.0 barA"
    },
    {
      tag: "Transmission · C9.4 / C9.6",
      title: "Comprehensive Gearbox Specification & Customer Supply Control",
      summary: "Article C9.4 is expanded from a brief homologation clause into a full specification-control regime (BoMs, unique IDs, exempted minor hardware, 6-Competition customer availability window, and election rules). In-season gear ratio + final drive change window shifts to 2027.",
      delta: "C9.4.1–C9.4.9 added · 6-race customer availability rule"
    },
    {
      tag: "Suspension · C10.4 / C10.7",
      title: "Strict Anti-Trick Damper Rules & Identical Axle Wheel Rims",
      summary: "Inboard dampers face explicit bans on frequency/acceleration sensitivity, convoluted inertial channels, >10:1 rebound/bump asymmetry, and >2:1 ride-height-dependent damping ratios. Wheel rim assemblies on the same axle must now be identical.",
      delta: "Asymmetry ≤ 10:1 · Ride-height factor ≤ 2× · Symmetrical rims"
    },
    {
      tag: "Crash & Safety · C13.1–C13.10",
      title: "Tabular Test Format, 5s Hold Times & Single-FIS Homologation",
      summary: "All C13 structural tests (and C3.18 flex tests) move to standardized field tables. Static hold times drop from 30 s to 5 s, FIS homologation drops from 2 noses to 1 (random test path), and FIS lateral push-off gains a 73.5 kN upper failure cap.",
      delta: "Hold 30s→5s · 2→1 FIS presented · 52.5 < FIS failure < 73.5 kN"
    },
    {
      tag: "Materials & Future · C15 / C17 / App. C7",
      title: "Composition-Based Alloys, Survival Cell Outsourcing Ban & 2028 Roadmap",
      summary: "Article C15 shifts from named alloy lists to composition envelopes (Al-Li up to 2.15 wt%, Ni/Co/Ti/MMC limits, AM chemistry rules). Third parties cannot engineer a Survival Cell if they engineer/manufacture one for another team. New Appendix C7 locks in 2028 PU upgrades.",
      delta: "Al-Li ≤ 2.15% · CC-HS ≥ 5250 MPa · 2028: 3400 MJ/h / 400 kW"
    },
    {
      tag: "Sporting & Operational · Sec B & Sec F",
      title: "Pre-Season Testing 9→4 Days, Rain Hazard Dropped, Single-Spec Rims & Multi-Period RWTT",
      summary: "Section B cuts pre-season testing to 1 × 4-day public test, locks in single-spec Wheel Rim Assemblies in Parc Fermé (B8.3), removes Rain Hazard, raises trackside Operational Personnel to 60, and Section F activates multi-period single wind-tunnel runs (F4.2.2).",
      delta: "Testing 9→4 days · Ops Staff 58→60 · F4.2.2 multi-period RWTT"
    }
  ],

  categories: [
    { id: "all", label: "All Domains" },
    { id: "aero", label: "Aero & Bodywork (C2–C3)" },
    { id: "flex", label: "Aero Flexibility (C3.18)" },
    { id: "pu", label: "Power Unit & ERS (C5 / App. C4–C5)" },
    { id: "gearbox", label: "Gearbox & Clutch (C9)" },
    { id: "suspension", label: "Suspension, Wheels & Brakes (C4/C7/C10–C11)" },
    { id: "safety", label: "Crash & Safety (C12–C14)" },
    { id: "materials", label: "Materials, Fuel & IP (C15–C17 / App. C1)" },
    { id: "sporting", label: "Sporting Regs (Section B)" },
    { id: "operational", label: "Operational Regs (Section F)" }
  ],

  changes: [
    // ==================== AERO & BODYWORK ====================
    {
      id: "c2-3-7",
      article: "C2.3.7 & C3.9",
      category: "aero",
      impact: "major",
      pages: "2026 p.10,29 → 2027 p.11,31",
      title: "New Exhaust Exclusion Zone & Dedicated Tailpipe Bracket",
      summary: "Creates a 20 mm-larger cylindrical keep-out zone around the rear exhaust tailpipe and formalizes the Tailpipe Bracket as a distinct component.",
      before: [
        "No dedicated Exhaust Exclusion Zone existed in Article C2.3.",
        "C3.9.2 defined wall thickness as 0.5–3 mm and included a generic 'support' inside the last 150 mm.",
        "Exhaust Tailpipe was not split into Tailpipe + Tailpipe Bracket."
      ],
      after: [
        "New C2.3.7: Except for the Tailpipe, no part of the car may lie inside a right circular cylinder intersecting XR = 385 and XDIF = 800, coaxial with C3.9.2(g) and 20 mm greater in diameter.",
        "C3.9.2(e)–(f): Outer surface must lie within 3 mm of internal surface (normal, not passing through Y=0) and ≥ 0.5 mm thick.",
        "New C3.9.3–C3.9.4: 'Tailpipe Bracket' must lie within RV-TAILPIPE-BRACKET between XR = 185 and XR = 385, intersecting both Tailpipe and Tail; trimmed & combined into a single volume 'Exhaust Tailpipe'."
      ],
      how: "Prevents teams from wrapping aerodynamic shrouds, cooling ducts, or structural bodywork tightly around the exhaust exit to manipulate exhaust plume / diffuser interaction. By placing the bracket strictly ahead of XR = 385 and enforcing a +10 mm radial clearance (+20 mm diameter) from XR = 385 to XDIF = 800, the final exhaust exit must remain aerodynamically clean.",
      paddockContext: {
        teams: ["Ferrari (SF-26)"],
        text: "Directly bans Ferrari's 2026 'FTM' (Flick Tail Mode) exhaust-blown flap. Ferrari packaged the SF-26's rear end around a small winglet positioned directly behind the exhaust outlet to energize diffuser/rear-wing airflow—an architecture rivals couldn't easily copy mid-season without redesigning their rear crash structure. The new XR=385..XDIF=800 exclusion cylinder outlaws the concept completely for 2027.",
        img: "images/tech_ferrari_exhaust_flap.jpg",
        imgCaption: "Close-up of Ferrari SF-26's rear 'FTM' exhaust-blown flap (arrow & green flo-vis) sitting directly behind the tailpipe — banned for 2027 by C2.3.7. (PlanetF1)"
      }
    },
    {
      id: "c2-4-c3-2-9",
      article: "C2.4 & C3.2.9",
      category: "aero",
      impact: "moderate",
      pages: "2026 p.11–12 → 2027 p.12–13",
      title: "Global Tangency Continuity Rule & Strict Reference Volume Containment",
      summary: "Adds a universal tangency continuity requirement across bodywork surfaces (with a 1 mm fillet/edge tolerance) and clarifies full volume/surface compliance.",
      before: [
        "C2.4 only defined the RV- and RS- naming prefixes.",
        "Tangency Continuity was referenced piecemeal in individual bodywork clauses."
      ],
      after: [
        "C2.4: Explicitly mandates that any component required to lie within an RV- volume must lie in its entirety within it, and any component required to obscure an RS- surface must obscure the entire surface.",
        "New C3.2.9: Aerodynamic surfaces of all Bodywork in C3.5–C3.11 and C3.14–C3.15 must maintain Tangency Continuity. Adjacent non-tangent surfaces are accepted if a ≤ 1 mm edge/fillet radius makes them tangent continuous.",
        "Appendix C1 clarifies 'Tangency Continuity': tangent must vary continuously with position in any direction at every point, and intersecting surfaces must have coinciding Normals."
      ],
      how: "Closes CAD loopholes where sharp creases or micro-steps between bodywork panels could be used as vortex generators without violating section-count rules."
    },
    {
      id: "c3-5-floor-shift",
      article: "C3.5, C3.6 & App. C2",
      category: "aero",
      impact: "major",
      pages: "2026 p.17,23,204 → 2027 p.19,25,224",
      title: "300 mm Rearward Shift of Front Floor, Bib, Plank & Bib Stay",
      summary: "Shifts the forward extremity of the floor bib, plank, front plank hole, pocketing ban, and reference surfaces rearward by 300 mm, and narrows the Floor Leading Edge Device.",
      before: [
        "RV-FLOOR-BIB: XF = 425 to 725; RV-PLANK front edge at XF = 430 (transition at XF = 690).",
        "Front plank hole (C3.6.1): XF = 500; forward plank piece ≥ 900 mm; pocketing prohibited ahead of XF = 630.",
        "RV-BIB-STAY: cuboid XF = 425 to 625; RS-FLOOR-BODY & RS-FLOOR-REF started at XF = 450.",
        "RV-FLOOR-LED (Floor Leading Edge Device): Y = 310 to 600, up to 5 sections in X & Z planes (C3.5.7).",
        "Floor Body Stays (C3.5.14): inboard attachment between XF = 1775 and XR = 275; fillet radius ≤ 20 mm."
      ],
      after: [
        "RV-FLOOR-BIB: cuboid XF = 725 to 1025, trimmed outboard by plane (XF=350,Y=25)→(XF=1250,Y=340).",
        "RV-PLANK front edge moved to XF = 730 (+300 mm), transition vertex moved to XF = 990 (+300 mm).",
        "Front plank hole moved to XF = 800 (+300 mm); middle hole must lie on or behind XF = 1000; forward plank piece ≥ 600 mm; pocketing prohibited ahead of XF = 930.",
        "RV-BIB-STAY redefined as an angled polygon [XF=625,Z=275]→[725,0]→[825,0]→[825,275], extruded to Y = 35.",
        "RS-FLOOR-BODY & RS-FLOOR-REF front edges moved from XF = 450 to XF = 750 (+300 mm); RV-SLIP extended from XF = 450 to XF = 750.",
        "RV-FLOOR-LED narrowed outboard from Y = 600 to Y = 480 (-120 mm/side) and reduced from 5 to 3 sections (C3.5.7).",
        "Floor Body Stays (C3.5.14): attachment window tightened to XF = 2500..XR = 250, inboard of Y = 400, above Z = 175; axial length adjuster bounded to 5 mm offset / 100 mm max; stay fillet radius cut from 20 mm to 5 mm."
      ],
      how: "Shortening the forward floor bib/plank by 300 mm and trimming the Floor Leading Edge Device inward by 120 mm reduces front-floor downforce sensitivity to pitch/ride-height and cleans up front-tyre wake interaction. Moving the bib stay, slip sensor, and plank inspection hole rearward by 300 mm keeps all legality checks aligned with the shortened floor.",
      paddockContext: {
        teams: ["Red Bull (RB22)", "Grid-Wide"],
        text: "Targets aggressive floor-stay undercut sculpting and leading-edge vortex shedding seen across 2026's flatter-floor cars. Cutting Floor Body Stay fillets from 20 mm down to 5 mm closes a Red Bull-style loophole where generous structural stay radii were used to mold sharper aero transitions around the sidepod/floor undercut, while the 300 mm rearward bib/plank shift resets front ride-height and rake sensitivity across the grid."
      }
    },
    {
      id: "c3-10-fw",
      article: "C3.10.10 & C3.10.11",
      category: "aero",
      impact: "major",
      pages: "2026 p.30–36 → 2027 p.33–39",
      title: "Front Wing Active Aero: 300 ms Transition & Risk-Based Failure Safety",
      summary: "Cuts Straight↔Corner Mode actuation time by 25% (400→300 ms), updates failure-mode compliance to documented risk minimization, and tightens auxiliary hardware bounds.",
      before: [
        "C3.10.10(o): Max transition time between Corner Mode and Straight Mode ≤ 400 ms.",
        "C3.10.10(v): Design had to guarantee that failure of the system results in returning to Corner Mode.",
        "C3.10.11: Flap overlap brackets, hangers, and rotation brackets had looser containment rules; no minimum cylinder for FW SM actuator fairing."
      ],
      after: [
        "C3.10.10(o): Max transition time tightened to ≤ 300 ms (command issued by FIA SECU to position sensor confirmation).",
        "C3.10.10(v): Design must consider failure modes that prevent returning to Corner Mode and minimize those risks; teams must submit safety documentation per FIA-F1-DOC-001.",
        "C3.10.11(a): Separates manual adjustment (≤ 20 mm overlap throughout travel) from ECU-controlled adjustment (≤ 20 mm overlap in Corner Mode).",
        "C3.10.11(b)–(c), (o): Hangers and FW Rotation Brackets must lie entirely within RV-FW-PROFILES in Corner Mode and entirely inboard of Front Wing Endplate Body.",
        "C3.10.11(d)(iv): FW SM CL Fairing must fully enclose a ⌀20 mm × 30 mm right circular cylinder."
      ],
      how: "A 300 ms actuation time makes the switch from Straight Mode back to high-downforce Corner Mode significantly sharper under braking, improving driver confidence and safety. Replacing the absolute fail-safe rule with a formal FMEA-style documentation requirement (FIA-F1-DOC-001) reflects realistic hydraulic/mechanical failure analysis.",
      crossRef: {
        type: "resolved",
        text: "Section B (B7.1 & App. B2 §2.1): Active Aero Activation Zones & Low Grip partial-activation zones are unchanged in 2027 Section B Iss 01 (published ≥ 4 weeks pre-Competition). Appendix B2 §2.1 removes the 'not controlled by the FIA Standard ECU' qualifier, permitting Front Wing profile position adjustment in Parc Fermé per C3.10.10 without adding/removing/replacing parts."
      },
      paddockContext: {
        teams: ["Aston Martin (AMR26)", "Mercedes (W17)", "Grid-Wide"],
        text: "Directly impacts the under-nose active-aero actuator fairings and flap-rotation mechanisms debuted in 2026 (such as Mercedes's tight under-nose actuator linkage and Aston Martin's active front wing layout). Cutting transition time from 400 ms to 300 ms, mandating the ⌀20×30 mm minimum FW SM CL Fairing cylinder, and replacing absolute fail-safe wording with FMEA safety submissions (FIA-F1-DOC-001) targets these front actuator packages.",
        img: "images/tech_active_aero_fw.jpg",
        imgCaption: "Close-up of 2026 Front Wing active-aero installation on Aston Martin AMR26 & Mercedes W17 under-nose actuator linkage (inset). (PlanetF1)"
      }
    },
    {
      id: "c3-11-rw",
      article: "C3.11 & App. C2 §30, §33",
      category: "aero",
      impact: "major",
      pages: "2026 p.37–41 → 2027 p.40–45",
      title: "Rear Wing: 300 ms Transition, +20 mm Higher Profiles, 8 Hangers & Pylon Brace",
      summary: "Raises the Rear Wing profile box by 20 mm, shortens & chamfers the SM fairing, cuts transition time to 300 ms, doubles flap hangers to 8, and introduces a Rear Wing Pylon Brace.",
      before: [
        "RV-RW-PROFILES lower boundary at Z = 725 (trimmed at [XR=165, Y=150, Z=725]).",
        "RV-RW-SM-FAIRING: simple cuboid Z = 725 to Z = 1000.",
        "C3.11.6(d): Max transition time ≤ 400 ms; absolute fail-safe return-to-Corner-Mode wording.",
        "C3.11.7(a): Up to 4 Hangers when RW Flap has two volumes; no Rear Wing Pylon Brace."
      ],
      after: [
        "RV-RW-PROFILES lower boundary raised +20 mm to Z = 745.",
        "RV-RW-SM-FAIRING moved to dedicated §33: Z = 745 to Z = 970 (-30 mm top), with rear-upper chamfer from [XR=450, Z=970] to [XR=630, Z=880].",
        "C3.11.1(c)(iii): Rearmost section only must have no concave radius of curvature < 100 mm.",
        "C3.11.6(d) & (i): Max transition time ≤ 300 ms; risk-minimization submission per FIA-F1-DOC-001.",
        "C3.11.7(a): Up to 8 Hangers across both sides of the car (doubled from 4), contained within RV-RW-PROFILES in Corner Mode.",
        "New C3.11.7(e): Single 'Rear Wing Pylon Brace' permitted between Z = 400..590 and forward of XR = 390, hidden from side view by pylons, major axis < 100 mm, thickness ≤ 25 mm, fillet ≤ 10 mm."
      ],
      how: "Raising the rear wing profiles by 20 mm reduces wake/diffuser coupling while the new Rear Wing Pylon Brace and doubled flap hangers (4→8) give teams the structural stiffness needed to survive faster 300 ms active-aero actuation without excessive aeroelastic deflection.",
      paddockContext: {
        teams: ["Ferrari (SF-26)", "Red Bull (RB22)", "McLaren (MCL40)", "Mercedes (W17)"],
        text: "Directly responds to Ferrari's famous 2026 'Macarena' rotating rear wing—which flipped its upper flap upside down in Straight Mode to slash drag and was subsequently copied by Red Bull and McLaren (with Mercedes testing its own version at Abu Dhabi). Rather than banning rotating flaps outright, the FIA kept them legal for 2027 but cut max actuation time by 25% (400 → 300 ms), forcing faster, more compact mechanisms.",
        img: "images/tech_ferrari_macarena_wing.jpg",
        imgCaption: "Close-up of Lewis Hamilton's #44 Ferrari SF-26 'Macarena' rear wing flipped fully upside down (inverted IBM logo) in Straight Mode — now limited to ≤ 300 ms transition in 2027. (RacingNews365)"
      }
    },
    {
      id: "c3-16-c3-19",
      article: "C3.16 & C3.19.1",
      category: "aero",
      impact: "moderate",
      pages: "2026 p.48,58 → 2027 p.51,63",
      title: "Larger Brake Scoop Apertures & Targeted Anti-Splinter Front Wing Endplates",
      summary: "Expands Front & Rear Wheel Scoop inlet/exit aperture areas from 15,000 to 18,000 mm² and narrows where PL-ANTISPLINTER laminate is required on the Front Wing Endplate.",
      before: [
        "C3.16.6 / C3.16.7 Wheel Scoop apertures: bounding box Y-width 125 mm, max area 15,000 mm².",
        "C3.19.1: Entire Front Wing Endplate bodywork had to be made from PL-ANTISPLINTER laminate."
      ],
      after: [
        "C3.16.6 / C3.16.7: Bounding box expanded from 125 mm to 155 mm (+30 mm); max aperture area increased from 15,000 mm² to 18,000 mm² (+20%).",
        "C3.19.1: Only the outer/leading 30 mm strips (upper & forward 30 mm of Endplate Body; outboard & forward 30 mm of Footplate and Diveplane) must use PL-ANTISPLINTER 'Type A' (300–650 gsm reinforcing over foam core)."
      ],
      how: "Larger brake scoop apertures give teams 20% more cooling margin for the 2026/27 braking/ERS regeneration duty cycle, while limiting anti-splinter laminate to the 30 mm impact perimeter saves mass on the front wing endplate without compromising tyre-puncture safety."
    },

    // ==================== AERO FLEXIBILITY ====================
    {
      id: "c3-18-fw-flex",
      article: "C3.18.2 – C3.18.4",
      category: "flex",
      impact: "major",
      pages: "2026 p.53 → 2027 p.56–58",
      title: "Front Wing Flexibility Tightened by 33% (15 → 10 mm) & Tabular Format",
      summary: "All C3.18 tests convert to standardized specification tables; Front Wing vertical deflection limits drop from 15/20 mm to 10/15 mm with stricter adaptor rules.",
      before: [
        "Prose format across C3.18.2–C3.18.14.",
        "C3.18.2 Front Wing (1000 N at [XF=-925, ±525, 300]): Symmetric ≤ 15 mm, Asymmetric ≤ 20 mm.",
        "C3.18.3 / C3.18.4 / C3.18.6: Point load applied 'anywhere on' trailing edge / periphery / floor edge."
      ],
      after: [
        "Standardized field tables for C3.18.2–C3.18.14 (Component, Load, Direction, Point, Method, Adaptor, Reference, Limit, Conditions, Notes).",
        "C3.18.2 Deflection Limits tightened: Symmetric ≤ 10 mm (-5 mm / -33%), Asymmetric ≤ 15 mm (-5 mm / -25%).",
        "C3.18.2 Notes: Adaptor must not be undercut and must contact only non-movable elements of the bodywork.",
        "C3.18.3 / C3.18.4 / C3.18.6(b): Load application point explicitly defined as 12.5 mm from trailing edge / endplate periphery / floor edge (matching the 25 mm rubber pad radius)."
      ],
      how: "Directly targets 'flexi-wing' aeroelastic load-shedding on the mainplane. Requiring adaptors to contact only non-movable elements prevents teams from using the active-aero flap mechanism or undercut adaptors to artificially stiffen the wing during static scrutineering.",
      paddockContext: {
        teams: ["McLaren (MCL40)", "Mercedes (W17)", "Ferrari (SF-26)", "Red Bull (RB22)"],
        text: "Continues the FIA's aeroelasticity crackdown originally sparked by rival scrutiny (notably Ferrari and Red Bull) of McLaren and Mercedes's clever carbon-layup front wings that shed drag at high speed while passing static 15/20 mm tests. Locking 10 mm symmetric / 15 mm asymmetric limits into 2027 Section C—and banning adaptors that touch movable active-aero flaps—prevents teams from disguising passive flex inside active-aero hardware.",
        img: "images/tech_front_wing_comparison.jpg",
        imgCaption: "Close-up comparison of 2026 Mercedes W17 (top), Ferrari SF-26 (middle), and McLaren MCL40 (bottom) front wing mainplanes & flap adjusters — subjected to tighter 10/15 mm flex limits in 2027. (PlanetF1)"
      }
    },
    {
      id: "c3-18-floor-flex",
      article: "C3.18.5 & C3.18.13",
      category: "flex",
      impact: "major",
      pages: "2026 p.54,57 → 2027 p.58,62",
      title: "Front Floor Flex Test Shifted +300 mm Rearward & Load Reduced to 6000 N",
      summary: "Relocates the Front Floor upward stiffness test to match the new XF = 800 plank nose and lowers the required load envelope from 6000 N to 5000 N.",
      before: [
        "C3.18.5: Max test load ≤ 8000 N at 25 mm from [XF = 500, 0, -10].",
        "Load-deflection floor: Increasing (6 mm, 6000 N)→(25 mm, 6000 N); Decreasing (6.5 mm, 6000 N)→(0.5 mm, 0 N).",
        "C3.18.13 Rear Wing Endplate: 50 N inward load applied using a spherical 15 mm diameter tip."
      ],
      after: [
        "C3.18.5: Max test load ≤ 6000 N at 25 mm from [XF = 800, 0, -10] (+300 mm rearward); chassis saddle details referenced in FIA-F1-DOC-050.",
        "Load-deflection floor lowered: Increasing (6 mm, 5000 N)→(25 mm, 5000 N); Decreasing (7 mm, 5000 N)→(1 mm, 0 N).",
        "C3.18.13 Rear Wing Endplate: Tip changed from 15 mm spherical tip to a 25 mm rubber pad (same 50 N load, ≤ 10 mm limit)."
      ],
      how: "Because the front floor bib and plank now start 300 mm further back, the upward bib-stiffness check moves from XF=500 to XF=800. Slightly relaxing the hysteresis band (0.5→1.0 mm) and peak load (8→6 kN, plateau 6→5 kN) reflects the shorter lever arm and new bib-stay geometry."
    },

    // ==================== POWER UNIT & ERS ====================
    {
      id: "c5-2-energy",
      article: "C5.2.3 – C5.2.10",
      category: "pu",
      impact: "major",
      pages: "2026 p.62–64 → 2027 p.69–72",
      title: "ICE Fuel Flow +5% (3150 MJ/h), ERS-K 375 kW, ES 4.5 MJ & Tiered Propulsion Caps",
      summary: "Substantial Power Unit energy rebalance: higher ICE fuel flow, higher ERS-K DC ceiling and ES SoC window, replacement of hardcoded speed-taper equations with 350/300/250 kW tiers, and explicit 10 MJ slow-lap recharge cap.",
      before: [
        "C5.2.3: Max fuel energy flow = 3000 MJ/h; below 10,500 rpm: EF = 0.27 × N + 165.",
        "C5.2.7: Absolute ERS-K electrical DC power ≤ 350 kW.",
        "C5.2.8: Hardcoded speed-taper equations in regulations (e.g. 1800 − 5v below 340 kph; Overtake 7100 − 20v below 355 kph).",
        "C5.2.9: Max ES delta State of Charge (SoC) = 4.0 MJ.",
        "C5.2.10: Max 8.5 MJ/lap recharge (reducible to 7 MJ, or 4 MJ in Quali; +0.5 MJ extra). No explicit cap for Formation/Recon/Safety Car/Outlaps (only unlimited behind SC in Low Grip)."
      ],
      after: [
        "C5.2.3: Max fuel energy flow raised +5% to 3150 MJ/h (max per cylinder remains 550 MJ/h); below 10,500 rpm: EF = 0.284 × N + 168.",
        "C5.2.7: Absolute ERS-K DC power raised to 375 kW (+25 kW, expanding regen/harvest headroom).",
        "C5.2.8: Hardcoded speed-taper equations struck out and replaced by session/mode tiers: (i) 350 kW when Overtake active in Race/Sprint; (ii) 300 kW during power-limited periods in Quali/SQ and non-Overtake Race/Sprint; (iii) 250 kW on specified circuit sectors in Race/Sprint. Speed-dependent curves (Normal & Low Grip) moved to FIA-F1-DOC-111.",
        "C5.2.9: Max ES delta SoC raised to 4.5 MJ (+0.5 MJ usable battery swing).",
        "C5.2.10(b): New 10 MJ recharge cap explicitly applied to Reconnaissance laps, Formation laps, all Safety Car laps (normal grip), and Qualifying/SQ Outlaps & SECU-identified Slow Laps."
      ],
      how: "This is the single biggest performance philosophy shift in the 2027 regulations. Raising ICE fuel flow (+150 MJ/h) and ES usable capacity (+0.5 MJ) while capping normal non-Overtake MGU-K propulsion to 300 kW (vs 350 kW in Overtake) reduces severe energy-starvation ('clipping') on power-sensitive tracks AND widens the Overtake delta to +50 kW (or +100 kW in 250 kW sectors). Moving speed curves to FIA-F1-DOC-111 lets the FIA tune deployment curves per circuit.",
      crossRef: {
        type: "lag",
        text: "Section B Sync Gap (B7.2 Iss 01 vs C5.2.8/C5.2.10 Iss 04): 2027 Section B Iss 01 has zero text changes in B7.2 from 2026—so B7.2.1(b)(i)–(ii) still point to the old swapped 2026 sub-clause order (non-Overtake vs Overtake) and do not yet define SECU 'Slow laps' for the new C5.2.10(b) 10 MJ cap. Low Grip Conditions remain in B1.5.11 (Rain Hazard deleted)."
      },
      paddockContext: {
        teams: ["All PU Manufacturers (Mercedes, Ferrari, RBPT, Honda, Audi)"],
        text: "Grid-wide fix for 2026's notorious 'superclipping' and straight-line energy starvation, where cars depleted electrical energy mid-straight and forced unnatural lifting/energy management on outlaps and races. Raising ICE fuel flow to 3,150 MJ/h, expanding regen to 375 kW and battery swing to 4.5 MJ, and dropping normal propulsion to 300 kW vs 350 kW Overtake creates a ~70 hp overtaking delta while cutting clipping."
      }
    },
    {
      id: "c5-3-turbo",
      article: "C5.3.2",
      category: "pu",
      impact: "major",
      pages: "2026 p.67 → 2027 p.74",
      title: "Turbocharger Boost Limit Increased from 4.8 to 5.0 barA",
      summary: "Allows 0.2 bar higher absolute intake manifold pressure to support the +5% fuel energy flow increase.",
      before: [
        "C5.3.2: Engine intake air pressure must be < 4.8 barA at all times (measured downstream of charge air cooling by two FIA-sealed sensors)."
      ],
      after: [
        "C5.3.2: Engine intake air pressure must be < 5.0 barA at all times (and rises further to 5.5 barA in 2028 under Appendix C7)."
      ],
      how: "Matches the higher 3150 MJ/h fuel energy flow in C5.2.3 so PU manufacturers can maintain optimal air-fuel stoichiometry and combustion stability without choking airflow."
    },
    {
      id: "c5-4-3-cr",
      article: "C5.4.3",
      category: "pu",
      impact: "major",
      pages: "2026 p.68 → 2027 p.76",
      title: "Compression Ratio Measured Only at 130°C with Fixed 1.2 Dead-Volume Deduction",
      summary: "Drops the ambient-temperature check and standardizes how dead volumes (pre-chamber, top land, gas ports) are sealed and compensated during the 16.0:1 geometric CR test.",
      before: [
        "Until 31 May 2026: measured at ambient temperature. From 1 June–31 Dec 2026: measured at BOTH ambient temperature and 130°C.",
        "No fixed numerical deduction for dead volumes specified in the article text."
      ],
      after: [
        "Measured solely when the Engine is at 130°C (ambient check removed).",
        "Explicitly bans any component/mechanism designed or functioning to increase CR above 16.0 in operating conditions.",
        "New procedure (FIA-F1-DOC-042): all dead volumes/cavities connected to the main combustion chamber (pre-chamber, piston top land volume, gas ports) must be identified, FIA-approved, and sealed prior to measurement; a fixed value of 1.2 is deducted from the measured CR to assess compliance with the 16.0 limit."
      ],
      how: "Prevents thermal-expansion tricks (where an engine measures ≤ 16.0 cold but expands above 16.0 hot) while eliminating measurement disputes over tiny, hard-to-measure crevices like pre-chambers and ring-land volumes by sealing them and applying a uniform 1.2 deduction.",
      paddockContext: {
        teams: ["Mercedes HPP (W17)", "Red Bull Powertrains", "Ferrari", "Audi", "Honda"],
        text: "Closes the biggest PU controversy of 2026: Mercedes (and allegedly Red Bull Powertrains) engineered combustion chambers/materials that measured legally at 16:1 when tested cold in the garage, but thermally expanded past 16:1 (rumored toward ~18:1) at operating temperature for a notable horsepower edge. Following intense lobbying from Ferrari, Audi, and Honda, the FIA added a dual cold+130°C check from June 2026 and moves to 130°C hot-only testing for 2027."
      }
    },
    {
      id: "c5-12-power-demand",
      article: "C5.12.6 – C5.12.9",
      category: "pu",
      impact: "moderate",
      pages: "2026 p.74 → 2027 p.81–82",
      title: "Max Power Demand Floor Above 10,000 rpm & 725 kW Total Reduction Limit",
      summary: "Increases max total power-demand reduction to 725 kW, removes the 210 kph speed exemption on derating rates, and sets a minimum full-throttle demand floor above 10,000 rpm.",
      before: [
        "C5.12.6: Total driver power reduction limited to 700 kW.",
        "C5.12.7: ERS-K power reduction rate limit had an exception when car speed was below 210 kph.",
        "No C5.12.9 minimum power demand clause."
      ],
      after: [
        "C5.12.6: Total power reduction limit raised to 725 kW (and 750 kW in 2028 via Appendix C7).",
        "C5.12.7: The < 210 kph speed threshold exception is removed (rate limits now apply regardless of speed unless driver demand is negative or a gearshift is in progress).",
        "New C5.12.9: Above 10,000 rpm, the maximum power demand requested by the driver must not be less than the sum of maximum ICE power + 350 kW of MGU-K DC power."
      ],
      how: "Prevents teams from artificially capping full-throttle driver demand maps above 10,000 rpm to game the power-limited / harvest rules, while the 725 kW total reduction ceiling accommodates the higher 2027 ICE + 375 kW ERS-K combined peak power.",
      crossRef: {
        type: "resolved",
        text: "Section B (B7.2.1(b)(vi) & (x)): Confirmed unchanged in 2027 Section B Iss 01 — the FIA communicates circuit-specific power-demand ramp-down rates (C5.12.6) and >150 kW power-limited-pending sectors ≥ 4 weeks before each Competition."
      }
    },
    {
      id: "c5-13-c5-17",
      article: "C5.13.12 & C5.17.4",
      category: "pu",
      impact: "moderate",
      pages: "2026 p.75,77 → 2027 p.82,85",
      title: "Pre-Season Cylinder Pressure Sensors Extended to 2027–28; ERS Status Buzzer Dropped",
      summary: "Allows all PU manufacturers to run 6 internal cylinder pressure sensors during 2027 & 2028 pre-season testing, and removes the planned ERS Status Buzzer mandate.",
      before: [
        "C5.13.12: Up to 6 internal cylinder pressure sensors during pre-season TCC days were restricted solely to first-year PU manufacturers.",
        "C5.17.4: Held a placeholder ('Placeholder for an article pre-approved for 2027') for a mandatory ERS Status Buzzer unit."
      ],
      after: [
        "C5.13.12: All PU manufacturers may fit up to 6 non-control internal cylinder pressure sensors during pre-season TCC days preceding the 2027 and 2028 Championships (as well as any newcomer PUM in its first year).",
        "C5.17.4: The ERS Status Buzzer requirement is explicitly struck through and marked 'Removed from 2027 regs', renumbering C5.17.5–C5.17.10 to C5.17.4–C5.17.9."
      ],
      how: "Extending pre-season cylinder pressure instrumentation helps all PU manufacturers validate combustion with the new 2027 fuel-flow/boost limits and sustainable fuels without risking reliability. Dropping the ERS buzzer simplifies HV safety hardware to the two mandatory ERS status lights.",
      crossRef: {
        type: "resolved",
        text: "Section B (B11.2.7): Pre-season TCC days are cut from 9 days (3 tests) in 2026 to ONE 4-day public test from 1 February in 2027 (January private test deleted)—making the 2027–28 pre-season cylinder-pressure sensor allowance far more valuable for PU calibration."
      }
    },
    {
      id: "app-c4-c5",
      article: "Appendix C4 & C5",
      category: "pu",
      impact: "moderate",
      pages: "2026 p.235,241 → 2027 p.255,261",
      title: "PUSP Mileage Cap Revised to 6,500 km & Full-Car Dyno Added to Supply Perimeter",
      summary: "Adjusts annual Power Unit Supply Perimeter testing mileage from 8,000 km to 6,500 km and brings Full Car Dynamometer testing inside the PUSP.",
      before: [
        "Appendix C4 Table 2 (Item 85): Max 8,000 km/year included in PUSP for TCC (85.ii) and DE/PE with Current Car (85.iii). Full Car Dynamometer not listed.",
        "Appendix C5 §4.2: Included a 2026-specific bracketed note defining ADUO periods (Rounds 1–5, 6–11, 12–18)."
      ],
      after: [
        "Appendix C4 Table 2 (Item 85): Adds 85.iv ('Testing on a Full Car Dynamometer of a complete Power Unit and car intended for current or future Championship') and sets the combined PUSP cap for 85.ii–iv at 6,500 km/year (revised up from 5,000 km in Iss 03, down from 8,000 km in 2026).",
        "Appendix C5 §4.2: Removes the 2026-only ADUO period schedule note (deferred to updated FIA-F1-DOC-096)."
      ],
      how: "Brings full-car dyno mileage under the same PU Supply Perimeter accounting as track testing, closing a cost/supply-perimeter loophole while reducing the total free PUSP test mileage from 8,000 to 6,500 km.",
      crossRef: {
        type: "resolved",
        text: "Section B (B11.2.7) & Section F (F5.2.7): Pre-season TCC is cut to 4 days (aligning with the 8,000 → 6,500 km PUSP mileage drop). Section F F5.2.7 ADUO PUTB hour extensions are unchanged in 2027, and Appendix F1 adds formal PU/Powertrain/Single-Cylinder dyno definitions."
      }
    },

    // ==================== GEARBOX & CLUTCH ====================
    {
      id: "c9-4-gearbox",
      article: "C9.4.1 – C9.4.9",
      category: "gearbox",
      impact: "major",
      pages: "2026 p.102 → 2027 p.110–112",
      title: "Complete Overhaul of Homologated Gearbox Specification & Customer Supply Rules",
      summary: "Expands C9.4 from 20 lines to 9 sub-articles governing Gearbox Specification IDs, Bills of Materials, exempted consumables, customer supply parity, and a 6-Competition availability deadline.",
      before: [
        "C9.4 was a single brief section: 4-year homologation, 1 allowed upgrade between seasons, reliability/cost-saving modifications permitted, customer teams could stay on old spec."
      ],
      after: [
        "C9.4.1: Competitors must declare every Gearbox Specification (Appendix C6 refs 3G & 3K) with a unique ID, associated BoMs, and date/TTCS of first use, plus per-Competition declarations for every fitted/spare gearbox.",
        "C9.4.2: Lists 11 explicit minor-hardware exemptions (a–k: fasteners ≤ 14 mm, shims, catalogue bearings, pins/circlips, seals ≤ 150 mm, springs ≤ 40 mm, non-load brackets, cable ties, fluids, non-performance material/heat-treat tweaks, refurbishment) that do NOT trigger a new Specification ID.",
        "C9.4.3–C9.4.4: Supplying Team must notify Customer Teams before first TTCS use of any new spec; Customer Teams must start each season on the Supplying Team's spec unless they formally elect otherwise under C9.4.5.",
        "C9.4.5–C9.4.6: Customer Team may elect to retain/adopt an offered spec until the end of the following season. Any new spec used by the Supplying Team in a TTCS must be made available to Customer Teams within 6 Competitions (or before Round 1 of next season, whichever is first).",
        "C9.4.7: A newly declared Gearbox Specification must be fitted to at least one Supplying Team car on its first TTCS use (prevents using customer teams as guinea pigs)."
      ],
      how: "Creates full auditability and fairness between works Supplying Teams and Customer Teams for Transferable Component (TRC) gearboxes—preventing covert mid-season upgrades, ensuring customers get hardware within 6 races, and stopping works teams from testing unproved gearbox specs exclusively on customer cars.",
      crossRef: {
        type: "resolved",
        text: "Section B (B8 & TTCS): TTCS (Track Time in Competition Sessions — Sprint & Race) and Article B8 gearbox sporting provisions are unchanged in 2027 Section B Iss 01, so all C9.4.1–C9.4.8 BoM, ID, and 6-Competition customer supply rules are enforced directly under Section C."
      }
    },
    {
      id: "c9-3-c9-6",
      article: "C9.3 & C9.6.2",
      category: "gearbox",
      impact: "moderate",
      pages: "2026 p.102–103 → 2027 p.110,114",
      title: "CDS Software Immunity & Gear Ratio In-Season Change Window Shifted to 2027",
      summary: "Protects the 15-minute Clutch Disengagement System from software overrides, and pushes the one-time in-season gear ratio + final drive change window from 2026 to 2027.",
      before: [
        "C9.3: Required 15-minute clutch disengagement when car stopped with engine off, without explicitly addressing software-generated disengagement requests.",
        "C9.6.2: One-time in-season change to BOTH gear ratios AND final drive was allowed 'During 2026 only'; from 2027 onwards, teams could change either ratios OR final drive, not both."
      ],
      after: [
        "C9.3: Structured into (a)–(f) and adds: 'Compliance with the above requirements must not be affected by any software-generated clutch disengagement request.'",
        "C9.6.2: One-time in-season change to BOTH gear ratios AND final drive is moved to 'During 2027 only'; the 'either ratios OR final drive, not both' restriction is deferred to '2028 Championship Season and onwards'."
      ],
      how: "Because the 2027 Power Unit energy/boost rules (C5.2/C5.3) materially alter torque delivery and top speeds, the FIA extended the full gear-ratio + final-drive re-optimization window through 2027. The C9.3 software clause ensures marshals always get a true 15-minute mechanical/fail-safe clutch release.",
      crossRef: {
        type: "resolved",
        text: "Section B: Contains no separate gear-ratio nomination deadlines or sporting grid penalties; the 2027-only one-time in-season gear ratio + final drive change window is governed solely by Technical Article C9.6.2."
      }
    },

    // ==================== SUSPENSION, WHEELS & BRAKES ====================
    {
      id: "c10-4-dampers",
      article: "C10.4.1",
      category: "suspension",
      impact: "major",
      pages: "2026 p.109 → 2027 p.120–121",
      title: "Strict Anti-Trick Inboard Damper Rules (Frequency, Asymmetry & Ride-Height Caps)",
      summary: "Closes grey areas in mechanical/hydraulic damper tuning by banning frequency/acceleration sensitivity, capping bump/rebound asymmetry at 10:1, and limiting position-sensitive damping to a 2× monotonic range.",
      before: [
        "C10.4.1 only restricted spring rate (≤ 10 N/mm for anti-cavitation) and banned deliberate exploitation of hysteresis or fluid links."
      ],
      after: [
        "C10.4.1(a): No input other than relative velocity and/or distance between nodes may modify damper force–velocity or force–displacement curves (explicitly banning excitation frequency, body acceleration, or relative nodal acceleration).",
        "C10.4.1(b): Damping force must tend to zero as relative nodal velocity tends to zero (excluding anti-cavitation spring, end stops, or incidental hysteresis/valve inertia).",
        "C10.4.1(c) (for 8–200 mm/s, heave/single-wheel dampers, excluding roll dampers): (i) rebound/bump force ratio ≤ 10:1 at any given displacement & speed; (ii) force vs displacement must increase strictly monotonically as ride height reduces, and by no more than a factor of 2× across total travel.",
        "C10.4.1(d): No internal fluid/mechanical linkages extending to a remote body; convoluted fluid channels (e.g. helical) designed to add an inertial effect are prohibited.",
        "Mandatory submission of sectional drawings, functionality explanations, and sample damper curves per FIA-F1-DOC-001."
      ],
      how: "Stops teams from building 'pseudo-active' or 'jacking-down' passive suspension (e.g., extreme rebound damping that holds the car artificially low over a straight, or frequency-sensitive valves / helical fluid inerters that stiffen pitch at aero-porpoising frequencies while staying soft over kerbs)."
    },
    {
      id: "c10-7-rims",
      article: "C10.7, C4.4, C7.3.3 & C14.4",
      category: "suspension",
      impact: "moderate",
      pages: "2026 p.60,89,111,150 → 2027 p.66,97,123,168",
      title: "Identical Axle Wheel Rims, Complete Wheel Mass Exemption & Cockpit Hydraulic Lines",
      summary: "Requires identical Wheel Rim Assemblies left-to-right on each axle, clarifies Complete Wheel mass tolerances during races, and refines cockpit hydraulic connector rules.",
      before: [
        "C10.7.2(j): Wheel Rim design could not be handed left/right; no formal 'Wheel Rim Assembly' column in Table C10.7.6.",
        "C4.4: Replacement parts during Race/Sprint could not weigh more than the original part (no explicit carve-out for worn vs fresh tyres/wheels).",
        "C7.3.3: No hydraulic fluid lines could have removable connectors anywhere inside the Cockpit."
      ],
      after: [
        "C10.7.2(j) & Table C10.7.6: Wheel Rim Assemblies mounted on the same axle must be identical; adds a new 'Included in Wheel Rim Assembly' column (Yes: disc/fixings, drive pegs, spacers, valve, closing panels, TPMS; No: wheel fastener, balance weights, optional rim temp sensor). Thermal design guidance added in FIA-F1-DOC-131.",
        "C10.7.5: Convex radius ≥ 1.5 mm within 160 mm of YW axis now applies unconditionally (removes tyre-supplier 'extra precautions' exception).",
        "C4.4: Differences in Complete Wheel mass from manufacturing tolerances, tyre type, balance weights, and tyre wear are explicitly disregarded when replacing wheels during Race/Sprint.",
        "C7.3.3: Hydraulic fluid lines (excluding brake lines) must not have removable connectors inside the Cockpit behind XC = −1515 (permitting front-cockpit brake/hydraulic quick-disconnects ahead of XC = −1515).",
        "C14.4.1 & Appendix C1: Wheel tethers must prevent a 'Complete Wheel' (now explicitly including wheel fastener) from contacting the driver's head."
      ],
      how: "Closes asymmetric rim-cooling or left/right thermal-transfer tricks (reinforced by FIA-F1-DOC-131), removes a technicality where fitting a fresh tyre during a pit stop could technically weigh more than a worn tyre under C4.4, and standardizes hydraulic safety behind the driver's footwell (XC = −1515).",
      crossRef: {
        type: "resolved",
        text: "Section B (NEW Art. B8.3 & B3.2): 2027 Section B adds Article B8.3 locking each car to a single front and single rear Wheel Rim Assembly specification from Pre-Sprint/Pre-Race Parc Fermé through the TTCS (pairing directly with C10.7.2j). B3.2 driver weighing text was also cleaned up."
      },
      paddockContext: {
        teams: ["Ferrari (SF-26)", "McLaren (MCL40)", "Mercedes (W17)", "Red Bull (RB22)"],
        text: "Directly curbs the 2026 custom magnesium wheel-rim thermal arms race. With rims no longer standardized in 2026, McLaren drew early scrutiny for standout tyre-temperature control, and Ferrari debuted a breakthrough rear wheel-rim cooling concept at the 2026 Spanish GP (helping Lewis Hamilton win in Barcelona). Locking teams to identical left/right rims (C10.7.2j), banning thermal-transfer features (FIA-F1-DOC-131), and forbidding Quali-vs-Race rim swaps (B8.3) shuts down multi-spec thermal rims.",
        img: "images/tech_ferrari_rim_barcelona.jpg",
        imgCaption: "Close-up comparison of Ferrari's 2026 Old vs New Barcelona BBS rear wheel rim (deleted outer spokes & custom thermal-barrier ring) — directly targeted by 2027's C10.7.2(j), FIA-F1-DOC-131 & B8.3 rules. (The Race)"
      }
    },

    // ==================== CRASH & STRUCTURAL SAFETY ====================
    {
      id: "c13-1-c13-4",
      article: "C13.1 – C13.4 & C12.7",
      category: "safety",
      impact: "major",
      pages: "2026 p.127–136 → 2027 p.140–153",
      title: "C13 Standardized Test Tables, 5 s Static Hold Times & 12 kg Ballast in Frontal Impact",
      summary: "Converts all C13 structural tests into standardized tables, cuts static hold times from 30 s to 5 s, adds 12 kg Driver Ballast to the Frontal Impact Test, and moves the Front Floor Structure outside the Survival Cell.",
      before: [
        "C13.2–C13.10 written in long prose paragraphs.",
        "C13.4.1 / C13.3.1 / C13.6.3 / C13.7.2: Static load hold times were 30 seconds (10 s for Principal Roll Structure).",
        "C13.2 Survival Cell Frontal Impact Test: Fitted with water-filled fuel tank, ≥ 75 kg dummy, fire extinguishers (no driver ballast specified).",
        "C12.7 Front Floor Structure: Did not explicitly require mounting outside the Survival Cell."
      ],
      after: [
        "New C13.1.8 master conditions table + standardized test tables for every test in C13.2–C13.10 (renumbering C13.4.2–10 to C13.4.1–9).",
        "Static load hold time reduced from 30 s (and 10 s on roll hoop) to 5 s across C13.3.1, C13.4.1–C13.4.9, C13.6.3, and C13.7.2 (peak load still applied in < 3 min).",
        "C13.1.8 Acceptance Criteria clarified: Subsequent Survival Cell deflection ≤ greater of (120% of reference cell, 3.6 mm), capped at article limit.",
        "C13.2 Frontal Impact Test: Adds '12 kg of Driver Ballast' to the mandatory test assembly (total trolley + cell mass remains 900–925 kg).",
        "C12.7(d): Front Floor Structure (bib damper/spring system) must be mounted outside the Survival Cell."
      ],
      how: "Reducing hold times from 30 s to 5 s streamlines homologation testing without reducing peak structural strength requirements. Requiring 12 kg of driver ballast in the 52 g frontal crash test validates ballast retention under extreme deceleration, and moving the C12.7 front-floor compliance device outside the monocoque preserves Survival Cell integrity."
    },
    {
      id: "c13-6-fis",
      article: "C13.6.2 & C13.6.3",
      category: "safety",
      impact: "major",
      pages: "2026 p.141–143 → 2027 p.157–160",
      title: "Single-FIS Random Homologation & 73.5 kN Upper Cap on Lateral Failure Test",
      summary: "Halves the number of Front Impact Structures required for homologation (from 2 to 1) via day-of random test selection, and caps lateral push-off failure load at 73.5 kN.",
      before: [
        "C13.6.2: Teams had to present TWO identical FISs for homologation — one ran C13.6.3(a)+(b) + Dynamic Test 1 (17 m/s), the second ran C13.6.3(c) + Dynamic Test 2 (14 m/s).",
        "C13.6.3: FIS had to be mounted on the dynamic test fixture only.",
        "C13.6.3(c) Lateral Push-off to Failure (at XA = −900): Failure load had to exceed 52.5 kN (no upper limit)."
      ],
      after: [
        "C13.6.2: Only ONE FIS must be presented; on the day of homologation, the FIA randomly selects either Path (i) [push-off a+b + Dynamic Test 1] OR Path (ii) [lateral push-off to failure c + Dynamic Test 2].",
        "C13.6.3: FIS may be mounted on either the dynamic test fixture OR the Survival Cell; X-displacement of the pad may be restrained if friction doesn't affect Y-load.",
        "C13.6.3(c): Adds an upper failure cap: 52.5 kN < Failure Load < 73.5 kN (failure still must occur behind XA = −650)."
      ],
      how: "Halving the mandatory destructive crash-test noses saves substantial cost-cap carbon manufacturing while random day-of selection ensures teams must still design every nose to pass both test paths. Capping the lateral failure load at 73.5 kN prevents overly rigid nosecones from transmitting excessive shear loads into the Survival Cell or another car during oblique impacts."
    },
    {
      id: "c13-7-c13-10",
      article: "C13.7.2, C13.10 & C8.16.8",
      category: "safety",
      impact: "moderate",
      pages: "2026 p.98,144,146 → 2027 p.106,161,164",
      title: "Wheel Rim Impact Through-Thickness Fracture Rule, RIS Pad Fix & Symmetric FIA Camera",
      summary: "Adds an explicit through-thickness fracture fail criterion directly under the wheel rim striker, fixes RIS upward/downward pad surface wording, and requires symmetric FIA Monitoring Camera mounting.",
      before: [
        "C13.10 Wheel Rim Impact Test: Only failed for visible fractures NOT directly below the striker face plate, or > 100 kPa pressure loss in 1 min.",
        "C13.7.2 RIS Static Load Tests: Upward/downward load points didn't specify bottom/top surface explicitly.",
        "C8.16.8 Position 3 Camera: Did not explicitly mandate symmetrical mounting capability about Y = 0."
      ],
      after: [
        "C13.10(b): New fail criterion — presence of fractures directly below the area struck by the striker face plate that can be identified as through-thickness without removing the tyre.",
        "C13.7.2: Explicitly maps [+Z upward] load to the Bottom surface and [-Z downward] load to the Top surface at XDIF = 500, Y = 0 (5 s hold).",
        "C8.16.8 Position 3 (FIA Monitoring Camera): Must be able to be mounted symmetrically about Y = 0 (forward-most point XC = 0..300, Z = 840..900, inner face Y = 120..170).",
        "C10.5.5: Steering rack assembly removed from the C13.8 steering column impact test list (now 'steering wheel and steering column')."
      ],
      how: "Prevents damaged rims with structural cracks directly under the kerb-impact striker zone from passing homologation simply because the tyre still holds air for 60 seconds. Symmetric Position 3 camera mounting allows the FIA to monitor either side of the car (e.g., front wing flex) identically."
    },

    // ==================== MATERIALS, FUEL & IP ====================
    {
      id: "c15-2-alloys",
      article: "C15.2.1 & C15.2.2",
      category: "materials",
      impact: "major",
      pages: "2026 p.153–155 → 2027 p.171–174",
      title: "Materials Overhaul: Chemistry-Based Alloy Envelopes & 2.15% Al-Li Limit",
      summary: "Replaces rigid named-alloy lists for Nickel, Cobalt, Titanium, MMCs, and Additive Manufacturing with chemical-composition envelopes, raises wrought Al-Li ceiling to 2.15 wt%, and lowers Cu-Be to 2.2%.",
      before: [
        "C15.2.1(b)(ii): Wrought Aluminium alloys limited to < 1% Lithium.",
        "C15.2.1(d)–(e): Named lists of specific Nickel/Cobalt/Titanium alloys; Copper alloys < 2.5% Beryllium; MMC listed only SupremEX 225XE.",
        "C15.2.2 Additive Manufacturing: Restrictive named list of approved alloys (AlSi10Mg, Ti6Al4V, Inconel 625/718, etc.)."
      ],
      after: [
        "C15.2.1(b)(ii): Wrought Aluminium alloys now allowed up to ≤ 2.15 wt% Lithium and ≤ 1.1 wt% Silver.",
        "C15.2.1(d)–(f): Chemistry envelopes — Nickel alloys (Al+Ti+Nb+Ta < 10.5 wt%, Hf < 1.80 wt%); Cobalt alloys (W < 16 wt%, C < 2.4 wt%, only on/above Z = 0); Titanium alloys (total alloying < 30 wt%, Al < 7 wt%, beta-stabilizers < 25 wt%).",
        "C15.2.1(g): Copper alloys tightened from < 2.5% to < 2.2% Beryllium.",
        "C15.2.1(i): Particulate-reinforced Al-MMC allowed if reinforcement < 26% vol, d50 < 10 µm, and no WC, Diamond, or CBN.",
        "C15.2.2 Additive Manufacturing: Universal ban on > 0.02 wt% Be or Li; chemistry limits for Al-based AM (Zr < 3%, Ag < 1.1%, B < 1.8%, C < 0.4%); broadens Ti, Iron, Cu (< 0.02% Be), and Ni/Co superalloys."
      ],
      how: "Modernizes Formula 1's materials rules so teams don't need FIA rule amendments every time a commercial alloy variant appears, while drawing hard metallurgical boundaries against exotic/toxic/ultra-expensive aerospace alloys (high-Be copper, WC/diamond MMCs, ultra-high-beta Ti)."
    },
    {
      id: "c15-3-c15-5",
      article: "C15.3 & C15.5",
      category: "materials",
      impact: "moderate",
      pages: "2026 p.156–158 → 2027 p.175–177",
      title: "Consolidated Component Material Rules & CC-HS Carbon Cloth (5250 MPa)",
      summary: "Centralizes Plank, Skid, Brake Calliper, and Wheel Rim material definitions into C15.3, and relaxes the survival-cell anti-intrusion carbon fibre spec from CC-UHS (6250 MPa) to CC-HS (5250 MPa).",
      before: [
        "Plank, Skid, Brake Calliper, and Wheel Rim material rules were scattered in C3.6, C11.2, and C10.7.",
        "C15.5.1(f): Prescribed woven carbon cloth was CC-UHS (fibre Ftu > 6250 MPa).",
        "C15.5.3: Intrusion panels had to resist 'an intrusion load of 325 kN / 440 kN'."
      ],
      after: [
        "New C15.3.5–C15.3.8: Centralizes Plank (homogeneous solid polymer composite SG 1.3–1.45), Metallic Skids (Ti6Al4V annealed or 17-4PH ≤ 38 HRC, machined from solid, no welding/coating), Brake Callipers (Al per C15.2.1.b), and Wheel Rims (AZ## Mg-Al-Zn alloys, coatings for corrosion/wear/appearance only).",
        "C15.5.1(f) & C15.5.2: CC-UHS (> 6250 MPa) replaced by CC-HS (fibre Ftu > 5250 MPa).",
        "C15.5.3: Intrusion panels must resist a load 'exceeding' 325 kN (fuel cell/floor/front) and 'exceeding' 440 kN (cockpit side)."
      ],
      how: "Relaxing the woven cloth requirement from ultra-high-strength (> 6250 MPa) to high-strength (> 5250 MPa) broadens supplier availability and reduces cost while keeping the exact same (and now strictly 'exceeding') 325 kN / 440 kN physical intrusion-test pass bars."
    },
    {
      id: "c15-7-c15-8",
      article: "C15.7.8 & C15.8.3 (2028 App. C7)",
      category: "materials",
      impact: "minor",
      pages: "2027 p.180,182,278–280",
      title: "PU Fastener Simplification & Compressor Housing Al-Li (Previewed for 2028)",
      summary: "Approved in Appendix C7 for 2028: simplifies PU threaded fastener rules to Cobalt/Iron/Nickel alloys (enabling MP35N) and allows up to 2.5 wt% Li in compressor housings.",
      before: [
        "C15.7.8(c): Restricted PU threaded fasteners to a fixed list of 11 alloys (Waspaloy, Rene 41, Inconel 718, etc.) plus 4 narrow exceptions.",
        "C15.8.3: Compressor housing subject to C15.6.1(i) 1.0 wt% Li cap."
      ],
      after: [
        "Appendix C7 (for 2028) C15.7.8(c): Any single-material Cobalt-, Iron-, or Nickel-based alloy permitted for PU threaded fasteners (explicitly enabling MP35N), while retaining ceramic/polymer/Al/Cu exceptions.",
        "Appendix C7 (for 2028) C15.8.3: Compressor housing exempt from 1.0% Li cap—may use Al alloy with up to 2.5 wt% Li or titanium alloys."
      ],
      how: "Supports the 2028 jump to 5.5 barA boost and larger compressor wheels by letting PU manufacturers use lighter, stiffer Al-Li compressor housings and stronger MP35N fasteners."
    },
    {
      id: "c16-c17",
      article: "C16.1, C17.1–C17.4 & App. C1",
      category: "materials",
      impact: "moderate",
      pages: "2026 p.164,172–176 → 2027 p.184,191–196",
      title: "Survival Cell Third-Party Engineering Ban & Refined Concept Design / Engineering / Manufacturing Boundaries",
      summary: "Prohibits sharing a third-party engineering firm for Survival Cells across teams, aligns LTC/SSC/TRC rules with the 3-stage IP definitions, and cleans up fuel impurity wording.",
      before: [
        "C17.1.9: No specific prohibition preventing two teams from using the same third party for Survival Cell engineering/manufacturing.",
        "C17.2–C17.4 used legacy terms 'design and manufacture'.",
        "C16.1.2: Included a 1% max m/m impurity clause referencing Appendix C1 Part B compound classes."
      ],
      after: [
        "New C17.1.9(f): An F1 Team must NOT use a third party to carry out Engineering on its Survival Cell if that third party carries out Engineering or Manufacturing on the Survival Cell of another F1 Team.",
        "C17.2.1, C17.3.1, C17.4.1–C17.4.5: Updated throughout to the precise triad 'Concept Design, Engineering, Manufacturing, and Intellectual Property' (mutually exclusive definitions refined in Appendix C1).",
        "C17.4.2: Clarifies that if a TRC/FSC is not supplied to any Customer Team, the owning team must still comply with Supplying Team rules in C17.4.",
        "C16.1.2: Removes the legacy 1% m/m impurity/compound-class sentence (fuel compliance governed by C16.3–C16.4 sustainable fuel approval)."
      ],
      how: "Directly prevents indirect IP leakage through shared composite engineering consultancies working on monocoques for multiple constructors, and tightens outsourcing loopholes by making Concept Design, Engineering, and Manufacturing strictly partitioned.",
      crossRef: {
        type: "pending",
        text: "Section D (Financial — 2027 Not Yet Published): 2026 Section D (Iss 08) confirms Transferable Component (TRC) inter-team transactions fall under dedicated Customer Team TRC rules. Re-check C17.4.8 financial disclosures once 2027 Section D is released."
      }
    },

    // ==================== SPORTING REGULATIONS (SECTION B) ====================
    {
      id: "b11-2-7-testing",
      article: "B11.2.7 (Section B)",
      category: "sporting",
      impact: "major",
      pages: "2026 B77–78 → 2027 B77–79",
      title: "Pre-Season Testing Cut from 9 Days (3 Tests) to 4 Days (1 Test) & Previous-Year Tyre Test Cars",
      summary: "Eliminates the January Private Collective Test and reduces Public Collective Testing from two 3-day tests to a single 4-day test starting from 1 February.",
      before: [
        "B11.2.7(a) Pre-Season Private Collective Testing: 1 test of 5 consecutive days (max 3 running days) between 5–31 January 2026.",
        "B11.2.7(b) Pre-Season Public Collective Testing: 2 tests of 3 consecutive days each (6 days total) between 7 February and 7 days before Round 1.",
        "Out-of-Competition Tyre Testing required current-year Section C compliant cars only."
      ],
      after: [
        "Pre-Season Private Collective Testing is completely deleted.",
        "B11.2.7(a) Pre-Season Public Collective Testing: 1 test of 4 consecutive days between 1 February and 7 days before Round 1 (9 total running days → 4 days).",
        "B11.2.7(c)(iii)(B) & (iv): Out-of-Competition Tyre Testing (up to 40 car days) now explicitly allows previous-year Section C cars (using Race/TCC-proven specs) both in-season and between 1 January and Round 1."
      ],
      how: "Directly explains why Appendix C4 Item 85 lowered the annual PUSP testing mileage cap from 8,000 km to 6,500 km and why C5.13.12 extended pre-season cylinder-pressure sensor allowances to 2027–28: with 55% fewer pre-season track days, teams have far less track time to validate the new 3,150 MJ/h / 375 kW PU calibration."
    },
    {
      id: "b8-3-rims",
      article: "B8.3 (Section B)",
      category: "sporting",
      impact: "major",
      pages: "2027 B67, B99–100 (New)",
      title: "Single-Specification Wheel Rim Assembly Limit in Parc Fermé",
      summary: "Sporting companion to C10.7.2(j): locks each car to one front and one rear Wheel Rim Assembly specification from Parc Fermé through the Sprint/Race.",
      before: [
        "No single-specification Wheel Rim Assembly lock in Article B8.3 in 2026 (only general Parc Fermé specification rules)."
      ],
      after: [
        "B8.3.1: From Pre-Sprint or Pre-Race Parc Fermé until the end of the subsequent TTCS, only a single specification of front Wheel Rim Assembly and a single specification of rear Wheel Rim Assembly (as defined in Appendix C1 & Table C10.7.6) may be used.",
        "B8.3.2: Assemblies fitted in the Pit Lane are deemed used on leaving Pit Lane; assemblies fitted on the grid are deemed used when leaving the grid position under own power."
      ],
      how: "Works hand-in-hand with C10.7.2(j) (identical left/right rims on the same axle) and FIA-F1-DOC-131 thermal rules to stop teams from swapping between high-cooling and low-cooling rim specs between qualifying, sprint, and race stints.",
      paddockContext: {
        teams: ["Ferrari (SF-26)", "McLaren (MCL40)"],
        text: "Introduced specifically to stop teams from manufacturing separate qualifying-spec rims (fast tyre warm-up) and race-spec rims (sustained cooling over long stints) after Ferrari's 2026 Barcelona rear-rim breakthrough and McLaren's tyre-thermal management advantage.",
        img: "images/tech_ferrari_rim_barcelona.jpg",
        imgCaption: "Ferrari's 2026 Barcelona rear wheel rim comparison (Old vs New) — B8.3 now locks teams to a single front and rear rim spec across Quali and Race. (The Race)"
      }
    },
    {
      id: "b1-5-11-rain",
      article: "B1.5.11, B2.1.2 & B4.2.1 (Section B)",
      category: "sporting",
      impact: "major",
      pages: "2026 B6,18,34 → 2027 B6,17,33",
      title: "Rain Hazard Procedure Removed; Any Interrupted Free Practice May Be Extended",
      summary: "Deletes the 2026 Rain Hazard Parc Fermé procedure and generalizes interrupted Free Practice extensions to all FP sessions.",
      before: [
        "B1.5.11 Rain Hazard: If >40% rain probability was forecast, Race Director could declare a Rain Hazard 2 hours before SQ/Quali, permitting FIA-F1-DOC-080 wet-weather Parc Fermé work.",
        "B2.1.2(a)(i): Sprint-weekend FP1 could be extended to 1.5 hours if agreed 7 days prior.",
        "B4.2.1: Only Sprint-weekend FP1 interrupted before 45 minutes could be extended."
      ],
      after: [
        "B1.5.11 Rain Hazard is completely deleted from 2027 Section B.",
        "B2.1.2(a)(i) 1.5-hour pre-agreed Sprint FP1 extension is removed.",
        "B4.2.1: ANY interrupted Free Practice session (SFC or AFC) may now be extended by FIA + CRH agreement, provided total track-open time does not exceed the standard session duration."
      ],
      how: "Streamlines weekend weather management by removing the separate Rain Hazard Parc Fermé regime while giving Race Control broader flexibility to recover lost red-flag track time in FP1, FP2, or FP3."
    },
    {
      id: "b9-2-personnel",
      article: "B9.2, B1.8, B2.3 & App. B2 (Section B)",
      category: "sporting",
      impact: "moderate",
      pages: "2026 B12,20,87,101 → 2027 B12,19,70,89",
      title: "Operational Personnel Cap 58→60, LTCS Double-Yellow Deletion & Parc Fermé FW Wording",
      summary: "Raises the trackside Operational Personnel cap to 60, broadens double-waved-yellow lap deletion to any LTCS, removes 12-month Sprint penalty expiry wording, and cleans up Parc Fermé Front Wing adjustment wording.",
      before: [
        "B9.2.1 (2026 future-changes preview): Operational Personnel cap was 58.",
        "B1.8(b): Double-waved yellow lap deletion specified 'sprint qualifying or qualifying session'.",
        "B2.3: Sprint grid penalty aggregation referenced 'unserved grid penalties ... imposed in the previous 12 months'.",
        "Appendix B2 §2.1: Permitted Parc Fermé Front Wing adjustment 'not controlled by the FIA Standard ECU'."
      ],
      after: [
        "B9.2.1–B9.2.2: Operational Personnel cap set at 60 (+16 annual Trainee exceptions in B9.3.1), explicitly excluding Race drivers, hospitality, marketing, media, security, and truck drivers. Curfew exceptions locked at 5 / 4 / 3 (RP1 / RP2 / RP3) in B9.5.3.",
        "B1.8(b): Double-waved yellow lap-time deletion applies to any LTCS.",
        "B2.3: Removes the 'previous 12 months' qualifier on cumulative Sprint grid penalties.",
        "Appendix B2 §2.1: Simplified to 'In accordance with Article C3.10.10, adjustment of the position of the Front Wing Profiles. No parts may be added, removed or replaced.'"
      ],
      how: "Gives teams 2 extra trackside operational staff compared to the 2026 baseline while tightening Parc Fermé, yellow-flag, and Sprint grid-penalty wording."
    },
    {
      id: "b7-sync-gap",
      article: "B7.1 & B7.2 vs C5.2.8 / C5.2.10",
      category: "sporting",
      impact: "moderate",
      pages: "2027 B62–64 (Iss 01) vs C71–72 (Iss 04)",
      title: "Cross-Section Sync Gap: Section B Iss 01 Not Yet Updated for Section C Iss 04 ERS Changes",
      summary: "Auditing 2027 Section B (Iss 01) against 2027 Section C (Iss 04) reveals that B7.1 and B7.2 are still identical to 2026 and contain inverted sub-clause cross-references.",
      before: [
        "In 2026: C5.2.8(i) was non-Overtake power curve and C5.2.8(ii) was Overtake power curve; B7.2.1(b)(i) referenced C5.2.8(i) for non-Overtake and B7.2.1(b)(ii) referenced C5.2.8(ii) for Overtake."
      ],
      after: [
        "In 2027 Section C (Iss 04): C5.2.8(i) is now 350 kW Overtake and C5.2.8(ii) is 300 kW Normal/Quali (order swapped), plus new C5.2.10(b) adds a 10 MJ cap on Recon/Formation/SC/Outlaps/Slow Laps.",
        "In 2027 Section B (Iss 01): B7.1 and B7.2 have ZERO text changes from 2026—so B7.2.1(b)(i)–(ii) still point to the old swapped sub-clause order and do not yet define SECU 'Slow laps' for C5.2.10(b)."
      ],
      how: "Because 2027 Section B is only at Issue 01 while Section C is already at Issue 04, expect a forthcoming 2027 Section B Issue 02 update to realign B7.2.1(b) sub-clause pointers and slow-lap/recharge terminology."
    },

    // ==================== OPERATIONAL REGULATIONS (SECTION F) ====================
    {
      id: "f4-2-2-rwtt",
      article: "F4.2.2 (Section F)",
      category: "operational",
      impact: "major",
      pages: "2026 F9,32 → 2027 F10",
      title: "Multi-Period Single Wind Tunnel Run Rule Activated for RWTT",
      summary: "Promotes the 2026 Appendix F2 preview into live 2027 law: a single RWTT 'run' may now span multiple >5 m/s wind-on periods without consuming extra run counts.",
      before: [
        "F4.2.2(a)–(b): A single RWTT run started every time tunnel air speed rose above 5 m/s and ended the first time it fell below 5 m/s; RATG had to stay fixed until speed dropped below 1 m/s."
      ],
      after: [
        "F4.2.2(a)(ii): A single RWTT run may now consist of multiple consecutive periods > 5 m/s, provided that while nominal air speed is < 2 m/s, ONLY permitted degrees of freedom of the model/RATG (Article F4.3.4 — e.g. ride height, yaw, steer, roll, active aero flap modes) are adjusted.",
        "F4.2.2(c): The run ends when air speed drops below 5 m/s prior to an unpermitted geometry change or midnight."
      ],
      how: "Dramatically improves wind-tunnel efficiency for testing 2027's active aerodynamics (Straight Mode ↔ Corner Mode transitions) and ride-height maps—teams can pause the tunnel below 2 m/s to adjust permitted model degrees of freedom without burning a new RWTT run allocation."
    },
    {
      id: "f5-2-app-f1",
      article: "F5.2 & Appendix F1 (Section F)",
      category: "operational",
      impact: "minor",
      pages: "2026 F23,45 → 2027 F23,42",
      title: "PUTB Restrictions Unchanged; Formalized PU Dynamometer & PUSP Definitions",
      summary: "Power Unit Test Bench (PUTB) operational limits and ADUO hour extensions (F5.2.7) remain unchanged for 2027, while Appendix F1 formalizes PU dyno and PUSP definitions.",
      before: [
        "F5.2.2–F5.2.7: ICE occupancy = 8× operation hours; ERS/ES benches unlimited; ADUO PUTB extensions linked to Appendix C5 §4.",
        "Appendix F1: 'Power Unit' definition was stubbed ('[…]') without separate dyno definitions."
      ],
      after: [
        "F5.2: Substantively unchanged (minor list-lettering correction c→d on ERS/ES bench exemption); F5.2.7 continues to apply ADUO PUTB extensions directly from Appendix C5 §4.",
        "Appendix F1: Explicitly defines Power Unit, Power Train Dynamometer, Power Unit Dynamometer, Single Cylinder Dynamometer, Power Unit Supply Perimeter, 2022 PU, and 2026 PU."
      ],
      how: "Aligns Section F terminology with the new Appendix C4 Item 85.iv Full Car Dynamometer inclusion in the Power Unit Supply Perimeter."
    }
  ],

  roadmap2028: [
    {
      article: "C5.2.3",
      param: "Max ICE Fuel Energy Flow",
      y2026: "3,000 MJ/h",
      y2027: "3,150 MJ/h (+5.0%)",
      y2028: "3,400 MJ/h (+7.9%)",
      impact: "Total +13.3% fuel energy flow increase from 2026 to 2028, boosting ICE power share and reducing high-speed clipping."
    },
    {
      article: "C5.2.4",
      param: "Low-RPM Fuel Flow (< 10,500 rpm)",
      y2026: "0.27·N + 165 MJ/h",
      y2027: "0.284·N + 168 MJ/h",
      y2028: "0.306·N + 187 MJ/h",
      impact: "Proportional scaling of the low-RPM fuel flow ramp to match the 3,400 MJ/h ceiling."
    },
    {
      article: "C5.2.7",
      param: "Max ERS-K Electrical DC Power",
      y2026: "350 kW",
      y2027: "375 kW (+25 kW)",
      y2028: "400 kW (+25 kW)",
      impact: "Higher absolute DC ceiling expands braking/partial-load harvesting capability and potential peak deployment."
    },
    {
      article: "C5.2.9",
      param: "Max ES Delta State of Charge",
      y2026: "4.0 MJ",
      y2027: "4.5 MJ (+0.5 MJ)",
      y2028: "5.0 MJ (+0.5 MJ)",
      impact: "+25% usable battery energy window by 2028, giving strategists wider energy-deployment flexibility per lap."
    },
    {
      article: "C5.3.2",
      param: "Max Turbo Intake Air Pressure",
      y2026: "< 4.8 barA",
      y2027: "< 5.0 barA",
      y2028: "< 5.5 barA",
      impact: "+0.7 barA boost increase over two years to feed the 3,400 MJ/h combustion air demand."
    },
    {
      article: "C5.3.5 & App. C2",
      param: "Turbocharger Wheel Dimensions & RV-PU-TC",
      y2026: "Comp 100–110 / Turb 90–100 mm",
      y2027: "Comp 100–110 / Turb 90–100 mm",
      y2028: "Comp 100–115 / Turb 90–105 mm (+5 mm axial)",
      impact: "Larger compressor/turbine wheels (+5 mm max OD & axial length) and updated FIA-LEG-0077 Rev B volume to support 5.5 barA."
    },
    {
      article: "C5.5.2",
      param: "Minimum Overall PU Mass",
      y2026: "185 kg",
      y2027: "185 kg",
      y2028: "187 kg (+2 kg)",
      impact: "Allows +2 kg total mass for beefier 5.5 barA turbo & 400 kW ERS hardware, distributable in whole kg across 1–2 PU mass groups."
    },
    {
      article: "C5.12.6",
      param: "Max Total Power Demand Reduction",
      y2026: "700 kW",
      y2027: "725 kW",
      y2028: "750 kW",
      impact: "Scales the total driver power-reduction envelope in step with higher ICE + ERS-K combined peak output."
    },
    {
      article: "C15.7.8 & C15.8.3",
      param: "PU Fasteners & Compressor Housing",
      y2026: "11-alloy list · Al < 1% Li",
      y2027: "11-alloy list · Al < 1% Li",
      y2028: "Any Co/Fe/Ni (incl. MP35N) · Al ≤ 2.5% Li",
      impact: "Simplifies high-strength fastener selection and permits stiffer, lighter Al-Li compressor housings for 5.5 barA boost."
    }
  ],

  sportingFollowUps: [
    {
      status: "lag",
      ref: "Section B · Art. B7.2 & B7.2.1",
      techRef: "C5.2.8, C5.2.10, C5.12.6",
      title: "Overtake Mode, Power-Limited Periods & Sector 250 kW Caps",
      detail: "AUDITED (Sync Gap Found): 2027 Section B (Iss 01) has ZERO changes in B7.2 from 2026. As a result, B7.2.1(b)(i)–(ii) still point to the old 2026 sub-clause order (non-Overtake = i, Overtake = ii), which swapped in 2027 Section C Iss 04 (Overtake = i, Normal/Quali = ii). Expect a Section B Iss 02 update to sync."
    },
    {
      status: "resolved",
      ref: "Section B · Art. B7.1.1 & B7.1.2",
      techRef: "C3.10.10(o,w), C3.11.6(d,j)",
      title: "Active Aero Activation Zones & 300 ms Transition",
      detail: "RESOLVED: B7.1 is unchanged in 2027 Section B Iss 01. Activation Zones and Low Grip Activation Zones (partial activation = Front Wing Straight Mode + Rear Wing Corner Mode) continue to be published ≥ 4 weeks before each Competition; the 400→300 ms hardware speed-up in Section C works within the existing B7.1 framework."
    },
    {
      status: "lag",
      ref: "Section B · Race / Quali Lap Definitions",
      techRef: "C5.2.10(b)–(c)",
      title: "10 MJ Recharge Cap on Recon, Formation, SC & Slow Laps",
      detail: "AUDITED (Sync Gap Found): Low Grip Conditions remain defined in B1.5.11 (formerly B1.5.12), while Rain Hazard was deleted. However, 2027 Section B Iss 01 does not yet mention 'Slow laps' or update B7.2 for the new C5.2.10(b) 10 MJ cap—likely queued for a later Section B issue."
    },
    {
      status: "resolved",
      ref: "Section B · TTCS & Competition Declarations",
      techRef: "C9.4.1–C9.4.8",
      title: "Gearbox Specification First-Use (TTCS) & 6-Race Customer Rule",
      detail: "RESOLVED: TTCS (Track Time in Competition Sessions — Sprint & Race) is unchanged in 2027 Section B, and no new gearbox pool penalty changes were added to B8. Thus the C9.4.1–C9.4.8 BoM, ID, and 6-Competition customer supply obligations operate purely as Technical Regulations compliance."
    },
    {
      status: "resolved",
      ref: "Section B · Art. B11.2.7 (TCC Pre-Season Testing)",
      techRef: "C5.13.12 & App. C4 Item 85",
      title: "Pre-Season TCC Days & 6,500 km PUSP Mileage Cap",
      detail: "RESOLVED (Major Change): 2027 B11.2.7 deletes January Private Collective Testing and cuts Public Collective Testing from 2 × 3 days to ONE 4-day test from 1 February (9 → 4 total days). This directly aligns with the Appendix C4 Item 85 PUSP mileage drop (8,000 → 6,500 km) and C5.13.12 cylinder-pressure sensor extension."
    },
    {
      status: "resolved",
      ref: "Section B · Appendix B2 §2.1 (Parc Fermé)",
      techRef: "C3.10.10(k)",
      title: "Manual Stationary Front Wing Adjustment",
      detail: "RESOLVED: Appendix B2 §2.1 removes the 'not controlled by the FIA Standard ECU' qualifier, simplifying Parc Fermé permitted work to: 'In accordance with Article C3.10.10, adjustment of the position of the Front Wing Profiles. No parts may be added, removed or replaced.'"
    },
    {
      status: "resolved",
      ref: "Section B · Art. B3.2 & NEW Art. B8.3",
      techRef: "C4.4 & C10.7.2(j)",
      title: "Wheel Rim Single-Spec Parc Fermé Lock & Weighing",
      detail: "RESOLVED (Major Addition): 2027 Section B introduces Article B8.3 locking each car to a single front and single rear Wheel Rim Assembly specification from Pre-Sprint/Pre-Race Parc Fermé through the TTCS—directly pairing with C10.7.2(j). B3.2 driver weighing text was also cleaned up (fixing a 2026 typo)."
    },
    {
      status: "resolved",
      ref: "Section B · Gear Ratio Nomination",
      techRef: "C9.6.2",
      title: "2027 One-Time Gear Ratio + Final Drive Change Window",
      detail: "RESOLVED: Section B contains no separate gear-ratio nomination deadlines or sporting penalties; the 2027-only one-time in-season gear ratio + final drive change window is governed solely by Technical Article C9.6.2."
    },
    {
      status: "resolved",
      ref: "Section B · Art. B8.2.9 & Section F · Art. F5.2.7",
      techRef: "Appendix C5 §4.3 & §5",
      title: "PU Sealing, ADUO Upgrade Windows & Test Bench Hours",
      detail: "RESOLVED: Both B8.2 (PU allocations & sealing) and F5.2.7 (ADUO PUTB hour extensions) are unchanged between 2026 and 2027. Section F also activates F4.2.2 multi-period single wind-tunnel runs (RWTT) and formalizes PU dyno definitions in Appendix F1."
    },
    {
      status: "pending",
      ref: "Section D · Financial Regs (2027 Not Yet Published)",
      techRef: "C17.1.9(f), C17.4.8, C13.6.2",
      title: "Customer Supply Financials, TRC Valuations & Cost Cap Impact",
      detail: "PENDING 2027 SECTION D: 2026 Section D (Iss 08) confirms Transferable Component (TRC) inter-team transactions are governed by dedicated Customer Team TRC rules (14 references). Once 2027 Section D is published, re-check how C9.4 gearbox specs, C17.4.8 mandatory financial disclosures, and C13.6.2 single-FIS homologation affect Cost Cap exclusions."
    }
  ]
};
