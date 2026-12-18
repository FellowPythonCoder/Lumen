const $ = s => document.querySelector(s);
const root = document.documentElement;
let DATA = { topics: [], sites: [], facts: [] };

// Theme
const saved = (() => { try { return localStorage.getItem("theme"); } catch { return null; } })();
if (saved) root.dataset.theme = saved;
$("#theme").onclick = () => {
  const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme:dark)").matches;
  root.dataset.theme = dark ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch {}
};

const esc = t => t.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const words = q => q.toLowerCase().split(/\W+/).filter(w => w.length > 1);

function score(site, ws) {
  const hay = (site.title + " " + site.desc + " " + site.tags.join(" ")).toLowerCase();
  return ws.reduce((n, w) => n + (site.title.toLowerCase().includes(w) ? 3 : 0) + (site.tags.some(t => t.includes(w)) ? 2 : 0) + (hay.includes(w) ? 1 : 0), 0);
}

function search(q, grade) {
  const ws = words(q);
  if (!ws.length) return;
  $("#app").classList.remove("home");
  $("#results").hidden = false;
  history.replaceState(null, "", "?q=" + encodeURIComponent(q) + "&g=" + grade);

  const topic = DATA.topics.find(t => ws.some(w => t.keywords.includes(w) || t.name.toLowerCase().includes(w)));
  $("#overview").innerHTML = topic
    ? `<h2>${esc(topic.name)}</h2><p>${esc(topic.summary)}</p><div class="tags">${topic.related.map(r => `<button class="tag" data-q="${esc(r)}">${esc(r)}</button>`).join("")}</div>`
    : `<h2>${esc(q)}</h2><p>Here are trusted learning sites that match your search.</p>`;

  const hits = DATA.sites
    .filter(s => grade === "all" || s.grades.includes(grade))
    .map(s => [score(s, ws), s]).filter(x => x[0] > 0)
    .sort((a, b) => b[0] - a[0]).map(x => x[1]);

  $("#list").innerHTML = hits.length
    ? hits.map(s => `<div class="res"><div class="src">${new URL(s.url).hostname.replace("www.", "")}</div><a href="${s.url}" target="_blank" rel="noopener">${esc(s.title)}</a><p>${esc(s.desc)}</p><div class="tags">${s.grades.map(g => `<span class="tag">${g}</span>`).join("")}</div></div>`).join("")
    : `<p class="empty">No matches in our hand-picked list. Try another word, a different grade, or search the wider educational web below.</p>`;

  const cx = window.LUMEN.CX;
  $("#web").hidden = !cx;
  $("#web").onclick = () => runWeb(q, grade);
  document.querySelectorAll(".tag[data-q]").forEach(b => b.onclick = () => { $("#q").value = b.dataset.q; search(b.dataset.q, $("#grade").value); });
}

let cseLoaded = false;
function runWeb(q, grade) {
  $("#webwrap").hidden = false;
  const query = grade === "all" ? q : `${q} grade ${grade}`;
  const go = () => google.search.cse.element.getElement("web").execute(query);
  if (cseLoaded) return go();
  window.__gcse = { parsetags: "onload", callback: () => { cseLoaded = true; setTimeout(go, 200); } };
  const s = document.createElement("script");
  s.src = "https://cse.google.com/cse.js?cx=" + window.LUMEN.CX;
  s.async = true; document.head.appendChild(s);
}

$("#form").onsubmit = e => { e.preventDefault(); search($("#q").value.trim(), $("#grade").value); };

fetch("data/sites.json").then(r => r.json()).then(d => {
  DATA = d;
  $("#fact").textContent = d.facts[Math.floor(Math.random() * d.facts.length)];
  $("#chips").innerHTML = d.topics.slice(0, 7).map(t => `<button data-q="${esc(t.name)}">${esc(t.name)}</button>`).join("");
  document.querySelectorAll("#chips button").forEach(b => b.onclick = () => { $("#q").value = b.dataset.q; search(b.dataset.q, $("#grade").value); });
  const p = new URLSearchParams(location.search);
  if (p.get("q")) { $("#q").value = p.get("q"); $("#grade").value = p.get("g") || "all"; search(p.get("q"), $("#grade").value); }
});
