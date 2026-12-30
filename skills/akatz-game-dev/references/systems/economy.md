# Economy and save integrity

Track what enters, leaves and survives a run.

For each resource specify source event, spend, persistence and the decision it buys. Track opening balance + gains − costs = closing balance. Model a cautious player, a skilled player and repeated failures. Flag resources that pile up without useful spending or gate recovery after a loss.

Contrast vertical power with horizontal options. A stronger motor reduces traversal time. A reverse thruster opens a new path. Introduce constraints that make the new option matter before adding a larger price.

Give each settlement an ID. Commit the spent balance, unlock and consumed settlement together. Keep versioned saves, validate loaded IDs, migrate a copy and preserve the last readable state if migration fails. Simulate interrupted writes on disposable profiles.

## Playtest

Apply the same reward twice, reload mid-purchase and open an older save. Compare balances, unlocked choices and the next reachable goal. Check for a retry that mints currency.

## Try asking

Trace a failed dive and two extractions through the wallet. Interrupt a purchase and prove the player keeps exactly one copy of its outcome.

## References

[Jake Steinerman (@jasteinerman)](../sources.md#p7) · [Gogna (@gognaa)](../sources.md#p4)
