# The country check reads only the Student's own Individual Purchases, and any one of them is enough

A Student with an Enrollment loses Course Access when a discounted Purchase is used from another country (ADR-0009). An Enrollment doesn't record which Purchase granted it (ADR-0004), so we decided which Purchases count. The check reads only the Student's own Individual Purchases that have no Approved Refund Request, and the Student keeps Course Access if any one of them allows it. A Claimed Seat is never checked against its Team Licence's country, even though Team Licences are also discounted by country.

## Considered Options

- **Read whichever Purchase the database returns first.** This is what the code used to do. It could pick a Team Licence the Student bought for others, or a Purchase that had already been refunded.
- **Check Claimed Seats against the Team Licence's country.** Rejected for now. It would lock out team members the moment they travel, and the Team Admin, not the Student, chose where the licence was bought. That would be a policy change, not a bug fix.

## Consequences

A Student who paid full price once is never locked out by an older discounted Purchase. A Team Licence bought at a discount can be used from any country.
