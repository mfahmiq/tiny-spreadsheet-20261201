# Tournament (14 candidates; criteria: practice exactness, size, determinism, speed)
1 faithful sheet.mjs port · 2 baseline · 3 +coercions · 4 +cycles · 5 +both, type-0 lookup · 6 dynamic cycles · 7 codegen · 8 Kahn · 9 recursion+fixup · 10 RPN · 11 Pratt · 12 fixpoint · 13 binary lookup · 14 plain-only
R1: 1>2, 3>4, 5>6, 8>7, 9>10, 11>12, 13>14 · R2: 5>3, 8>9, 11>13 (1 bye) · SF: 1>5, 11>8 · Final: 1>11. Champion: 1.
Why: 1: 1,000,000 practice (baseline 300,000). 6/9/12 wrong on static-graph #CIRC!. 7: error order. 5: approx lookup. 13: no gain. 11: bigger parser.
