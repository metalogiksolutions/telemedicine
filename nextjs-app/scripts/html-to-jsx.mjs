#!/usr/bin/env node
// One-time helper for the Doccure -> Next.js migration.
// Applies the mechanical HTML -> JSX transforms described in CONVERSION_NOTES.md
// to a fragment of the original template (NOT a full HTML document).
//
// Usage: node scripts/html-to-jsx.mjs <input-fragment.html> > output.jsx
// Then hand-edit the result: wrap in a component, fix the megamenu/Header
// links that point outside the (site) section, etc.

import { readFileSync } from "node:fs";

const VOID_ELEMENTS =
  "img|input|br|hr|source|meta|area|col|embed|wbr|param|track";

const ATTR_RENAMES = {
  for: "htmlFor",
  tabindex: "tabIndex",
  readonly: "readOnly",
  maxlength: "maxLength",
  minlength: "minLength",
  crossorigin: "crossOrigin",
  novalidate: "noValidate",
  contenteditable: "contentEditable",
  frameborder: "frameBorder",
  allowfullscreen: "allowFullScreen",
  cellpadding: "cellPadding",
  cellspacing: "cellSpacing",
  colspan: "colSpan",
  rowspan: "rowSpan",
  usemap: "useMap",
  datetime: "dateTime",
  autocomplete: "autoComplete",
  autofocus: "autoFocus",
  accesskey: "accessKey",
  srcset: "srcSet",
  "xlink:href": "xlinkHref",
  "accept-charset": "acceptCharset",
};

function convert(html) {
  let out = html;

  // 1. HTML comments -> JSX comments
  out = out.replace(/<!--([\s\S]*?)-->/g, (_m, body) => `{/*${body}*/}`);

  // 2. class= -> className=
  out = out.replace(/\bclass=/g, "className=");

  // 3. Rename other HTML-only attributes to their JSX/DOM equivalents
  for (const [from, to] of Object.entries(ATTR_RENAMES)) {
    const re = new RegExp(`\\b${from}=`, "g");
    out = out.replace(re, `${to}=`);
  }

  // 4. Asset paths: assets/... -> /assets/...
  out = out.replace(/(src|srcSet|href)="assets\//g, '$1="/assets/');

  // 5. Internal page links: href="X.html" / href="X.html#hash" -> href="/X" / href="/X#hash"
  //    (also covers <form action="X.html">)
  out = out.replace(/(href|action)="([\w./-]*?)\.html(#[^"]*)?"/g, (_m, attr, path, hash = "") => {
    let p = path.replace(/(^|\/)index$/, "$1");
    p = p.replace(/\/$/, "");
    return `${attr}="/${p}${hash || ""}"`;
  });

  // 6. tabIndex must be a number in JSX, not a string
  out = out.replace(/\btabIndex="(-?\d+)"/g, "tabIndex={$1}");

  // 7. Self-close void elements (img, input, br, etc.)
  const voidRe = new RegExp(
    `<(${VOID_ELEMENTS})((?:[^>"']|"[^"]*"|'[^']*')*)\\/?>`,
    "gi"
  );
  out = out.replace(voidRe, (_m, tag, attrs) => {
    attrs = attrs.replace(/\/$/, "").trimEnd();
    return `<${tag}${attrs ? " " + attrs.trim() : ""} />`;
  });

  return out;
}

const file = process.argv[2];
if (!file) {
  console.error("Usage: node scripts/html-to-jsx.mjs <input-fragment.html>");
  process.exit(1);
}

process.stdout.write(convert(readFileSync(file, "utf8")));
