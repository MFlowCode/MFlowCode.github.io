var validation_gas_dynamics =
[
    [ "Shock Tubes and the Shu-Osher Problem", "validation_shock_tubes.html", [
      [ "1D Riemann problems against the exact solution, and the Shu-Osher problem", "validation_shock_tubes.html#autotoc_md912", [
        [ "Purpose", "validation_shock_tubes.html#autotoc_md913", null ],
        [ "Setup", "validation_shock_tubes.html#autotoc_md914", null ],
        [ "Results", "validation_shock_tubes.html#autotoc_md915", [
          [ "Grid convergence (WENO5-M, HLLC)", "validation_shock_tubes.html#autotoc_md916", null ],
          [ "Reconstruction and Riemann solver (Sod)", "validation_shock_tubes.html#autotoc_md917", null ],
          [ "The examples as shipped", "validation_shock_tubes.html#autotoc_md918", null ],
          [ "CPU and GPU", "validation_shock_tubes.html#autotoc_md919", null ]
        ] ],
        [ "Shu-Osher problem", "validation_shock_tubes.html#autotoc_md920", null ],
        [ "Assessment", "validation_shock_tubes.html#autotoc_md921", null ],
        [ "Known limitations", "validation_shock_tubes.html#autotoc_md922", null ],
        [ "Reproduce", "validation_shock_tubes.html#autotoc_md923", null ]
      ] ]
    ] ],
    [ "Isentropic Vortex Order of Accuracy and Taylor-Green Decay", "validation_vortex_order.html", [
      [ "Smooth-flow accuracy: the translating isentropic vortex and the viscous Taylor-Green vortex", "validation_vortex_order.html#autotoc_md975", [
        [ "Purpose", "validation_vortex_order.html#autotoc_md976", null ],
        [ "Isentropic vortex", "validation_vortex_order.html#autotoc_md977", [
          [ "Why the vortex is second order", "validation_vortex_order.html#autotoc_md978", null ],
          [ "1D smooth waves: which flows reach the design order", "validation_vortex_order.html#autotoc_md979", null ]
        ] ],
        [ "2D Taylor-Green vortex", "validation_vortex_order.html#autotoc_md980", null ],
        [ "Assessment", "validation_vortex_order.html#autotoc_md981", null ],
        [ "Known limitations", "validation_vortex_order.html#autotoc_md982", null ],
        [ "Reproduce", "validation_vortex_order.html#autotoc_md983", null ]
      ] ]
    ] ],
    [ "Circular Blast Wave", "validation_blast.html", [
      [ "Circular blast wave against a radial reference, uniform and adaptive grids", "validation_blast.html#autotoc_md835", [
        [ "Purpose", "validation_blast.html#autotoc_md836", null ],
        [ "Setup", "validation_blast.html#autotoc_md837", null ],
        [ "Results", "validation_blast.html#autotoc_md838", null ],
        [ "Assessment", "validation_blast.html#autotoc_md839", null ],
        [ "Known limitations", "validation_blast.html#autotoc_md840", null ],
        [ "Reproduce", "validation_blast.html#autotoc_md841", null ]
      ] ]
    ] ],
    [ "Positivity of Face States at a Near-Vacuum Collapse", "validation_positivity.html", [
      [ "Positivity at a near-vacuum collapse: the Zhang-Shu face bound (<span class=\"tt\">face_bound = 2</span>)", "validation_positivity.html#autotoc_md895", [
        [ "Purpose", "validation_positivity.html#autotoc_md896", null ],
        [ "Mechanism", "validation_positivity.html#autotoc_md897", null ],
        [ "The bounds", "validation_positivity.html#autotoc_md898", null ],
        [ "Replica tests of the design (1D, 400 cells unless stated)", "validation_positivity.html#autotoc_md899", null ],
        [ "MFC: the blast and the 2D collapse", "validation_positivity.html#autotoc_md900", null ],
        [ "Order of accuracy", "validation_positivity.html#autotoc_md901", null ],
        [ "Limits", "validation_positivity.html#autotoc_md902", null ]
      ] ]
    ] ],
    [ "Cylindrical Coordinates and Stretched Grids", "validation_coordinates.html", [
      [ "Coordinates and grids: axisymmetric focusing, the cylindrical viscous operator and a stretched 1D grid", "validation_coordinates.html#autotoc_md852", [
        [ "Axisymmetric focused transducer", "validation_coordinates.html#sec-validation-coordinates-focus", null ],
        [ "Cylindrical viscous operator", "validation_coordinates.html#sec-validation-coordinates-viscous", null ],
        [ "Stretched grid", "validation_coordinates.html#sec-validation-coordinates-stretched", null ],
        [ "Reproduce", "validation_coordinates.html#sec-validation-coordinates-run", null ]
      ] ]
    ] ],
    [ "Adaptive Mesh Refinement: Shock Tube, Conservation, Seams, Blast and Wake", "validation_amr.html", [
      [ "AMR validation", "validation_amr.html#autotoc_md834", [
        [ "Sod shock tube against the exact Riemann solution", "validation_amr.html#sec-validation-amr-sod", null ],
        [ "Conservation in a periodic box", "validation_amr.html#sec-validation-amr-conservation", [
          [ "Reproduce", "validation_amr.html#sec-validation-amr-run", null ]
        ] ],
        [ "Smooth flow across block seams", "validation_amr.html#sec-validation-amr-vortex", [
          [ "Reproduce", "validation_amr.html#sec-validation-amr-vortex-run", null ]
        ] ],
        [ "Sedov-Taylor blast", "validation_amr.html#sec-validation-amr-sedov", [
          [ "Two and three levels", "validation_amr.html#sec-validation-amr-sedov-levels", null ],
          [ "Reproduce", "validation_amr.html#sec-validation-amr-sedov-run", null ]
        ] ],
        [ "Cylinder wake", "validation_amr.html#sec-validation-amr-wake", [
          [ "Reproduce", "validation_amr.html#sec-validation-amr-wake-run", null ]
        ] ]
      ] ]
    ] ]
];