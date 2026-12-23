# Strategy

## Approach
Make the prompt reusable for any subject via a literal [subject] placeholder, then spend the whole budget on photographic specificity instead of quality adjectives: an action (caught mid-task), a light direction (side window light), atmosphere you can see (dust hanging in the air), and one worn prop. No generic filler words are used, and main.ts rejects them if they ever creep in.

## Why it works
Image models render what is named. "Mid-task" forces a candid moment rather than a posed portrait, side light forces modelling and shadow, hanging dust forces depth, and the chipped blue enamel mug forces a lived-in, imperfect object with a specific colour and material — the kind of detail that makes any subject feel photographed in a real place. Line 2 names that forced detail verbatim from line 1, and main.ts verifies the substring match.

## Character budget
Gate: two lines, 140 characters total including the newline. The entry uses 135 characters (107 + newline + 27), leaving 5 characters of headroom while keeping the placeholder, light, dust, and mug intact.

Validated locally before submission.
