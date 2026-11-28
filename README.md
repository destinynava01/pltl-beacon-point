# Beacon Point

**Around the Circle** for Pre-Calculus (angles, radians and the unit circle). Every team keeps a lighthouse on a rocky
point at night. The beam swings to every angle the team works out, and every right answer guides a ship into the
team's harbor.

## Rounds (the leader picks; every team gets its own angles and numbers)

1. **Set the beam:** degrees to radians, radians to degrees, and a negative angle or one past a full turn.
2. **Find the ship:** the quadrant of an angle in radians, a reference angle, and a coterminal angle in [0, 2π).
3. **Read the light:** exact sin, cos and tan of the special angles (including "undefined").
4. **Signal flags:** the quadrant from two signs, an exact sec, csc or cot, and a value from a right triangle in a
   given quadrant.
5. **Range of the beam:** arc length, sector area, and linear speed.

Exact answers are typed the way they'd be written (`5pi/6`, `-sqrt(3)/2`, `2√3/3`, `undefined`) with a live preview,
and checked by value, so any equivalent exact form counts. Rounded decimals are told to give the exact value, and
typing `sin(...)` into an answer doesn't count. Arc lengths, areas and speeds can be decimals or use π. Common slips
get their own feedback: multiplying by 180/π instead of π/180, the wrong sign for the quadrant, sin and cos swapped,
tan and cot swapped, degrees in s = rθ, a missing ½ in the sector area, a missing 2π in the speed.

One student per team is the **lead keeper** and sends each answer; the role rotates every step. Wrong tries cost a
quarter of a step's 50 points; after three, the team can see the answer (0 points, and that ship stays at sea). Every
game opens with the how-to slides. Leaders can write scenarios (`/scenarios`) that reviewers approve (`/review`), and
report a problem from the peek or the results.

## Pages

| Path | Who | What |
|---|---|---|
| `/` | Leader | Lobby (teams, rounds, clock, scenarios), then the projector with every team's lighthouse, then the results |
| `/join` | Students | Join with the code, work each step, answer when you're the lead keeper |
| `/scenarios` | Leaders | Reword a step or write a question, with a live preview |
| `/review` | Reviewers | Approve leader scenarios, and see a fresh example of every built-in step |

## Backend

The backend lives in the `supabase-backend` repository: the tables `bp_*`, the functions `bp-game` and `bp-play`, and
the rules in `_shared/beaconPoint.ts` (tests in `_shared/beaconPoint_test.ts`). The typed-math parser `src/mathExpr.js`
is the same file as `_shared/mathExpr.js`.

## Setup

Copy `.env.example` to `.env.local` with the shared Supabase project's URL and publishable key, then `npm install` and
`npm run dev`. On Vercel, set the same two variables.
