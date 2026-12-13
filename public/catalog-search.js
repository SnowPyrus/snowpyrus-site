// Reuse the rendered directory, including English terms and chapter names.
const search = document.querySelector(".catalog-search");
const query = document.getElementById("lesson-query");
const clearQuery = search.querySelector("button");
const statusLine = search.querySelector('[role="status"]');
const results = document.getElementById("lesson-results");
const normalize = text => text.normalize("NFKC").toLowerCase();
const lessons = [];

for (const list of document.querySelectorAll("#textbooks .catalog-sections")) {
  const chapter = list.closest("details");
  const book = chapter.parentElement.closest("details");
  const context = book.querySelector("summary").textContent + " · " + chapter.querySelector("summary").textContent;
  for (const anchor of list.querySelectorAll("a.catalog-label")) {
    const number = anchor.parentElement.querySelector(".lesson-number").textContent;
    const title = anchor.textContent;
    // A copied Chinese heading omits the English terms interleaved in the catalog.
    const heading = title.replace(/ \([^()]*\)(?: (?=[\u4e00-\u9fff]))?/g, "");
    lessons.push({ anchor, number, context, text: normalize([context, title, heading].join(" ")) });
  }
}

function resultList(matches) {
  const list = document.createElement("ul");
  for (const { anchor, number, context } of matches) {
    const row = document.createElement("li");
    const note = document.createElement("small");
    note.textContent = context + " · " + number;
    row.append(anchor.cloneNode(true), note);
    list.append(row);
  }
  return list;
}

function updateResults() {
  const keywords = normalize(query.value).trim();
  clearQuery.hidden = !query.value;
  results.replaceChildren();
  if (!keywords) {
    statusLine.textContent = "";
    return;
  }

  const terms = keywords.split(/\s+/);
  const matches = lessons.filter(lesson => terms.every(term =>
    /^\d+\.\d+$/.test(term) ? lesson.number === term : lesson.text.includes(term)
  ));
  if (!matches.length) {
    statusLine.textContent = "没有匹配的讲义。试试更短的词，或在下方按学科浏览。";
    return;
  }
  statusLine.textContent = "找到 " + matches.length + " 篇讲义";
  const initial = 10;
  results.append(resultList(matches.slice(0, initial)));
  if (matches.length > initial) {
    const more = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = "其余 " + (matches.length - initial) + " 篇讲义";
    more.append(summary);
    more.addEventListener("toggle", () => more.append(resultList(matches.slice(initial))), { once: true });
    results.append(more);
  }
}

query.addEventListener("input", updateResults);
clearQuery.addEventListener("click", () => {
  query.value = "";
  updateResults();
  query.focus();
});
window.addEventListener("pageshow", event => {
  if (!event.persisted) updateResults();
});
search.hidden = false;
