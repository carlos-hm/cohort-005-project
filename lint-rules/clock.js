// A module function that reads the clock itself cannot be tested at a fixed
// moment. It takes the time as an argument, and the route, at the edge,
// passes `new Date()` in. Test files are skipped. See "Inject the clock" in
// CODING_STANDARDS.md.

const isDateNow = (node) =>
  node.callee.type === "MemberExpression" &&
  !node.callee.computed &&
  node.callee.object.type === "Identifier" &&
  node.callee.object.name === "Date" &&
  node.callee.property.name === "now";

const isBareNewDate = (node) =>
  node.callee.type === "Identifier" &&
  node.callee.name === "Date" &&
  node.arguments.length === 0;

const noAmbientNow = {
  meta: {
    type: "problem",
    messages: {
      ambient:
        "Inject the clock: take the time as an argument (a `now: Date` parameter) and let the route pass `new Date()` in.",
    },
  },
  create(context) {
    // Tests build their own dates; the rule is about the code under test.
    if (/\/tests\//.test(context.filename)) return {};
    return {
      CallExpression(node) {
        if (isDateNow(node)) context.report({ node, messageId: "ambient" });
      },
      NewExpression(node) {
        if (isBareNewDate(node)) context.report({ node, messageId: "ambient" });
      },
    };
  },
};

export default {
  meta: { name: "clock" },
  rules: { "no-ambient-now": noAmbientNow },
};
