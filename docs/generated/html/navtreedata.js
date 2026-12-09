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
  [ "Physics Simulator", "index.html", [
    [ "1. Overview", "index.html#autotoc_md674", null ],
    [ "2. Features", "index.html#autotoc_md675", null ],
    [ "3. Software Architecture", "index.html#autotoc_md676", null ],
    [ "4. Development Environment", "index.html#autotoc_md677", null ],
    [ "5. Installation", "index.html#autotoc_md678", [
      [ "5.1 Clone the Repository", "index.html#autotoc_md679", null ],
      [ "5.2 Docker Development Environment", "index.html#autotoc_md680", null ],
      [ "5.3 Verify Dependencies", "index.html#autotoc_md681", null ]
    ] ],
    [ "6. Build the Application", "index.html#autotoc_md682", null ],
    [ "7. Usage", "index.html#autotoc_md683", [
      [ "7.1 Calculate Acceleration", "index.html#autotoc_md684", null ],
      [ "7.2 Calculate Aerodynamic Drag", "index.html#autotoc_md685", null ],
      [ "7.3 Simulate Landing", "index.html#autotoc_md686", null ],
      [ "7.4 Calculate Motion Step", "index.html#autotoc_md687", null ],
      [ "7.5 Numerical Integration", "index.html#autotoc_md688", null ],
      [ "7.6 Display Help", "index.html#autotoc_md689", null ]
    ] ],
    [ "8. Input Constraints", "index.html#autotoc_md690", null ],
    [ "9. Error Handling", "index.html#autotoc_md691", null ],
    [ "10. Software Installation Packages", "index.html#autotoc_md692", null ],
    [ "11. Testing", "index.html#autotoc_md693", null ],
    [ "12. Functional Use Cases", "index.html#autotoc_md694", null ],
    [ "13. Generated Documentation", "index.html#autotoc_md695", null ],
    [ "14. Continuous Integration and Delivery", "index.html#autotoc_md696", null ],
    [ "15. Limitations", "index.html#autotoc_md697", null ],
    [ "16. AI Assistance", "index.html#autotoc_md698", null ],
    [ "Robust Boundary Value Testing", "md_testing_2black__box_2boundary__value.html", [
      [ "1. Introduction", "md_testing_2black__box_2boundary__value.html#autotoc_md1", null ],
      [ "2. Function Under Test", "md_testing_2black__box_2boundary__value.html#autotoc_md2", [
        [ "Source Code", "md_testing_2black__box_2boundary__value.html#autotoc_md3", null ],
        [ "Mathematical Specification", "md_testing_2black__box_2boundary__value.html#autotoc_md4", null ]
      ] ],
      [ "3. Assumptions and Constraints", "md_testing_2black__box_2boundary__value.html#autotoc_md5", null ],
      [ "4. Input Domains", "md_testing_2black__box_2boundary__value.html#autotoc_md6", null ],
      [ "5. Boundary Value Representation", "md_testing_2black__box_2boundary__value.html#autotoc_md7", [
        [ "5.1 Mass", "md_testing_2black__box_2boundary__value.html#autotoc_md8", null ],
        [ "5.2 External Force", "md_testing_2black__box_2boundary__value.html#autotoc_md9", null ],
        [ "5.3 Signed Drag Force", "md_testing_2black__box_2boundary__value.html#autotoc_md10", null ]
      ] ],
      [ "6. Boundary Value Selection", "md_testing_2black__box_2boundary__value.html#autotoc_md11", [
        [ "Boundary Classification", "md_testing_2black__box_2boundary__value.html#autotoc_md12", null ]
      ] ],
      [ "7. Method Selection", "md_testing_2black__box_2boundary__value.html#autotoc_md13", null ],
      [ "8. Test Case Derivation", "md_testing_2black__box_2boundary__value.html#autotoc_md14", [
        [ "Test Case Distribution", "md_testing_2black__box_2boundary__value.html#autotoc_md15", null ]
      ] ],
      [ "9. Test Cases", "md_testing_2black__box_2boundary__value.html#autotoc_md16", null ],
      [ "10. Test Oracle", "md_testing_2black__box_2boundary__value.html#autotoc_md17", [
        [ "Example 1: Nominal Input (B01)", "md_testing_2black__box_2boundary__value.html#autotoc_md18", null ],
        [ "Example 2: Minimum Mass (B03)", "md_testing_2black__box_2boundary__value.html#autotoc_md19", null ],
        [ "Example 3: Minimum Force (B09)", "md_testing_2black__box_2boundary__value.html#autotoc_md20", null ],
        [ "Example 4: Minimum Drag (B15)", "md_testing_2black__box_2boundary__value.html#autotoc_md21", null ],
        [ "Example 5: Invalid Mass (B02)", "md_testing_2black__box_2boundary__value.html#autotoc_md22", null ],
        [ "Numerical Precision", "md_testing_2black__box_2boundary__value.html#autotoc_md23", null ]
      ] ],
      [ "11. Test Implementation", "md_testing_2black__box_2boundary__value.html#autotoc_md24", [
        [ "Implementation Files", "md_testing_2black__box_2boundary__value.html#autotoc_md25", null ]
      ] ],
      [ "12. Test Execution", "md_testing_2black__box_2boundary__value.html#autotoc_md26", null ],
      [ "13. Test Results", "md_testing_2black__box_2boundary__value.html#autotoc_md27", null ],
      [ "14. Coverage and Limitations", "md_testing_2black__box_2boundary__value.html#autotoc_md28", null ],
      [ "15. Reference", "md_testing_2black__box_2boundary__value.html#autotoc_md29", null ]
    ] ],
    [ "Decision Table-Based Testing", "md_testing_2black__box_2decision__table.html", [
      [ "1. Introduction", "md_testing_2black__box_2decision__table.html#autotoc_md31", null ],
      [ "2. Function Under Test", "md_testing_2black__box_2decision__table.html#autotoc_md32", [
        [ "Source Code", "md_testing_2black__box_2decision__table.html#autotoc_md33", null ],
        [ "Mathematical Specification", "md_testing_2black__box_2decision__table.html#autotoc_md34", null ]
      ] ],
      [ "3. Assumptions and Constraints", "md_testing_2black__box_2decision__table.html#autotoc_md35", null ],
      [ "4. Decision Table Testing Approaches", "md_testing_2black__box_2decision__table.html#autotoc_md36", [
        [ "4.1 Limited-Entry Decision Table", "md_testing_2black__box_2decision__table.html#autotoc_md37", null ],
        [ "4.2 Reduced Limited-Entry Decision Table", "md_testing_2black__box_2decision__table.html#autotoc_md38", null ],
        [ "4.3 Extended-Entry Decision Table", "md_testing_2black__box_2decision__table.html#autotoc_md39", null ],
        [ "4.4 Reduced Extended-Entry Decision Table", "md_testing_2black__box_2decision__table.html#autotoc_md40", null ],
        [ "4.5 Method Selection", "md_testing_2black__box_2decision__table.html#autotoc_md41", null ]
      ] ],
      [ "5. Condition Definitions", "md_testing_2black__box_2decision__table.html#autotoc_md42", null ],
      [ "6. Action Definitions", "md_testing_2black__box_2decision__table.html#autotoc_md43", null ],
      [ "7. Decision Logic", "md_testing_2black__box_2decision__table.html#autotoc_md44", null ],
      [ "8. Boolean Specification", "md_testing_2black__box_2decision__table.html#autotoc_md45", null ],
      [ "9. Complete Limited-Entry Decision Table", "md_testing_2black__box_2decision__table.html#autotoc_md46", null ],
      [ "10. Rule Reduction", "md_testing_2black__box_2decision__table.html#autotoc_md47", [
        [ "10.1 Invalid Mass", "md_testing_2black__box_2decision__table.html#autotoc_md48", null ],
        [ "10.2 Invalid External Force", "md_testing_2black__box_2decision__table.html#autotoc_md49", null ],
        [ "10.3 Invalid Signed Drag", "md_testing_2black__box_2decision__table.html#autotoc_md50", null ],
        [ "10.4 All Valid Inputs", "md_testing_2black__box_2decision__table.html#autotoc_md51", null ]
      ] ],
      [ "11. Reduced Limited-Entry Decision Table", "md_testing_2black__box_2decision__table.html#autotoc_md52", [
        [ "11.1 Complete-to-Reduced Rule Mapping", "md_testing_2black__box_2decision__table.html#autotoc_md53", null ],
        [ "11.2 Rule Reduction Percentage", "md_testing_2black__box_2decision__table.html#autotoc_md54", null ],
        [ "11.3 Meaning of Don't-Care Entries", "md_testing_2black__box_2decision__table.html#autotoc_md55", null ]
      ] ],
      [ "12. Test Case Derivation", "md_testing_2black__box_2decision__table.html#autotoc_md56", null ],
      [ "13. Complete Implemented Test Cases", "md_testing_2black__box_2decision__table.html#autotoc_md57", [
        [ "Test Case Justification", "md_testing_2black__box_2decision__table.html#autotoc_md58", null ]
      ] ],
      [ "14. Test Oracle", "md_testing_2black__box_2decision__table.html#autotoc_md59", [
        [ "14.1 Valid Input Combination: D01", "md_testing_2black__box_2decision__table.html#autotoc_md60", null ],
        [ "14.2 Invalid Mass: D02", "md_testing_2black__box_2decision__table.html#autotoc_md61", null ],
        [ "14.3 Invalid Force: D03", "md_testing_2black__box_2decision__table.html#autotoc_md62", null ],
        [ "14.4 Invalid Drag: D04", "md_testing_2black__box_2decision__table.html#autotoc_md63", null ],
        [ "14.5 Numerical Precision", "md_testing_2black__box_2decision__table.html#autotoc_md64", null ]
      ] ],
      [ "15. Test Implementation", "md_testing_2black__box_2decision__table.html#autotoc_md65", [
        [ "Implementation Files", "md_testing_2black__box_2decision__table.html#autotoc_md66", null ]
      ] ],
      [ "16. Test Execution", "md_testing_2black__box_2decision__table.html#autotoc_md67", null ],
      [ "17. Test Results", "md_testing_2black__box_2decision__table.html#autotoc_md68", null ],
      [ "18. Coverage and Limitations", "md_testing_2black__box_2decision__table.html#autotoc_md69", null ],
      [ "19. Reference", "md_testing_2black__box_2decision__table.html#autotoc_md70", null ]
    ] ],
    [ "Strong Robust Equivalence Class Testing", "md_testing_2black__box_2equivalence__class.html", [
      [ "1. Introduction", "md_testing_2black__box_2equivalence__class.html#autotoc_md72", null ],
      [ "2. Function Under Test", "md_testing_2black__box_2equivalence__class.html#autotoc_md73", [
        [ "Source Code", "md_testing_2black__box_2equivalence__class.html#autotoc_md74", null ],
        [ "Mathematical Specification", "md_testing_2black__box_2equivalence__class.html#autotoc_md75", null ]
      ] ],
      [ "3. Assumptions and Constraints", "md_testing_2black__box_2equivalence__class.html#autotoc_md76", null ],
      [ "4. Equivalence Class Partitioning", "md_testing_2black__box_2equivalence__class.html#autotoc_md77", [
        [ "4.1 Mass Classes", "md_testing_2black__box_2equivalence__class.html#autotoc_md78", null ],
        [ "4.2 External Force Classes", "md_testing_2black__box_2equivalence__class.html#autotoc_md79", null ],
        [ "4.3 Signed Drag Classes", "md_testing_2black__box_2equivalence__class.html#autotoc_md80", null ]
      ] ],
      [ "5. Equivalence Class Number Lines", "md_testing_2black__box_2equivalence__class.html#autotoc_md81", [
        [ "5.1 Mass", "md_testing_2black__box_2equivalence__class.html#autotoc_md82", null ],
        [ "5.2 External Force", "md_testing_2black__box_2equivalence__class.html#autotoc_md83", null ],
        [ "5.3 Signed Drag Force", "md_testing_2black__box_2equivalence__class.html#autotoc_md84", null ]
      ] ],
      [ "6. Representative Value Selection", "md_testing_2black__box_2equivalence__class.html#autotoc_md85", null ],
      [ "7. Equivalence Class Testing Approaches", "md_testing_2black__box_2equivalence__class.html#autotoc_md86", [
        [ "7.1 Weak Normal ECT", "md_testing_2black__box_2equivalence__class.html#autotoc_md87", null ],
        [ "7.2 Strong Normal ECT", "md_testing_2black__box_2equivalence__class.html#autotoc_md88", null ],
        [ "7.3 Weak Robust ECT", "md_testing_2black__box_2equivalence__class.html#autotoc_md89", null ],
        [ "7.4 Strong Robust ECT", "md_testing_2black__box_2equivalence__class.html#autotoc_md90", null ],
        [ "7.5 Technique Comparison", "md_testing_2black__box_2equivalence__class.html#autotoc_md91", null ]
      ] ],
      [ "8. Method Selection", "md_testing_2black__box_2equivalence__class.html#autotoc_md92", null ],
      [ "9. Test Case Derivation", "md_testing_2black__box_2equivalence__class.html#autotoc_md93", [
        [ "9.1 Distribution by Invalid Input Count", "md_testing_2black__box_2equivalence__class.html#autotoc_md94", null ]
      ] ],
      [ "10. Combination Matrices", "md_testing_2black__box_2equivalence__class.html#autotoc_md95", [
        [ "10.1 Mass Class M1: Invalid Lower Mass", "md_testing_2black__box_2equivalence__class.html#autotoc_md96", null ],
        [ "10.2 Mass Class M2: Valid Mass", "md_testing_2black__box_2equivalence__class.html#autotoc_md97", null ],
        [ "10.3 Mass Class M3: Invalid Upper Mass", "md_testing_2black__box_2equivalence__class.html#autotoc_md98", null ]
      ] ],
      [ "11. Complete Test Cases", "md_testing_2black__box_2equivalence__class.html#autotoc_md99", null ],
      [ "12. Test Oracle", "md_testing_2black__box_2equivalence__class.html#autotoc_md100", [
        [ "12.1 All Valid Inputs: E14", "md_testing_2black__box_2equivalence__class.html#autotoc_md101", null ],
        [ "12.2 One Invalid Input: E05", "md_testing_2black__box_2equivalence__class.html#autotoc_md102", null ],
        [ "12.3 Two Invalid Inputs: E02", "md_testing_2black__box_2equivalence__class.html#autotoc_md103", null ],
        [ "12.4 Three Invalid Inputs: E27", "md_testing_2black__box_2equivalence__class.html#autotoc_md104", null ],
        [ "12.5 Validation Order", "md_testing_2black__box_2equivalence__class.html#autotoc_md105", null ],
        [ "12.6 Numerical Precision", "md_testing_2black__box_2equivalence__class.html#autotoc_md106", null ]
      ] ],
      [ "13. Test Implementation", "md_testing_2black__box_2equivalence__class.html#autotoc_md107", [
        [ "Implementation Files", "md_testing_2black__box_2equivalence__class.html#autotoc_md108", null ]
      ] ],
      [ "14. Test Execution", "md_testing_2black__box_2equivalence__class.html#autotoc_md109", null ],
      [ "15. Test Results", "md_testing_2black__box_2equivalence__class.html#autotoc_md110", null ],
      [ "16. Coverage and Limitations", "md_testing_2black__box_2equivalence__class.html#autotoc_md111", null ],
      [ "17. Reference", "md_testing_2black__box_2equivalence__class.html#autotoc_md112", null ]
    ] ],
    [ "Special Case Testing", "md_testing_2black__box_2special__cases.html", [
      [ "1. Introduction", "md_testing_2black__box_2special__cases.html#autotoc_md114", null ],
      [ "2. Function Under Test", "md_testing_2black__box_2special__cases.html#autotoc_md115", [
        [ "Source Code", "md_testing_2black__box_2special__cases.html#autotoc_md116", null ],
        [ "Mathematical Specification", "md_testing_2black__box_2special__cases.html#autotoc_md117", null ]
      ] ],
      [ "3. Objective", "md_testing_2black__box_2special__cases.html#autotoc_md118", null ],
      [ "4. Assumptions and Constraints", "md_testing_2black__box_2special__cases.html#autotoc_md119", null ],
      [ "5. Floating-Point Input Classification", "md_testing_2black__box_2special__cases.html#autotoc_md120", [
        [ "5.1 Finite Values", "md_testing_2black__box_2special__cases.html#autotoc_md121", null ],
        [ "5.2 NaN", "md_testing_2black__box_2special__cases.html#autotoc_md122", null ],
        [ "5.3 Positive Infinity", "md_testing_2black__box_2special__cases.html#autotoc_md123", null ],
        [ "5.4 Negative Infinity", "md_testing_2black__box_2special__cases.html#autotoc_md124", null ]
      ] ],
      [ "6. Input Validation Logic", "md_testing_2black__box_2special__cases.html#autotoc_md125", null ],
      [ "7. Method Selection", "md_testing_2black__box_2special__cases.html#autotoc_md126", null ],
      [ "8. Test Case Derivation", "md_testing_2black__box_2special__cases.html#autotoc_md127", [
        [ "Test Distribution", "md_testing_2black__box_2special__cases.html#autotoc_md128", null ]
      ] ],
      [ "9. Non-Finite Input Test Matrix", "md_testing_2black__box_2special__cases.html#autotoc_md129", null ],
      [ "10. Fractional Boundary Representation", "md_testing_2black__box_2special__cases.html#autotoc_md130", [
        [ "10.1 Mass Below Minimum", "md_testing_2black__box_2special__cases.html#autotoc_md131", null ],
        [ "10.2 Drag Above Maximum", "md_testing_2black__box_2special__cases.html#autotoc_md132", null ],
        [ "10.3 Valid Fractional Inputs", "md_testing_2black__box_2special__cases.html#autotoc_md133", null ]
      ] ],
      [ "11. Complete Test Cases", "md_testing_2black__box_2special__cases.html#autotoc_md134", null ],
      [ "12. Test Oracle", "md_testing_2black__box_2special__cases.html#autotoc_md135", [
        [ "12.1 Non-Finite Inputs", "md_testing_2black__box_2special__cases.html#autotoc_md136", null ],
        [ "12.2 Valid Fractional Inputs: S10", "md_testing_2black__box_2special__cases.html#autotoc_md137", null ],
        [ "12.3 Invalid Fractional Mass: S11", "md_testing_2black__box_2special__cases.html#autotoc_md138", null ],
        [ "12.4 Invalid Fractional Drag: S12", "md_testing_2black__box_2special__cases.html#autotoc_md139", null ]
      ] ],
      [ "13. Test Implementation", "md_testing_2black__box_2special__cases.html#autotoc_md140", [
        [ "Implementation Files", "md_testing_2black__box_2special__cases.html#autotoc_md141", null ]
      ] ],
      [ "14. Test Execution", "md_testing_2black__box_2special__cases.html#autotoc_md142", null ],
      [ "15. Test Results", "md_testing_2black__box_2special__cases.html#autotoc_md143", null ],
      [ "16. Coverage and Limitations", "md_testing_2black__box_2special__cases.html#autotoc_md144", null ],
      [ "17. References", "md_testing_2black__box_2special__cases.html#autotoc_md145", null ]
    ] ],
    [ "Continuous Integration and Continuous Delivery", "md_testing_2ci__cd_2ci__cd.html", [
      [ "Objective", "md_testing_2ci__cd_2ci__cd.html#autotoc_md147", null ],
      [ "Development Environment", "md_testing_2ci__cd_2ci__cd.html#autotoc_md148", null ],
      [ "Pipeline Stages", "md_testing_2ci__cd_2ci__cd.html#autotoc_md149", null ],
      [ "Pipeline Workflow", "md_testing_2ci__cd_2ci__cd.html#autotoc_md150", null ],
      [ "Continuous Integration", "md_testing_2ci__cd_2ci__cd.html#autotoc_md151", null ],
      [ "Continuous Delivery", "md_testing_2ci__cd_2ci__cd.html#autotoc_md152", null ],
      [ "Test Reporting", "md_testing_2ci__cd_2ci__cd.html#autotoc_md153", null ],
      [ "Infrastructure Challenges", "md_testing_2ci__cd_2ci__cd.html#autotoc_md154", null ],
      [ "Quality Gates", "md_testing_2ci__cd_2ci__cd.html#autotoc_md155", null ],
      [ "Limitations", "md_testing_2ci__cd_2ci__cd.html#autotoc_md156", null ],
      [ "Evidence", "md_testing_2ci__cd_2ci__cd.html#autotoc_md157", null ]
    ] ],
    [ "Code Coverage Analysis", "md_testing_2coverage_2coverage__testing.html", [
      [ "1. Introduction", "md_testing_2coverage_2coverage__testing.html#autotoc_md159", null ],
      [ "2. Objectives", "md_testing_2coverage_2coverage__testing.html#autotoc_md160", null ],
      [ "3. Coverage Tools", "md_testing_2coverage_2coverage__testing.html#autotoc_md161", null ],
      [ "4. Coverage Scope", "md_testing_2coverage_2coverage__testing.html#autotoc_md162", null ],
      [ "5. Assumptions and Constraints", "md_testing_2coverage_2coverage__testing.html#autotoc_md163", null ],
      [ "6. Coverage Metrics", "md_testing_2coverage_2coverage__testing.html#autotoc_md164", [
        [ "6.1 Line Coverage", "md_testing_2coverage_2coverage__testing.html#autotoc_md165", null ],
        [ "6.2 Function Coverage", "md_testing_2coverage_2coverage__testing.html#autotoc_md166", null ],
        [ "6.3 Branch Coverage", "md_testing_2coverage_2coverage__testing.html#autotoc_md167", null ],
        [ "6.4 Path Coverage", "md_testing_2coverage_2coverage__testing.html#autotoc_md168", null ]
      ] ],
      [ "7. Coverage Quality Targets", "md_testing_2coverage_2coverage__testing.html#autotoc_md169", null ],
      [ "8. Coverage Testing Architecture", "md_testing_2coverage_2coverage__testing.html#autotoc_md170", null ],
      [ "9. Coverage Methodology", "md_testing_2coverage_2coverage__testing.html#autotoc_md171", null ],
      [ "10. Initial Regression Baseline", "md_testing_2coverage_2coverage__testing.html#autotoc_md172", null ],
      [ "11. Initial Unit Tests", "md_testing_2coverage_2coverage__testing.html#autotoc_md173", null ],
      [ "12. Coverage Improvement Strategy", "md_testing_2coverage_2coverage__testing.html#autotoc_md174", null ],
      [ "13. Coverage Improvement Test Cases", "md_testing_2coverage_2coverage__testing.html#autotoc_md175", null ],
      [ "14. Coverage Improvement Traceability", "md_testing_2coverage_2coverage__testing.html#autotoc_md176", null ],
      [ "15. Numerical Overflow Testing", "md_testing_2coverage_2coverage__testing.html#autotoc_md177", null ],
      [ "16. Test Oracle", "md_testing_2coverage_2coverage__testing.html#autotoc_md178", null ],
      [ "17. Coverage Reporting Configurations", "md_testing_2coverage_2coverage__testing.html#autotoc_md179", [
        [ "17.1 Standard GCOVR Report", "md_testing_2coverage_2coverage__testing.html#autotoc_md180", null ],
        [ "17.2 Adjusted GCOVR Report", "md_testing_2coverage_2coverage__testing.html#autotoc_md181", null ],
        [ "17.3 LCOV Report", "md_testing_2coverage_2coverage__testing.html#autotoc_md182", null ]
      ] ],
      [ "18. Coverage Tooling Limitations", "md_testing_2coverage_2coverage__testing.html#autotoc_md183", null ],
      [ "19. Final Regression Suite", "md_testing_2coverage_2coverage__testing.html#autotoc_md184", null ],
      [ "20. Test Implementation", "md_testing_2coverage_2coverage__testing.html#autotoc_md185", null ],
      [ "21. Execution", "md_testing_2coverage_2coverage__testing.html#autotoc_md186", null ],
      [ "22. Baseline Evidence", "md_testing_2coverage_2coverage__testing.html#autotoc_md187", null ],
      [ "23. Latest Coverage Evidence", "md_testing_2coverage_2coverage__testing.html#autotoc_md188", null ],
      [ "24. Coverage Interpretation", "md_testing_2coverage_2coverage__testing.html#autotoc_md189", null ],
      [ "25. Limitations", "md_testing_2coverage_2coverage__testing.html#autotoc_md190", null ],
      [ "26. Reference", "md_testing_2coverage_2coverage__testing.html#autotoc_md191", null ]
    ] ],
    [ "Final Code Coverage Results", "md_testing_2coverage_2final__results.html", [
      [ "1. Objective", "md_testing_2coverage_2final__results.html#autotoc_md193", null ],
      [ "2. Regression Testing Results", "md_testing_2coverage_2final__results.html#autotoc_md194", null ],
      [ "3. Standard GCOVR Coverage Comparison", "md_testing_2coverage_2final__results.html#autotoc_md195", null ],
      [ "4. Adjusted GCOVR Coverage Comparison", "md_testing_2coverage_2final__results.html#autotoc_md196", null ],
      [ "5. LCOV Coverage Comparison", "md_testing_2coverage_2final__results.html#autotoc_md197", null ],
      [ "6. Final Coverage by Source File", "md_testing_2coverage_2final__results.html#autotoc_md198", null ],
      [ "7. Remaining Uncovered Branches", "md_testing_2coverage_2final__results.html#autotoc_md199", null ],
      [ "8. Coverage Target Evaluation", "md_testing_2coverage_2final__results.html#autotoc_md200", null ],
      [ "9. Coverage Improvement Tests", "md_testing_2coverage_2final__results.html#autotoc_md201", [
        [ "CLI Improvement Scenarios", "md_testing_2coverage_2final__results.html#autotoc_md202", null ]
      ] ],
      [ "10. Analysis of Improvement", "md_testing_2coverage_2final__results.html#autotoc_md203", null ],
      [ "11. Tooling Limitations", "md_testing_2coverage_2final__results.html#autotoc_md204", null ],
      [ "12. Reproduction", "md_testing_2coverage_2final__results.html#autotoc_md205", null ],
      [ "13. Baseline Evidence", "md_testing_2coverage_2final__results.html#autotoc_md206", null ],
      [ "14. Final Evidence", "md_testing_2coverage_2final__results.html#autotoc_md207", null ],
      [ "15. Conclusion", "md_testing_2coverage_2final__results.html#autotoc_md208", null ]
    ] ],
    [ "Dependency Management", "md_testing_2dependency_2dependency__management.html", [
      [ "Objective", "md_testing_2dependency_2dependency__management.html#autotoc_md210", null ],
      [ "Development Environment", "md_testing_2dependency_2dependency__management.html#autotoc_md211", null ],
      [ "Dependency Classification", "md_testing_2dependency_2dependency__management.html#autotoc_md212", null ],
      [ "Dependency Management Strategy", "md_testing_2dependency_2dependency__management.html#autotoc_md213", null ],
      [ "Dependency Verification", "md_testing_2dependency_2dependency__management.html#autotoc_md214", null ],
      [ "Reproducibility Limitations", "md_testing_2dependency_2dependency__management.html#autotoc_md215", null ],
      [ "Execution", "md_testing_2dependency_2dependency__management.html#autotoc_md216", null ],
      [ "Evidence", "md_testing_2dependency_2dependency__management.html#autotoc_md217", null ]
    ] ],
    [ "Integration Testing", "md_testing_2integration_2integration__testing.html", [
      [ "1. Introduction", "md_testing_2integration_2integration__testing.html#autotoc_md219", null ],
      [ "2. Objectives", "md_testing_2integration_2integration__testing.html#autotoc_md220", null ],
      [ "3. Selected Integration Units", "md_testing_2integration_2integration__testing.html#autotoc_md221", [
        [ "Source Code", "md_testing_2integration_2integration__testing.html#autotoc_md222", null ]
      ] ],
      [ "4. Integration Testing Strategies", "md_testing_2integration_2integration__testing.html#autotoc_md223", [
        [ "4.1 Top-Down Integration", "md_testing_2integration_2integration__testing.html#autotoc_md224", null ],
        [ "4.2 Bottom-Up Integration", "md_testing_2integration_2integration__testing.html#autotoc_md225", null ],
        [ "4.3 Sandwich Integration", "md_testing_2integration_2integration__testing.html#autotoc_md226", null ],
        [ "4.4 Big-Bang Integration", "md_testing_2integration_2integration__testing.html#autotoc_md227", null ],
        [ "4.5 Method Selection", "md_testing_2integration_2integration__testing.html#autotoc_md228", null ]
      ] ],
      [ "5. Assumptions and Constraints", "md_testing_2integration_2integration__testing.html#autotoc_md229", null ],
      [ "6. Component Interfaces", "md_testing_2integration_2integration__testing.html#autotoc_md230", [
        [ "6.1 MotionStepResult", "md_testing_2integration_2integration__testing.html#autotoc_md231", null ],
        [ "6.2 LandingResult", "md_testing_2integration_2integration__testing.html#autotoc_md232", null ]
      ] ],
      [ "7. Integration Hierarchy", "md_testing_2integration_2integration__testing.html#autotoc_md233", [
        [ "Level 1: Cannonball Properties", "md_testing_2integration_2integration__testing.html#autotoc_md234", null ],
        [ "Level 2: Physics Calculations", "md_testing_2integration_2integration__testing.html#autotoc_md235", null ],
        [ "Level 3: Integrated Motion", "md_testing_2integration_2integration__testing.html#autotoc_md236", null ],
        [ "Level 4: Cross-Function Consistency", "md_testing_2integration_2integration__testing.html#autotoc_md237", null ]
      ] ],
      [ "8. Component Interaction Graph", "md_testing_2integration_2integration__testing.html#autotoc_md238", null ],
      [ "9. Integration Interfaces Under Test", "md_testing_2integration_2integration__testing.html#autotoc_md239", null ],
      [ "10. Mathematical Specification", "md_testing_2integration_2integration__testing.html#autotoc_md240", [
        [ "10.1 Cross-Sectional Area", "md_testing_2integration_2integration__testing.html#autotoc_md241", null ],
        [ "10.2 Signed Aerodynamic Drag", "md_testing_2integration_2integration__testing.html#autotoc_md242", null ],
        [ "10.3 Acceleration", "md_testing_2integration_2integration__testing.html#autotoc_md243", null ],
        [ "10.4 Updated Velocity", "md_testing_2integration_2integration__testing.html#autotoc_md244", null ],
        [ "10.5 Updated Position", "md_testing_2integration_2integration__testing.html#autotoc_md245", null ]
      ] ],
      [ "11. Integration Test Groups", "md_testing_2integration_2integration__testing.html#autotoc_md246", null ],
      [ "12. Complete Test Cases", "md_testing_2integration_2integration__testing.html#autotoc_md247", null ],
      [ "13. Detailed Test Case Derivation", "md_testing_2integration_2integration__testing.html#autotoc_md248", [
        [ "13.1 IT01: Area and Drag", "md_testing_2integration_2integration__testing.html#autotoc_md249", null ],
        [ "13.2 IT02: Radius and Drag Scaling", "md_testing_2integration_2integration__testing.html#autotoc_md250", null ],
        [ "13.3 IT03: Drag and Acceleration", "md_testing_2integration_2integration__testing.html#autotoc_md251", null ],
        [ "13.4 IT04: Gravity-Only Motion", "md_testing_2integration_2integration__testing.html#autotoc_md252", null ],
        [ "13.5 IT05: Upward Motion with Drag", "md_testing_2integration_2integration__testing.html#autotoc_md253", null ],
        [ "13.6 IT06: Downward Motion with Drag", "md_testing_2integration_2integration__testing.html#autotoc_md254", null ],
        [ "13.7 IT07: Invalid Force Propagation", "md_testing_2integration_2integration__testing.html#autotoc_md255", null ],
        [ "13.8 IT08: Excessive Drag Propagation", "md_testing_2integration_2integration__testing.html#autotoc_md256", null ],
        [ "13.9 IT09: Invalid Time Step", "md_testing_2integration_2integration__testing.html#autotoc_md257", null ],
        [ "13.10 IT10: Motion and Landing Consistency", "md_testing_2integration_2integration__testing.html#autotoc_md258", null ]
      ] ],
      [ "14. Interface Domain Compatibility", "md_testing_2integration_2integration__testing.html#autotoc_md259", null ],
      [ "15. Interface Traceability Matrix", "md_testing_2integration_2integration__testing.html#autotoc_md260", null ],
      [ "16. Test Drivers and Stubs", "md_testing_2integration_2integration__testing.html#autotoc_md261", null ],
      [ "17. Test Oracle", "md_testing_2integration_2integration__testing.html#autotoc_md262", null ],
      [ "18. Test Implementation", "md_testing_2integration_2integration__testing.html#autotoc_md263", [
        [ "Implementation Files", "md_testing_2integration_2integration__testing.html#autotoc_md264", null ]
      ] ],
      [ "19. Test Execution", "md_testing_2integration_2integration__testing.html#autotoc_md265", null ],
      [ "20. Test Results", "md_testing_2integration_2integration__testing.html#autotoc_md266", null ],
      [ "21. Coverage and Limitations", "md_testing_2integration_2integration__testing.html#autotoc_md267", null ],
      [ "22. References", "md_testing_2integration_2integration__testing.html#autotoc_md268", null ]
    ] ],
    [ "Linting and Static Analysis", "md_testing_2lint_2lint__testing.html", [
      [ "Objective", "md_testing_2lint_2lint__testing.html#autotoc_md270", null ],
      [ "Tools", "md_testing_2lint_2lint__testing.html#autotoc_md271", null ],
      [ "Coding Standards", "md_testing_2lint_2lint__testing.html#autotoc_md272", null ],
      [ "Findings", "md_testing_2lint_2lint__testing.html#autotoc_md273", null ],
      [ "Corrective Actions", "md_testing_2lint_2lint__testing.html#autotoc_md274", null ],
      [ "Configuration Exceptions", "md_testing_2lint_2lint__testing.html#autotoc_md275", null ],
      [ "Scope", "md_testing_2lint_2lint__testing.html#autotoc_md276", null ],
      [ "Regression Testing", "md_testing_2lint_2lint__testing.html#autotoc_md277", null ],
      [ "Evidence", "md_testing_2lint_2lint__testing.html#autotoc_md278", null ]
    ] ],
    [ "Object-Oriented Integration Testing", "md_testing_2oop_2integration_2integration__testing.html", [
      [ "1. Introduction", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md280", null ],
      [ "2. Objectives", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md281", null ],
      [ "3. Selected Classes", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md282", [
        [ "Source Code", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md283", null ]
      ] ],
      [ "4. Assumptions and Constraints", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md284", null ],
      [ "5. Integration Testing Strategy", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md285", [
        [ "Integration Levels", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md286", null ]
      ] ],
      [ "6. Class Relationships", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md287", [
        [ "Composition", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md288", null ],
        [ "Encapsulation", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md289", null ],
        [ "Abstraction", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md290", null ],
        [ "Inheritance", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md291", null ],
        [ "Polymorphism", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md292", null ],
        [ "Dependency Injection", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md293", null ]
      ] ],
      [ "7. Integration Architecture", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md294", null ],
      [ "8. Component Interfaces", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md295", [
        [ "8.1 Simulator Integration Interface", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md296", null ],
        [ "8.2 Abstract Integration Interface", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md297", null ]
      ] ],
      [ "9. Interaction Sequence", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md298", null ],
      [ "10. Integration Interfaces Under Test", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md299", null ],
      [ "11. Mathematical Specification", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md300", null ],
      [ "12. Test Case Derivation", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md301", null ],
      [ "13. Complete Test Cases", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md302", null ],
      [ "14. Detailed Test Oracle", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md303", [
        [ "14.1 OI01: Midpoint Integration", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md304", null ],
        [ "14.2 OI02: Trapezoid Integration", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md305", null ],
        [ "14.3 OI03: Simpson Integration", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md306", null ],
        [ "14.4 OI04: Runtime Algorithm Replacement", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md307", null ],
        [ "14.5 OI05: Composition and Physics Integration", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md308", null ],
        [ "14.6 OI06: Constant Velocity", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md309", null ],
        [ "14.7 OI07: Invalid Duration", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md310", null ],
        [ "14.8 OI08: Virtual Method Dispatch", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md311", null ]
      ] ],
      [ "15. Test Double Design", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md312", [
        [ "Verification", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md313", null ]
      ] ],
      [ "16. Interface Traceability Matrix", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md314", null ],
      [ "17. Object-Oriented Traceability", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md315", null ],
      [ "18. Test Drivers and Test Doubles", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md316", null ],
      [ "19. Test Assertions", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md317", null ],
      [ "20. Test Implementation", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md318", null ],
      [ "21. Test Execution", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md319", null ],
      [ "22. Test Results", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md320", null ],
      [ "23. Coverage and Limitations", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md321", null ],
      [ "24. Related Documentation", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md322", null ],
      [ "25. Reference", "md_testing_2oop_2integration_2integration__testing.html#autotoc_md323", null ]
    ] ],
    [ "Object-Oriented Testing", "md_testing_2oop_2oop__testing.html", [
      [ "1. Introduction", "md_testing_2oop_2oop__testing.html#autotoc_md325", null ],
      [ "2. Objectives", "md_testing_2oop_2oop__testing.html#autotoc_md326", null ],
      [ "3. Class Architecture", "md_testing_2oop_2oop__testing.html#autotoc_md327", null ],
      [ "4. Object-Oriented Concepts", "md_testing_2oop_2oop__testing.html#autotoc_md328", null ],
      [ "5. Testing Levels", "md_testing_2oop_2oop__testing.html#autotoc_md329", null ],
      [ "6. Unit Testing", "md_testing_2oop_2oop__testing.html#autotoc_md330", null ],
      [ "7. Integration Testing", "md_testing_2oop_2oop__testing.html#autotoc_md331", null ],
      [ "8. System Testing", "md_testing_2oop_2oop__testing.html#autotoc_md332", null ],
      [ "9. Testing Strategy", "md_testing_2oop_2oop__testing.html#autotoc_md333", null ],
      [ "10. Concept Traceability", "md_testing_2oop_2oop__testing.html#autotoc_md334", null ],
      [ "11. Execution", "md_testing_2oop_2oop__testing.html#autotoc_md335", null ],
      [ "12. Execution Evidence", "md_testing_2oop_2oop__testing.html#autotoc_md336", null ],
      [ "13. Scope and Limitations", "md_testing_2oop_2oop__testing.html#autotoc_md337", null ]
    ] ],
    [ "Object-Oriented System Testing", "md_testing_2oop_2system_2system__testing.html", [
      [ "1. Introduction", "md_testing_2oop_2system_2system__testing.html#autotoc_md339", null ],
      [ "2. Objectives", "md_testing_2oop_2system_2system__testing.html#autotoc_md340", null ],
      [ "3. System Under Test", "md_testing_2oop_2system_2system__testing.html#autotoc_md341", [
        [ "Source Code", "md_testing_2oop_2system_2system__testing.html#autotoc_md342", null ]
      ] ],
      [ "4. Assumptions and Constraints", "md_testing_2oop_2system_2system__testing.html#autotoc_md343", null ],
      [ "5. Selected Testing Approach", "md_testing_2oop_2system_2system__testing.html#autotoc_md344", null ],
      [ "6. Object-Oriented System Architecture", "md_testing_2oop_2system_2system__testing.html#autotoc_md345", null ],
      [ "7. Command-Line Interface", "md_testing_2oop_2system_2system__testing.html#autotoc_md346", null ],
      [ "8. Use Case Traceability", "md_testing_2oop_2system_2system__testing.html#autotoc_md347", null ],
      [ "9. UC06: Perform Numerical Integration", "md_testing_2oop_2system_2system__testing.html#autotoc_md348", [
        [ "9.1 Actor", "md_testing_2oop_2system_2system__testing.html#autotoc_md349", null ],
        [ "9.2 Trigger", "md_testing_2oop_2system_2system__testing.html#autotoc_md350", null ],
        [ "9.3 Preconditions", "md_testing_2oop_2system_2system__testing.html#autotoc_md351", null ],
        [ "9.4 Main Success Scenario", "md_testing_2oop_2system_2system__testing.html#autotoc_md352", null ],
        [ "9.5 Alternative Successful Flows", "md_testing_2oop_2system_2system__testing.html#autotoc_md353", null ],
        [ "9.6 Exceptional Flows", "md_testing_2oop_2system_2system__testing.html#autotoc_md354", null ],
        [ "9.7 Success Postconditions", "md_testing_2oop_2system_2system__testing.html#autotoc_md355", null ],
        [ "9.8 Failure Postconditions", "md_testing_2oop_2system_2system__testing.html#autotoc_md356", null ]
      ] ],
      [ "10. Mathematical Specification", "md_testing_2oop_2system_2system__testing.html#autotoc_md357", null ],
      [ "11. OS01: Midpoint Integration", "md_testing_2oop_2system_2system__testing.html#autotoc_md358", [
        [ "Input", "md_testing_2oop_2system_2system__testing.html#autotoc_md359", null ],
        [ "Expected Object Selection", "md_testing_2oop_2system_2system__testing.html#autotoc_md360", null ],
        [ "Mathematical Oracle", "md_testing_2oop_2system_2system__testing.html#autotoc_md361", null ],
        [ "Expected Standard Output", "md_testing_2oop_2system_2system__testing.html#autotoc_md362", null ],
        [ "Justification", "md_testing_2oop_2system_2system__testing.html#autotoc_md363", null ]
      ] ],
      [ "12. OS02: Trapezoidal Integration", "md_testing_2oop_2system_2system__testing.html#autotoc_md364", [
        [ "Input", "md_testing_2oop_2system_2system__testing.html#autotoc_md365", null ],
        [ "Expected Object Selection", "md_testing_2oop_2system_2system__testing.html#autotoc_md366", null ],
        [ "Mathematical Oracle", "md_testing_2oop_2system_2system__testing.html#autotoc_md367", null ],
        [ "Expected Standard Output", "md_testing_2oop_2system_2system__testing.html#autotoc_md368", null ],
        [ "Justification", "md_testing_2oop_2system_2system__testing.html#autotoc_md369", null ]
      ] ],
      [ "13. OS03: Simpson Integration", "md_testing_2oop_2system_2system__testing.html#autotoc_md370", [
        [ "Input", "md_testing_2oop_2system_2system__testing.html#autotoc_md371", null ],
        [ "Expected Object Selection", "md_testing_2oop_2system_2system__testing.html#autotoc_md372", null ],
        [ "Mathematical Oracle", "md_testing_2oop_2system_2system__testing.html#autotoc_md373", null ],
        [ "Expected Standard Output", "md_testing_2oop_2system_2system__testing.html#autotoc_md374", null ],
        [ "Justification", "md_testing_2oop_2system_2system__testing.html#autotoc_md375", null ]
      ] ],
      [ "14. OS04: Unsupported Integration Method", "md_testing_2oop_2system_2system__testing.html#autotoc_md376", [
        [ "Input", "md_testing_2oop_2system_2system__testing.html#autotoc_md377", null ],
        [ "Expected Behaviour", "md_testing_2oop_2system_2system__testing.html#autotoc_md378", null ],
        [ "Expected Standard Error", "md_testing_2oop_2system_2system__testing.html#autotoc_md379", null ],
        [ "Traceability", "md_testing_2oop_2system_2system__testing.html#autotoc_md380", null ]
      ] ],
      [ "15. OS05: Invalid Integration Duration", "md_testing_2oop_2system_2system__testing.html#autotoc_md381", [
        [ "Input", "md_testing_2oop_2system_2system__testing.html#autotoc_md382", null ],
        [ "Expected Behaviour", "md_testing_2oop_2system_2system__testing.html#autotoc_md383", null ],
        [ "Expected Standard Error", "md_testing_2oop_2system_2system__testing.html#autotoc_md384", null ],
        [ "Traceability", "md_testing_2oop_2system_2system__testing.html#autotoc_md385", null ]
      ] ],
      [ "16. OS06: Missing Arguments", "md_testing_2oop_2system_2system__testing.html#autotoc_md386", [
        [ "Input", "md_testing_2oop_2system_2system__testing.html#autotoc_md387", null ],
        [ "Expected Behaviour", "md_testing_2oop_2system_2system__testing.html#autotoc_md388", null ],
        [ "Expected Standard Error", "md_testing_2oop_2system_2system__testing.html#autotoc_md389", null ],
        [ "Traceability", "md_testing_2oop_2system_2system__testing.html#autotoc_md390", null ]
      ] ],
      [ "17. Complete Test Case Summary", "md_testing_2oop_2system_2system__testing.html#autotoc_md391", null ],
      [ "18. Object-Oriented Behaviour Traceability", "md_testing_2oop_2system_2system__testing.html#autotoc_md392", null ],
      [ "19. Test Oracle", "md_testing_2oop_2system_2system__testing.html#autotoc_md393", null ],
      [ "20. External Test Inputs", "md_testing_2oop_2system_2system__testing.html#autotoc_md394", null ],
      [ "21. Automated Test Driver", "md_testing_2oop_2system_2system__testing.html#autotoc_md395", [
        [ "Implementation Files", "md_testing_2oop_2system_2system__testing.html#autotoc_md396", null ]
      ] ],
      [ "22. Test Execution", "md_testing_2oop_2system_2system__testing.html#autotoc_md397", null ],
      [ "23. Test Results", "md_testing_2oop_2system_2system__testing.html#autotoc_md398", null ],
      [ "24. Consolidated OOP Testing Results", "md_testing_2oop_2system_2system__testing.html#autotoc_md399", null ],
      [ "25. Coverage and Limitations", "md_testing_2oop_2system_2system__testing.html#autotoc_md400", null ],
      [ "26. Related Documentation", "md_testing_2oop_2system_2system__testing.html#autotoc_md401", null ],
      [ "27. Reference", "md_testing_2oop_2system_2system__testing.html#autotoc_md402", null ]
    ] ],
    [ "Object-Oriented Unit Testing", "md_testing_2oop_2unit_2unit__testing.html", [
      [ "1. Introduction", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md404", null ],
      [ "2. Objectives", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md405", null ],
      [ "3. Classes Under Test", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md406", [
        [ "Source Code", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md407", null ]
      ] ],
      [ "4. Assumptions and Constraints", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md408", null ],
      [ "5. Object-Oriented Class Diagram", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md409", null ],
      [ "6. Encapsulation Testing", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md410", [
        [ "6.1 Object Invariants", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md411", null ],
        [ "6.2 Selected Tests", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md412", null ]
      ] ],
      [ "7. Composition Testing", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md413", [
        [ "7.1 Composition Relationship", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md414", null ],
        [ "7.2 OU05: Contained Object", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md415", null ],
        [ "7.3 OU06: Independent Objects", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md416", null ]
      ] ],
      [ "8. Abstraction Testing", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md417", null ],
      [ "9. Inheritance Testing", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md418", null ],
      [ "10. Runtime Polymorphism", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md419", null ],
      [ "11. Numerical Integration Specification", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md420", null ],
      [ "12. Algorithm-Specific Test Oracles", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md421", [
        [ "12.1 OU10: Midpoint Integration", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md422", null ],
        [ "12.2 OU11: Trapezoidal Integration", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md423", null ],
        [ "12.3 OU12: Simpson Integration", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md424", null ],
        [ "12.4 Algorithm Comparison", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md425", null ]
      ] ],
      [ "13. Invalid Integration Input Testing", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md426", [
        [ "13.1 OU13: Invalid Integration Limits", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md427", null ],
        [ "13.2 OU14: Empty Callable", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md428", null ]
      ] ],
      [ "14. Polymorphic Ownership and Object Lifetime", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md429", [
        [ "OU15: Runtime Algorithm Replacement", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md430", null ]
      ] ],
      [ "15. Complete Unit Test Cases", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md431", null ],
      [ "16. Test Case Derivation", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md432", null ],
      [ "17. Object-Oriented Traceability", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md433", null ],
      [ "18. Test Oracle", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md434", null ],
      [ "19. Test Implementation", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md435", [
        [ "Implementation Files", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md436", null ]
      ] ],
      [ "20. Test Execution", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md437", null ],
      [ "21. Test Results", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md438", null ],
      [ "22. Coverage and Limitations", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md439", null ],
      [ "23. Related Documentation", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md440", null ],
      [ "24. Reference", "md_testing_2oop_2unit_2unit__testing.html#autotoc_md441", null ]
    ] ],
    [ "System Testing", "md_testing_2system_2system__testing.html", [
      [ "1. Introduction", "md_testing_2system_2system__testing.html#autotoc_md443", null ],
      [ "2. Objectives", "md_testing_2system_2system__testing.html#autotoc_md444", null ],
      [ "3. System Under Test", "md_testing_2system_2system__testing.html#autotoc_md445", [
        [ "Source Code", "md_testing_2system_2system__testing.html#autotoc_md446", null ]
      ] ],
      [ "4. Assumptions and Constraints", "md_testing_2system_2system__testing.html#autotoc_md447", null ],
      [ "5. System Testing Approach", "md_testing_2system_2system__testing.html#autotoc_md448", null ],
      [ "6. System Actor", "md_testing_2system_2system__testing.html#autotoc_md449", null ],
      [ "7. Use Case Specifications", "md_testing_2system_2system__testing.html#autotoc_md450", [
        [ "7.1 Selected Use Cases", "md_testing_2system_2system__testing.html#autotoc_md451", null ],
        [ "7.2 Common Preconditions", "md_testing_2system_2system__testing.html#autotoc_md452", null ],
        [ "7.3 Common Success Postconditions", "md_testing_2system_2system__testing.html#autotoc_md453", null ],
        [ "7.4 Common Failure Postconditions", "md_testing_2system_2system__testing.html#autotoc_md454", null ]
      ] ],
      [ "8. System Testing Architecture", "md_testing_2system_2system__testing.html#autotoc_md455", null ],
      [ "9. Command-Line Interface", "md_testing_2system_2system__testing.html#autotoc_md456", null ],
      [ "10. Test Case Derivation", "md_testing_2system_2system__testing.html#autotoc_md457", null ],
      [ "11. UC01: Calculate Acceleration", "md_testing_2system_2system__testing.html#autotoc_md458", [
        [ "Actor", "md_testing_2system_2system__testing.html#autotoc_md459", null ],
        [ "Main Success Scenario", "md_testing_2system_2system__testing.html#autotoc_md460", null ],
        [ "Mathematical Specification", "md_testing_2system_2system__testing.html#autotoc_md461", null ],
        [ "ST01: Gravity-Only Acceleration", "md_testing_2system_2system__testing.html#autotoc_md462", null ],
        [ "ST02: Applied External Force", "md_testing_2system_2system__testing.html#autotoc_md463", null ]
      ] ],
      [ "12. UC02: Calculate Aerodynamic Drag", "md_testing_2system_2system__testing.html#autotoc_md464", [
        [ "Main Success Scenario", "md_testing_2system_2system__testing.html#autotoc_md465", null ],
        [ "Mathematical Specification", "md_testing_2system_2system__testing.html#autotoc_md466", null ],
        [ "ST03: Upward Motion", "md_testing_2system_2system__testing.html#autotoc_md467", null ],
        [ "ST04: Downward Motion", "md_testing_2system_2system__testing.html#autotoc_md468", null ]
      ] ],
      [ "13. UC03: Simulate Cannonball Landing", "md_testing_2system_2system__testing.html#autotoc_md469", [
        [ "Main Success Scenario", "md_testing_2system_2system__testing.html#autotoc_md470", null ],
        [ "Mathematical Specification", "md_testing_2system_2system__testing.html#autotoc_md471", null ],
        [ "ST05: Immediate Landing", "md_testing_2system_2system__testing.html#autotoc_md472", null ],
        [ "ST06: Free Fall from Positive Height", "md_testing_2system_2system__testing.html#autotoc_md473", null ],
        [ "ST07: Upward Launch and Return", "md_testing_2system_2system__testing.html#autotoc_md474", null ]
      ] ],
      [ "14. UC04: Calculate Motion Step", "md_testing_2system_2system__testing.html#autotoc_md475", [
        [ "Main Success Scenario", "md_testing_2system_2system__testing.html#autotoc_md476", null ],
        [ "Mathematical Specification", "md_testing_2system_2system__testing.html#autotoc_md477", null ],
        [ "ST08: Gravity-Only Motion", "md_testing_2system_2system__testing.html#autotoc_md478", null ],
        [ "ST09: Balanced Forces", "md_testing_2system_2system__testing.html#autotoc_md479", null ]
      ] ],
      [ "15. EUC01: Invalid Input and Error Handling", "md_testing_2system_2system__testing.html#autotoc_md480", [
        [ "Exceptional Flow", "md_testing_2system_2system__testing.html#autotoc_md481", null ],
        [ "ST10: Invalid External Force", "md_testing_2system_2system__testing.html#autotoc_md482", null ],
        [ "ST11: Invalid Initial Height", "md_testing_2system_2system__testing.html#autotoc_md483", null ],
        [ "ST12: Invalid Numeric Input", "md_testing_2system_2system__testing.html#autotoc_md484", null ],
        [ "ST13: Incorrect Argument Count", "md_testing_2system_2system__testing.html#autotoc_md485", null ],
        [ "ST14: Unknown Command", "md_testing_2system_2system__testing.html#autotoc_md486", null ],
        [ "ST15: Excessive Calculated Drag", "md_testing_2system_2system__testing.html#autotoc_md487", null ]
      ] ],
      [ "16. UC05: Display Application Help", "md_testing_2system_2system__testing.html#autotoc_md488", [
        [ "Main Success Scenario", "md_testing_2system_2system__testing.html#autotoc_md489", null ],
        [ "ST16: Explicit Help Request", "md_testing_2system_2system__testing.html#autotoc_md490", null ]
      ] ],
      [ "17. Complete System Test Summary", "md_testing_2system_2system__testing.html#autotoc_md491", null ],
      [ "18. Test Oracle", "md_testing_2system_2system__testing.html#autotoc_md492", [
        [ "18.1 Successful Execution", "md_testing_2system_2system__testing.html#autotoc_md493", null ],
        [ "18.2 Unsuccessful Execution", "md_testing_2system_2system__testing.html#autotoc_md494", null ],
        [ "18.3 Numerical Precision", "md_testing_2system_2system__testing.html#autotoc_md495", null ]
      ] ],
      [ "19. Automated Test Driver", "md_testing_2system_2system__testing.html#autotoc_md496", null ],
      [ "20. External Test Data", "md_testing_2system_2system__testing.html#autotoc_md497", null ],
      [ "21. Requirements Traceability", "md_testing_2system_2system__testing.html#autotoc_md498", null ],
      [ "22. Test Implementation", "md_testing_2system_2system__testing.html#autotoc_md499", null ],
      [ "23. Test Execution", "md_testing_2system_2system__testing.html#autotoc_md500", null ],
      [ "24. Test Results", "md_testing_2system_2system__testing.html#autotoc_md501", null ],
      [ "25. Coverage and Limitations", "md_testing_2system_2system__testing.html#autotoc_md502", null ],
      [ "26. Reference", "md_testing_2system_2system__testing.html#autotoc_md503", null ]
    ] ],
    [ "Data-flow Testing", "md_testing_2white__box_2dataflow__testing.html", [
      [ "1. Introduction", "md_testing_2white__box_2dataflow__testing.html#autotoc_md505", null ],
      [ "2. Function Under Test", "md_testing_2white__box_2dataflow__testing.html#autotoc_md506", [
        [ "Source Code", "md_testing_2white__box_2dataflow__testing.html#autotoc_md507", null ]
      ] ],
      [ "3. Objectives", "md_testing_2white__box_2dataflow__testing.html#autotoc_md508", null ],
      [ "4. Assumptions and Constraints", "md_testing_2white__box_2dataflow__testing.html#autotoc_md509", null ],
      [ "5. Terminology", "md_testing_2white__box_2dataflow__testing.html#autotoc_md510", null ],
      [ "6. Data-flow Coverage Criteria", "md_testing_2white__box_2dataflow__testing.html#autotoc_md511", [
        [ "6.1 Selected Criterion", "md_testing_2white__box_2dataflow__testing.html#autotoc_md512", null ]
      ] ],
      [ "7. Variables Under Analysis", "md_testing_2white__box_2dataflow__testing.html#autotoc_md513", null ],
      [ "8. Numbered Source Nodes", "md_testing_2white__box_2dataflow__testing.html#autotoc_md514", null ],
      [ "9. Definition-Use Table", "md_testing_2white__box_2dataflow__testing.html#autotoc_md515", null ],
      [ "10. Data-flow Graph", "md_testing_2white__box_2dataflow__testing.html#autotoc_md516", null ],
      [ "11. Computational and Predicate Use Examples", "md_testing_2white__box_2dataflow__testing.html#autotoc_md517", [
        [ "11.1 Definition", "md_testing_2white__box_2dataflow__testing.html#autotoc_md518", null ],
        [ "11.2 Computational Use", "md_testing_2white__box_2dataflow__testing.html#autotoc_md519", null ],
        [ "11.3 Predicate Use", "md_testing_2white__box_2dataflow__testing.html#autotoc_md520", null ],
        [ "11.4 Redefinition", "md_testing_2white__box_2dataflow__testing.html#autotoc_md521", null ],
        [ "11.5 Read-Modify-Write", "md_testing_2white__box_2dataflow__testing.html#autotoc_md522", null ],
        [ "11.6 Final Result Propagation", "md_testing_2white__box_2dataflow__testing.html#autotoc_md523", null ]
      ] ],
      [ "12. Principal Definition-Use Associations", "md_testing_2white__box_2dataflow__testing.html#autotoc_md524", null ],
      [ "13. Additional DU Associations", "md_testing_2white__box_2dataflow__testing.html#autotoc_md525", null ],
      [ "14. Predicate-Use Edge Coverage", "md_testing_2white__box_2dataflow__testing.html#autotoc_md526", null ],
      [ "15. Definition-Clear Paths", "md_testing_2white__box_2dataflow__testing.html#autotoc_md527", [
        [ "15.1 Initial Position to First Calculation", "md_testing_2white__box_2dataflow__testing.html#autotoc_md528", null ],
        [ "15.2 Initial Velocity to Immediate Return", "md_testing_2white__box_2dataflow__testing.html#autotoc_md529", null ],
        [ "15.3 Loop-Carried Position", "md_testing_2white__box_2dataflow__testing.html#autotoc_md530", null ],
        [ "15.4 Loop-Carried Time", "md_testing_2white__box_2dataflow__testing.html#autotoc_md531", null ],
        [ "15.5 Final Landing Position", "md_testing_2white__box_2dataflow__testing.html#autotoc_md532", null ]
      ] ],
      [ "16. Loop-Carried Definitions", "md_testing_2white__box_2dataflow__testing.html#autotoc_md533", null ],
      [ "17. Test Case Derivation", "md_testing_2white__box_2dataflow__testing.html#autotoc_md534", null ],
      [ "18. Principal DU Traceability", "md_testing_2white__box_2dataflow__testing.html#autotoc_md535", null ],
      [ "19. Mathematical Test Oracle", "md_testing_2white__box_2dataflow__testing.html#autotoc_md536", null ],
      [ "20. Worked Data-flow Example", "md_testing_2white__box_2dataflow__testing.html#autotoc_md537", [
        [ "Initial Definitions at N5", "md_testing_2white__box_2dataflow__testing.html#autotoc_md538", null ],
        [ "First Iteration at N10", "md_testing_2white__box_2dataflow__testing.html#autotoc_md539", null ],
        [ "Redefinitions at N14", "md_testing_2white__box_2dataflow__testing.html#autotoc_md540", null ],
        [ "Second Iteration at N10", "md_testing_2white__box_2dataflow__testing.html#autotoc_md541", null ],
        [ "Final Definitions at N12", "md_testing_2white__box_2dataflow__testing.html#autotoc_md542", null ],
        [ "Returned Result at N13", "md_testing_2white__box_2dataflow__testing.html#autotoc_md543", null ]
      ] ],
      [ "21. Expected Test Results", "md_testing_2white__box_2dataflow__testing.html#autotoc_md544", null ],
      [ "22. Test Implementation", "md_testing_2white__box_2dataflow__testing.html#autotoc_md545", [
        [ "Numerical Tolerances", "md_testing_2white__box_2dataflow__testing.html#autotoc_md546", null ],
        [ "Implementation Files", "md_testing_2white__box_2dataflow__testing.html#autotoc_md547", null ]
      ] ],
      [ "23. Test Execution", "md_testing_2white__box_2dataflow__testing.html#autotoc_md548", null ],
      [ "24. Test Results", "md_testing_2white__box_2dataflow__testing.html#autotoc_md549", null ],
      [ "25. Coverage and Limitations", "md_testing_2white__box_2dataflow__testing.html#autotoc_md550", null ],
      [ "26. Reference", "md_testing_2white__box_2dataflow__testing.html#autotoc_md551", null ]
    ] ],
    [ "Basis Path Testing", "md_testing_2white__box_2path__testing.html", [
      [ "1. Introduction", "md_testing_2white__box_2path__testing.html#autotoc_md553", null ],
      [ "2. Function Under Test", "md_testing_2white__box_2path__testing.html#autotoc_md554", [
        [ "Source Code", "md_testing_2white__box_2path__testing.html#autotoc_md555", null ],
        [ "Function Selection", "md_testing_2white__box_2path__testing.html#autotoc_md556", null ]
      ] ],
      [ "3. Objective", "md_testing_2white__box_2path__testing.html#autotoc_md557", null ],
      [ "4. Input and Output Specification", "md_testing_2white__box_2path__testing.html#autotoc_md558", [
        [ "4.1 Inputs", "md_testing_2white__box_2path__testing.html#autotoc_md559", null ],
        [ "4.2 Outputs", "md_testing_2white__box_2path__testing.html#autotoc_md560", null ]
      ] ],
      [ "5. Assumptions and Constraints", "md_testing_2white__box_2path__testing.html#autotoc_md561", null ],
      [ "6. Mathematical Specification", "md_testing_2white__box_2path__testing.html#autotoc_md562", [
        [ "6.1 Iteration Equations", "md_testing_2white__box_2path__testing.html#autotoc_md563", null ]
      ] ],
      [ "7. Numbered Source Code", "md_testing_2white__box_2path__testing.html#autotoc_md564", null ],
      [ "8. Control Flow Graph", "md_testing_2white__box_2path__testing.html#autotoc_md565", null ],
      [ "9. Graph Edges", "md_testing_2white__box_2path__testing.html#autotoc_md566", null ],
      [ "10. Predicate Nodes", "md_testing_2white__box_2path__testing.html#autotoc_md567", null ],
      [ "11. Cyclomatic Complexity", "md_testing_2white__box_2path__testing.html#autotoc_md568", [
        [ "11.1 Edge and Node Method", "md_testing_2white__box_2path__testing.html#autotoc_md569", null ],
        [ "11.2 Predicate Method", "md_testing_2white__box_2path__testing.html#autotoc_md570", null ]
      ] ],
      [ "12. Independent Path Derivation", "md_testing_2white__box_2path__testing.html#autotoc_md571", [
        [ "IP1: Invalid Height", "md_testing_2white__box_2path__testing.html#autotoc_md572", null ],
        [ "IP2: Invalid Velocity", "md_testing_2white__box_2path__testing.html#autotoc_md573", null ],
        [ "IP3: Immediate Landing", "md_testing_2white__box_2path__testing.html#autotoc_md574", null ],
        [ "IP4: Short Upward Launch", "md_testing_2white__box_2path__testing.html#autotoc_md575", null ],
        [ "IP5: Single Iteration from Above Ground", "md_testing_2white__box_2path__testing.html#autotoc_md576", null ],
        [ "IP6: Multiple Iterations", "md_testing_2white__box_2path__testing.html#autotoc_md577", null ]
      ] ],
      [ "13. Feasibility Analysis", "md_testing_2white__box_2path__testing.html#autotoc_md578", null ],
      [ "14. Complete Test Cases", "md_testing_2white__box_2path__testing.html#autotoc_md579", [
        [ "14.1 Basis and Supplementary Tests", "md_testing_2white__box_2path__testing.html#autotoc_md580", null ]
      ] ],
      [ "15. Test Oracle", "md_testing_2white__box_2path__testing.html#autotoc_md581", [
        [ "15.1 P01: Invalid Height", "md_testing_2white__box_2path__testing.html#autotoc_md582", null ],
        [ "15.2 P02: Invalid Velocity", "md_testing_2white__box_2path__testing.html#autotoc_md583", null ],
        [ "15.3 P03: Immediate Landing", "md_testing_2white__box_2path__testing.html#autotoc_md584", null ],
        [ "15.4 P04: Short Upward Launch", "md_testing_2white__box_2path__testing.html#autotoc_md585", null ],
        [ "15.5 P05: Single Iteration", "md_testing_2white__box_2path__testing.html#autotoc_md586", null ],
        [ "15.6 P06: Multiple Iterations", "md_testing_2white__box_2path__testing.html#autotoc_md587", null ],
        [ "15.7 P07: Downward at Ground", "md_testing_2white__box_2path__testing.html#autotoc_md588", null ],
        [ "15.8 P08: Normal Upward Launch", "md_testing_2white__box_2path__testing.html#autotoc_md589", null ]
      ] ],
      [ "16. Complete Expected Output Table", "md_testing_2white__box_2path__testing.html#autotoc_md590", null ],
      [ "17. Loop Testing", "md_testing_2white__box_2path__testing.html#autotoc_md591", null ],
      [ "18. Predicate Outcome Coverage", "md_testing_2white__box_2path__testing.html#autotoc_md592", null ],
      [ "19. Test Implementation", "md_testing_2white__box_2path__testing.html#autotoc_md593", [
        [ "Implementation Files", "md_testing_2white__box_2path__testing.html#autotoc_md594", null ]
      ] ],
      [ "20. Test Execution", "md_testing_2white__box_2path__testing.html#autotoc_md595", null ],
      [ "21. Test Results", "md_testing_2white__box_2path__testing.html#autotoc_md596", null ],
      [ "22. Coverage and Limitations", "md_testing_2white__box_2path__testing.html#autotoc_md597", null ],
      [ "23. Reference", "md_testing_2white__box_2path__testing.html#autotoc_md598", null ]
    ] ],
    [ "Backward Slice Testing", "md_testing_2white__box_2slice__testing.html", [
      [ "1. Introduction", "md_testing_2white__box_2slice__testing.html#autotoc_md600", null ],
      [ "2. Function Under Test", "md_testing_2white__box_2slice__testing.html#autotoc_md601", [
        [ "Source Code", "md_testing_2white__box_2slice__testing.html#autotoc_md602", null ]
      ] ],
      [ "3. Objectives", "md_testing_2white__box_2slice__testing.html#autotoc_md603", null ],
      [ "4. Assumptions and Constraints", "md_testing_2white__box_2slice__testing.html#autotoc_md604", null ],
      [ "5. Program Slicing Techniques", "md_testing_2white__box_2slice__testing.html#autotoc_md605", [
        [ "5.1 Static Backward Slicing", "md_testing_2white__box_2slice__testing.html#autotoc_md606", null ],
        [ "5.2 Static Forward Slicing", "md_testing_2white__box_2slice__testing.html#autotoc_md607", null ],
        [ "5.3 Dynamic Backward Slicing", "md_testing_2white__box_2slice__testing.html#autotoc_md608", null ],
        [ "5.4 Dynamic Forward Slicing", "md_testing_2white__box_2slice__testing.html#autotoc_md609", null ],
        [ "5.5 Technique Selection", "md_testing_2white__box_2slice__testing.html#autotoc_md610", null ]
      ] ],
      [ "6. Slicing Criterion", "md_testing_2white__box_2slice__testing.html#autotoc_md611", null ],
      [ "7. Selected Slicing Criteria", "md_testing_2white__box_2slice__testing.html#autotoc_md612", null ],
      [ "8. Dependency Types", "md_testing_2white__box_2slice__testing.html#autotoc_md613", [
        [ "8.1 Data Dependency", "md_testing_2white__box_2slice__testing.html#autotoc_md614", null ],
        [ "8.2 Control Dependency", "md_testing_2white__box_2slice__testing.html#autotoc_md615", null ],
        [ "8.3 Transitive Dependency", "md_testing_2white__box_2slice__testing.html#autotoc_md616", null ]
      ] ],
      [ "9. Numbered Statement Groups", "md_testing_2white__box_2slice__testing.html#autotoc_md617", null ],
      [ "10. Backward Slice Derivation Method", "md_testing_2white__box_2slice__testing.html#autotoc_md618", null ],
      [ "11. Slice S1: Landing Time", "md_testing_2white__box_2slice__testing.html#autotoc_md619", [
        [ "11.1 Criterion", "md_testing_2white__box_2slice__testing.html#autotoc_md620", null ],
        [ "11.2 Direct Dependencies", "md_testing_2white__box_2slice__testing.html#autotoc_md621", null ],
        [ "11.3 Indirect Dependencies", "md_testing_2white__box_2slice__testing.html#autotoc_md622", null ],
        [ "11.4 Relevant Statement Groups", "md_testing_2white__box_2slice__testing.html#autotoc_md623", null ],
        [ "11.5 Irrelevant Statement Groups", "md_testing_2white__box_2slice__testing.html#autotoc_md624", null ],
        [ "11.6 Output-Specific Statement Representation", "md_testing_2white__box_2slice__testing.html#autotoc_md625", null ],
        [ "11.7 Slice Diagram", "md_testing_2white__box_2slice__testing.html#autotoc_md626", null ],
        [ "11.8 Selected Tests", "md_testing_2white__box_2slice__testing.html#autotoc_md627", null ]
      ] ],
      [ "12. Slice S2: Final Velocity", "md_testing_2white__box_2slice__testing.html#autotoc_md628", [
        [ "12.1 Criterion", "md_testing_2white__box_2slice__testing.html#autotoc_md629", null ],
        [ "12.2 Direct Dependencies", "md_testing_2white__box_2slice__testing.html#autotoc_md630", null ],
        [ "12.3 Indirect Dependencies", "md_testing_2white__box_2slice__testing.html#autotoc_md631", null ],
        [ "12.4 Relevant Statement Groups", "md_testing_2white__box_2slice__testing.html#autotoc_md632", null ],
        [ "12.5 Irrelevant Statement Groups", "md_testing_2white__box_2slice__testing.html#autotoc_md633", null ],
        [ "12.6 Output-Specific Statement Representation", "md_testing_2white__box_2slice__testing.html#autotoc_md634", null ],
        [ "12.7 Slice Diagram", "md_testing_2white__box_2slice__testing.html#autotoc_md635", null ],
        [ "12.8 Selected Tests", "md_testing_2white__box_2slice__testing.html#autotoc_md636", null ]
      ] ],
      [ "13. Slice S3: Simulation Step Count", "md_testing_2white__box_2slice__testing.html#autotoc_md637", [
        [ "13.1 Criterion", "md_testing_2white__box_2slice__testing.html#autotoc_md638", null ],
        [ "13.2 Direct Dependencies", "md_testing_2white__box_2slice__testing.html#autotoc_md639", null ],
        [ "13.3 Indirect Dependencies", "md_testing_2white__box_2slice__testing.html#autotoc_md640", null ],
        [ "13.4 Relevant Statement Groups", "md_testing_2white__box_2slice__testing.html#autotoc_md641", null ],
        [ "13.5 Irrelevant Statement Groups", "md_testing_2white__box_2slice__testing.html#autotoc_md642", null ],
        [ "13.6 Output-Specific Statement Representation", "md_testing_2white__box_2slice__testing.html#autotoc_md643", null ],
        [ "13.7 Slice Diagram", "md_testing_2white__box_2slice__testing.html#autotoc_md644", null ],
        [ "13.8 Selected Tests", "md_testing_2white__box_2slice__testing.html#autotoc_md645", null ]
      ] ],
      [ "14. Complete Slice Dependency Matrix", "md_testing_2white__box_2slice__testing.html#autotoc_md646", null ],
      [ "15. Comparison of the Three Slices", "md_testing_2white__box_2slice__testing.html#autotoc_md647", null ],
      [ "16. Test Case Derivation", "md_testing_2white__box_2slice__testing.html#autotoc_md648", [
        [ "16.1 Time Slice", "md_testing_2white__box_2slice__testing.html#autotoc_md649", null ],
        [ "16.2 Velocity Slice", "md_testing_2white__box_2slice__testing.html#autotoc_md650", null ],
        [ "16.3 Step Slice", "md_testing_2white__box_2slice__testing.html#autotoc_md651", null ]
      ] ],
      [ "17. Complete Test Cases", "md_testing_2white__box_2slice__testing.html#autotoc_md652", null ],
      [ "18. Test Case Traceability", "md_testing_2white__box_2slice__testing.html#autotoc_md653", null ],
      [ "19. Mathematical Test Oracle", "md_testing_2white__box_2slice__testing.html#autotoc_md654", [
        [ "19.1 ST01: Initial Time", "md_testing_2white__box_2slice__testing.html#autotoc_md655", null ],
        [ "19.2 ST02: Free-Fall Time", "md_testing_2white__box_2slice__testing.html#autotoc_md656", null ],
        [ "19.3 ST03: Upward Launch Time", "md_testing_2white__box_2slice__testing.html#autotoc_md657", null ],
        [ "19.4 ST04: Initial Velocity", "md_testing_2white__box_2slice__testing.html#autotoc_md658", null ],
        [ "19.5 ST05: Free-Fall Velocity", "md_testing_2white__box_2slice__testing.html#autotoc_md659", null ],
        [ "19.6 ST06: Upward Launch Velocity", "md_testing_2white__box_2slice__testing.html#autotoc_md660", null ],
        [ "19.7 ST07: Zero Steps", "md_testing_2white__box_2slice__testing.html#autotoc_md661", null ],
        [ "19.8 ST08: Single Step", "md_testing_2white__box_2slice__testing.html#autotoc_md662", null ],
        [ "19.9 ST09: Multiple Steps", "md_testing_2white__box_2slice__testing.html#autotoc_md663", null ]
      ] ],
      [ "20. Test Implementation", "md_testing_2white__box_2slice__testing.html#autotoc_md664", [
        [ "Assertions", "md_testing_2white__box_2slice__testing.html#autotoc_md665", null ],
        [ "Implementation Files", "md_testing_2white__box_2slice__testing.html#autotoc_md666", null ]
      ] ],
      [ "21. Test Execution", "md_testing_2white__box_2slice__testing.html#autotoc_md667", null ],
      [ "22. Test Results", "md_testing_2white__box_2slice__testing.html#autotoc_md668", null ],
      [ "23. Relationship to Other White-Box Techniques", "md_testing_2white__box_2slice__testing.html#autotoc_md669", null ],
      [ "24. Coverage and Limitations", "md_testing_2white__box_2slice__testing.html#autotoc_md670", null ],
      [ "25. Related Documentation", "md_testing_2white__box_2slice__testing.html#autotoc_md671", null ],
      [ "26. Reference", "md_testing_2white__box_2slice__testing.html#autotoc_md672", null ]
    ] ],
    [ "Software Testing Plan", "md_TESTING.html", [
      [ "1. Project Information", "md_TESTING.html#autotoc_md700", null ],
      [ "2. Testing Objectives", "md_TESTING.html#autotoc_md701", null ],
      [ "3. Testing Architecture", "md_TESTING.html#autotoc_md702", null ],
      [ "4. Test Environment", "md_TESTING.html#autotoc_md703", null ],
      [ "5. Test Scope", "md_TESTING.html#autotoc_md704", null ],
      [ "6. Regression Test Summary", "md_TESTING.html#autotoc_md705", null ],
      [ "7. Initial Unit Testing", "md_TESTING.html#autotoc_md706", null ],
      [ "8. Black-Box Testing", "md_TESTING.html#autotoc_md707", [
        [ "Detailed Testing Documents", "md_TESTING.html#autotoc_md708", null ],
        [ "Execution Evidence", "md_TESTING.html#autotoc_md709", null ]
      ] ],
      [ "9. White-Box Testing", "md_TESTING.html#autotoc_md710", [
        [ "Detailed Testing Documents", "md_TESTING.html#autotoc_md711", null ],
        [ "Execution Evidence", "md_TESTING.html#autotoc_md712", null ]
      ] ],
      [ "10. Integration Testing", "md_TESTING.html#autotoc_md713", null ],
      [ "11. System Testing", "md_TESTING.html#autotoc_md714", null ],
      [ "12. Object-Oriented Testing", "md_TESTING.html#autotoc_md715", [
        [ "Detailed Testing Documents", "md_TESTING.html#autotoc_md716", null ]
      ] ],
      [ "13. Use Cases and Traceability", "md_TESTING.html#autotoc_md717", null ],
      [ "14. Test Oracles", "md_TESTING.html#autotoc_md718", null ],
      [ "15. Code Coverage", "md_TESTING.html#autotoc_md719", null ],
      [ "16. Code Quality Verification", "md_TESTING.html#autotoc_md720", null ],
      [ "17. Dependency Management", "md_TESTING.html#autotoc_md721", null ],
      [ "18. Software Documentation", "md_TESTING.html#autotoc_md722", null ],
      [ "19. Software Package Verification", "md_TESTING.html#autotoc_md723", null ],
      [ "20. Continuous Integration and Delivery", "md_TESTING.html#autotoc_md724", null ],
      [ "21. Test Execution", "md_TESTING.html#autotoc_md725", null ],
      [ "22. Completion Criteria", "md_TESTING.html#autotoc_md726", null ],
      [ "23. Testing Limitations", "md_TESTING.html#autotoc_md727", null ],
      [ "24. Reference", "md_TESTING.html#autotoc_md728", null ]
    ] ],
    [ "Extended Use Case Specifications", "md_docs_2use__cases.html", [
      [ "1. Introduction", "md_docs_2use__cases.html#autotoc_md730", null ],
      [ "2. System Actor", "md_docs_2use__cases.html#autotoc_md731", null ],
      [ "3. Use Case Diagram", "md_docs_2use__cases.html#autotoc_md732", null ],
      [ "4. Primary Use Cases", "md_docs_2use__cases.html#autotoc_md733", [
        [ "UC01 - Calculate Acceleration", "md_docs_2use__cases.html#autotoc_md734", [
          [ "Main Success Scenario", "md_docs_2use__cases.html#autotoc_md735", null ],
          [ "Alternative Flow", "md_docs_2use__cases.html#autotoc_md736", null ],
          [ "Constraints", "md_docs_2use__cases.html#autotoc_md737", null ],
          [ "Related Tests", "md_docs_2use__cases.html#autotoc_md738", null ]
        ] ],
        [ "UC02 - Calculate Aerodynamic Drag", "md_docs_2use__cases.html#autotoc_md740", [
          [ "Main Success Scenario", "md_docs_2use__cases.html#autotoc_md741", null ],
          [ "Alternative Flow", "md_docs_2use__cases.html#autotoc_md742", null ],
          [ "Constraints", "md_docs_2use__cases.html#autotoc_md743", null ],
          [ "Related Tests", "md_docs_2use__cases.html#autotoc_md744", null ]
        ] ],
        [ "UC03 - Simulate Cannonball Landing", "md_docs_2use__cases.html#autotoc_md746", [
          [ "Main Success Scenario", "md_docs_2use__cases.html#autotoc_md747", null ],
          [ "Alternative Flow A - Invalid Input", "md_docs_2use__cases.html#autotoc_md748", null ],
          [ "Alternative Flow B - Immediate Landing", "md_docs_2use__cases.html#autotoc_md749", null ],
          [ "Constraints", "md_docs_2use__cases.html#autotoc_md750", null ],
          [ "Related Tests", "md_docs_2use__cases.html#autotoc_md751", null ]
        ] ],
        [ "UC04 - Calculate Motion Step", "md_docs_2use__cases.html#autotoc_md753", [
          [ "Main Success Scenario", "md_docs_2use__cases.html#autotoc_md754", null ],
          [ "Alternative Flow", "md_docs_2use__cases.html#autotoc_md755", null ],
          [ "Constraints", "md_docs_2use__cases.html#autotoc_md756", null ],
          [ "Related Tests", "md_docs_2use__cases.html#autotoc_md757", null ]
        ] ],
        [ "UC05 - Display Application Help", "md_docs_2use__cases.html#autotoc_md759", [
          [ "Main Success Scenario", "md_docs_2use__cases.html#autotoc_md760", null ],
          [ "Alternative Flow", "md_docs_2use__cases.html#autotoc_md761", null ],
          [ "Related Tests", "md_docs_2use__cases.html#autotoc_md762", null ]
        ] ],
        [ "UC06 - Perform Numerical Integration", "md_docs_2use__cases.html#autotoc_md764", [
          [ "Main Success Scenario", "md_docs_2use__cases.html#autotoc_md765", null ],
          [ "Alternative Flow A - Midpoint", "md_docs_2use__cases.html#autotoc_md766", null ],
          [ "Alternative Flow B - Trapezoid", "md_docs_2use__cases.html#autotoc_md767", null ],
          [ "Alternative Flow C - Simpson", "md_docs_2use__cases.html#autotoc_md768", null ],
          [ "Exception Flow", "md_docs_2use__cases.html#autotoc_md769", null ],
          [ "Constraints", "md_docs_2use__cases.html#autotoc_md770", null ],
          [ "Related Tests", "md_docs_2use__cases.html#autotoc_md771", null ]
        ] ]
      ] ],
      [ "5. Conditional Extensions", "md_docs_2use__cases.html#autotoc_md772", [
        [ "EUC01 - Handle Invalid Input", "md_docs_2use__cases.html#autotoc_md773", null ],
        [ "EUC02 - Handle Immediate Landing", "md_docs_2use__cases.html#autotoc_md774", null ],
        [ "EUC03 - Handle Unsupported Integration Method", "md_docs_2use__cases.html#autotoc_md775", null ],
        [ "EUC04 - Handle Numerical Overflow", "md_docs_2use__cases.html#autotoc_md776", null ]
      ] ],
      [ "6. Implementation Limitations", "md_docs_2use__cases.html#autotoc_md777", null ]
    ] ],
    [ "Requirements Traceability Matrix", "md_docs_2traceability__matrix.html", [
      [ "1. Objective", "md_docs_2traceability__matrix.html#autotoc_md779", null ],
      [ "2. Functional Requirements", "md_docs_2traceability__matrix.html#autotoc_md780", null ],
      [ "3. Implementation Traceability", "md_docs_2traceability__matrix.html#autotoc_md781", null ],
      [ "4. Quality Requirements", "md_docs_2traceability__matrix.html#autotoc_md782", null ],
      [ "5. Evidence", "md_docs_2traceability__matrix.html#autotoc_md783", null ],
      [ "6. Limitations", "md_docs_2traceability__matrix.html#autotoc_md784", null ]
    ] ],
    [ "Software Documentation", "md_docs_2documentation.html", [
      [ "Objective", "md_docs_2documentation.html#autotoc_md786", null ],
      [ "Documentation Tools", "md_docs_2documentation.html#autotoc_md787", null ],
      [ "Documentation Scope", "md_docs_2documentation.html#autotoc_md788", null ],
      [ "Object-Oriented Architecture", "md_docs_2documentation.html#autotoc_md789", null ],
      [ "Generated Diagrams", "md_docs_2documentation.html#autotoc_md790", null ],
      [ "Generation Procedure", "md_docs_2documentation.html#autotoc_md791", null ],
      [ "Evidence", "md_docs_2documentation.html#autotoc_md792", null ],
      [ "Maintenance", "md_docs_2documentation.html#autotoc_md793", null ]
    ] ],
    [ "Software Packaging and Distribution", "md_packaging_2packaging.html", [
      [ "Objective", "md_packaging_2packaging.html#autotoc_md795", null ],
      [ "Packaging Tools", "md_packaging_2packaging.html#autotoc_md796", null ],
      [ "Distribution Formats", "md_packaging_2packaging.html#autotoc_md797", null ],
      [ "Package Version", "md_packaging_2packaging.html#autotoc_md798", null ],
      [ "Packaging Process", "md_packaging_2packaging.html#autotoc_md799", null ],
      [ "Package Verification", "md_packaging_2packaging.html#autotoc_md800", null ],
      [ "Installation Testing", "md_packaging_2packaging.html#autotoc_md801", null ],
      [ "Build Instructions", "md_packaging_2packaging.html#autotoc_md802", null ],
      [ "Installation Instructions", "md_packaging_2packaging.html#autotoc_md803", null ],
      [ "Limitations", "md_packaging_2packaging.html#autotoc_md804", null ],
      [ "Evidence", "md_packaging_2packaging.html#autotoc_md805", null ]
    ] ],
    [ "Artificial Intelligence Assistance Disclosure", "md_AI.html", [
      [ "Project Information", "md_AI.html#autotoc_md807", null ],
      [ "AI Tool", "md_AI.html#autotoc_md808", null ],
      [ "Areas of Assistance", "md_AI.html#autotoc_md809", null ],
      [ "Verification", "md_AI.html#autotoc_md810", null ],
      [ "Responsibility", "md_AI.html#autotoc_md811", null ]
    ] ],
    [ "Classes", "annotated.html", [
      [ "Class List", "annotated.html", "annotated_dup" ],
      [ "Class Index", "classes.html", null ],
      [ "Class Hierarchy", "hierarchy.html", "hierarchy" ],
      [ "Class Members", "functions.html", [
        [ "All", "functions.html", null ],
        [ "Functions", "functions_func.html", null ],
        [ "Variables", "functions_vars.html", null ]
      ] ]
    ] ],
    [ "Files", "files.html", [
      [ "File List", "files.html", "files_dup" ],
      [ "File Members", "globals.html", [
        [ "All", "globals.html", null ],
        [ "Functions", "globals_func.html", null ]
      ] ]
    ] ]
  ] ]
];

var NAVTREEINDEX =
[
"Integrator_8cpp.html",
"md_testing_2black__box_2boundary__value.html",
"md_testing_2integration_2integration__testing.html#autotoc_md250",
"md_testing_2system_2system__testing.html#autotoc_md500",
"testing_2oop_2unit_2test_8cpp.html#a315eacb110a6b9e8e801d1ea01f0fd12"
];

var SYNCONMSG = 'click to disable panel synchronisation';
var SYNCOFFMSG = 'click to enable panel synchronisation';