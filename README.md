# Fundamentals of Web Design - Assignment 4

Student Name: Aditya Kumar Yadav

Course: Dual Degree Btech+Mtech Cse

Section:-E

## Q1 - Digit Gatekeeper
Approach:
- Read L, R, and K using `prompt()`.
- Iterate through each number from L to R (inclusive).
- Count numbers that are divisible by K, contain no digit 0, and have a prime digit-sum.
- Display the count using `alert()`.

Time Complexity:
- O((R - L + 1) * d), where d is the number of digits per number.

## Q2 - Roll-Seed Lock
Approach:
- Read N and seed.
- Perform 3 transformations based on parity of the current number.
- Check whether final number is three-digit and its middle digit equals seed.
- Output `YES, <number>` or `NO, <number>` using `alert()`.

Time Complexity:
- O(1), because exactly 3 iterations are performed.

## Q3 - Mirror Corridor
Approach:
- Read N and K.
- Try values of X from 0 to 100000.
- For each X, check if N + X is palindrome and divisible by K.
- Output smallest valid X, or -1 if none exists.

Time Complexity:
- O(100001 * d), where d is the digit count used in palindrome checking.

## Q4 - Fare Calculator
Approach:
- Read base, distance, minutesLate, and seed.
- Compute fare in required order: base formula, late fee, distance surcharge, seed adjustment.
- Round up final fare to nearest multiple of 5.
- Show final fare with `alert()`.

Time Complexity:
- O(1), constant-time arithmetic and condition checks.

## Q5 - Skipping Numbers
Approach:
- Read N and seed, compute skip divisor as (seed + 2).
- Increment m from 1 upward.
- Add m to sum only when m is not a multiple of (seed + 2).
- Stop when sum >= N and output m and sum.

Time Complexity:
- O(m), where m is the smallest value that satisfies the condition.

## Q6 - Contest Score Judge
Approach:
- Read a, b, and c.
- Compute score = 3a + b - 2c.
- Clamp to 0 if negative, apply submission penalty if total submissions exceed 50.
- Output final score and PASS/FAIL based on score >= 60.

Time Complexity:
- O(1), constant-time arithmetic and condition checks.

## Run Notes
- Each file is independent and can run in browser console or through a script tag.
- Input is taken only via `prompt()` and output is shown only via `alert()`.
