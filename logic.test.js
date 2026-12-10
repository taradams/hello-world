const test = require("node:test");
const assert = require("node:assert");
const { addRequest, upvote, removeRequest, sortByVotes } = require("./logic");

test("adds a request with zero votes", () => {
  const list = addRequest([], "Dark mode");
  assert.deepStrictEqual(list, [{ id: 1, title: "Dark mode", votes: 0 }]);
});

test("ignores blank titles", () => {
  assert.deepStrictEqual(addRequest([], "   "), []);
});

test("upvotes only the chosen request", () => {
  let list = addRequest(addRequest([], "A"), "B");
  list = upvote(list, 2);
  assert.strictEqual(list[0].votes, 0);
  assert.strictEqual(list[1].votes, 1);
});

test("removes a request", () => {
  const list = removeRequest(addRequest([], "A"), 1);
  assert.deepStrictEqual(list, []);
});

test("sorts by votes, highest first", () => {
  let list = addRequest(addRequest([], "A"), "B");
  list = upvote(list, 2);
  assert.deepStrictEqual(sortByVotes(list).map(r => r.title), ["B", "A"]);
});
