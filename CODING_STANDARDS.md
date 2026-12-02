# Coding standards

Rules that `npm run check` can't enforce. Words follow
[GLOSSARY.md](./GLOSSARY.md).

## Routes and data

### Validate input with zod

Run route params, search params, form data and request bodies through a zod
schema before using them. Never use `Number(...)` or `as string` on raw input.

### Throw on failure

When a loader or action can't continue, throw a response like
`throw data("Not found", { status: 404 })`. Don't return an error object.

### Get module data from the module

If a module in `app/modules/` owns some data, routes ask the module for it.
They don't query the database for it themselves.

### No queries in a loop

Load a list with one query, using a join or `IN`.

### Paginate growing lists

Add a `limit` to any query whose results grow over time, like Enrollments,
Notes or Students on a course.

### Use a transaction for linked writes

If two writes must both happen or neither, put them in one transaction.

### Soft-delete course content

Mark courses, modules, lessons and Discussion Questions as deleted instead of
deleting them, because other people's Notes and Bookmarks point at them.

### Use schema enums for statuses

Compare statuses with the enums in `app/db/schema.ts`, never string literals.

## Design

### Compute, don't store

If a value can be worked out from another value, work it out instead of
storing a copy.

### One function per behaviour

If a `mode` flag or `variant` prop changes what a function or component does,
split it in two.

### Keep render pure

Components only compute their output. Fetches, writes and timers go in
effects or actions.

### Don't change what you're given

Copy a parameter or prop before changing it.

### No hidden defaults

If every caller should choose a value, make the parameter required.

### Use semantic HTML

Use `button`, `nav`, `ul` and friends, not a `div` with `onClick`.

## Comments and errors

### Comment why, not what

Clear names should explain what the code does. Comments explain why.

### Catch specific errors

Only catch the errors you expect and know how to handle.

### Log the whole error

Log the error object, not just its message, so the stack trace is kept.

## Tests

### Set up module tests through the module

Tests in `app/modules/` create their data with the module's own functions,
not direct database inserts.

### Keep fixtures local

Put test data in the test that uses it, not in a shared fixture.

### Test our code, not the library

Don't write tests that would pass without any of our logic.
