# Shared state and reconnection

Choose who settles each contested event before sending messages.

For a casual co-op prototype, assign an owner for each pickup and a session authority for settlement. Give events a session epoch, sequence and stable ID. Send player intents to the authority and distribute accepted outcomes. Keep local anticipation provisional until confirmed.

A peer transport such as Trystero connects participants. Define ordering, state repair and host exit separately. Send a versioned snapshot plus newer events to late joiners. If trust matters, use an appropriate authoritative service. Keep solo mode independent when networking is optional.

## Playtest

Use two clients to grab one item. Inject duplication, delay and reordering. Disconnect the host and reconnect a stale client. Compare inventories, last applied IDs and the visible recovery path.

## Try asking

Prototype a co-op treasure pickup. Show why two simultaneous claims and a reconnect still produce one reward.

## References

[dmotz/trystero](../sources.md#r19) · [Jake Steinerman (@jasteinerman)](../sources.md#p7)
