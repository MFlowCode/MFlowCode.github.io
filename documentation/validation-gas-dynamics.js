var validation_gas_dynamics =
[
    [ "Shock Tubes and the Shu-Osher Problem", "validation_shock_tubes.html", [
      [ "1D Riemann problems against the exact solution, and the Shu-Osher problem", "validation_shock_tubes.html#autotoc_md980", [
        [ "Purpose", "validation_shock_tubes.html#autotoc_md981", null ],
        [ "Setup", "validation_shock_tubes.html#autotoc_md982", null ],
        [ "Results", "validation_shock_tubes.html#autotoc_md983", [
          [ "Grid convergence (WENO5-M, HLLC)", "validation_shock_tubes.html#autotoc_md984", null ],
          [ "Reconstruction and Riemann solver (Sod)", "validation_shock_tubes.html#autotoc_md985", null ],
          [ "The examples as shipped", "validation_shock_tubes.html#autotoc_md986", null ],
          [ "CPU and GPU", "validation_shock_tubes.html#autotoc_md987", null ]
        ] ],
        [ "Shu-Osher problem", "validation_shock_tubes.html#autotoc_md988", null ],
        [ "Assessment", "validation_shock_tubes.html#autotoc_md989", null ],
        [ "Known limitations", "validation_shock_tubes.html#autotoc_md990", null ],
        [ "Reproduce", "validation_shock_tubes.html#autotoc_md991", null ]
      ] ]
    ] ],
    [ "Isentropic Vortex Order of Accuracy and Taylor-Green Decay", "validation_vortex_order.html", [
      [ "Smooth-flow accuracy: the translating isentropic vortex and the viscous Taylor-Green vortex", "validation_vortex_order.html#autotoc_md1043", [
        [ "Purpose", "validation_vortex_order.html#autotoc_md1044", null ],
        [ "Isentropic vortex", "validation_vortex_order.html#autotoc_md1045", [
          [ "Why the vortex is second order", "validation_vortex_order.html#autotoc_md1046", null ],
          [ "1D smooth waves: which flows reach the design order", "validation_vortex_order.html#autotoc_md1047", null ]
        ] ],
        [ "2D Taylor-Green vortex", "validation_vortex_order.html#autotoc_md1048", null ],
        [ "Assessment", "validation_vortex_order.html#autotoc_md1049", null ],
        [ "Known limitations", "validation_vortex_order.html#autotoc_md1050", null ],
        [ "Reproduce", "validation_vortex_order.html#autotoc_md1051", null ]
      ] ]
    ] ],
    [ "Circular Blast Wave", "validation_blast.html", [
      [ "Circular blast wave against a radial reference, uniform and adaptive grids", "validation_blast.html#autotoc_md852", [
        [ "Purpose", "validation_blast.html#autotoc_md853", null ],
        [ "Setup", "validation_blast.html#autotoc_md854", null ],
        [ "Results", "validation_blast.html#autotoc_md855", null ],
        [ "Assessment", "validation_blast.html#autotoc_md856", null ],
        [ "Known limitations", "validation_blast.html#autotoc_md857", null ],
        [ "Reproduce", "validation_blast.html#autotoc_md858", null ]
      ] ]
    ] ],
    [ "Positivity of Face States at a Near-Vacuum Collapse", "validation_positivity.html", [
      [ "Positivity at a near-vacuum collapse: the Zhang-Shu face bound (<span class=\"tt\">face_bound = 2</span>)", "validation_positivity.html#autotoc_md912", [
        [ "Purpose", "validation_positivity.html#autotoc_md913", null ],
        [ "Mechanism", "validation_positivity.html#autotoc_md914", null ],
        [ "The bounds", "validation_positivity.html#autotoc_md915", null ],
        [ "Replica tests of the design (1D, 400 cells unless stated)", "validation_positivity.html#autotoc_md916", null ],
        [ "MFC: the blast and the 2D collapse", "validation_positivity.html#autotoc_md917", null ],
        [ "Order of accuracy", "validation_positivity.html#autotoc_md918", null ],
        [ "Limits", "validation_positivity.html#autotoc_md919", null ]
      ] ]
    ] ],
    [ "Cylindrical Coordinates and Stretched Grids", "validation_coordinates.html", [
      [ "Coordinates and grids: axisymmetric focusing, the cylindrical viscous operator and a stretched 1D grid", "validation_coordinates.html#autotoc_md869", [
        [ "Axisymmetric focused transducer", "validation_coordinates.html#sec-validation-coordinates-focus", null ],
        [ "Cylindrical viscous operator", "validation_coordinates.html#sec-validation-coordinates-viscous", null ],
        [ "Stretched grid", "validation_coordinates.html#sec-validation-coordinates-stretched", null ],
        [ "Reproduce", "validation_coordinates.html#sec-validation-coordinates-run", null ]
      ] ]
    ] ],
    [ "Adaptive Mesh Refinement: Shock Tube, Conservation, Seams, Blast and Wake", "validation_amr.html", [
      [ "AMR validation", "validation_amr.html#autotoc_md851", [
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