(function () {
  const list = document.getElementById("pub-list");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  if (list && typeof PUBLICATIONS !== "undefined") {
    const byYear = {};
    PUBLICATIONS.forEach((p) => (byYear[p.year] = byYear[p.year] || []).push(p));
    const years = Object.keys(byYear).sort((a, b) => b - a);

    list.innerHTML = years.map((y) => `
      <h3 class="year">${y}</h3>
      <ol class="pubs">${byYear[y].map((p) => {
        const authors = (p.authors || []).map((a) =>
          a.replace(/\*$/, "") === ME ? `<strong>${esc(a)}</strong>` : esc(a)).join(", ");
        const links = Object.entries(p.links || {}).map(([k, v]) =>
          `<a href="${esc(v)}">${esc(k)}</a>`).join("");
        return `<li>
          <div class="pub-title">${esc(p.title)}${p.note ? ` <span class="badge">${esc(p.note)}</span>` : ""}</div>
          <div class="pub-authors">${authors}</div>
          <div class="pub-venue"><em>${esc(p.venue || "")}</em>${links ? `<span class="pub-links">${links}</span>` : ""}</div>
        </li>`;
      }).join("")}</ol>`).join("");
  }

  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
