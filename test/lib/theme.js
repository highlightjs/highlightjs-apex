// Calculates the color that a theme gives to each character of highlighted code.
//
// This is a small part of what a browser does. It reads the class selectors of
// a Highlight.js theme (`.hljs-a`, `.hljs-a.b_`, and `.hljs-a .hljs-c`), the
// `color` and `font-style` properties, and `var(--name)` values.

const ENTITIES = new Map([
  ['&amp;', '&'],
  ['&lt;', '<'],
  ['&gt;', '>'],
  ['&quot;', '"'],
  ['&#x27;', "'"]
]);

/**
 * @param {string} css
 * @returns {{ rules: object[], variables: Record<string, string> }}
 */
export function parseTheme(css) {
  const rules = [];
  const variables = {};
  const text = css.replace(/\/\*[\s\S]*?\*\//g, '');
  for (const [, selectors, body] of text.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const style = {};
    for (const declaration of body.split(';')) {
      const colon = declaration.indexOf(':');
      if (colon === -1) continue;
      const name = declaration.slice(0, colon).trim();
      const value = declaration.slice(colon + 1).trim();
      if (name.startsWith('--')) variables[name] = value;
      // A browser ignores `font-style: bold`, because it is not valid.
      if (name === 'color') style.color = value;
      if (name === 'font-style' && /^(?:normal|italic)$/.test(value)) {
        style.italic = value === 'italic';
      }
    }
    for (const selector of selectors.split(',')) {
      const parts = selector.trim().split(/\s+/);
      if (!parts.every((part) => /^(?:\.[\w-]+)+$/.test(part))) continue;
      const compounds = parts.map((part) => part.split('.').filter(Boolean));
      rules.push({
        compounds,
        specificity: compounds.flat().length,
        order: rules.length,
        style
      });
    }
  }
  return { rules, variables };
}

const has = (classes, names) => names.every((name) => classes.includes(name));

function matches(compounds, stack) {
  if (!has(stack.at(-1), compounds.at(-1))) return false;
  let depth = stack.length - 2;
  for (let i = compounds.length - 2; i >= 0; i--) {
    while (depth >= 0 && !has(stack[depth], compounds[i])) depth--;
    if (depth-- < 0) return false;
  }
  return true;
}

function resolve(theme, stack, inherited) {
  const style = { ...inherited };
  theme.rules
    .filter(({ compounds }) => matches(compounds, stack))
    .sort((a, b) => a.specificity - b.specificity || a.order - b.order)
    .forEach((rule) => Object.assign(style, rule.style));
  const variable = /^var\((--[\w-]+)\)$/.exec(style.color ?? '');
  if (variable) style.color = theme.variables[variable[1]];
  return style;
}

/**
 * Splits highlighted HTML into parts that have the same style.
 *
 * @param {string} html the `value` of a Highlight.js result
 * @param {ReturnType<typeof parseTheme>} theme
 * @returns {{ text: string, scopes: string[], color: string, italic: boolean }[]}
 */
export function paint(html, theme) {
  const stack = [{ classes: ['hljs'] }];
  stack[0].style = resolve(theme, [['hljs']], { italic: false });
  const parts = [];
  for (const [token, classes] of html.matchAll(
    /<span class="([^"]*)">|<\/span>|&(?:amp|lt|gt|quot|#x27);|[^<&]+/g
  )) {
    if (classes !== undefined) {
      const names = classes.split(' ');
      const all = [...stack.map((entry) => entry.classes), names];
      const style = resolve(theme, all, stack.at(-1).style);
      stack.push({ classes: names, style });
    } else if (token === '</span>') {
      stack.pop();
    } else {
      parts.push({
        text: ENTITIES.get(token) ?? token,
        scopes: stack.slice(1).map((entry) => entry.classes.join(' ')),
        ...stack.at(-1).style
      });
    }
  }
  return parts;
}
