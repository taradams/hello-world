// Core logic for the Feature Request Board.
// Kept separate from the UI so it can be tested automatically.

function addRequest(requests, title) {
  const clean = (title || "").trim();
  if (!clean) return requests; // ignore empty titles
  const id = requests.length ? Math.max(...requests.map(r => r.id)) + 1 : 1;
  return [...requests, { id, title: clean, votes: 0 }];
}

function upvote(requests, id) {
  return requests.map(r => (r.id === id ? { ...r, votes: r.votes + 1 } : r));
}

function removeRequest(requests, id) {
  return requests.filter(r => r.id !== id);
}

// Highest votes first; ties keep the order they were added.
function sortByVotes(requests) {
  return [...requests].sort((a, b) => b.votes - a.votes || a.id - b.id);
}

if (typeof module !== "undefined") {
  module.exports = { addRequest, upvote, removeRequest, sortByVotes };
}
