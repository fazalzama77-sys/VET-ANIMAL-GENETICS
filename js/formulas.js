/* Handwritten notation for lesson HTML and plain-text study material.
   The text nodes still concatenate to the original notes, so existing
   selection anchors, saved marks and searches keep their character offsets. */
function formatFormulas(root) {
  if (!root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const pending = [];
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.parentElement.closest("code") && !/[_^²³=×±∑√α-ωΑ-Ω₀-₉]|\b(?:log10|[Xx]m(?:ax|in)|[XY]\u0304[12])\b/.test(node.data)) continue;
    if (node.parentElement.closest("script, style, textarea, svg, pre, .math-formula, .math-inline, .math-symbol, .math-frac, .math-root, .math-group, .math-separator, .mono, [contenteditable]")) continue;
    pending.push(node);
  }

  for (const node of pending) {
    const code = node.parentElement.closest("code");
    const text = node.data;
    if (text.includes("://")) continue;
    const math = code || node.parentElement.closest("[data-sim-insight-formula]");
    const equation = text.includes("=");
    const result = writeNotation(text, !!math || equation);
    // Equations in summary lists and table cells are often plain text.
    const inline = !math && equation && /[a-z0-9Α-ω]/i.test(text) && !/[a-z]{5}/i.test(text);
    if (inline) node.replaceWith(mathSpan("math-inline", result || text));
    else if (result) node.replaceWith(result);
    if (!code || !(result || /[²³=×±∑√α-ωΑ-Ω₀-₉+÷≥≤≈><∩∪\u0304]/.test(text) ||
        (text.includes("/") && !text.includes("://")))) continue;
    code.classList.add("math-formula");
    const startsLine = !code.previousSibling || code.previousSibling.nodeName === "BR";
    const endsLine = !code.nextSibling || code.nextSibling.nodeName === "BR";
    if (startsLine && endsLine && text.includes("=")) code.classList.add("math-formula--line");
  }
}

function mathSpan(className, ...parts) {
  const span = document.createElement("span");
  span.className = className;
  span.append(...parts);
  return span;
}

function mathSeparator(text) {
  const marker = mathSpan("math-separator", text);
  marker.setAttribute("aria-hidden", "true");
  return marker;
}

// A subscript belongs to the preceding symbol. An adjacent superscript
// shares its column (e.g. σ²_A), so the two indices never drift apart.
function writeSymbol(source) {
  const split = source.indexOf("_");
  const base = source.slice(0, split);
  const index = source.slice(split + 1);
  if (!index) return source;
  const sub = document.createElement("sub");
  sub.append(mathSeparator("_"));
  if (index.startsWith("{")) {
    sub.append(mathSeparator("{"), index.slice(1, -1), mathSeparator("}"));
  } else {
    sub.append(index);
  }
  if (/^[0-9I]+$/.test(index)) sub.className = "math-index-print";
  if (/[²³]$/.test(base)) {
    return mathSpan("math-symbol", base.slice(0, -1),
      mathSpan("math-indices", mathSpan("math-power", base.slice(-1)), sub));
  }
  return mathSpan("math-symbol", base, sub);
}

// Match indexed symbols before splitting the operators, letters and numbers.
const symbolWithIndex = /(?:Cov|Var|ΔG|MS|SS|SP|SE|df|Total|BV|MPPA|CR|RHS|RF|NF|log|Efficiency|[a-zA-ZσχμαβετΦ]\u0304?|n[12])[²³]?_(?:\{[^{}\n]+\}|\([^()\n]+\)|[A-Za-z0-9]\u0304?(?=[A-Za-z]_)|\d+(?![a-z])|[a-zA-Z0-9Α-ω\u0304]+)/u;
const abbreviatedIndex = /(?:log10|[Xx](?:min|max)|[xX]\u0304?[12]|[sfnQZHO][0-9])(?![\w])[²³]?/u;
const numberOrWord = /[\p{L}\p{M}₀-₉]+[²³]?|\d+(?:[.,]\d+)*[²³]?|\s+|./u;
const notationTokens = new RegExp([symbolWithIndex.source, abbreviatedIndex.source, numberOrWord.source].join("|"), "gu");

// Only group explicit parentheses and brackets. Keep the original grouping
// and leave ambiguous divisions (units, file paths, ungrouped prose) inline.
function writeNotation(text, inFormula) {
  const tokens = text.match(notationTokens);
  if (!tokens) return null;
  const closing = { "(": ")", "[": "]", "{": "}" };
  let changed = false;
  let pos = 0;

  function readAtom() {
    const token = tokens[pos++];
    if (token === "√" && pos < tokens.length && !/^\s/.test(tokens[pos])) {
      const operand = readAtom();
      if (operand) {
        changed = true;
        return mathSpan("math-root", "√", mathSpan("math-radicand", operand));
      }
    }
    if (Object.prototype.hasOwnProperty.call(closing, token)) {
      const inner = readSequence(closing[token]);
      if (tokens[pos] === closing[token]) {
        return mathSpan("math-group", token, inner, tokens[pos++]);
      }
      // Keep unmatched punctuation without reparsing a long passage.
      return mathSpan("math-group", token, inner);
    }
    if (token === "|" && inFormula && tokens.indexOf("|", pos) !== -1) {
      // Treat the whole absolute value as the numerator of a test statistic.
      const inner = readSequence("|");
      if (tokens[pos] === "|") return mathSpan("math-group", token, inner, tokens[pos++]);
      return mathSpan("math-group", token, inner);
    }
    // A small set of common shortcuts in worked examples, e.g. log10(N).
    const shorthand = /^(log|[xX]\u0304?|[sfnQZHO])(\d+|min|max)([²³]?)$/.exec(token);
    if (shorthand && (inFormula || shorthand[1] === "log" || /^(min|max)$/.test(shorthand[2]))) {
      const sub = document.createElement("sub");
      sub.className = "math-index-print";
      sub.textContent = shorthand[2];
      changed = true;
      return mathSpan("math-symbol", shorthand[1], sub, shorthand[3]);
    }
    // An underscore in A_B_, A_bb or an identifier is a literal wildcard
    // or separator. Restrict the conversion to complete scientific tokens.
    if (token.includes("_")) {
      if (tokens[pos] === "_" || tokens[pos - 2] === "_" ||
          /^(?:A_bb|B_pp|B_ee|I_bb|I_cc|R_ss|R_pp|q_hat|[XY]_bar)$/.test(token)) {
        return mathSpan("math-group", token);
      }
      changed = true;
      return writeSymbol(token);
    }
    if (/^[a-zA-ZΑ-ω][²³]$/.test(token)) {
      changed = true;
      return mathSpan("math-symbol", token);
    }
    return token;
  }

  function readSequence(end) {
    const items = [];
    while (pos < tokens.length && tokens[pos] !== end) {
      let atom = readAtom();
      if (/^[²³]$/.test(tokens[pos])) atom = mathSpan("math-group", atom, tokens[pos++]);
      if (tokens[pos] === "^" && pos + 1 < tokens.length && !/^\s/.test(tokens[pos + 1])) {
        pos++;
        const exponent = readAtom();
        const sup = document.createElement("sup");
        sup.append(mathSeparator("^"), exponent);
        if (exponent instanceof HTMLElement && exponent.textContent.startsWith("{")) {
          exponent.firstChild.replaceWith(mathSeparator("{"));
          exponent.lastChild.replaceWith(mathSeparator("}"));
        }
        atom = mathSpan("math-symbol", atom, sup);
        changed = true;
      }
      items.push(atom);
    }
    if (inFormula && stackFractions(items)) changed = true;
    const group = document.createDocumentFragment();
    group.append(...items);
    return group;
  }

  const result = readSequence();
  return changed ? result : null;
}

function stackFractions(items) {
  let stacked = false;
  function operand(item) {
    return item instanceof HTMLElement || /^(?:[A-Za-zΑ-ω]\u0304?[²³]?|[\d.,]+[²³]?|MS|SS|SD|SE|df|EMS|Range|Mean|Median|Mode|MPPA)$/.test(item || "");
  }
  for (let i = 1; i < items.length - 1; i++) {
    if (items[i] !== "/") continue;
    const left = /^\s+$/.test(items[i - 1]) ? i - 2 : i - 1;
    const right = /^\s+$/.test(items[i + 1]) ? i + 2 : i + 1;
    if (!operand(items[left]) || !operand(items[right])) continue;
    // An adjoining factor can change what the slash divides, as in 1/2N.
    if (operand(items[left - 1]) || operand(items[right + 1]) ||
        items[left - 1] === "/" || items[right + 1] === "/") continue;
    const fraction = mathSpan("math-frac",
      mathSpan("math-num", items[left]),
      mathSeparator(items.slice(left + 1, right).join("")),
      mathSpan("math-den", items[right]));
    items.splice(left, right - left + 1, fraction);
    stacked = true;
    i = left;
  }
  return stacked;
}
