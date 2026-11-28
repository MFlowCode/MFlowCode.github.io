var validation =
[
    [ "Validation", "validation.html#autotoc_md812", [
      [ "Moving-body kinematics", "validation.html#sec-validation-moving-kinematics", [
        [ "Constant acceleration", "validation.html#sec-validation-moving-kinematics-accel", null ],
        [ "Sphere-wall collision", "validation.html#sec-validation-moving-kinematics-collision", null ],
        [ "Reproduce", "validation.html#sec-validation-moving-kinematics-run", null ]
      ] ],
      [ "Thermally developed channel", "validation.html#sec-validation-mean-forcing-channel", [
        [ "Reproduce", "validation.html#sec-validation-mean-forcing-channel-run", null ]
      ] ],
      [ "Circular cylinder drag and Nusselt number", "validation.html#sec-validation-cyl-drag-nu", null ],
      [ "Periodic particle arrays", "validation.html#sec-validation-particle-array", null ],
      [ "Shock through a dense particle curtain", "validation.html#sec-validation-shock-curtain", null ],
      [ "Accuracy limits of the ghost-cell immersed boundary", "validation.html#sec-validation-ib-limits", null ],
      [ "Slip immersed walls", "validation.html#sec-validation-slip-walls", null ],
      [ "Species diffusion, conduction and the transport time step", "validation.html#sec-validation-species-transport", null ],
      [ "Solid-wall thermal models", "validation.html#sec-validation-wall-thermal", null ],
      [ "Moving-body gas-mass budget and Galilean twin", "validation.html#sec-validation-moving-body-budget", null ],
      [ "Sphere drag and Nusselt number", "validation.html#sec-validation-sphere-drag-nu", null ],
      [ "Bow-shock stand-off", "validation.html#sec-validation-standoff", null ],
      [ "Two-fluid shock tube, interface advection and phase-change equilibrium", "validation.html#sec-validation-multiphase-riemann", null ],
      [ "Bubble dynamics", "validation.html#sec-validation-bubbles", null ],
      [ "Surface tension", "validation.html#sec-validation-surface-tension", null ],
      [ "Interface instabilities", "validation.html#sec-validation-interface-instabilities", null ],
      [ "Acoustic sources", "validation.html#sec-validation-acoustics", null ],
      [ "Ideal MHD", "validation.html#sec-validation-mhd", null ],
      [ "Elastic waves", "validation.html#sec-validation-elastic-waves", null ],
      [ "Cylindrical coordinates and stretched grids", "validation.html#sec-validation-coordinates", null ],
      [ "Shock tubes", "validation.html#sec-validation-shock-tubes", null ],
      [ "Smooth-flow order of accuracy", "validation.html#sec-validation-vortex-order", null ],
      [ "Circular blast wave", "validation.html#sec-validation-blast", null ],
      [ "Adaptive mesh refinement", "validation.html#sec-validation-amr", null ],
      [ "Other families", "validation.html#autotoc_md813", null ],
      [ "Adding a section", "validation.html#autotoc_md814", null ],
      [ "Keeping the goldens current", "validation.html#autotoc_md815", null ]
    ] ],
    [ "Validation: Shock Tubes and the Shu-Osher Problem", "validation_shock_tubes.html", [
      [ "1D Riemann problems against the exact solution, and the Shu-Osher problem", "validation_shock_tubes.html#autotoc_md897", [
        [ "Purpose", "validation_shock_tubes.html#autotoc_md898", null ],
        [ "Setup", "validation_shock_tubes.html#autotoc_md899", null ],
        [ "Results", "validation_shock_tubes.html#autotoc_md900", [
          [ "Grid convergence (WENO5-M, HLLC)", "validation_shock_tubes.html#autotoc_md901", null ],
          [ "Reconstruction and Riemann solver (Sod)", "validation_shock_tubes.html#autotoc_md902", null ],
          [ "The examples as shipped", "validation_shock_tubes.html#autotoc_md903", null ],
          [ "CPU and GPU", "validation_shock_tubes.html#autotoc_md904", null ]
        ] ],
        [ "Shu-Osher problem", "validation_shock_tubes.html#autotoc_md905", null ],
        [ "Assessment", "validation_shock_tubes.html#autotoc_md906", null ],
        [ "Known limitations", "validation_shock_tubes.html#autotoc_md907", null ],
        [ "Reproduce", "validation_shock_tubes.html#autotoc_md908", null ]
      ] ]
    ] ],
    [ "Validation: Isentropic Vortex Order of Accuracy and Taylor-Green Decay", "validation_vortex_order.html", [
      [ "Smooth-flow accuracy: the translating isentropic vortex and the viscous Taylor-Green vortex", "validation_vortex_order.html#autotoc_md961", [
        [ "Purpose", "validation_vortex_order.html#autotoc_md962", null ],
        [ "Isentropic vortex", "validation_vortex_order.html#autotoc_md963", [
          [ "Why the vortex is second order", "validation_vortex_order.html#autotoc_md964", null ],
          [ "1D smooth waves: which flows reach the design order", "validation_vortex_order.html#autotoc_md965", null ]
        ] ],
        [ "2D Taylor-Green vortex", "validation_vortex_order.html#autotoc_md966", null ],
        [ "Assessment", "validation_vortex_order.html#autotoc_md967", null ],
        [ "Known limitations", "validation_vortex_order.html#autotoc_md968", null ],
        [ "Reproduce", "validation_vortex_order.html#autotoc_md969", null ]
      ] ]
    ] ],
    [ "Validation: Circular Blast Wave", "validation_blast.html", [
      [ "Circular blast wave against a radial reference, uniform and adaptive grids", "validation_blast.html#autotoc_md820", [
        [ "Purpose", "validation_blast.html#autotoc_md821", null ],
        [ "Setup", "validation_blast.html#autotoc_md822", null ],
        [ "Results", "validation_blast.html#autotoc_md823", null ],
        [ "Assessment", "validation_blast.html#autotoc_md824", null ],
        [ "Known limitations", "validation_blast.html#autotoc_md825", null ],
        [ "Reproduce", "validation_blast.html#autotoc_md826", null ]
      ] ]
    ] ],
    [ "Validation: Positivity of Face States at a Near-Vacuum Collapse", "validation_positivity.html", [
      [ "Positivity at a near-vacuum collapse: the Zhang-Shu face bound (<span class=\"tt\">face_bound = 2</span>)", "validation_positivity.html#autotoc_md880", [
        [ "Purpose", "validation_positivity.html#autotoc_md881", null ],
        [ "Mechanism", "validation_positivity.html#autotoc_md882", null ],
        [ "The bounds", "validation_positivity.html#autotoc_md883", null ],
        [ "Replica tests of the design (1D, 400 cells unless stated)", "validation_positivity.html#autotoc_md884", null ],
        [ "MFC: the blast and the 2D collapse", "validation_positivity.html#autotoc_md885", null ],
        [ "Order of accuracy", "validation_positivity.html#autotoc_md886", null ],
        [ "Limits", "validation_positivity.html#autotoc_md887", null ]
      ] ]
    ] ],
    [ "Validation: Cylindrical Coordinates and Stretched Grids", "validation_coordinates.html", [
      [ "Coordinates and grids: axisymmetric focusing, the cylindrical viscous operator and a stretched 1D grid", "validation_coordinates.html#autotoc_md837", [
        [ "Axisymmetric focused transducer", "validation_coordinates.html#sec-validation-coordinates-focus", null ],
        [ "Cylindrical viscous operator", "validation_coordinates.html#sec-validation-coordinates-viscous", null ],
        [ "Stretched grid", "validation_coordinates.html#sec-validation-coordinates-stretched", null ],
        [ "Reproduce", "validation_coordinates.html#sec-validation-coordinates-run", null ]
      ] ]
    ] ],
    [ "Adaptive mesh refinement", "validation_amr.html", [
      [ "AMR validation", "validation_amr.html#autotoc_md819", [
        [ "Sod shock tube against the exact Riemann solution", "validation_amr.html#sec-validation-amr-sod", null ],
        [ "Conservation in a periodic box", "validation_amr.html#sec-validation-amr-conservation", [
          [ "Reproduce", "validation_amr.html#sec-validation-amr-run", null ]
        ] ],
        [ "Smooth flow across block seams", "validation_amr.html#sec-validation-amr-vortex", [
          [ "Reproduce", "validation_amr.html#sec-validation-amr-vortex-run", null ]
        ] ],
        [ "Sedov-Taylor blast", "validation_amr.html#sec-validation-amr-sedov", [
          [ "Reproduce", "validation_amr.html#sec-validation-amr-sedov-run", null ]
        ] ],
        [ "Cylinder wake", "validation_amr.html#sec-validation-amr-wake", [
          [ "Reproduce", "validation_amr.html#sec-validation-amr-wake-run", null ]
        ] ]
      ] ]
    ] ],
    [ "Validation: Circular Cylinder Drag and Nusselt Number", "validation_cyl_drag_nu.html", [
      [ "Circular cylinder, Re 20-100: drag, wake, shedding and heat transfer", "validation_cyl_drag_nu.html#autotoc_md838", [
        [ "Purpose", "validation_cyl_drag_nu.html#autotoc_md839", null ],
        [ "Setup", "validation_cyl_drag_nu.html#autotoc_md840", null ],
        [ "Reference data", "validation_cyl_drag_nu.html#autotoc_md841", null ],
        [ "Quantities", "validation_cyl_drag_nu.html#autotoc_md842", null ],
        [ "Results", "validation_cyl_drag_nu.html#autotoc_md843", null ],
        [ "Assessment", "validation_cyl_drag_nu.html#autotoc_md844", null ],
        [ "Known limitations", "validation_cyl_drag_nu.html#autotoc_md845", null ],
        [ "Reproduce", "validation_cyl_drag_nu.html#autotoc_md846", null ]
      ] ]
    ] ],
    [ "Validation: Sphere Drag and Nusselt Number", "validation_sphere_drag_nu.html", [
      [ "Sphere at Mach 0.2, Re 20 and 100: drag, wake and heat transfer", "validation_sphere_drag_nu.html#autotoc_md927", [
        [ "Purpose", "validation_sphere_drag_nu.html#autotoc_md928", null ],
        [ "Setup", "validation_sphere_drag_nu.html#autotoc_md929", null ],
        [ "Reference data", "validation_sphere_drag_nu.html#autotoc_md930", null ],
        [ "Quantities", "validation_sphere_drag_nu.html#autotoc_md931", null ],
        [ "Results", "validation_sphere_drag_nu.html#autotoc_md932", null ],
        [ "Assessment", "validation_sphere_drag_nu.html#autotoc_md933", null ],
        [ "Known limitations", "validation_sphere_drag_nu.html#autotoc_md934", null ],
        [ "Reproduce", "validation_sphere_drag_nu.html#autotoc_md935", null ]
      ] ]
    ] ],
    [ "Validation: Periodic Particle Arrays", "validation_particle_array.html", [
      [ "Periodic arrays of fixed particles: drag, heat transfer and the reacting-array budget", "validation_particle_array.html#autotoc_md869", [
        [ "Purpose", "validation_particle_array.html#autotoc_md870", null ],
        [ "Setup", "validation_particle_array.html#autotoc_md871", null ],
        [ "Reference data", "validation_particle_array.html#autotoc_md872", null ],
        [ "Quantities", "validation_particle_array.html#autotoc_md873", null ],
        [ "Results", "validation_particle_array.html#autotoc_md874", [
          [ "Nusselt number", "validation_particle_array.html#autotoc_md875", null ],
          [ "Burning array (not repeated on <span class=\"tt\">master</span>)", "validation_particle_array.html#autotoc_md876", null ]
        ] ],
        [ "Assessment", "validation_particle_array.html#autotoc_md877", null ],
        [ "Known limitations", "validation_particle_array.html#autotoc_md878", null ],
        [ "Reproduce", "validation_particle_array.html#autotoc_md879", null ]
      ] ]
    ] ],
    [ "Validation: Shock-Particle Interaction and Dense Curtains", "validation_shock_curtain.html", [
      [ "Shock-particle interaction: unsteady drag of a sphere and a shock through a dense curtain", "validation_shock_curtain.html#autotoc_md888", [
        [ "Purpose", "validation_shock_curtain.html#autotoc_md889", null ],
        [ "Setup", "validation_shock_curtain.html#autotoc_md890", null ],
        [ "Reference data", "validation_shock_curtain.html#autotoc_md891", null ],
        [ "Quantities", "validation_shock_curtain.html#autotoc_md892", null ],
        [ "Results", "validation_shock_curtain.html#autotoc_md893", null ],
        [ "Assessment", "validation_shock_curtain.html#autotoc_md894", null ],
        [ "Known limitations", "validation_shock_curtain.html#autotoc_md895", null ],
        [ "Reproduce", "validation_shock_curtain.html#autotoc_md896", null ]
      ] ]
    ] ],
    [ "Validation: Bow-Shock Stand-Off of a Cylinder and a Sphere", "validation_standoff.html", [
      [ "Supersonic bluff bodies: bow-shock stand-off at Mach 1.5-3 (documented over-prediction)", "validation_standoff.html#autotoc_md936", [
        [ "Purpose", "validation_standoff.html#autotoc_md937", null ],
        [ "Setup", "validation_standoff.html#autotoc_md938", null ],
        [ "Reference data", "validation_standoff.html#autotoc_md939", null ],
        [ "Quantities", "validation_standoff.html#autotoc_md940", null ],
        [ "Results", "validation_standoff.html#autotoc_md941", null ],
        [ "Assessment", "validation_standoff.html#autotoc_md942", null ],
        [ "Known limitations", "validation_standoff.html#autotoc_md943", null ],
        [ "Reproduce", "validation_standoff.html#autotoc_md944", null ]
      ] ]
    ] ],
    [ "Validation: Slip Immersed Walls", "validation_slip_walls.html", [
      [ "Slip immersed walls: mass conservation, curvature pressure and the CCST ghost state", "validation_slip_walls.html#autotoc_md909", [
        [ "Purpose", "validation_slip_walls.html#autotoc_md910", null ],
        [ "Setup", "validation_slip_walls.html#autotoc_md911", null ],
        [ "Reference data", "validation_slip_walls.html#autotoc_md912", null ],
        [ "Quantities", "validation_slip_walls.html#autotoc_md913", null ],
        [ "Results", "validation_slip_walls.html#autotoc_md914", null ],
        [ "Assessment", "validation_slip_walls.html#autotoc_md915", null ],
        [ "Known limitations", "validation_slip_walls.html#autotoc_md916", null ],
        [ "Reproduce", "validation_slip_walls.html#autotoc_md917", null ]
      ] ]
    ] ],
    [ "Wall-Normal Ghost Velocity at Viscous Walls", "validation_wall_order_couette.html", [
      [ "Wall-Normal Ghost Velocity at Viscous Walls", "validation_wall_order_couette.html#autotoc_md970", [
        [ "Setup", "validation_wall_order_couette.html#autotoc_md971", null ],
        [ "Reference data", "validation_wall_order_couette.html#autotoc_md972", null ],
        [ "Quantities", "validation_wall_order_couette.html#autotoc_md973", null ],
        [ "Results", "validation_wall_order_couette.html#autotoc_md974", [
          [ "Flat channel, Mach 0.05", "validation_wall_order_couette.html#autotoc_md975", null ],
          [ "Taylor-Couette annulus, Mach 0.05", "validation_wall_order_couette.html#autotoc_md976", null ],
          [ "Order 2 wall shear: options, Mach number and compressibility", "validation_wall_order_couette.html#autotoc_md977", null ],
          [ "Rotating inner wall with the optional wall treatments, Mach 0.01", "validation_wall_order_couette.html#autotoc_md978", null ]
        ] ],
        [ "Assessment", "validation_wall_order_couette.html#autotoc_md979", null ],
        [ "Known limitations and open issues", "validation_wall_order_couette.html#autotoc_md980", null ],
        [ "Reproduce", "validation_wall_order_couette.html#autotoc_md981", null ]
      ] ]
    ] ],
    [ "Isothermal Conduction Annulus: Image-Point Interpolation", "validation_tsc_annulus.html", [
      [ "Isothermal Conduction Annulus: Image-Point Interpolation", "validation_tsc_annulus.html#autotoc_md952", [
        [ "Purpose", "validation_tsc_annulus.html#autotoc_md953", null ],
        [ "Setup", "validation_tsc_annulus.html#autotoc_md954", null ],
        [ "Reference", "validation_tsc_annulus.html#autotoc_md955", null ],
        [ "Quantities", "validation_tsc_annulus.html#autotoc_md956", null ],
        [ "Results", "validation_tsc_annulus.html#autotoc_md957", null ],
        [ "Assessment", "validation_tsc_annulus.html#autotoc_md958", null ],
        [ "Known limitations", "validation_tsc_annulus.html#autotoc_md959", null ],
        [ "Reproduce", "validation_tsc_annulus.html#autotoc_md960", null ]
      ] ]
    ] ],
    [ "Validation: Solid-Wall Thermal Models", "validation_wall_thermal.html", [
      [ "Lumped cooling of a cylinder, and a cold wall in hot gas", "validation_wall_thermal.html#autotoc_md982", [
        [ "Purpose", "validation_wall_thermal.html#autotoc_md983", null ],
        [ "Setup", "validation_wall_thermal.html#autotoc_md984", null ],
        [ "Reference data", "validation_wall_thermal.html#autotoc_md985", null ],
        [ "Quantities", "validation_wall_thermal.html#autotoc_md986", null ],
        [ "Results", "validation_wall_thermal.html#autotoc_md987", null ],
        [ "Assessment", "validation_wall_thermal.html#autotoc_md988", null ],
        [ "Known limitations", "validation_wall_thermal.html#autotoc_md989", null ],
        [ "Reproduce", "validation_wall_thermal.html#autotoc_md990", null ]
      ] ]
    ] ],
    [ "Validation: Moving-Body Mass Budget and Galilean Twin", "validation_moving_body_budget.html", [
      [ "Moving immersed boundary: gas mass created at the surface, and the heat and force of a body against its Galilean twin", "validation_moving_body_budget.html#autotoc_md859", [
        [ "Purpose", "validation_moving_body_budget.html#autotoc_md860", null ],
        [ "Setup", "validation_moving_body_budget.html#autotoc_md861", null ],
        [ "Reference data", "validation_moving_body_budget.html#autotoc_md862", null ],
        [ "Quantities", "validation_moving_body_budget.html#autotoc_md863", null ],
        [ "Results", "validation_moving_body_budget.html#autotoc_md864", null ],
        [ "Assessment", "validation_moving_body_budget.html#autotoc_md865", null ],
        [ "Known limitations", "validation_moving_body_budget.html#autotoc_md866", null ],
        [ "Reproduce", "validation_moving_body_budget.html#autotoc_md867", null ]
      ] ]
    ] ],
    [ "Accuracy Limits of the Ghost-Cell Immersed Boundary", "ib_accuracy_limits.html", [
      [ "Accuracy limits of the ghost-cell immersed boundary", "ib_accuracy_limits.html#autotoc_md545", [
        [ "Purpose", "ib_accuracy_limits.html#autotoc_md546", null ],
        [ "Measured orders", "ib_accuracy_limits.html#autotoc_md547", null ],
        [ "What to set", "ib_accuracy_limits.html#autotoc_md548", null ],
        [ "What does not help", "ib_accuracy_limits.html#autotoc_md549", null ],
        [ "Known limitations of the measurements", "ib_accuracy_limits.html#autotoc_md550", null ],
        [ "Reproduce", "ib_accuracy_limits.html#autotoc_md551", null ]
      ] ]
    ] ],
    [ "Gas-phase chemistry", "validation_gas_chemistry.html", [
      [ "Gas-phase chemistry validation", "validation_gas_chemistry.html#autotoc_md850", [
        [ "Constant-volume ignition", "validation_gas_chemistry.html#sec-validation-gas-chemistry-ignition", null ],
        [ "One-dimensional premixed flame speed", "validation_gas_chemistry.html#sec-validation-gas-chemistry-flame", null ],
        [ "Reactive shock tube", "validation_gas_chemistry.html#sec-validation-gas-chemistry-shocktube", [
          [ "Reproduce", "validation_gas_chemistry.html#sec-validation-gas-chemistry-run", null ]
        ] ]
      ] ]
    ] ],
    [ "Validation: Species Diffusion, Heat Conduction and the Transport Time Step", "validation_species_transport.html", [
      [ "1D species diffusion, conduction and <span class=\"tt\">chem_params%transport_dt</span>", "validation_species_transport.html#autotoc_md918", [
        [ "Purpose", "validation_species_transport.html#autotoc_md919", null ],
        [ "Setup", "validation_species_transport.html#autotoc_md920", null ],
        [ "Reference data", "validation_species_transport.html#autotoc_md921", null ],
        [ "Quantities", "validation_species_transport.html#autotoc_md922", null ],
        [ "Results", "validation_species_transport.html#autotoc_md923", null ],
        [ "Assessment", "validation_species_transport.html#autotoc_md924", null ],
        [ "Known limitations", "validation_species_transport.html#autotoc_md925", null ],
        [ "Reproduce", "validation_species_transport.html#autotoc_md926", null ]
      ] ]
    ] ],
    [ "Detonation", "validation_detonation.html", [
      [ "Detonation validation", "validation_detonation.html#autotoc_md847", [
        [ "One-dimensional CJ wave", "validation_detonation.html#sec-validation-detonation-cj", null ],
        [ "H2/air at 1 atm", "validation_detonation.html#sec-validation-detonation-h2air", null ],
        [ "Two-dimensional cell width", "validation_detonation.html#sec-validation-detonation-cells", null ],
        [ "Known limitations", "validation_detonation.html#sec-validation-detonation-limits", null ]
      ] ]
    ] ],
    [ "Flame-vortex interaction", "validation_flame_vortex.html", [
      [ "Flame-vortex interaction validation", "validation_flame_vortex.html#autotoc_md849", [
        [ "Setup", "validation_flame_vortex.html#sec-validation-flame-vortex-setup", null ],
        [ "2D vortex pair", "validation_flame_vortex.html#sec-validation-flame-vortex-2d", null ],
        [ "3D vortex ring", "validation_flame_vortex.html#sec-validation-flame-vortex-3d", null ],
        [ "Known limitations", "validation_flame_vortex.html#sec-validation-flame-vortex-limits", null ]
      ] ]
    ] ],
    [ "Burning carbon body", "validation_burning_body.html", [
      [ "Burning carbon body validation", "validation_burning_body.html#autotoc_md834", [
        [ "Setup", "validation_burning_body.html#sec-validation-burning-body-setup", [
          [ "Cylinder", "validation_burning_body.html#autotoc_md835", null ],
          [ "Sphere", "validation_burning_body.html#autotoc_md836", null ]
        ] ],
        [ "Known limitations", "validation_burning_body.html#sec-validation-burning-body-limits", null ]
      ] ]
    ] ],
    [ "Validation: Two-Fluid Shock Tube, Interface Advection and Phase-Change Equilibrium", "validation_multiphase_riemann.html", [
      [ "Two-fluid flows: shock tube, interface advection, phase-change equilibrium", "validation_multiphase_riemann.html#autotoc_md868", [
        [ "Water-air shock tube", "validation_multiphase_riemann.html#sec-validation-mp-riemann", null ],
        [ "Interface advection", "validation_multiphase_riemann.html#sec-validation-mp-advection", null ],
        [ "Phase-change equilibrium", "validation_multiphase_riemann.html#sec-validation-mp-phase-change", null ],
        [ "Reproduce", "validation_multiphase_riemann.html#sec-validation-mp-run", null ]
      ] ]
    ] ],
    [ "Validation: Bubble Dynamics", "validation_bubbles.html", [
      [ "Bubble dynamics: Keller-Miksis collapse in a uniform bubbly liquid", "validation_bubbles.html#autotoc_md827", [
        [ "Purpose", "validation_bubbles.html#autotoc_md828", null ],
        [ "Setup", "validation_bubbles.html#autotoc_md829", null ],
        [ "Results", "validation_bubbles.html#autotoc_md830", null ],
        [ "Assessment", "validation_bubbles.html#autotoc_md831", null ],
        [ "Known limitations", "validation_bubbles.html#autotoc_md832", null ],
        [ "Reproduce", "validation_bubbles.html#autotoc_md833", null ]
      ] ]
    ] ],
    [ "Validation: Surface Tension", "validation_surface_tension.html", [
      [ "Surface tension: Laplace pressure jump of a static drop", "validation_surface_tension.html#autotoc_md945", [
        [ "Purpose", "validation_surface_tension.html#autotoc_md946", null ],
        [ "Setup", "validation_surface_tension.html#autotoc_md947", null ],
        [ "Results", "validation_surface_tension.html#autotoc_md948", null ],
        [ "Assessment", "validation_surface_tension.html#autotoc_md949", null ],
        [ "Known limitations", "validation_surface_tension.html#autotoc_md950", null ],
        [ "Reproduce", "validation_surface_tension.html#autotoc_md951", null ]
      ] ]
    ] ],
    [ "Validation: Interface Instabilities", "validation_interface_instabilities.html", [
      [ "Interface instabilities: viscous Rayleigh-Taylor growth rate", "validation_interface_instabilities.html#autotoc_md851", [
        [ "Purpose", "validation_interface_instabilities.html#autotoc_md852", null ],
        [ "Setup", "validation_interface_instabilities.html#autotoc_md853", null ],
        [ "Results", "validation_interface_instabilities.html#autotoc_md854", null ],
        [ "Assessment", "validation_interface_instabilities.html#autotoc_md855", null ],
        [ "Known limitations", "validation_interface_instabilities.html#autotoc_md856", null ],
        [ "Reproduce", "validation_interface_instabilities.html#autotoc_md857", null ]
      ] ]
    ] ],
    [ "Validation: Acoustic Sources", "validation_acoustics.html", [
      [ "Acoustic sources: planar pulses and a focused transducer", "validation_acoustics.html#autotoc_md816", [
        [ "Source model", "validation_acoustics.html#autotoc_md817", null ],
        [ "Planar Gaussian and sine pulses", "validation_acoustics.html#sec-validation-acoustics-planar", null ],
        [ "Focused transducer", "validation_acoustics.html#autotoc_md818", null ],
        [ "Reproduce", "validation_acoustics.html#sec-validation-acoustics-run", null ]
      ] ]
    ] ],
    [ "Validation: Ideal MHD", "validation_mhd.html", [
      [ "Ideal MHD: Alfven wave, Brio-Wu shock tube, Orszag-Tang divergence error", "validation_mhd.html#autotoc_md858", [
        [ "Circularly polarized Alfven wave", "validation_mhd.html#sec-validation-mhd-alfven", null ],
        [ "Brio-Wu shock tube", "validation_mhd.html#sec-validation-mhd-briowu", null ],
        [ "Orszag-Tang vortex: divergence error", "validation_mhd.html#sec-validation-mhd-orszag-tang", null ],
        [ "Reproduce", "validation_mhd.html#sec-validation-mhd-run", null ]
      ] ]
    ] ],
    [ "Validation: Hypoelastic Wave Speeds", "validation_elastic_waves.html", [
      [ "Hypoelastic solids: longitudinal and shear Riemann problems", "validation_elastic_waves.html#autotoc_md848", [
        [ "Longitudinal waves", "validation_elastic_waves.html#sec-validation-elastic-longitudinal", null ],
        [ "Shear waves", "validation_elastic_waves.html#sec-validation-elastic-shear", null ],
        [ "Reproduce", "validation_elastic_waves.html#sec-validation-elastic-run", null ]
      ] ]
    ] ]
];