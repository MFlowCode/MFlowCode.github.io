/*
 @licstart  The following is the entire license notice for the JavaScript code in this file.

 The MIT License (MIT)

 Copyright (C) 1997-2020 by Dimitri van Heesch

 Permission is hereby granted, free of charge, to any person obtaining a copy of this software
 and associated documentation files (the "Software"), to deal in the Software without restriction,
 including without limitation the rights to use, copy, modify, merge, publish, distribute,
 sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is
 furnished to do so, subject to the following conditions:

 The above copyright notice and this permission notice shall be included in all copies or
 substantial portions of the Software.

 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING
 BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
 DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

 @licend  The above is the entire license notice for the JavaScript code in this file
*/
var NAVTREE =
[
  [ "MFC", "index.html", [
    [ "MFC Documentation", "index.html", null ],
    [ "Adaptive Mesh Refinement", "amr.html", "amr" ],
    [ "Code Architecture", "architecture.html", null ],
    [ "Authors", "authors.html", null ],
    [ "Case Files", "case.html", null ],
    [ "Case Creator Guide", "case_constraints.html", null ],
    [ "CLI Reference", "cli-reference.html", null ],
    [ "Contributing", "contributing.html", [
      [ "Contributing to MFC", "contributing.html#autotoc_md94", [
        [ "Getting Set Up", "contributing.html#autotoc_md95", null ],
        [ "Architecture Overview", "contributing.html#autotoc_md96", [
          [ "Three-Phase Pipeline", "contributing.html#autotoc_md97", null ],
          [ "Directory Layout", "contributing.html#autotoc_md98", null ],
          [ "Simulation Data Flow", "contributing.html#autotoc_md99", null ],
          [ "Build Toolchain", "contributing.html#autotoc_md100", null ],
          [ "How the Build Fits Together", "contributing.html#autotoc_md101", null ]
        ] ],
        [ "Development Workflow", "contributing.html#autotoc_md102", [
          [ "Commit Messages", "contributing.html#autotoc_md103", null ]
        ] ],
        [ "Coding Standards", "contributing.html#autotoc_md104", [
          [ "Hard Rules", "contributing.html#autotoc_md105", null ],
          [ "Soft Guidelines", "contributing.html#autotoc_md106", null ]
        ] ],
        [ "Common Pitfalls", "contributing.html#autotoc_md107", [
          [ "Array Bounds and Indexing", "contributing.html#autotoc_md108", null ],
          [ "Precision and Type Safety", "contributing.html#autotoc_md109", null ],
          [ "Memory and Allocation", "contributing.html#autotoc_md110", null ],
          [ "MPI Correctness", "contributing.html#autotoc_md111", null ],
          [ "Physics and Model Consistency", "contributing.html#autotoc_md112", null ],
          [ "Python Toolchain", "contributing.html#autotoc_md113", null ],
          [ "Parameter Plumbing", "contributing.html#autotoc_md114", null ],
          [ "Compiler Portability", "contributing.html#autotoc_md115", null ],
          [ "Architecture Notes", "contributing.html#autotoc_md116", null ]
        ] ],
        [ "Fypp and GPU", "contributing.html#autotoc_md117", null ],
        [ "How-To Guides", "contributing.html#autotoc_md118", [
          [ "How to Add a New Simulation Parameter", "contributing.html#autotoc_md119", null ],
          [ "How to Write a GPU Parallel Loop", "contributing.html#autotoc_md120", null ],
          [ "How to Allocate and Manage GPU Arrays", "contributing.html#autotoc_md121", null ],
          [ "How to Add an Equation of State", "contributing.html#autotoc_md122", null ],
          [ "How to Add a Test Case", "contributing.html#autotoc_md123", null ],
          [ "How to Add a Validation Family", "contributing.html#how-to-add-a-validation-family", null ],
          [ "How to Create a New Fortran Module", "contributing.html#autotoc_md124", null ],
          [ "Working with the Precision System", "contributing.html#autotoc_md125", null ],
          [ "How to Extend MPI Halo Exchange", "contributing.html#autotoc_md126", null ],
          [ "How to Add a Post-Processing Output Variable", "contributing.html#autotoc_md127", null ],
          [ "Modifying <span class=\"tt\">src/common/</span>", "contributing.html#autotoc_md128", null ],
          [ "Debugging", "contributing.html#autotoc_md129", null ],
          [ "How to Document Physics Constraints", "contributing.html#how-to-document-physics-constraints", null ]
        ] ],
        [ "Testing", "contributing.html#autotoc_md130", null ],
        [ "CI Pipeline", "contributing.html#autotoc_md131", [
          [ "Lint Gate (runs first, blocks the build and test jobs)", "contributing.html#autotoc_md132", null ],
          [ "Build and Test Matrix", "contributing.html#autotoc_md133", null ],
          [ "Common CI Failures", "contributing.html#autotoc_md134", null ]
        ] ],
        [ "Documentation", "contributing.html#autotoc_md135", null ],
        [ "Submitting a Pull Request", "contributing.html#autotoc_md136", null ],
        [ "Code Review and Merge", "contributing.html#autotoc_md137", null ]
      ] ]
    ] ],
    [ "Containers", "docker.html", null ],
    [ "Equations", "equations.html", [
      [ "MFC: Comprehensive Equations Reference", "equations.html#autotoc_md152", [
        [ "1. Overview", "equations.html#autotoc_md154", null ],
        [ "1b. Units, Dimensions, and Non-Dimensionalization", "equations.html#sec-units-dimensions", [
          [ "General Users: Dimensional Handling", "equations.html#sec-dimensional-handling", [
            [ "Dimensions In = Dimensions Out", "equations.html#sec-dimensions-in-out", null ],
            [ "Stored Parameter Conventions", "equations.html#sec-stored-forms", null ],
            [ "Common Material Values", "equations.html#sec-material-values", null ],
            [ "Unit Consistency", "equations.html#sec-unit-consistency", null ]
          ] ],
          [ "Bubble Users: Non-Dimensional Framework", "equations.html#sec-bubble-nondim", [
            [ "Non-Dimensional Bubble Dynamics", "equations.html#sec-nondim-bubble-dynamics", null ],
            [ "Reference Scales", "equations.html#sec-reference-scales", null ],
            [ "Non-Dimensionalization of Input Parameters", "equations.html#sec-nondim-inputs", null ],
            [ "Flow Parameters with Bubbles", "equations.html#sec-flow-params-bubbles", null ],
            [ "Two Different Viscosity Parameters", "equations.html#sec-two-viscosities", null ]
          ] ],
          [ "Worked Examples", "equations.html#sec-nondim-example", [
            [ "Example: Non-Dimensionalizing a Bubble Case", "equations.html#sec-bubble-example", null ]
          ] ]
        ] ],
        [ "2. Governing PDEs", "equations.html#autotoc_md157", [
          [ "2.1 Five-Equation Model (<span class=\"tt\">model_eqns = 2</span>)", "equations.html#autotoc_md158", null ],
          [ "2.2 Six-Equation Model (<span class=\"tt\">model_eqns = 3</span>)", "equations.html#autotoc_md159", null ],
          [ "2.3 Other Model Variants", "equations.html#autotoc_md160", null ]
        ] ],
        [ "3. Equations of State", "equations.html#autotoc_md162", [
          [ "3.1 Stiffened Gas EOS (<a class=\"el\" href=\"citelist.html#CITEREF_menikoff89\">[64]</a>; <a class=\"el\" href=\"citelist.html#CITEREF_lemetayer04\">[48]</a>; <a class=\"el\" href=\"citelist.html#CITEREF_wilfong26\">[114]</a> Sec. 2.2)", "equations.html#autotoc_md163", null ],
          [ "3.2 Ideal Gas EOS (Chemistry, <span class=\"tt\">chemistry = .true.</span>)", "equations.html#autotoc_md164", null ]
        ] ],
        [ "4. Viscous Stress Tensor (<span class=\"tt\">viscous = .true.</span>)", "equations.html#autotoc_md166", null ],
        [ "4a. Fourier Heat Conduction (<span class=\"tt\">fluid_pp(i)%k_therm</span>)", "equations.html#autotoc_md168", null ],
        [ "5. Cylindrical Coordinates (<span class=\"tt\">cyl_coord = .true.</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_wilfong26\">[114]</a> Sec. 2.3)", "equations.html#autotoc_md170", [
          [ "5.1 The radial direction and the axis in 3D", "equations.html#sec-cyl-axis", null ]
        ] ],
        [ "6. Sub-Grid Bubble Dynamics (<a class=\"el\" href=\"citelist.html#CITEREF_wilfong26\">[114]</a> Sec. 4.1)", "equations.html#autotoc_md172", [
          [ "6.1 Euler-Euler Bubbles (<span class=\"tt\">bubbles_euler = .true.</span>)", "equations.html#autotoc_md173", [
            [ "6.1.1 Method of Classes (<a class=\"el\" href=\"citelist.html#CITEREF_commander89\">[18]</a>; <a class=\"el\" href=\"citelist.html#CITEREF_ando11\">[2]</a>)", "equations.html#autotoc_md174", null ],
            [ "6.1.2 Rayleigh-Plesset (<span class=\"tt\">bubble_model = 3</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_rayleigh17\">[51]</a>; <a class=\"el\" href=\"citelist.html#CITEREF_plesset49\">[74]</a>)", "equations.html#autotoc_md175", null ],
            [ "6.1.3 Keller-Miksis (<span class=\"tt\">bubble_model = 2</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_keller80\">[44]</a>)", "equations.html#autotoc_md176", null ],
            [ "6.1.4 Gilmore (<span class=\"tt\">bubble_model = 1</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_gilmore52\">[30]</a>)", "equations.html#autotoc_md177", null ],
            [ "6.1.5 Non-Polytropic Thermal Model (<span class=\"tt\">polytropic = .false.</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_preston07\">[76]</a>)", "equations.html#autotoc_md178", null ],
            [ "6.1.6 QBMM Moment Transport (<span class=\"tt\">qbmm = .true.</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_bryngelson20\">[10]</a>)", "equations.html#autotoc_md179", null ]
          ] ],
          [ "6.2 Euler-Lagrange Bubbles (<span class=\"tt\">bubbles_lagrange = .true.</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_maeda18\">[55]</a>)", "equations.html#autotoc_md180", null ]
        ] ],
        [ "7. Fluid-Structure Interaction", "equations.html#autotoc_md182", [
          [ "7.1 Hypoelastic Model (<span class=\"tt\">hypoelasticity = .true.</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_rodriguez19\">[78]</a>; <a class=\"el\" href=\"citelist.html#CITEREF_wilfong26\">[114]</a> Sec. 4.1.6)", "equations.html#autotoc_md183", null ],
          [ "7.2 Continuum Damage (<span class=\"tt\">cont_damage = .true.</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_cao19\">[13]</a>; <a class=\"el\" href=\"citelist.html#CITEREF_spratt24\">[93]</a> Sec. 4.1.2)", "equations.html#autotoc_md184", null ]
        ] ],
        [ "8. Phase Change (<span class=\"tt\">relax = .true.</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_wilfong26\">[114]</a> Sec. 4.1.3)", "equations.html#autotoc_md185", [
          [ "8.1 pT-Relaxation (<span class=\"tt\">relax_model = 5</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_saurel08\">[82]</a>)", "equations.html#autotoc_md186", null ],
          [ "8.2 pTg-Relaxation (<span class=\"tt\">relax_model = 6</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_zein10\">[117]</a>)", "equations.html#autotoc_md187", null ]
        ] ],
        [ "9. Chemistry and Combustion (<span class=\"tt\">chemistry = .true.</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_wilfong26\">[114]</a> Sec. 4.1.7)", "equations.html#autotoc_md189", null ],
        [ "10. Surface Tension (<span class=\"tt\">surface_tension = .true.</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_schmidmayer17\">[85]</a>; <a class=\"el\" href=\"citelist.html#CITEREF_wilfong26\">[114]</a> Sec. 4.1.8)", "equations.html#autotoc_md191", null ],
        [ "11. Magnetohydrodynamics", "equations.html#autotoc_md193", [
          [ "11.1 Ideal MHD (<span class=\"tt\">mhd = .true.</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_wilfong26\">[114]</a> Sec. 4.1.9)", "equations.html#autotoc_md194", null ],
          [ "11.2 Relativistic MHD (<span class=\"tt\">relativity = .true.</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_wilfong26\">[114]</a> Sec. 4.1.10)", "equations.html#autotoc_md195", null ]
        ] ],
        [ "12. Information Geometric Regularization (<span class=\"tt\">igr = .true.</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_wilfong25a\">[113]</a>)", "equations.html#autotoc_md197", null ],
        [ "13. Body Forces (<span class=\"tt\">bf_x</span>, <span class=\"tt\">bf_y</span>, <span class=\"tt\">bf_z</span>)", "equations.html#autotoc_md199", null ],
        [ "14. Acoustic Sources (<span class=\"tt\">acoustic_source = .true.</span>)", "equations.html#autotoc_md201", null ],
        [ "15. Numerical Methods", "equations.html#autotoc_md203", [
          [ "15.1 Spatial Reconstruction", "equations.html#autotoc_md204", [
            [ "WENO (<span class=\"tt\">weno_order = 3, 5, 7</span>)", "equations.html#autotoc_md205", null ],
            [ "MUSCL (<span class=\"tt\">muscl_order = 2</span>)", "equations.html#autotoc_md206", null ],
            [ "IGR Reconstruction", "equations.html#autotoc_md207", null ]
          ] ],
          [ "15.2 Riemann Solvers", "equations.html#autotoc_md208", [
            [ "HLL (<span class=\"tt\">riemann_solver = 1</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_harten83\">[35]</a>)", "equations.html#autotoc_md209", null ],
            [ "HLLC (<span class=\"tt\">riemann_solver = 2</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_toro94\">[107]</a>)", "equations.html#autotoc_md210", null ],
            [ "Lax-Friedrichs (<span class=\"tt\">riemann_solver = 5</span>)", "equations.html#autotoc_md211", null ],
            [ "HLLD (<span class=\"tt\">riemann_solver = 4</span>, MHD or hypoelasticity)", "equations.html#autotoc_md212", null ],
            [ "Developer Notes on Non-Conservative Term Implementation", "equations.html#autotoc_md213", null ]
          ] ],
          [ "15.3 Time Integration", "equations.html#autotoc_md214", [
            [ "TVD Runge-Kutta (<span class=\"tt\">time_stepper = 1, 2, 3</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_gottlieb98\">[31]</a>)", "equations.html#autotoc_md215", null ],
            [ "Adaptive Time Stepping (<span class=\"tt\">adap_dt = .true.</span>)", "equations.html#autotoc_md216", null ],
            [ "Strang Splitting (<a class=\"el\" href=\"citelist.html#CITEREF_strang68\">[96]</a>) (for stiff bubble dynamics)", "equations.html#autotoc_md217", null ]
          ] ],
          [ "15.4 CFL Condition", "equations.html#autotoc_md218", null ],
          [ "15.5 Finite Differences (<span class=\"tt\">fd_order = 1, 2, 4</span>)", "equations.html#autotoc_md219", null ]
        ] ],
        [ "16. Boundary Conditions", "equations.html#autotoc_md221", [
          [ "16.1 Simple BCs", "equations.html#autotoc_md222", null ],
          [ "16.2 Characteristic BCs (<a class=\"el\" href=\"citelist.html#CITEREF_thompson87\">[104]</a>, <a class=\"el\" href=\"citelist.html#CITEREF_thompson90\">[105]</a>; <span class=\"tt\">bc_x%beg = -5</span> to <span class=\"tt\">-12</span>)", "equations.html#autotoc_md223", null ],
          [ "16.3 Immersed Boundary Method (<span class=\"tt\">ib = .true.</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_tseng03\">[110]</a>; <a class=\"el\" href=\"citelist.html#CITEREF_mittal05\">[65]</a>; <a class=\"el\" href=\"citelist.html#CITEREF_wilfong26\">[114]</a> Sec. 4.1.1)", "equations.html#autotoc_md224", null ]
        ] ],
        [ "17. Low Mach Number Corrections (<a class=\"el\" href=\"citelist.html#CITEREF_wilfong26\">[114]</a> Sec. 4.2.4)", "equations.html#autotoc_md226", null ],
        [ "18. Flux Limiting", "equations.html#autotoc_md228", null ]
      ] ]
    ] ],
    [ "Example Cases", "examples.html", null ],
    [ "Performance", "expectedPerformance.html", null ],
    [ "Getting Started", "getting-started.html", null ],
    [ "GPU Parallelization", "gpuParallelization.html", [
      [ "Debugging Tools and Tips for GPUs", "gpuParallelization.html#autotoc_md552", [
        [ "Macro API Documentation", "gpuParallelization.html#autotoc_md537", [
          [ "Data Type Meanings", "gpuParallelization.html#autotoc_md538", null ],
          [ "Data Flow", "gpuParallelization.html#autotoc_md539", null ],
          [ "Computation Macros", "gpuParallelization.html#autotoc_md541", null ],
          [ "Data Control Macros", "gpuParallelization.html#autotoc_md543", null ],
          [ "Synchronization Macros", "gpuParallelization.html#autotoc_md545", null ],
          [ "Miscellaneous Macros", "gpuParallelization.html#autotoc_md547", null ]
        ] ],
        [ "Writing GPU_ROUTINE Device Helpers", "gpuParallelization.html#autotoc_md549", null ],
        [ "Module boundaries and NVHPC inlining", "gpuParallelization.html#autotoc_md550", null ],
        [ "OpenMP tools", "gpuParallelization.html#autotoc_md553", null ],
        [ "Cray Compiler Tools", "gpuParallelization.html#autotoc_md554", [
          [ "Cray General Options", "gpuParallelization.html#autotoc_md555", null ],
          [ "Cray OpenACC Options", "gpuParallelization.html#autotoc_md556", null ]
        ] ],
        [ "NVHPC Compiler Options", "gpuParallelization.html#autotoc_md557", [
          [ "NVHPC General Options", "gpuParallelization.html#autotoc_md558", null ],
          [ "NVHPC OpenACC Options", "gpuParallelization.html#autotoc_md559", null ],
          [ "NVHPC OpenMP Options", "gpuParallelization.html#autotoc_md560", null ]
        ] ],
        [ "AMD flang (amdflang) Known Issues", "gpuParallelization.html#autotoc_md561", [
          [ "Whole-image device codegen instability (worked around in the build)", "gpuParallelization.html#autotoc_md562", null ],
          [ "Contended atomics and launch cost (measured on MI300A, AFAR 24.3)", "gpuParallelization.html#autotoc_md563", null ],
          [ "Target regions inside Fortran BLOCK constructs are silently dropped", "gpuParallelization.html#autotoc_md564", null ],
          [ "Device heap allocations in kernels", "gpuParallelization.html#autotoc_md565", null ]
        ] ],
        [ "Intel ifx (Intel GPUs) Notes", "gpuParallelization.html#autotoc_md566", null ],
        [ "Silent-Failure Traps", "gpuParallelization.html#silent-failure-traps", null ],
        [ "Compiler Documentation", "gpuParallelization.html#autotoc_md568", null ]
      ] ]
    ] ],
    [ "Immersed Boundaries", "ibm.html", null ],
    [ "Papers", "papers.html", null ],
    [ "Case Parameters", "parameters.html", null ],
    [ "Physics Constraints", "physics_constraints.html", [
      [ "Physics Constraints Reference", "physics_constraints.html#autotoc_md662", [
        [ "Thermodynamic Constraints", "physics_constraints.html#autotoc_md664", [
          [ "Stiffened EOS Positivity", "physics_constraints.html#autotoc_md665", null ],
          [ "Initial States Inside a State-Dependent Equation of State", "physics_constraints.html#autotoc_md666", null ],
          [ "Equation of State Selector", "physics_constraints.html#autotoc_md667", null ],
          [ "EOS Parameter Sanity (Transformed Gamma)", "physics_constraints.html#autotoc_md668", null ],
          [ "Patch Initial Condition Constraints", "physics_constraints.html#autotoc_md669", null ]
        ] ],
        [ "Mixture Constraints", "physics_constraints.html#autotoc_md671", [
          [ "Volume Fraction Sum", "physics_constraints.html#autotoc_md672", null ],
          [ "Alpha-Rho Consistency", "physics_constraints.html#autotoc_md673", null ]
        ] ],
        [ "Domain and Geometry", "physics_constraints.html#autotoc_md675", [
          [ "Domain Bounds", "physics_constraints.html#autotoc_md676", null ],
          [ "Dimensionality", "physics_constraints.html#autotoc_md677", null ],
          [ "Domain Extents Specified", "physics_constraints.html#autotoc_md678", null ],
          [ "Patch Within Domain", "physics_constraints.html#autotoc_md679", null ]
        ] ],
        [ "Velocity and Dimensional Consistency", "physics_constraints.html#autotoc_md681", [
          [ "Velocity Components in Inactive Dimensions", "physics_constraints.html#autotoc_md682", null ]
        ] ],
        [ "Model Equations", "physics_constraints.html#autotoc_md684", [
          [ "Model Equation Selection", "physics_constraints.html#autotoc_md685", null ]
        ] ],
        [ "Boundary Conditions", "physics_constraints.html#autotoc_md687", [
          [ "Inflow Ramp", "physics_constraints.html#autotoc_md688", null ],
          [ "Boundary Condition Compatibility", "physics_constraints.html#autotoc_md689", null ]
        ] ],
        [ "Bubble Physics", "physics_constraints.html#autotoc_md691", [
          [ "Euler-Euler Bubble Model", "physics_constraints.html#autotoc_md692", null ],
          [ "Bubble Simulation Constraints", "physics_constraints.html#autotoc_md693", null ],
          [ "Euler-Lagrange Bubble Model", "physics_constraints.html#autotoc_md694", null ]
        ] ],
        [ "Feature Compatibility", "physics_constraints.html#autotoc_md696", [
          [ "Magnetohydrodynamics (MHD)", "physics_constraints.html#autotoc_md697", null ],
          [ "Surface Tension", "physics_constraints.html#autotoc_md698", null ],
          [ "Hypoelasticity", "physics_constraints.html#autotoc_md699", null ],
          [ "Phase Change", "physics_constraints.html#autotoc_md700", null ],
          [ "Alternative Sound Speed", "physics_constraints.html#autotoc_md701", null ],
          [ "Iterative Generalized Riemann (IGR)", "physics_constraints.html#autotoc_md702", null ],
          [ "Non-Newtonian (Herschel-Bulkley) Viscosity", "physics_constraints.html#autotoc_md703", null ],
          [ "Mean Pressure Gradient Forcing", "physics_constraints.html#autotoc_md704", null ],
          [ "Mean Gas Temperature Source", "physics_constraints.html#autotoc_md705", null ],
          [ "Synthetic Turbulence Forcing", "physics_constraints.html#autotoc_md706", null ]
        ] ],
        [ "Numerical Schemes", "physics_constraints.html#autotoc_md708", [
          [ "WENO Reconstruction", "physics_constraints.html#autotoc_md709", null ],
          [ "Volume-Fraction Clipping (mpp_lim)", "physics_constraints.html#autotoc_md710", null ],
          [ "MUSCL Reconstruction", "physics_constraints.html#autotoc_md711", null ],
          [ "Time Stepping", "physics_constraints.html#autotoc_md712", null ],
          [ "Viscosity", "physics_constraints.html#autotoc_md713", null ],
          [ "Fourier Heat Conduction", "physics_constraints.html#autotoc_md714", null ]
        ] ],
        [ "Acoustic Sources", "physics_constraints.html#autotoc_md716", [
          [ "Acoustic Sources", "physics_constraints.html#autotoc_md717", null ]
        ] ],
        [ "Post-Processing", "physics_constraints.html#autotoc_md719", [
          [ "Vorticity Output", "physics_constraints.html#autotoc_md720", null ],
          [ "FFT Output", "physics_constraints.html#autotoc_md721", null ]
        ] ],
        [ "Adaptive Mesh Refinement", "physics_constraints.html#autotoc_md723", [
          [ "Adaptive Mesh Refinement (AMR)", "physics_constraints.html#autotoc_md724", null ],
          [ "AMR in 2D Axisymmetric Coordinates", "physics_constraints.html#autotoc_md725", null ]
        ] ],
        [ "Combustion", "physics_constraints.html#autotoc_md727", [
          [ "Condensed-Phase Reactive Burn", "physics_constraints.html#autotoc_md728", null ]
        ] ],
        [ "IC Extrusion", "physics_constraints.html#autotoc_md730", [
          [ "IC Extrusion File Parameters", "physics_constraints.html#autotoc_md731", null ]
        ] ],
        [ "Particle Physics", "physics_constraints.html#autotoc_md733", [
          [ "Euler-Lagrange Particle Model", "physics_constraints.html#autotoc_md734", null ]
        ] ]
      ] ]
    ] ],
    [ "Running", "running.html", null ],
    [ "Testing", "testing.html", null ],
    [ "Thermochemistry Implementation", "thermochemistry.html", [
      [ "Mechanism generation", "thermochemistry.html#autotoc_md767", null ],
      [ "Surface chemistry", "thermochemistry.html#autotoc_md768", null ],
      [ "Mixing-layer initial conditions", "thermochemistry.html#autotoc_md769", null ],
      [ "Validation", "thermochemistry.html#autotoc_md770", null ]
    ] ],
    [ "Troubleshooting Guide", "troubleshooting.html", null ],
    [ "Validation", "validation.html", "validation" ],
    [ "Flow Visualization", "visualization.html", null ],
    [ "Bibliography", "citelist.html", null ]
  ] ]
];

var NAVTREEINDEX =
[
"amr.html",
"thermochemistry.html#autotoc_md767"
];

var SYNCONMSG = 'click to disable panel synchronization';
var SYNCOFFMSG = 'click to enable panel synchronization';
var LISTOFALLMEMBERS = 'List of all members';