const QUESTIONS = [
  {
    "id": "Q01",
    "lp": 6,
    "difficulty": "Easy",
    "type": "single",
    "prompt": "Which value centers inline text within its container?",
    "choices": [
      "left",
      "middle",
      "center",
      "justify"
    ],
    "correct": "center",
    "explain": "text-align: center aligns inline content in the center.",
    "prop": "textAlign",
    "val": "center"
  },
  {
    "id": "Q02",
    "lp": 6,
    "difficulty": "Easy",
    "type": "single",
    "prompt": "Which property changes text color?",
    "choices": [
      "background-color",
      "color",
      "font-style",
      "border-color"
    ],
    "correct": "color",
    "explain": "color changes the foreground text color.",
    "prop": "color",
    "val": "#175EA8"
  },
  {
    "id": "Q03",
    "lp": 6,
    "difficulty": "Easy",
    "type": "single",
    "prompt": "Which property changes the color behind an element?",
    "choices": [
      "background-color",
      "text-color",
      "font-color",
      "outline"
    ],
    "correct": "background-color",
    "explain": "background-color sets the background fill.",
    "prop": "backgroundColor",
    "val": "#D9F2DC"
  },
  {
    "id": "Q04",
    "lp": 6,
    "difficulty": "Easy",
    "type": "multi",
    "prompt": "Which values are valid for font-weight?",
    "choices": [
      "bold",
      "700",
      "italic",
      "center"
    ],
    "correct": [
      "bold",
      "700"
    ],
    "explain": "font-weight accepts named weights and numeric weights.",
    "prop": "fontWeight",
    "val": "700"
  },
  {
    "id": "Q05",
    "lp": 6,
    "difficulty": "Easy",
    "type": "single",
    "prompt": "Which declaration uses relative font size?",
    "choices": [
      "font-size: 1.5rem",
      "font-size: large-px",
      "font-size: 24",
      "text-size: 1.5rem"
    ],
    "correct": "font-size: 1.5rem",
    "explain": "rem is relative to the root font size.",
    "prop": "fontSize",
    "val": "1.5rem"
  },
  {
    "id": "Q06",
    "lp": 6,
    "difficulty": "Medium",
    "type": "single",
    "prompt": "Which property adjusts the space between lines of text?",
    "choices": [
      "letter-spacing",
      "line-height",
      "padding",
      "font-style"
    ],
    "correct": "line-height",
    "explain": "Line height sets the height of each line box.",
    "prop": "lineHeight",
    "val": "2"
  },
  {
    "id": "Q07",
    "lp": 6,
    "difficulty": "Medium",
    "type": "multi",
    "prompt": "Which are valid values for color?",
    "choices": [
      "#175EA8",
      "rgb(23, 94, 168)",
      "blue",
      "14px"
    ],
    "correct": [
      "#175EA8",
      "rgb(23, 94, 168)",
      "blue"
    ],
    "explain": "CSS accepts named colors, hex and rgb() colors.",
    "prop": "color",
    "val": "#175EA8"
  },
  {
    "id": "Q08",
    "lp": 6,
    "difficulty": "Medium",
    "type": "single",
    "prompt": "Which declaration creates rounded corners?",
    "choices": [
      "border-radius: 12px",
      "border-style: round",
      "radius: 12px",
      "border: rounded"
    ],
    "correct": "border-radius: 12px",
    "explain": "border-radius rounds the corners.",
    "prop": "borderRadius",
    "val": "16px"
  },
  {
    "id": "Q09",
    "lp": 6,
    "difficulty": "Hard",
    "type": "single",
    "prompt": "Which declaration uses a font stack with a generic fallback?",
    "choices": [
      "font-family: Arial, sans-serif",
      "font-family: Arial or sans-serif",
      "font-type: Arial",
      "font-family: sans-serif Arial"
    ],
    "correct": "font-family: Arial, sans-serif",
    "explain": "Browsers try supported fonts from left to right; finish with a generic family.",
    "prop": "fontFamily",
    "val": "Arial, sans-serif"
  },
  {
    "id": "Q10",
    "lp": 6,
    "difficulty": "Hard",
    "type": "match",
    "prompt": "Match each property to its purpose.",
    "choices": [
      "Foreground color",
      "Space between lines",
      "Italic text",
      "Background fill"
    ],
    "correct": {
      "color": "Foreground color",
      "line-height": "Space between lines",
      "font-style": "Italic text",
      "background-color": "Background fill"
    },
    "explain": "Properties target different visual attributes.",
    "prop": null,
    "val": null
  },
  {
    "id": "Q11",
    "lp": 7,
    "difficulty": "Easy",
    "type": "single",
    "prompt": "Which selector targets elements with class card?",
    "choices": [
      "#card",
      ".card",
      "card",
      "@card"
    ],
    "correct": ".card",
    "explain": "A dot introduces a class selector.",
    "prop": null,
    "val": null
  },
  {
    "id": "Q12",
    "lp": 7,
    "difficulty": "Easy",
    "type": "single",
    "prompt": "Which selector targets the element with id main?",
    "choices": [
      ".main",
      "main*",
      "#main",
      "@main"
    ],
    "correct": "#main",
    "explain": "A hash introduces an ID selector.",
    "prop": null,
    "val": null
  },
  {
    "id": "Q13",
    "lp": 7,
    "difficulty": "Easy",
    "type": "match",
    "prompt": "Match the box model properties.",
    "choices": [
      "Space outside border",
      "Space inside border",
      "Edge around padding",
      "Content width"
    ],
    "correct": {
      "margin": "Space outside border",
      "padding": "Space inside border",
      "border": "Edge around padding",
      "width": "Content width"
    },
    "explain": "The box model distinguishes margin, border, padding and content.",
    "prop": "padding",
    "val": "1.5rem"
  },
  {
    "id": "Q14",
    "lp": 7,
    "difficulty": "Medium",
    "type": "single",
    "prompt": "Which declaration includes padding and border in the declared width?",
    "choices": [
      "box-sizing: content-box",
      "box-sizing: border-box",
      "display: border-box",
      "width: border-box"
    ],
    "correct": "box-sizing: border-box",
    "explain": "border-box includes content, padding and border within width.",
    "prop": "boxSizing",
    "val": "border-box"
  },
  {
    "id": "Q15",
    "lp": 7,
    "difficulty": "Medium",
    "type": "single",
    "prompt": "Which normally has greatest specificity?",
    "choices": [
      "p",
      ".note",
      "#intro",
      "*"
    ],
    "correct": "#intro",
    "explain": "An ID selector is more specific than a class or element selector (within the same cascade context).",
    "prop": null,
    "val": null
  },
  {
    "id": "Q16",
    "lp": 7,
    "difficulty": "Medium",
    "type": "single",
    "prompt": "Which value lays out children using Flexbox?",
    "choices": [
      "display: block",
      "display: flex",
      "position: flex",
      "float: center"
    ],
    "correct": "display: flex",
    "explain": "display: flex makes a flex container.",
    "prop": "display",
    "val": "flex"
  },
  {
    "id": "Q17",
    "lp": 7,
    "difficulty": "Hard",
    "type": "single",
    "prompt": "Which value can wrap text around an image on the left?",
    "choices": [
      "float: left",
      "position: left",
      "display: float",
      "text-align: left"
    ],
    "correct": "float: left",
    "explain": "float is useful for text wrapping around an element.",
    "prop": null,
    "val": null
  },
  {
    "id": "Q18",
    "lp": 7,
    "difficulty": "Hard",
    "type": "multi",
    "prompt": "Which can help center a block container with a limited width?",
    "choices": [
      "max-width: 60rem",
      "margin-inline: auto",
      "float: center",
      "width: auto-center"
    ],
    "correct": [
      "max-width: 60rem",
      "margin-inline: auto"
    ],
    "explain": "A constrained width plus auto inline margins centers a block.",
    "prop": "marginInline",
    "val": "auto"
  },
  {
    "id": "Q19",
    "lp": 8,
    "difficulty": "Easy",
    "type": "single",
    "prompt": "Which selector targets keyboard-relevant visible focus?",
    "choices": [
      ":hover",
      ":focus-visible",
      ":checked",
      ":active-visible"
    ],
    "correct": ":focus-visible",
    "explain": "Focus-visible allows a clearly visible indicator for relevant focus interactions.",
    "prop": null,
    "val": null
  },
  {
    "id": "Q20",
    "lp": 8,
    "difficulty": "Easy",
    "type": "single",
    "prompt": "Which property adds an outline without consuming normal layout space?",
    "choices": [
      "outline",
      "border",
      "margin",
      "padding"
    ],
    "correct": "outline",
    "explain": "outline draws outside the border without changing normal sizing.",
    "prop": "outline",
    "val": "3px solid #175EA8"
  },
  {
    "id": "Q21",
    "lp": 8,
    "difficulty": "Medium",
    "type": "single",
    "prompt": "How do you consume a custom property named --accent?",
    "choices": [
      "value(--accent)",
      "var(--accent)",
      "css(--accent)",
      "get(--accent)"
    ],
    "correct": "var(--accent)",
    "explain": "var() substitutes the referenced custom property.",
    "prop": null,
    "val": null
  },
  {
    "id": "Q22",
    "lp": 8,
    "difficulty": "Medium",
    "type": "multi",
    "prompt": "Which should remain usable in styled forms?",
    "choices": [
      "Visible labels",
      "Visible keyboard focus",
      "Hidden submit button",
      "Readable control fonts"
    ],
    "correct": [
      "Visible labels",
      "Visible keyboard focus",
      "Readable control fonts"
    ],
    "explain": "Styling must retain accessible labeling and operation.",
    "prop": null,
    "val": null
  },
  {
    "id": "Q23",
    "lp": 8,
    "difficulty": "Medium",
    "type": "single",
    "prompt": "Which selector styles the current navigation link with the current-page attribute?",
    "choices": [
      "nav a[aria-current=\"page\"]",
      "nav a(current-page)",
      "nav #aria-current",
      "a:current-page"
    ],
    "correct": "nav a[aria-current=\"page\"]",
    "explain": "Attribute selectors match accessible state included in markup.",
    "prop": null,
    "val": null
  },
  {
    "id": "Q24",
    "lp": 8,
    "difficulty": "Hard",
    "type": "match",
    "prompt": "Match each accessibility-related feature to its purpose.",
    "choices": [
      "Keyboard focus indicator",
      "Reveal skip link",
      "Reduce optional motion",
      "Visually hide supplemental text"
    ],
    "correct": {
      ":focus-visible": "Keyboard focus indicator",
      ".skip-link:focus": "Reveal skip link",
      "prefers-reduced-motion": "Reduce optional motion",
      ".sr-only": "Visually hide supplemental text"
    },
    "explain": "Each technique has a distinct purpose and should not hide meaningful focus or visible labels.",
    "prop": null,
    "val": null
  },
  {
    "id": "Q25",
    "lp": 8,
    "difficulty": "Hard",
    "type": "single",
    "prompt": "Which media query checks a request for less motion?",
    "choices": [
      "@media (prefers-reduced-motion: reduce)",
      "@media (motion: none)",
      "@media (reduce: true)",
      "@media (animation: stop)"
    ],
    "correct": "@media (prefers-reduced-motion: reduce)",
    "explain": "Respect the user’s reduced-motion preference.",
    "prop": null,
    "val": null
  },
  {
    "id": "Q26",
    "lp": 9,
    "difficulty": "Easy",
    "type": "single",
    "prompt": "Which rule helps prevent image overflow?",
    "choices": [
      "max-width: 100%; height: auto",
      "width: 5000px",
      "height: 100%; width: auto",
      "float: center"
    ],
    "correct": "max-width: 100%; height: auto",
    "explain": "A maximum width with automatic height preserves image proportions.",
    "prop": "maxWidth",
    "val": "100%"
  },
  {
    "id": "Q27",
    "lp": 9,
    "difficulty": "Easy",
    "type": "single",
    "prompt": "What does the viewport meta tag help the browser do?",
    "choices": [
      "Use an appropriate mobile layout viewport",
      "Download a web font",
      "Change color contrast",
      "Make a table semantic"
    ],
    "correct": "Use an appropriate mobile layout viewport",
    "explain": "The mobile layout viewport should reflect device width.",
    "prop": null,
    "val": null
  },
  {
    "id": "Q28",
    "lp": 9,
    "difficulty": "Medium",
    "type": "single",
    "prompt": "Which media query applies from a width of 768px upward?",
    "choices": [
      "@media (min-width: 768px)",
      "@media (width-max: 768px)",
      "@media (max-width: 768px)",
      "@media (height: 768px)"
    ],
    "correct": "@media (min-width: 768px)",
    "explain": "min-width checks whether the viewport is at least the threshold.",
    "prop": null,
    "val": null
  },
  {
    "id": "Q29",
    "lp": 9,
    "difficulty": "Medium",
    "type": "multi",
    "prompt": "Which tests are useful when checking responsive accessibility?",
    "choices": [
      "320px reflow",
      "200% text zoom",
      "Keyboard navigation",
      "Desktop-only screenshot"
    ],
    "correct": [
      "320px reflow",
      "200% text zoom",
      "Keyboard navigation"
    ],
    "explain": "Reflow, zoom and keyboard operation reveal issues a desktop screenshot cannot.",
    "prop": null,
    "val": null
  },
  {
    "id": "Q30",
    "lp": 9,
    "difficulty": "Hard",
    "type": "single",
    "prompt": "What is an appropriate response to an essential wide data table?",
    "choices": [
      "Allow its own scrolling wrapper and prevent page overflow",
      "Hide every column",
      "Remove table headers",
      "Force page-wide horizontal scrolling"
    ],
    "correct": "Allow its own scrolling wrapper and prevent page overflow",
    "explain": "A data table can need two-dimensional scroll; keep surrounding content readable.",
    "prop": null,
    "val": null
  },
  {
    "id": "Q31",
    "lp": 9,
    "difficulty": "Hard",
    "type": "match",
    "prompt": "Match responsive techniques to the reason for using them.",
    "choices": [
      "Limit image overflow",
      "Adapt styling at a breakpoint",
      "Keep text readable when enlarged",
      "Verify focus remains usable"
    ],
    "correct": {
      "max-width: 100%": "Limit image overflow",
      "@media": "Adapt styling at a breakpoint",
      "zoom testing": "Keep text readable when enlarged",
      "keyboard testing": "Verify focus remains usable"
    },
    "explain": "Responsive quality is more than one media query.",
    "prop": null,
    "val": null
  },
  {
    "id": "Q32",
    "lp": "Advanced",
    "difficulty": "Easy",
    "type": "single",
    "prompt": "Which CSS module lays out content in two dimensions?",
    "choices": [
      "CSS Grid",
      "Inline style",
      "Float",
      "font-weight"
    ],
    "correct": "CSS Grid",
    "explain": "Grid creates rows and columns.",
    "prop": "display",
    "val": "grid"
  },
  {
    "id": "Q33",
    "lp": "Advanced",
    "difficulty": "Easy",
    "type": "single",
    "prompt": "Which property controls the space between flex or grid items?",
    "choices": [
      "gap",
      "line-height",
      "font-style",
      "position"
    ],
    "correct": "gap",
    "explain": "gap creates spacing between items.",
    "prop": "gap",
    "val": "1rem"
  },
  {
    "id": "Q34",
    "lp": "Advanced",
    "difficulty": "Medium",
    "type": "single",
    "prompt": "Which property changes how a flex row wraps?",
    "choices": [
      "flex-wrap",
      "grid-row",
      "text-wrap",
      "float"
    ],
    "correct": "flex-wrap",
    "explain": "flex-wrap allows flex items to wrap.",
    "prop": "flexWrap",
    "val": "wrap"
  },
  {
    "id": "Q35",
    "lp": "Advanced",
    "difficulty": "Medium",
    "type": "multi",
    "prompt": "Which are transform functions?",
    "choices": [
      "rotate()",
      "scale()",
      "translate()",
      "margin()"
    ],
    "correct": [
      "rotate()",
      "scale()",
      "translate()"
    ],
    "explain": "rotate, scale and translate are CSS transform functions.",
    "prop": "transform",
    "val": "rotate(3deg)"
  },
  {
    "id": "Q36",
    "lp": "Advanced",
    "difficulty": "Hard",
    "type": "single",
    "prompt": "In a grid template, what does 1fr represent?",
    "choices": [
      "One share of available free space",
      "One fixed pixel",
      "One font size",
      "One viewport width"
    ],
    "correct": "One share of available free space",
    "explain": "fr units share leftover grid space.",
    "prop": null,
    "val": null
  },
  {
    "id": "Q37",
    "lp": "Advanced",
    "difficulty": "Hard",
    "type": "match",
    "prompt": "Match the advanced CSS concepts.",
    "choices": [
      "Two-dimensional layout",
      "One-dimensional layout",
      "Change over time between states",
      "Respect motion preference"
    ],
    "correct": {
      "Grid": "Two-dimensional layout",
      "Flexbox": "One-dimensional layout",
      "transition": "Change over time between states",
      "prefers-reduced-motion": "Respect motion preference"
    },
    "explain": "Choose the appropriate layout or motion technique.",
    "prop": null,
    "val": null
  }
];
