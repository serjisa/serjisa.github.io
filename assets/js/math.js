// Typesets the formulas that website.py writes as <span class="math inline">, <span class="math display">
// and <div class="math display">, each holding its LaTeX source. Loaded (after KaTeX) only on pages with math.
// If KaTeX fails to load, the LaTeX source stays visible. A TeX error is shown in red instead of the formula.
if (window.katex) {
  document.querySelectorAll(".math").forEach(function (el) {
    katex.render(el.textContent, el, {
      displayMode: el.classList.contains("display"),
      throwOnError: false,
    });
  });
}
