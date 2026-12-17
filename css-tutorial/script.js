
/* =========================================================
   CSS TEACHING GUIDE
   50 LESSONS | 5 DAYS | 10 TOPICS PER DAY

   Only Day 1 is displayed initially.
   Days 2–5 are prepared but not rendered yet.

   When you're ready to teach another day:
   1. Uncomment that day's section in index.html.
   2. Add its renderLessons() line at the bottom.
   ========================================================= */


/* ---------------------------------------------------------
   HELPER: Creates a lesson object
   --------------------------------------------------------- */

function L(title, description, code, preview, explanation) {
  return { title, description, code, preview, explanation };
}


/* =========================================================
   DAY 1 — CSS FOUNDATIONS
   ========================================================= */

const day1Lessons = [

  L(
    "Introduction to CSS",
    "CSS means Cascading Style Sheets. It controls how HTML elements look, including colours, sizes, spacing and layout.",
    `/* A CSS rule */
p {
  color: purple;
  font-size: 18px;
}`,
    `<p style="color:purple;font-size:18px">CSS makes this paragraph purple and larger.</p>`,
    `<strong>Remember:</strong> HTML provides the structure; CSS controls the presentation. A CSS rule tells the browser which elements to style and which declarations to apply.`
  ),

  L(
    "CSS syntax and selectors",
    "A CSS rule contains a selector and a declaration block. The selector chooses which HTML elements receive the styles.",
    `/* Element selector */
p {
  color: #5b2865;
}

/* Class selector */
.notice {
  background: #f2e7f5;
}

/* ID selector */
#main-title {
  text-align: center;
}`,
    `<h3 style="text-align:center;color:#5b2865;margin-top:0">Centred heading</h3>
<p style="color:#5b2865">Element selector example.</p>
<p style="background:#f2e7f5;padding:9px">Class selector example.</p>`,
    `<strong>Selector symbols:</strong> element = <code>p</code>, class = <code>.notice</code>, ID = <code>#main-title</code>. Classes are reusable; an ID should identify one unique element.`
  ),

  L(
    "CSS insertion",
    "CSS can be added inline, internally or through an external stylesheet. External CSS is usually best for real projects.",
    `<!-- Inline CSS -->
<p style="color: purple;">Hello!</p>

<!-- Internal CSS in the head -->
<style>
  h1 {
    color: purple;
  }
</style>

<!-- External CSS in the head -->
<link rel="stylesheet" href="style.css">`,
    `<p style="color:#713b78;font-weight:bold">Inline CSS: written on the element.</p>
<div style="border:1px solid #d8c5dc;padding:9px"><b style="color:#713b78">Internal CSS:</b> rules inside a style element.</div>
<p><b style="color:#713b78">External CSS:</b> HTML links to a separate .css file.</p>`,
    `<strong>Best practice:</strong> use an external stylesheet for most projects. Put the link element inside <code>&lt;head&gt;</code> and check that the file path is correct.`
  ),

  L(
    "CSS colors",
    "The color property changes text colour. CSS supports named colours, HEX values and RGB values.",
    `.named {
  color: purple;
}

.hex {
  color: #713b78;
}

.rgb {
  color: rgb(113, 59, 120);
}

.colored-box {
  color: #3e183f;
  background-color: #f1e5f3;
}`,
    `<p style="color:purple;font-weight:bold">Named colour: purple</p>
<p style="color:#713b78;font-weight:bold">HEX colour: #713b78</p>
<p style="color:rgb(113,59,120)">RGB colour</p>
<p style="background:#f1e5f3;color:#3e183f;padding:9px">Text and background colours work together.</p>`,
    `<strong>Common formats:</strong> named colours, HEX (such as <code>#713b78</code>) and RGB. Always choose enough contrast so text is easy to read.`
  ),

  L(
    "CSS backgrounds",
    "Background properties control the area behind an element. You can use a solid colour, image or gradient.",
    `.background-demo {
  background-color: #f1e5f3;
  background-image: linear-gradient(
    120deg,
    #713b78,
    #c28ac8
  );
  color: white;
  padding: 20px;
}`,
    `<div style="background:#f1e5f3;color:#3e183f;padding:10px;margin-bottom:9px">Solid background colour</div>
<div style="background:linear-gradient(120deg,#713b78,#c28ac8);color:white;padding:17px">Gradient background</div>`,
    `<strong>Useful properties:</strong> <code>background-color</code>, <code>background-image</code>, <code>background-repeat</code>, <code>background-position</code> and <code>background-size</code>.`
  ),

  L(
    "CSS borders",
    "Borders draw a line around an element. You can change their thickness, style and colour.",
    `.border-demo {
  border: 3px solid #713b78;
  border-radius: 10px;
  padding: 12px;
}

.dashed-demo {
  border: 2px dashed #a56aaa;
}`,
    `<div style="border:3px solid #713b78;border-radius:10px;padding:12px;margin-bottom:10px">Solid border with rounded corners</div>
<div style="border:2px dashed #a56aaa;padding:12px">Dashed border</div>`,
    `<strong>Border shorthand:</strong> <code>border: width style color;</code>. Common styles include solid, dashed, dotted and double. <code>border-radius</code> rounds corners.`
  ),

  L(
    "CSS margin",
    "Margin creates space outside an element's border. It helps separate one element from another.",
    `.margin-box {
  background: #ead8ed;
  border: 2px solid #713b78;
  margin: 24px;
  padding: 10px;
}`,
    `<div style="background:#f7f1f8;border:1px dashed #b99cbd;padding:4px">
  <div style="background:#ead8ed;border:2px solid #713b78;margin:24px;padding:10px;text-align:center">This box has 24px margin around it.</div>
</div>`,
    `<strong>Remember:</strong> margin is outside the border. Use <code>margin-top</code>, <code>margin-right</code>, <code>margin-bottom</code> and <code>margin-left</code> to control individual sides.`
  ),

  L(
    "CSS padding",
    "Padding creates space inside an element, between its content and its border.",
    `.padding-box {
  border: 2px solid #713b78;
  background: #f3eaf5;
  padding: 24px;
}`,
    `<div style="border:2px solid #713b78;background:#f3eaf5;padding:24px">
  <div style="background:white;padding:7px;text-align:center">The space around this text, inside the border, is padding.</div>
</div>`,
    `<strong>Remember:</strong> padding is inside the border. Use <code>padding-top</code>, <code>padding-right</code>, <code>padding-bottom</code> and <code>padding-left</code> for individual sides.`
  ),

  L(
    "CSS width and height",
    "Width and height set an element's dimensions. Padding and borders can add to the final size under the default box-sizing rule.",
    `.size-box {
  width: 220px;
  height: 90px;
  background: #713b78;
  color: white;
  padding: 10px;
}`,
    `<div style="width:220px;height:90px;background:#713b78;color:white;padding:10px;border-radius:7px">Width: 220px<br>Height: 90px</div>
<p style="font-size:12px;color:#756779">Try changing the values.</p>`,
    `<strong>Common units:</strong> <code>px</code> is a CSS pixel, <code>%</code> is relative to a containing block and <code>rem</code> is relative to the root font size. Also explore min-width and max-width.`
  ),

  L(
    "CSS box model",
    "Every element is treated like a rectangular box. The box model consists of content, padding, border and margin.",
    `.box-model {
  width: 200px;
  padding: 20px;
  border: 5px solid #713b78;
  margin: 15px;
}

/* Predictable sizing */
* {
  box-sizing: border-box;
}`,
    `<div style="display:inline-block;background:#f4eaf5;padding:15px;border:1px dashed #a88aaa">
  <div style="background:#713b78;color:white;width:200px;padding:20px;border:5px solid #3e183f;text-align:center">Content area<br>200px wide</div>
  <p style="font-size:12px;margin:6px 0 0">Padding and border add to the outside size by default.</p>
</div>`,
    `<strong>Box model order:</strong> content → padding → border → margin. <code>box-sizing: border-box</code> makes the declared width include padding and border.`
  )

];


/* =========================================================
   DAY 2 — TEXT AND ELEMENT STYLING
   ========================================================= */

const day2Lessons = [

  L(
    "CSS text properties",
    "Text properties control how written content appears, including alignment, decoration, spacing and line height.",
    `.text-demo {
  text-align: center;
  text-decoration: underline;
  text-transform: uppercase;
  line-height: 1.6;
  letter-spacing: 2px;
}`,
    `<div style="text-align:center;text-decoration:underline;text-transform:uppercase;line-height:1.6;letter-spacing:2px;color:#713b78">CSS text styling example</div>`,
    `<strong>Try these:</strong> <code>text-align</code>, <code>text-decoration</code>, <code>text-transform</code>, <code>line-height</code> and <code>letter-spacing</code>.`
  ),

  L(
    "CSS font properties",
    "Font properties control the appearance of text, including its size, family, weight and style.",
    `.font-demo {
  font-family: Arial, sans-serif;
  font-size: 24px;
  font-weight: bold;
  font-style: italic;
}`,
    `<p style="font-family:Arial,sans-serif;font-size:24px;font-weight:bold;font-style:italic;color:#713b78">Beautiful CSS typography</p>
<p style="font-size:14px">This is a smaller paragraph.</p>`,
    `<strong>Remember:</strong> <code>font-family</code> selects the typeface, <code>font-size</code> controls size, <code>font-weight</code> controls thickness and <code>font-style</code> can make text italic.`
  ),

  L(
    "CSS links",
    "CSS can style links differently depending on whether they are normal, visited, hovered over or selected.",
    `a {
  color: #713b78;
  text-decoration: none;
}

a:hover {
  color: #b04b83;
  text-decoration: underline;
}

a:visited {
  color: #8b6590;
}`,
    `<a href="#link-demo" style="color:#713b78;text-decoration:none;font-weight:bold" onmouseover="this.style.color='#b04b83';this.style.textDecoration='underline'" onmouseout="this.style.color='#713b78';this.style.textDecoration='none'">Hover over this example link</a>`,
    `<strong>Useful states:</strong> <code>:link</code> targets unvisited links, <code>:visited</code> targets visited links, <code>:hover</code> responds to a pointer and <code>:focus</code> helps keyboard users.`
  ),

  L(
    "CSS lists",
    "CSS can change list markers, remove default bullets and control the spacing of list items.",
    `ul {
  list-style-type: square;
  padding-left: 24px;
}

ol {
  list-style-type: upper-roman;
}

li {
  margin-bottom: 8px;
}`,
    `<ul style="list-style-type:square;padding-left:25px;color:#713b78">
  <li>First item</li>
  <li>Second item</li>
  <li>Third item</li>
</ul>
<ol style="list-style-type:upper-roman;padding-left:25px">
  <li>First step</li>
  <li>Second step</li>
</ol>`,
    `<strong>Useful property:</strong> <code>list-style-type</code> changes markers. Examples include disc, circle, square, decimal and upper-roman.`
  ),

  L(
    "CSS tables",
    "CSS makes tables easier to read by adding borders, spacing, backgrounds and hover effects.",
    `table {
  width: 100%;
  border-collapse: collapse;
}

th, td {
  border: 1px solid #d8c5dc;
  padding: 10px;
  text-align: left;
}

th {
  background: #713b78;
  color: white;
}`,
    `<table style="width:100%;border-collapse:collapse;text-align:left">
  <tr style="background:#713b78;color:white">
    <th style="padding:9px">Name</th>
    <th style="padding:9px">Course</th>
  </tr>
  <tr><td style="padding:9px;border:1px solid #ddd">Alex</td><td style="padding:9px;border:1px solid #ddd">HTML</td></tr>
  <tr><td style="padding:9px;border:1px solid #ddd">Jordan</td><td style="padding:9px;border:1px solid #ddd">CSS</td></tr>
</table>`,
    `<strong>Remember:</strong> <code>border-collapse: collapse</code> joins table borders. Use padding to make cells easier to read.`
  ),

  L(
    "CSS outlines",
    "An outline is a line drawn outside an element's border. It is often used to show which element is focused.",
    `.outline-demo {
  border: 2px solid #713b78;
  outline: 3px dashed #c28ac8;
  outline-offset: 4px;
  padding: 12px;
}`,
    `<div style="border:2px solid #713b78;outline:3px dashed #c28ac8;outline-offset:4px;padding:12px;margin:8px">This box has a border and an outline.</div>`,
    `<strong>Difference:</strong> a border is part of the element's box. An outline is drawn outside it and does not take up layout space.`
  ),

  L(
    "CSS buttons",
    "CSS can turn a basic HTML button into a styled interface element with colour, spacing, borders and hover effects.",
    `.button-demo {
  background: #713b78;
  color: white;
  border: none;
  padding: 12px 22px;
  border-radius: 8px;
  cursor: pointer;
}

.button-demo:hover {
  background: #4d2454;
}`,
    `<button style="background:#713b78;color:white;border:0;padding:12px 22px;border-radius:8px;cursor:pointer" onmouseover="this.style.background='#4d2454'" onmouseout="this.style.background='#713b78'">Click me</button>`,
    `<strong>Good button styling:</strong> use clear contrast, comfortable padding, a visible hover state and a pointer cursor.`
  ),

  L(
    "CSS images",
    "CSS controls image size, shape, borders and how an image fits inside its container.",
    `.image-demo {
  width: 180px;
  height: 120px;
  object-fit: cover;
  border-radius: 12px;
  border: 3px solid #713b78;
}`,
    `<div style="width:180px;height:120px;border-radius:12px;border:3px solid #713b78;overflow:hidden;background:linear-gradient(135deg,#713b78,#d8a5d9);display:flex;align-items:center;justify-content:center;color:white;font-weight:bold">Image example</div>
<p style="font-size:12px">The box demonstrates image dimensions and rounded corners.</p>`,
    `<strong>Important:</strong> <code>object-fit: cover</code> fills the image area while cropping excess. <code>object-fit: contain</code> keeps the full image visible.`
  ),

  L(
    "CSS opacity",
    "Opacity controls how transparent an element appears. The value ranges from 0 (invisible) to 1 (fully visible).",
    `.normal {
  opacity: 1;
}

.faded {
  opacity: 0.5;
}

.transparent {
  opacity: 0.2;
}`,
    `<div style="display:flex;gap:8px;flex-wrap:wrap">
  <div style="background:#713b78;color:white;padding:16px;border-radius:6px">100%</div>
  <div style="background:#713b78;color:white;padding:16px;border-radius:6px;opacity:.5">50%</div>
  <div style="background:#713b78;color:white;padding:16px;border-radius:6px;opacity:.2">20%</div>
</div>`,
    `<strong>Remember:</strong> opacity accepts values from <code>0</code> to <code>1</code>. It affects the entire element, including its text and children.`
  ),

  L(
    "CSS icons",
    "Icons can be added to a page using an icon library or simple Unicode symbols. CSS helps control their size, colour and spacing.",
    `.icon {
  color: #713b78;
  font-size: 28px;
  margin-right: 8px;
  vertical-align: middle;
}`,
    `<div style="font-size:25px;color:#713b78">
  <span>★</span>
  <span>♥</span>
  <span>✓</span>
  <span>●</span>
</div>
<p style="font-size:12px">These are simple text symbols styled like icons.</p>`,
    `<strong>For real projects:</strong> icon libraries such as Font Awesome or Lucide provide consistent icon sets. CSS controls their size, colour and alignment.`
  )

];


/* =========================================================
   DAY 3 — CSS LAYOUT
   ========================================================= */

const day3Lessons = [

  L(
    "CSS display property",
    "The display property controls how an element behaves in the page layout.",
    `.block {
  display: block;
}

.hidden {
  display: none;
}

.flex-container {
  display: flex;
}`,
    `<div style="display:block;background:#713b78;color:white;padding:8px;margin-bottom:7px">Block element</div>
<div style="display:inline-block;background:#ead8ed;padding:8px">Inline-block A</div>
<div style="display:inline-block;background:#d5b6da;padding:8px">Inline-block B</div>`,
    `<strong>Common values:</strong> <code>block</code>, <code>inline</code>, <code>inline-block</code>, <code>flex</code>, <code>grid</code> and <code>none</code>.`
  ),

  L(
    "Inline and block elements",
    "Block elements normally start on a new line and take available width. Inline elements sit within a line of text.",
    `.block-element {
  display: block;
  background: #ead8ed;
}

.inline-element {
  display: inline;
  color: #713b78;
}`,
    `<div style="background:#ead8ed;padding:8px;margin-bottom:7px">I am a block element.</div>
<div style="background:#ead8ed;padding:8px;margin-bottom:7px">I am another block element.</div>
<p>This is a paragraph with <span style="color:#713b78;font-weight:bold">an inline span</span> inside it.</p>`,
    `<strong>Examples:</strong> div and p elements are commonly block-level. span and a elements are commonly inline. Their behaviour can be changed using CSS.`
  ),

  L(
    "Inline-block",
    "Inline-block elements sit beside one another while still accepting width, height and other box properties.",
    `.card {
  display: inline-block;
  width: 120px;
  padding: 15px;
  background: #ead8ed;
  margin: 5px;
}`,
    `<div style="display:inline-block;width:110px;padding:15px;background:#ead8ed;margin:4px;text-align:center">Card one</div>
<div style="display:inline-block;width:110px;padding:15px;background:#d9c1df;margin:4px;text-align:center">Card two</div>
<div style="display:inline-block;width:110px;padding:15px;background:#c8a8d0;margin:4px;text-align:center">Card three</div>`,
    `<strong>Remember:</strong> inline-block elements can sit on the same line while still allowing you to set their width and height.`
  ),

  L(
    "Width and max-width",
    "Width sets an element's preferred size. Max-width prevents it from growing beyond a specified limit.",
    `.container {
  width: 90%;
  max-width: 600px;
  margin: auto;
  background: #f1e5f3;
  padding: 15px;
}`,
    `<div style="width:90%;max-width:300px;margin:auto;background:#f1e5f3;padding:15px;text-align:center;border:1px solid #c9acd0">This container is responsive and has a maximum width.</div>`,
    `<strong>Why use max-width?</strong> It allows a container to shrink on small screens without becoming too wide on large screens.`
  ),

  L(
    "CSS positioning",
    "Positioning controls where an element appears. Common values include static, relative, absolute and fixed.",
    `.relative-box {
  position: relative;
  left: 15px;
  top: 5px;
}

.fixed-button {
  position: fixed;
  bottom: 20px;
  right: 20px;
}`,
    `<div style="position:relative;background:#ead8ed;padding:25px;margin:10px">
  Normal container
  <div style="position:relative;left:15px;top:5px;background:#713b78;color:white;padding:10px">Moved relative to its normal position</div>
</div>`,
    `<strong>Begin with these:</strong> <code>static</code> is the normal flow, <code>relative</code> moves from the normal position, <code>absolute</code> positions against a containing block and <code>fixed</code> stays relative to the viewport.`
  ),

  L(
    "CSS overflow",
    "Overflow controls what happens when content is larger than its container.",
    `.overflow-box {
  width: 220px;
  height: 90px;
  overflow: auto;
  border: 2px solid #713b78;
}`,
    `<div style="width:220px;height:90px;overflow:auto;border:2px solid #713b78;padding:9px">
  This box has limited height. The content is longer than the available space, so the browser can show a scrollbar. Keep reading to see how overflow works.
</div>`,
    `<strong>Common values:</strong> <code>visible</code>, <code>hidden</code>, <code>scroll</code> and <code>auto</code>.`
  ),

  L(
    "CSS float and clear",
    "Float moves an element to the left or right so text can wrap around it. Clear prevents elements from sitting beside floated elements.",
    `.float-image {
  float: left;
  width: 90px;
  margin-right: 12px;
}

.clear-box {
  clear: both;
}`,
    `<div style="border:1px solid #ddd;padding:10px;overflow:auto">
  <div style="float:left;width:75px;height:65px;background:#713b78;color:white;display:flex;align-items:center;justify-content:center;margin-right:10px">Image</div>
  <p style="margin-top:0">This text wraps around the floated box. Float was commonly used for page layouts, but Flexbox and Grid are now better choices for most layouts.</p>
  <div style="clear:both"></div>
</div>`,
    `<strong>Remember:</strong> float is still useful for text wrapping around images. Use <code>clear: both</code> to move content below floated elements.`
  ),

  L(
    "Horizontal and vertical alignment",
    "CSS provides different ways to align text, inline content and layout items.",
    `.center-text {
  text-align: center;
}

.center-box {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 120px;
}`,
    `<div style="text-align:center;background:#f1e5f3;padding:12px;margin-bottom:10px">Centred text using text-align</div>
<div style="display:flex;justify-content:center;align-items:center;min-height:100px;background:#ead8ed;border:1px solid #c8a8d0">
  <strong style="color:#713b78">Centred both ways</strong>
</div>`,
    `<strong>Useful tools:</strong> <code>text-align</code> aligns text. Flexbox uses <code>justify-content</code> and <code>align-items</code> to align items along its axes.`
  ),

  L(
    "CSS box-sizing",
    "Box-sizing controls how the browser calculates an element's total width and height.",
    `* {
  box-sizing: border-box;
}

.box {
  width: 200px;
  padding: 20px;
  border: 5px solid #713b78;
}`,
    `<div style="display:flex;gap:10px;flex-wrap:wrap">
  <div style="width:200px;padding:20px;border:5px solid #713b78;background:#f1e5f3;box-sizing:content-box">Content-box</div>
  <div style="width:200px;padding:20px;border:5px solid #713b78;background:#ead8ed;box-sizing:border-box">Border-box</div>
</div>`,
    `<strong>Difference:</strong> <code>content-box</code> adds padding and borders outside the declared width. <code>border-box</code> includes them inside the declared width.`
  ),

  L(
    "CSS Flexbox",
    "Flexbox is a layout system for arranging items in a row or column and controlling their spacing and alignment.",
    `.flex-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.flex-item {
  background: #713b78;
  color: white;
  padding: 15px;
}`,
    `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;background:#f1e5f3;padding:10px">
  <div style="background:#713b78;color:white;padding:15px">One</div>
  <div style="background:#713b78;color:white;padding:15px">Two</div>
  <div style="background:#713b78;color:white;padding:15px">Three</div>
</div>`,
    `<strong>Start with:</strong> <code>display: flex</code>, <code>flex-direction</code>, <code>justify-content</code>, <code>align-items</code> and <code>gap</code>.`
  )

];


/* =========================================================
   DAY 4 — SELECTORS AND EFFECTS
   ========================================================= */

const day4Lessons = [

  L(
    "CSS combinators",
    "Combinators describe relationships between elements and help target elements based on their position in HTML.",
    `/* Descendant */
.card p {
  color: #713b78;
}

/* Direct child */
.card > h2 {
  color: purple;
}

/* Adjacent sibling */
h2 + p {
  margin-top: 0;
}`,
    `<div style="border:1px solid #ddd;padding:12px">
  <h3 style="color:#713b78;margin-top:0">Card heading</h3>
  <p style="color:#713b78">Paragraph inside the card.</p>
  <div style="padding:8px;background:#f1e5f3">
    <p>This paragraph is nested deeper.</p>
  </div>
</div>`,
    `<strong>Combinators:</strong> a space selects descendants, <code>&gt;</code> selects direct children, <code>+</code> selects the next sibling and <code>~</code> selects following siblings.`
  ),

  L(
    "CSS pseudo-classes",
    "Pseudo-classes style an element when it is in a particular state, such as when a user hovers over it.",
    `button:hover {
  background: #4d2454;
}

input:focus {
  border: 2px solid #713b78;
}

li:first-child {
  font-weight: bold;
}`,
    `<button style="background:#713b78;color:white;padding:10px 16px;border:0;border-radius:6px" onmouseover="this.style.background='#4d2454'" onmouseout="this.style.background='#713b78'">Hover over me</button>
<p style="font-size:12px">The button changes colour when hovered.</p>`,
    `<strong>Other examples:</strong> <code>:hover</code>, <code>:focus</code>, <code>:active</code>, <code>:first-child</code>, <code>:last-child</code> and <code>:nth-child()</code>.`
  ),

  L(
    "CSS pseudo-elements",
    "Pseudo-elements style a specific part of an element or insert decorative content before or after it.",
    `.heading::before {
  content: "★ ";
  color: #c28ac8;
}

.heading::after {
  content: "";
  display: block;
  width: 50px;
  height: 3px;
  background: #713b78;
}`,
    `<h3 style="color:#713b78;margin-bottom:5px">★ A decorated heading</h3>
<div style="width:55px;height:3px;background:#713b78"></div>
<p style="font-size:12px">The star and underline demonstrate decorative additions.</p>`,
    `<strong>Common pseudo-elements:</strong> <code>::before</code>, <code>::after</code>, <code>::first-letter</code> and <code>::first-line</code>.`
  ),

  L(
    "CSS attribute selectors",
    "Attribute selectors target HTML elements based on the attributes they contain or the values of those attributes.",
    `input[type="text"] {
  border: 2px solid #713b78;
}

a[target="_blank"] {
  color: purple;
}

input[required] {
  background: #f1e5f3;
}`,
    `<div style="display:grid;gap:8px">
  <input type="text" placeholder="Text input" style="border:2px solid #713b78;padding:9px;border-radius:5px">
  <input type="email" placeholder="Email input" style="border:1px solid #ccc;padding:9px;border-radius:5px">
</div>`,
    `<strong>Examples:</strong> <code>[type="text"]</code> selects text inputs, while <code>[required]</code> selects elements that have a required attribute.`
  ),

  L(
    "CSS rounded corners",
    "The border-radius property rounds the corners of an element.",
    `.rounded-box {
  border-radius: 15px;
}

.circle {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: #713b78;
}`,
    `<div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">
  <div style="background:#713b78;color:white;padding:18px;border-radius:5px">5px</div>
  <div style="background:#8e5a98;color:white;padding:18px;border-radius:15px">15px</div>
  <div style="width:75px;height:75px;background:#c28ac8;border-radius:50%"></div>
</div>`,
    `<strong>Tip:</strong> use pixel or percentage values. A border radius of <code>50%</code> can create a circle when the element has equal width and height.`
  ),

  L(
    "CSS gradients",
    "Gradients create smooth colour transitions. CSS supports linear, radial and conic gradients.",
    `.linear {
  background: linear-gradient(
    90deg,
    #713b78,
    #c28ac8
  );
}

.radial {
  background: radial-gradient(
    circle,
    #c28ac8,
    #713b78
  );
}`,
    `<div style="height:55px;border-radius:8px;background:linear-gradient(90deg,#713b78,#c28ac8);margin-bottom:9px"></div>
<div style="height:90px;border-radius:8px;background:radial-gradient(circle,#c28ac8,#713b78)"></div>`,
    `<strong>Remember:</strong> <code>linear-gradient()</code> moves between colours in a direction. <code>radial-gradient()</code> spreads colours outward from a centre point.`
  ),

  L(
    "CSS shadow effects",
    "Shadow properties create depth around elements and text.",
    `.card {
  box-shadow: 0 5px 18px rgba(40, 15, 45, 0.18);
}

.heading {
  text-shadow: 2px 2px 4px #c28ac8;
}`,
    `<div style="background:white;padding:22px;border-radius:10px;box-shadow:0 5px 18px rgba(40,15,45,.2);color:#713b78">
  <h3 style="margin:0 0 7px;text-shadow:2px 2px 4px #c28ac8">Shadow card</h3>
  A simple example of box shadow and text shadow.
</div>`,
    `<strong>Box shadow format:</strong> horizontal offset, vertical offset, blur, optional spread and colour. <code>text-shadow</code> adds a shadow to text.`
  ),

  L(
    "CSS transitions",
    "Transitions make changes to CSS properties happen smoothly over a specified amount of time.",
    `.transition-box {
  background: #713b78;
  padding: 20px;
  transition: background 0.4s, transform 0.4s;
}

.transition-box:hover {
  background: #c28ac8;
  transform: scale(1.05);
}`,
    `<div style="background:#713b78;color:white;padding:20px;border-radius:8px;transition:all .4s" onmouseover="this.style.background='#c28ac8';this.style.transform='scale(1.04)'" onmouseout="this.style.background='#713b78';this.style.transform='scale(1)'">Hover over this box to see a transition.</div>`,
    `<strong>Useful transition properties:</strong> <code>transition-property</code>, <code>transition-duration</code>, <code>transition-timing-function</code> and <code>transition-delay</code>.`
  ),

  L(
    "CSS 2D transforms",
    "Transforms can move, rotate, scale or skew an element without changing the normal document flow.",
    `.transform-box {
  transform: rotate(5deg);
}

/* Other examples */
.moved {
  transform: translateX(20px);
}

.large {
  transform: scale(1.1);
}`,
    `<div style="display:flex;gap:25px;align-items:center;flex-wrap:wrap;padding:15px">
  <div style="background:#713b78;color:white;padding:15px;transform:rotate(5deg)">Rotate</div>
  <div style="background:#8e5a98;color:white;padding:15px;transform:scale(1.1)">Scale</div>
  <div style="background:#c28ac8;color:#3e183f;padding:15px;transform:skew(-8deg)">Skew</div>
</div>`,
    `<strong>Common functions:</strong> <code>translate()</code> moves, <code>rotate()</code> turns, <code>scale()</code> changes size and <code>skew()</code> slants an element.`
  ),

  L(
    "CSS animations",
    "CSS animations allow an element to change styles over time using keyframes.",
    `@keyframes move-box {
  from {
    transform: translateX(0);
  }

  to {
    transform: translateX(100px);
  }
}

.animated-box {
  animation: move-box 2s infinite alternate;
}`,
    `<div style="height:65px;background:#f1e5f3;border-radius:8px;padding:10px;overflow:hidden">
  <div style="width:45px;height:45px;background:#713b78;border-radius:7px;animation:cssMoveDemo 2s infinite alternate"></div>
</div>
<style>
@keyframes cssMoveDemo {
  from { transform:translateX(0); }
  to { transform:translateX(220px); }
}
</style>`,
    `<strong>Remember:</strong> <code>@keyframes</code> defines the animation steps. The <code>animation</code> property controls its duration, repetition and direction.`
  )

];


/* =========================================================
   DAY 5 — RESPONSIVE DESIGN AND COMPONENTS
   ========================================================= */

const day5Lessons = [

  L(
    "Responsive web design introduction",
    "Responsive design makes websites adapt to different screen sizes, including phones, tablets and desktop computers.",
    `.container {
  width: 90%;
  max-width: 1100px;
  margin: auto;
}

.card {
  padding: 20px;
}`,
    `<div style="width:90%;max-width:350px;margin:auto;background:#f1e5f3;padding:15px;border-radius:8px;text-align:center">
  <strong style="color:#713b78">Responsive container</strong>
  <p style="margin-bottom:0;font-size:13px">This container adjusts to the available width.</p>
</div>`,
    `<strong>Main idea:</strong> use flexible widths, responsive images, media queries and layouts that adapt to the available screen space.`
  ),

  L(
    "CSS viewport",
    "The viewport is the visible area of a web page. A viewport meta tag helps a page display correctly on mobile devices.",
    `<!-- Add this inside the HTML head -->
<meta name="viewport"
content="width=device-width, initial-scale=1.0">

/* Example CSS */
body {
  margin: 0;
  padding: 15px;
}`,
    `<div style="border:2px solid #713b78;border-radius:8px;padding:15px;text-align:center">
  <div style="font-size:30px;color:#713b78">▯</div>
  <strong>Mobile viewport</strong>
  <p style="font-size:12px;margin-bottom:0">The viewport controls how the page is displayed on the device screen.</p>
</div>`,
    `<strong>Important:</strong> the viewport meta tag is HTML, not CSS. It belongs inside <code>&lt;head&gt;</code> and is essential for proper mobile layouts.`
  ),

  L(
    "CSS media queries",
    "Media queries apply different CSS rules depending on screen size or device conditions.",
    `.card {
  background: #ead8ed;
  padding: 20px;
}

/* Small screens */
@media (max-width: 600px) {
  .card {
    background: #713b78;
    color: white;
  }
}`,
    `<div style="background:#ead8ed;padding:15px;border-radius:8px;text-align:center">
  <strong style="color:#713b78">Media query example</strong>
  <p style="font-size:12px;margin-bottom:0">At smaller screen widths, CSS can change the layout and appearance.</p>
</div>`,
    `<strong>Remember:</strong> <code>@media</code> lets you apply styles only when a condition is true. Common conditions include <code>max-width</code> and <code>min-width</code>.`
  ),

  L(
    "Responsive images",
    "Responsive images adjust to the size of their containers so they do not overflow the page.",
    `img {
  max-width: 100%;
  height: auto;
  display: block;
}`,
    `<div style="max-width:260px;border:1px dashed #b99cbd;padding:8px">
  <div style="width:100%;height:125px;background:linear-gradient(135deg,#713b78,#c28ac8);display:flex;align-items:center;justify-content:center;color:white;border-radius:5px">Image placeholder</div>
  <p style="font-size:12px;margin-bottom:0">A responsive image should fit its container.</p>
</div>`,
    `<strong>Best practice:</strong> <code>max-width: 100%</code> prevents an image from becoming wider than its container. <code>height: auto</code> preserves its proportions.`
  ),

  L(
    "Responsive videos",
    "Videos should fit their containers on different screen sizes without stretching or overflowing.",
    `.video-container {
  width: 100%;
  aspect-ratio: 16 / 9;
}

video {
  width: 100%;
  height: 100%;
  object-fit: cover;
}`,
    `<div style="width:100%;max-width:300px;aspect-ratio:16/9;background:#3e183f;border-radius:8px;display:flex;align-items:center;justify-content:center;color:white">
  <span style="font-size:35px">▶</span>
</div>
<p style="font-size:12px">A 16:9 container can be used for responsive video.</p>`,
    `<strong>Useful property:</strong> <code>aspect-ratio: 16 / 9</code> keeps a video container at a widescreen ratio.`
  ),

  L(
    "CSS forms",
    "CSS can improve form fields by styling labels, inputs, text areas and submit buttons.",
    `input, textarea, select {
  width: 100%;
  padding: 10px;
  border: 1px solid #c8a8d0;
  border-radius: 6px;
  box-sizing: border-box;
}

input:focus {
  outline: 2px solid #713b78;
}`,
    `<form style="display:grid;gap:9px">
  <label style="font-size:13px">Your name</label>
  <input type="text" placeholder="Enter your name" style="padding:10px;border:1px solid #c8a8d0;border-radius:6px">
  <label style="font-size:13px">Your email</label>
  <input type="email" placeholder="Enter your email" style="padding:10px;border:1px solid #c8a8d0;border-radius:6px">
  <button type="button" style="background:#713b78;color:white;padding:10px;border:0;border-radius:6px">Submit</button>
</form>`,
    `<strong>Remember:</strong> use padding for comfortable input fields, border-radius for rounded corners and <code>:focus</code> to show which field the user is using.`
  ),

  L(
    "CSS dropdown menus",
    "A dropdown menu displays additional options when a user interacts with a menu item.",
    `.dropdown {
  position: relative;
  display: inline-block;
}

.dropdown-content {
  display: none;
  position: absolute;
  background: white;
  min-width: 150px;
}

.dropdown:hover .dropdown-content {
  display: block;
}`,
    `<div style="position:relative;display:inline-block">
  <button style="background:#713b78;color:white;border:0;padding:10px 16px;border-radius:6px" onmouseover="document.getElementById('dropdown-demo').style.display='block'" onmouseout="document.getElementById('dropdown-demo').style.display='none'">Hover for menu ▾</button>
  <div id="dropdown-demo" style="display:none;position:absolute;top:38px;left:0;background:white;min-width:150px;box-shadow:0 4px 12px #0002;border-radius:6px;z-index:2" onmouseover="this.style.display='block'" onmouseout="this.style.display='none'">
    <div style="padding:10px">Profile</div>
    <div style="padding:10px">Settings</div>
    <div style="padding:10px">Logout</div>
  </div>
</div>`,
    `<strong>Basic structure:</strong> create a parent container, place the menu options inside it and use positioning to place the dropdown below the trigger.`
  ),

  L(
    "CSS navigation bars",
    "Navigation bars help users move between different pages or sections of a website.",
    `.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #3e183f;
  padding: 15px;
}

.navbar a {
  color: white;
  text-decoration: none;
  margin-left: 12px;
}`,
    `<nav style="display:flex;justify-content:space-between;align-items:center;gap:10px;background:#3e183f;padding:13px;border-radius:7px;flex-wrap:wrap">
  <strong style="color:white">Brand</strong>
  <div style="display:flex;gap:12px;flex-wrap:wrap">
    <a href="#home" style="color:white;text-decoration:none;font-size:12px">Home</a>
    <a href="#about" style="color:white;text-decoration:none;font-size:12px">About</a>
    <a href="#contact" style="color:white;text-decoration:none;font-size:12px">Contact</a>
  </div>
</nav>`,
    `<strong>Useful layout:</strong> Flexbox makes it easy to place a brand on one side and navigation links on the other.`
  ),

  L(
    "CSS footers",
    "A footer is the section usually placed at the bottom of a webpage. It often contains copyright details and useful links.",
    `.footer {
  background: #3e183f;
  color: white;
  text-align: center;
  padding: 25px;
}

.footer a {
  color: #e5c6e8;
}`,
    `<footer style="background:#3e183f;color:white;text-align:center;padding:20px;border-radius:7px">
  <strong>My Website</strong>
  <p style="font-size:12px;margin:8px 0">Useful links · About · Contact</p>
  <small>© 2026 My Website. All rights reserved.</small>
</footer>`,
    `<strong>Common footer content:</strong> copyright information, contact details, social links and navigation links.`
  ),

  L(
    "CSS image galleries",
    "An image gallery displays multiple images in an organised layout. CSS Grid is a simple way to create one.",
    `.gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.gallery img {
  width: 100%;
  border-radius: 8px;
}`,
    `<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">
  <div style="height:75px;background:linear-gradient(135deg,#713b78,#c28ac8);border-radius:7px"></div>
  <div style="height:75px;background:linear-gradient(135deg,#8e5a98,#ead8ed);border-radius:7px"></div>
  <div style="height:75px;background:linear-gradient(135deg,#3e183f,#a56aaa);border-radius:7px"></div>
  <div style="height:75px;background:linear-gradient(135deg,#c28ac8,#713b78);border-radius:7px"></div>
  <div style="height:75px;background:linear-gradient(135deg,#ead8ed,#8e5a98);border-radius:7px"></div>
  <div style="height:75px;background:linear-gradient(135deg,#a56aaa,#3e183f);border-radius:7px"></div>
</div>`,
    `<strong>Remember:</strong> CSS Grid arranges items into rows and columns. <code>grid-template-columns</code> controls the number and size of columns, while <code>gap</code> adds space between them.`
  )

];


/* =========================================================
   HELPER: SAFELY DISPLAY CODE IN THE LESSON CARDS
   ========================================================= */

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}


/* =========================================================
   HELPER: COPY CODE TO CLIPBOARD
   Includes a fallback for browsers that block clipboard access.
   ========================================================= */

async function copyLessonCode(code) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(code);
    return true;
  }

  const temporaryInput = document.createElement("textarea");

  temporaryInput.value = code;
  temporaryInput.style.position = "fixed";
  temporaryInput.style.opacity = "0";
  temporaryInput.style.left = "-9999px";

  document.body.appendChild(temporaryInput);
  temporaryInput.select();
  temporaryInput.setSelectionRange(0, temporaryInput.value.length);

  const copied = document.execCommand("copy");

  temporaryInput.remove();

  if (!copied) {
    throw new Error("Copy failed");
  }

  return true;
}


/* =========================================================
   HELPER: RENDER LESSONS INTO THE HTML PAGE
   ========================================================= */

function renderLessons(targetId, lessons) {
  const target = document.getElementById(targetId);

  // Stop if the HTML section is not currently available.
  if (!target) return;

  target.innerHTML = lessons.map((lesson, index) => `
    <article class="lesson-card">

      <div class="lesson-heading">
        <h3>${escapeHTML(lesson.title)}</h3>
        <span class="topic-number">
          TOPIC ${String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <p class="description">
        ${escapeHTML(lesson.description)}
      </p>

      <div class="example-grid">

        <div>
          <p class="example-label">CSS code example</p>

          <pre class="code-block"><code>${escapeHTML(lesson.code)}</code></pre>

          <div class="copy-row">
            <button
              class="copy-button"
              data-index="${index}"
              type="button"
            >
              Copy code
            </button>
          </div>
        </div>

        <div>
          <p class="example-label">Browser preview</p>

          <div class="preview">
            ${lesson.preview}
          </div>
        </div>

      </div>

      <div class="explainer">
        ${lesson.explanation}
      </div>

    </article>
  `).join("");


  // Attach a copy action to every lesson's button.
  target.querySelectorAll(".copy-button").forEach(button => {

    button.addEventListener("click", async () => {

      const originalText = button.textContent;
      const lessonIndex = Number(button.dataset.index);

      const codeToCopy = lessons[lessonIndex].code;

      try {

        await copyLessonCode(codeToCopy);

        button.textContent = "Copied!";

      } catch (error) {

        button.textContent = "Copy unavailable";

        console.error("Could not copy lesson code:", error);

      }

      setTimeout(() => {
        button.textContent = originalText;
      }, 1500);

    });

  });

}


/* =========================================================
   INITIAL DISPLAY
   Only Day 1 is rendered when the page loads.
   ========================================================= */

renderLessons("day1-lessons", day1Lessons);
renderLessons("day2-lessons", day2Lessons);
renderLessons("day3-lessons", day3Lessons);
renderLessons("day4-lessons", day4Lessons);
renderLessons("day5-lessons", day5Lessons);


/* =========================================================
   HOW TO RELEASE THE OTHER DAYS
   =========================================================

   DAY 2:
   Uncomment the Day 2 section in index.html.
   Then add this line:

   renderLessons("day2-lessons", day2Lessons);


   DAY 3:
   Uncomment the Day 3 section in index.html.
   Then add this line:

   renderLessons("day3-lessons", day3Lessons);


   DAY 4:
   Uncomment the Day 4 section in index.html.
   Then add this line:

   renderLessons("day4-lessons", day4Lessons);


   DAY 5:
   Uncomment the Day 5 section in index.html.
   Then add this line:

   renderLessons("day5-lessons", day5Lessons);


   IMPORTANT:
   Do not uncomment all five renderLessons() lines at once.
   Only add the render line for the day you want to display.

   ========================================================= */
