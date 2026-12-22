const test = require("node:test");
const assert = require("node:assert");
const { greet } = require("./script.js");

test("greet() says hello to a name", () => {
  assert.strictEqual(greet("Ali"), "Hello, Ali!");
});