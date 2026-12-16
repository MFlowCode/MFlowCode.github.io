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
      [ "Contributing to MFC", "contributing.html#autotoc_md98", [
        [ "Getting Set Up", "contributing.html#autotoc_md99", null ],
        [ "Architecture Overview", "contributing.html#autotoc_md100", [
          [ "Three-Phase Pipeline", "contributing.html#autotoc_md101", null ],
          [ "Directory Layout", "contributing.html#autotoc_md102", null ],
          [ "Simulation Data Flow", "contributing.html#autotoc_md103", null ],
          [ "Build Toolchain", "contributing.html#autotoc_md104", null ],
          [ "How the Build Fits Together", "contributing.html#autotoc_md105", null ]
        ] ],
        [ "Development Workflow", "contributing.html#autotoc_md106", [
          [ "Commit Messages", "contributing.html#autotoc_md107", null ]
        ] ],
        [ "Coding Standards", "contributing.html#autotoc_md108", [
          [ "Hard Rules", "contributing.html#autotoc_md109", null ],
          [ "Soft Guidelines", "contributing.html#autotoc_md110", null ]
        ] ],
        [ "Common Pitfalls", "contributing.html#autotoc_md111", [
          [ "Array Bounds and Indexing", "contributing.html#autotoc_md112", null ],
          [ "Precision and Type Safety", "contributing.html#autotoc_md113", null ],
          [ "Memory and Allocation", "contributing.html#autotoc_md114", null ],
          [ "MPI Correctness", "contributing.html#autotoc_md115", null ],
          [ "Physics and Model Consistency", "contributing.html#autotoc_md116", null ],
          [ "Python Toolchain", "contributing.html#autotoc_md117", null ],
          [ "Parameter Plumbing", "contributing.html#autotoc_md118", null ],
          [ "Compiler Portability", "contributing.html#autotoc_md119", null ],
          [ "Architecture Notes", "contributing.html#autotoc_md120", null ]
        ] ],
        [ "Fypp and GPU", "contributing.html#autotoc_md121", null ],
        [ "How-To Guides", "contributing.html#autotoc_md122", [
          [ "How to Add a New Simulation Parameter", "contributing.html#autotoc_md123", null ],
          [ "How to Write a GPU Parallel Loop", "contributing.html#autotoc_md124", null ],
          [ "How to Allocate and Manage GPU Arrays", "contributing.html#autotoc_md125", null ],
          [ "How to Add an Equation of State", "contributing.html#autotoc_md126", null ],
          [ "How to Add a Test Case", "contributing.html#autotoc_md127", null ],
          [ "How to Add a Validation Family", "contributing.html#how-to-add-a-validation-family", null ],
          [ "How to Create a New Fortran Module", "contributing.html#autotoc_md128", null ],
          [ "Working with the Precision System", "contributing.html#autotoc_md129", null ],
          [ "How to Extend MPI Halo Exchange", "contributing.html#autotoc_md130", null ],
          [ "How to Add a Post-Processing Output Variable", "contributing.html#autotoc_md131", null ],
          [ "Modifying <span class=\"tt\">src/common/</span>", "contributing.html#autotoc_md132", null ],
          [ "Debugging", "contributing.html#autotoc_md133", null ],
          [ "How to Document Physics Constraints", "contributing.html#how-to-document-physics-constraints", null ]
        ] ],
        [ "Testing", "contributing.html#autotoc_md134", null ],
        [ "CI Pipeline", "contributing.html#autotoc_md135", [
          [ "Lint Gate (runs first, blocks the build and test jobs)", "contributing.html#autotoc_md136", null ],
          [ "Build and Test Matrix", "contributing.html#autotoc_md137", null ],
          [ "Common CI Failures", "contributing.html#autotoc_md138", null ]
        ] ],
        [ "Documentation", "contributing.html#autotoc_md139", null ],
        [ "Submitting a Pull Request", "contributing.html#autotoc_md140", null ],
        [ "Code Review and Merge", "contributing.html#autotoc_md141", null ]
      ] ]
    ] ],
    [ "Containers", "docker.html", null ],
    [ "Equations", "equations.html", [
      [ "MFC: Comprehensive Equations Reference", "equations.html#autotoc_md156", [
        [ "1. Overview", "equations.html#autotoc_md158", null ],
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
        [ "2. Governing PDEs", "equations.html#autotoc_md161", [
          [ "2.1 Five-Equation Model (<span class=\"tt\">model_eqns = 2</span>)", "equations.html#autotoc_md162", null ],
          [ "2.2 Six-Equation Model (<span class=\"tt\">model_eqns = 3</span>)", "equations.html#autotoc_md163", null ],
          [ "2.3 Other Model Variants", "equations.html#autotoc_md164", null ]
        ] ],
        [ "3. Equations of State", "equations.html#autotoc_md166", [
          [ "3.1 Stiffened Gas EOS (<a class=\"el\" href=\"citelist.html#CITEREF_menikoff89\">[69]</a>; <a class=\"el\" href=\"citelist.html#CITEREF_lemetayer04\">[53]</a>; <a class=\"el\" href=\"citelist.html#CITEREF_wilfong26\">[122]</a> Sec. 2.2)", "equations.html#autotoc_md167", null ],
          [ "3.2 Ideal Gas EOS (Chemistry, <span class=\"tt\">chemistry = .true.</span>)", "equations.html#autotoc_md168", null ]
        ] ],
        [ "4. Viscous Stress Tensor (<span class=\"tt\">viscous = .true.</span>)", "equations.html#autotoc_md170", null ],
        [ "4a. Fourier Heat Conduction (<span class=\"tt\">fluid_pp(i)%k_therm</span>)", "equations.html#autotoc_md172", null ],
        [ "5. Cylindrical Coordinates (<span class=\"tt\">cyl_coord = .true.</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_wilfong26\">[122]</a> Sec. 2.3)", "equations.html#autotoc_md174", [
          [ "5.1 The radial direction and the axis in 3D", "equations.html#sec-cyl-axis", null ]
        ] ],
        [ "6. Sub-Grid Bubble Dynamics (<a class=\"el\" href=\"citelist.html#CITEREF_wilfong26\">[122]</a> Sec. 4.1)", "equations.html#autotoc_md176", [
          [ "6.1 Euler-Euler Bubbles (<span class=\"tt\">bubbles_euler = .true.</span>)", "equations.html#autotoc_md177", [
            [ "6.1.1 Method of Classes (<a class=\"el\" href=\"citelist.html#CITEREF_commander89\">[18]</a>; <a class=\"el\" href=\"citelist.html#CITEREF_ando11\">[2]</a>)", "equations.html#autotoc_md178", null ],
            [ "6.1.2 Rayleigh-Plesset (<span class=\"tt\">bubble_model = 3</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_rayleigh17\">[56]</a>; <a class=\"el\" href=\"citelist.html#CITEREF_plesset49\">[80]</a>)", "equations.html#autotoc_md179", null ],
            [ "6.1.3 Keller-Miksis (<span class=\"tt\">bubble_model = 2</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_keller80\">[48]</a>)", "equations.html#autotoc_md180", null ],
            [ "6.1.4 Gilmore (<span class=\"tt\">bubble_model = 1</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_gilmore52\">[33]</a>)", "equations.html#autotoc_md181", null ],
            [ "6.1.5 Non-Polytropic Thermal Model (<span class=\"tt\">polytropic = .false.</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_preston07\">[83]</a>)", "equations.html#autotoc_md182", null ],
            [ "6.1.6 QBMM Moment Transport (<span class=\"tt\">qbmm = .true.</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_bryngelson20\">[10]</a>)", "equations.html#autotoc_md183", null ]
          ] ],
          [ "6.2 Euler-Lagrange Bubbles (<span class=\"tt\">bubbles_lagrange = .true.</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_maeda18\">[60]</a>)", "equations.html#autotoc_md184", null ]
        ] ],
        [ "7. Fluid-Structure Interaction", "equations.html#autotoc_md186", [
          [ "7.1 Hypoelastic Model (<span class=\"tt\">hypoelasticity = .true.</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_rodriguez19\">[85]</a>; <a class=\"el\" href=\"citelist.html#CITEREF_wilfong26\">[122]</a> Sec. 4.1.6)", "equations.html#autotoc_md187", null ],
          [ "7.2 Continuum Damage (<span class=\"tt\">cont_damage = .true.</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_cao19\">[13]</a>; <a class=\"el\" href=\"citelist.html#CITEREF_spratt24\">[100]</a> Sec. 4.1.2)", "equations.html#autotoc_md188", null ]
        ] ],
        [ "8. Phase Change (<span class=\"tt\">relax = .true.</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_wilfong26\">[122]</a> Sec. 4.1.3)", "equations.html#autotoc_md189", [
          [ "8.1 pT-Relaxation (<span class=\"tt\">relax_model = 5</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_saurel08\">[89]</a>)", "equations.html#autotoc_md190", null ],
          [ "8.2 pTg-Relaxation (<span class=\"tt\">relax_model = 6</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_zein10\">[125]</a>)", "equations.html#autotoc_md191", null ]
        ] ],
        [ "9. Chemistry and Combustion (<span class=\"tt\">chemistry = .true.</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_wilfong26\">[122]</a> Sec. 4.1.7)", "equations.html#autotoc_md193", null ],
        [ "10. Surface Tension (<span class=\"tt\">surface_tension = .true.</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_schmidmayer17\">[92]</a>; <a class=\"el\" href=\"citelist.html#CITEREF_wilfong26\">[122]</a> Sec. 4.1.8)", "equations.html#autotoc_md195", null ],
        [ "11. Magnetohydrodynamics", "equations.html#autotoc_md197", [
          [ "11.1 Ideal MHD (<span class=\"tt\">mhd = .true.</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_wilfong26\">[122]</a> Sec. 4.1.9)", "equations.html#autotoc_md198", null ],
          [ "11.2 Relativistic MHD (<span class=\"tt\">relativity = .true.</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_wilfong26\">[122]</a> Sec. 4.1.10)", "equations.html#autotoc_md199", null ]
        ] ],
        [ "12. Information Geometric Regularization (<span class=\"tt\">igr = .true.</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_wilfong25a\">[121]</a>)", "equations.html#autotoc_md201", null ],
        [ "13. Body Forces (<span class=\"tt\">bf_x</span>, <span class=\"tt\">bf_y</span>, <span class=\"tt\">bf_z</span>)", "equations.html#autotoc_md203", null ],
        [ "14. Acoustic Sources (<span class=\"tt\">acoustic_source = .true.</span>)", "equations.html#autotoc_md205", null ],
        [ "15. Numerical Methods", "equations.html#autotoc_md207", [
          [ "15.1 Spatial Reconstruction", "equations.html#autotoc_md208", [
            [ "WENO (<span class=\"tt\">weno_order = 3, 5, 7</span>)", "equations.html#autotoc_md209", null ],
            [ "MUSCL (<span class=\"tt\">muscl_order = 2</span>)", "equations.html#autotoc_md210", null ],
            [ "IGR Reconstruction", "equations.html#autotoc_md211", null ]
          ] ],
          [ "15.2 Riemann Solvers", "equations.html#autotoc_md212", [
            [ "HLL (<span class=\"tt\">riemann_solver = 1</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_harten83\">[38]</a>)", "equations.html#autotoc_md213", null ],
            [ "HLLC (<span class=\"tt\">riemann_solver = 2</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_toro94\">[114]</a>)", "equations.html#autotoc_md214", null ],
            [ "Lax-Friedrichs (<span class=\"tt\">riemann_solver = 5</span>)", "equations.html#autotoc_md215", null ],
            [ "HLLD (<span class=\"tt\">riemann_solver = 4</span>, MHD or hypoelasticity)", "equations.html#autotoc_md216", null ],
            [ "Developer Notes on Non-Conservative Term Implementation", "equations.html#autotoc_md217", null ]
          ] ],
          [ "15.3 Time Integration", "equations.html#autotoc_md218", [
            [ "TVD Runge-Kutta (<span class=\"tt\">time_stepper = 1, 2, 3</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_gottlieb98\">[34]</a>)", "equations.html#autotoc_md219", null ],
            [ "Adaptive Time Stepping (<span class=\"tt\">adap_dt = .true.</span>)", "equations.html#autotoc_md220", null ],
            [ "Strang Splitting (<a class=\"el\" href=\"citelist.html#CITEREF_strang68\">[103]</a>) (for stiff bubble dynamics)", "equations.html#autotoc_md221", null ]
          ] ],
          [ "15.4 CFL Condition", "equations.html#autotoc_md222", null ],
          [ "15.5 Finite Differences (<span class=\"tt\">fd_order = 1, 2, 4</span>)", "equations.html#autotoc_md223", null ],
          [ "15.6 All-Mach Pressure Projection (<span class=\"tt\">proj_method = .true.</span>)", "equations.html#autotoc_md224", null ]
        ] ],
        [ "16. Boundary Conditions", "equations.html#autotoc_md226", [
          [ "16.1 Simple BCs", "equations.html#autotoc_md227", null ],
          [ "16.2 Characteristic BCs (<a class=\"el\" href=\"citelist.html#CITEREF_thompson87\">[111]</a>, <a class=\"el\" href=\"citelist.html#CITEREF_thompson90\">[112]</a>; <span class=\"tt\">bc_x%beg = -5</span> to <span class=\"tt\">-12</span>)", "equations.html#autotoc_md228", null ],
          [ "16.3 Immersed Boundary Method (<span class=\"tt\">ib = .true.</span>) (<a class=\"el\" href=\"citelist.html#CITEREF_tseng03\">[117]</a>; <a class=\"el\" href=\"citelist.html#CITEREF_mittal05\">[70]</a>; <a class=\"el\" href=\"citelist.html#CITEREF_wilfong26\">[122]</a> Sec. 4.1.1)", "equations.html#autotoc_md229", null ]
        ] ],
        [ "17. Low Mach Number Corrections (<a class=\"el\" href=\"citelist.html#CITEREF_wilfong26\">[122]</a> Sec. 4.2.4)", "equations.html#autotoc_md231", null ],
        [ "18. Flux Limiting", "equations.html#autotoc_md233", null ]
      ] ]
    ] ],
    [ "Example Cases", "examples.html", null ],
    [ "Performance", "expectedPerformance.html", null ],
    [ "Getting Started", "getting-started.html", null ],
    [ "GPU Parallelization", "gpuParallelization.html", [
      [ "Debugging Tools and Tips for GPUs", "gpuParallelization.html#autotoc_md567", [
        [ "Macro API Documentation", "gpuParallelization.html#autotoc_md552", [
          [ "Data Type Meanings", "gpuParallelization.html#autotoc_md553", null ],
          [ "Data Flow", "gpuParallelization.html#autotoc_md554", null ],
          [ "Computation Macros", "gpuParallelization.html#autotoc_md556", null ],
          [ "Data Control Macros", "gpuParallelization.html#autotoc_md558", null ],
          [ "Synchronization Macros", "gpuParallelization.html#autotoc_md560", null ],
          [ "Miscellaneous Macros", "gpuParallelization.html#autotoc_md562", null ]
        ] ],
        [ "Writing GPU_ROUTINE Device Helpers", "gpuParallelization.html#autotoc_md564", null ],
        [ "Module boundaries and NVHPC inlining", "gpuParallelization.html#autotoc_md565", null ],
        [ "OpenMP tools", "gpuParallelization.html#autotoc_md568", null ],
        [ "Cray Compiler Tools", "gpuParallelization.html#autotoc_md569", [
          [ "Cray General Options", "gpuParallelization.html#autotoc_md570", null ],
          [ "Cray OpenACC Options", "gpuParallelization.html#autotoc_md571", null ]
        ] ],
        [ "NVHPC Compiler Options", "gpuParallelization.html#autotoc_md572", [
          [ "NVHPC General Options", "gpuParallelization.html#autotoc_md573", null ],
          [ "NVHPC OpenACC Options", "gpuParallelization.html#autotoc_md574", null ],
          [ "NVHPC OpenMP Options", "gpuParallelization.html#autotoc_md575", null ]
        ] ],
        [ "AMD flang (amdflang) Known Issues", "gpuParallelization.html#autotoc_md576", [
          [ "Whole-image device codegen instability (worked around in the build)", "gpuParallelization.html#autotoc_md577", null ],
          [ "Contended atomics and launch cost (measured on MI300A, AFAR 24.3)", "gpuParallelization.html#autotoc_md578", null ],
          [ "Target regions inside Fortran BLOCK constructs are silently dropped", "gpuParallelization.html#autotoc_md579", null ],
          [ "Device heap allocations in kernels", "gpuParallelization.html#autotoc_md580", null ]
        ] ],
        [ "Intel ifx (Intel GPUs) Notes", "gpuParallelization.html#autotoc_md581", null ],
        [ "Silent-Failure Traps", "gpuParallelization.html#silent-failure-traps", null ],
        [ "Compiler Documentation", "gpuParallelization.html#autotoc_md583", null ]
      ] ]
    ] ],
    [ "Immersed Boundaries", "ibm.html", null ],
    [ "Papers", "papers.html", null ],
    [ "Case Parameters", "parameters.html", null ],
    [ "Physics Constraints", "physics_constraints.html", [
      [ "Physics Constraints Reference", "physics_constraints.html#autotoc_md677", [
        [ "Thermodynamic Constraints", "physics_constraints.html#autotoc_md679", [
          [ "Stiffened EOS Positivity", "physics_constraints.html#autotoc_md680", null ],
          [ "Initial States Inside a State-Dependent Equation of State", "physics_constraints.html#autotoc_md681", null ],
          [ "Equation of State Selector", "physics_constraints.html#autotoc_md682", null ],
          [ "EOS Parameter Sanity (Transformed Gamma)", "physics_constraints.html#autotoc_md683", null ],
          [ "Patch Initial Condition Constraints", "physics_constraints.html#autotoc_md684", null ]
        ] ],
        [ "Mixture Constraints", "physics_constraints.html#autotoc_md686", [
          [ "Volume Fraction Sum", "physics_constraints.html#autotoc_md687", null ],
          [ "Alpha-Rho Consistency", "physics_constraints.html#autotoc_md688", null ]
        ] ],
        [ "Domain and Geometry", "physics_constraints.html#autotoc_md690", [
          [ "Domain Bounds", "physics_constraints.html#autotoc_md691", null ],
          [ "Dimensionality", "physics_constraints.html#autotoc_md692", null ],
          [ "Domain Extents Specified", "physics_constraints.html#autotoc_md693", null ],
          [ "Patch Within Domain", "physics_constraints.html#autotoc_md694", null ]
        ] ],
        [ "Velocity and Dimensional Consistency", "physics_constraints.html#autotoc_md696", [
          [ "Velocity Components in Inactive Dimensions", "physics_constraints.html#autotoc_md697", null ]
        ] ],
        [ "Model Equations", "physics_constraints.html#autotoc_md699", [
          [ "Model Equation Selection", "physics_constraints.html#autotoc_md700", null ]
        ] ],
        [ "Boundary Conditions", "physics_constraints.html#autotoc_md702", [
          [ "Inflow Ramp", "physics_constraints.html#autotoc_md703", null ],
          [ "Boundary Condition Compatibility", "physics_constraints.html#autotoc_md704", null ]
        ] ],
        [ "Bubble Physics", "physics_constraints.html#autotoc_md706", [
          [ "Euler-Euler Bubble Model", "physics_constraints.html#autotoc_md707", null ],
          [ "Bubble Simulation Constraints", "physics_constraints.html#autotoc_md708", null ],
          [ "Euler-Lagrange Bubble Model", "physics_constraints.html#autotoc_md709", null ]
        ] ],
        [ "Feature Compatibility", "physics_constraints.html#autotoc_md711", [
          [ "Magnetohydrodynamics (MHD)", "physics_constraints.html#autotoc_md712", null ],
          [ "Surface Tension", "physics_constraints.html#autotoc_md713", null ],
          [ "Hypoelasticity", "physics_constraints.html#autotoc_md714", null ],
          [ "Phase Change", "physics_constraints.html#autotoc_md715", null ],
          [ "Alternative Sound Speed", "physics_constraints.html#autotoc_md716", null ],
          [ "Iterative Generalized Riemann (IGR)", "physics_constraints.html#autotoc_md717", null ],
          [ "All-Mach Pressure Projection", "physics_constraints.html#autotoc_md718", null ],
          [ "Non-Newtonian (Herschel-Bulkley) Viscosity", "physics_constraints.html#autotoc_md719", null ],
          [ "Mean Pressure Gradient Forcing", "physics_constraints.html#autotoc_md720", null ],
          [ "Mean Gas Temperature Source", "physics_constraints.html#autotoc_md721", null ],
          [ "Synthetic Turbulence Forcing", "physics_constraints.html#autotoc_md722", null ]
        ] ],
        [ "Numerical Schemes", "physics_constraints.html#autotoc_md724", [
          [ "WENO Reconstruction", "physics_constraints.html#autotoc_md725", null ],
          [ "Volume-Fraction Clipping (mpp_lim)", "physics_constraints.html#autotoc_md726", null ],
          [ "MUSCL Reconstruction", "physics_constraints.html#autotoc_md727", null ],
          [ "Time Stepping", "physics_constraints.html#autotoc_md728", null ],
          [ "Viscosity", "physics_constraints.html#autotoc_md729", null ],
          [ "Fourier Heat Conduction", "physics_constraints.html#autotoc_md730", null ]
        ] ],
        [ "Acoustic Sources", "physics_constraints.html#autotoc_md732", [
          [ "Acoustic Sources", "physics_constraints.html#autotoc_md733", null ]
        ] ],
        [ "Post-Processing", "physics_constraints.html#autotoc_md735", [
          [ "Vorticity Output", "physics_constraints.html#autotoc_md736", null ],
          [ "FFT Output", "physics_constraints.html#autotoc_md737", null ]
        ] ],
        [ "Adaptive Mesh Refinement", "physics_constraints.html#autotoc_md739", [
          [ "Adaptive Mesh Refinement (AMR)", "physics_constraints.html#autotoc_md740", null ],
          [ "AMR in 2D Axisymmetric Coordinates", "physics_constraints.html#autotoc_md741", null ]
        ] ],
        [ "Combustion", "physics_constraints.html#autotoc_md743", [
          [ "Condensed-Phase Reactive Burn", "physics_constraints.html#autotoc_md744", null ]
        ] ],
        [ "IC Extrusion", "physics_constraints.html#autotoc_md746", [
          [ "IC Extrusion File Parameters", "physics_constraints.html#autotoc_md747", null ]
        ] ],
        [ "Particle Physics", "physics_constraints.html#autotoc_md749", [
          [ "Euler-Lagrange Particle Model", "physics_constraints.html#autotoc_md750", null ]
        ] ]
      ] ]
    ] ],
    [ "Running", "running.html", null ],
    [ "Testing", "testing.html", null ],
    [ "Thermochemistry Implementation", "thermochemistry.html", [
      [ "Mechanism generation", "thermochemistry.html#autotoc_md783", null ],
      [ "Surface chemistry", "thermochemistry.html#autotoc_md784", null ],
      [ "Mixing-layer initial conditions", "thermochemistry.html#autotoc_md785", null ],
      [ "Validation", "thermochemistry.html#autotoc_md786", null ]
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
"testing.html",
"validation_sphere_drag_nu.html"
];

var SYNCONMSG = 'click to disable panel synchronization';
var SYNCOFFMSG = 'click to enable panel synchronization';
var LISTOFALLMEMBERS = 'List of all members';