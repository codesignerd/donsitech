const snippets = {
            formatting: `<p>This is <b>bold text</b>.</p>
                          <p>This is <strong>important text</strong>.</p>
                          <p>This is <i>italic text</i>.</p>
                          <p>This is <em>emphasized text</em>.</p>
                          <p>This is <mark>highlighted</mark>.</p>
                          <p>Old price: <del>$50</del></p>
                          <p>New price: <ins>$35</ins></p>
                          <p>Water: H<sub>2</sub>O</p>
                          <p>Math: 2<sup>3</sup> = 8</p>
                          <p><small>Small print text</small></p>
                          <blockquote>Learning HTML takes practice.</blockquote>
                          <p>She said, <q>Keep learning!</q></p>`,

            lists: `<h3>Shopping list</h3>
                    <ul>
                      <li>Bread</li>
                      <li>Milk</li>
                      <li>Eggs</li>
                    </ul>
                    <h3>Steps to save a file</h3>
                    <ol>
                      <li>Open VS Code.</li>
                      <li>Create a file.</li>
                      <li>Save as index.html.</li>
                    </ol>
                    <h3>Web terms</h3>
                    <dl>
                      <dt>HTML</dt>
                      <dd>Structures web content.</dd>
                      <dt>CSS</dt>
                      <dd>Styles web content.</dd>
                    </dl>`,
            
            images: `<h2>A beautiful landscape</h2>
                      <img src="https://picsum.photos/id/1018/600/300"
                          alt="A mountain landscape" width="600">`,
            
            links: `<!-- Link to another website -->
                      <a href="https://www.wikipedia.org" target="_blank" rel="noopener">Visit Wikipedia</a>

                      <!-- Link to a section on this page -->
                      <a href="#favourites">Go to my favourites</a>
                      <h2 id="favourites">My Favourites</h2>
                      <p>I enjoy music, books and football.</p>

                      <!-- Link from another page -->
                      <a href="index.html#favourites">Open the favourites section</a>`,
            
            semantic: `<header>
                        <h1>My Student Website</h1>
                        <nav>
                          <a href="#home">Home</a>
                          <a href="#about">About</a>
                        </nav>
                      </header>
                      <main id="home">
                        <section id="about">
                          <h2>About Me</h2>
                          <p>I am learning HTML.</p>
                        </section>
                        <article>
                          <h2>My First Post</h2>
                          <p>Today I created a web page.</p>
                        </article>
                        <aside><p>Extra information goes here.</p></aside>
                      </main>
                      <footer><p>Copyright 2026 My Website</p></footer>`,
            
            tables: `<table>
                      <thead>
                        <tr><th>Name</th><th>Subject</th><th>Score</th></tr>
                      </thead>
                      <tbody>
                        <tr><td>Ada</td><td>HTML</td><td>90</td></tr>
                        <tr><td>Sam</td><td>CSS</td><td>85</td></tr>
                      </tbody>
                    </table>

                    <!-- Merge two columns -->
                    <td colspan="2">Total: 175</td>

                    <!-- Merge two rows -->
                    <td rowspan="2">Present</td>`,
              
            media: `<h2>Audio</h2>
                      <audio controls>
                        <source src="audio/song.mp3" type="audio/mpeg">
                        Your browser does not support audio.
                      </audio>
                      <h2>Video</h2>
                      <video controls width="400">
                        <source src="videos/demo.mp4" type="video/mp4">
                        Your browser does not support video.
                      </video>
                      <h2>Embedded page</h2>
                      <iframe src="https://example.com" title="Example website" width="400" height="250"></iframe>`,
              
            forms: `<form action="#" method="post">
                      <label for="fullname">Full name</label>
                      <input type="text" id="fullname" name="fullname">

                      <label for="email">Email</label>
                      <input type="email" id="email" name="email">

                      <label for="password">Password</label>
                      <input type="password" id="password" name="password">

                      <label for="birthday">Birthday</label>
                      <input type="date" id="birthday" name="birthday">

                      <label for="message">Message</label>
                      <textarea id="message" name="message"></textarea>

                      <label for="course">Choose a course</label>
                      <select id="course" name="course">
                        <option>HTML</option>
                        <option>CSS</option>
                      </select>

                      <button type="submit">Send</button>
                    </form>`,
              
            // ==================================================
    // DAY 3 — NEW COPY-AND-PASTE SNIPPETS START HERE
    // These entries support the new Day 3 lessons.
    // ==================================================

            entities: `<!-- Reserved characters -->
                        <p>Less than: &lt; | Greater than: &gt;</p>
                        <p>Ampersand: &amp; | Quote: &quot;</p>
                        <p>Apostrophe: &apos;</p>

                        <!-- Spaces -->
                        <p>Hello&nbsp;World</p>
                        <p>En space: A&ensp;B</p>
                        <p>Em space: A&emsp;B</p>
                        <p>Thin space: A&thinsp;B</p>

                        <!-- Legal and currency symbols -->
                        <p>&copy; &reg; &trade;</p>
                        <p>&euro; &pound; &yen; &cent; &#8358;</p>

                        <!-- Mathematics, arrows and punctuation -->
                        <p>&plusmn; &times; &divide; &ne; &le; &ge;</p>
                        <p>&larr; &rarr; &uarr; &darr;</p>
                        <p>&deg; &hellip; &bull; &mdash; &ndash;</p>

                        <!-- Numeric forms -->
                        <p>Decimal: &#169; | Hexadecimal: &#xA9;</p>`,

            figures: `<figure>
                        <img src="https://picsum.photos/id/1018/500/280"
                            alt="A mountain landscape" width="500">
                        <figcaption>
                          A mountain landscape at sunrise.
                        </figcaption>
                      </figure>`,

            nbsp: `<p>Normal spaces: Donsitech IT Hub</p>
                    <p>Non-breaking: Donsitech&nbsp;IT&nbsp;Hub</p>
                    <p>Price: &#8358;&nbsp;5,000</p>`,

            colours: `<p style="color: tomato;">Named colour</p>
                      <p style="color: #3157d5;">HEX colour</p>
                      <p style="color: rgb(22, 121, 75);">
                        RGB colour
                      </p>
                      <p style="color: hsl(230, 65%, 50%);">
                        HSL colour
                      </p>
                      <p style="background-color: rgba(49, 87, 213, 0.15);">
                        RGBA background with transparency
                      </p>`,

            styles: `<h2 style="color: #3157d5; text-align: center;">
                        Welcome to my page
                      </h2>

                      <p style="font-size: 18px; font-family: Arial, sans-serif;">
                        This paragraph uses a different font and size.
                      </p>

                      <div style="background-color: #edf2ff;
                                  border: 1px solid #3157d5;
                                  padding: 16px; margin: 12px 0;">
                        This box has a background, border and spacing.
                      </div>`,

            inputAttributes: `<form action="#" method="get">
                                <label for="student-name">Name (5–10 characters)</label>
                                <input type="text" id="student-name" name="studentName"
                                      minlength="5" maxlength="10" required
                                      placeholder="Enter your name">

                                <label for="student-age">Age (16–60)</label>
                                <input type="number" id="student-age" name="age"
                                      min="16" max="60" required>

                                <label for="student-email">Email</label>
                                <input type="email" id="student-email" name="email"
                                      placeholder="you@example.com" required>

                                <label for="student-course">Course</label>
                                <input type="text" id="student-course" value="HTML"
                                      readonly>

                                <label for="student-status">Account status</label>
                                <input type="text" id="student-status" value="Pending"
                                      disabled>

                                <button type="submit">Submit form</button>
                              </form>`,

    // ==================================================
    // DAY 3 — NEW SNIPPETS END HERE
    // Everything below this point is existing code.
    // ==================================================

            profile: `<!DOCTYPE html>
                        <html lang="en">
                        <head>
                          <meta charset="UTF-8">
                          <meta name="viewport" content="width=device-width, initial-scale=1.0">
                          <title>My Profile</title>
                        </head>
                        <body>
                          <header>
                            <h1>Hello, I'm Alex!</h1>
                            <p>Welcome to my personal page.</p>
                          </header>
                          <main>
                            <section>
                              <h2>About Me</h2>
                              <p>I am a student learning how to build websites.</p>
                              <img src="https://picsum.photos/200" alt="A sample profile image" width="200">
                            </section>
                            <section>
                              <h2>My Hobbies</h2>
                              <ul>
                                <li>Reading</li>
                                <li>Music</li>
                                <li>Football</li>
                              </ul>
                            </section>
                            <section>
                              <h2>My Goal</h2>
                              <p>I want to become a web developer.</p>
                              <a href="https://developer.mozilla.org/" target="_blank" rel="noopener">
                                Learn more about web development
                              </a>
                            </section>
                          </main>
                          <footer>
                            <p>&copy; 2026 Alex's Profile</p>
                          </footer>
                        </body>
                        </html>`,
};

document.querySelectorAll("button.copy").forEach(button => {
    button.addEventListener("click", async () => {
        const original = button.textContent;
        try {
              await navigator.clipboard.writeText(snippets[button.dataset.copy]);
              button.textContent = "Copied!";
            }
        catch (error) {
              button.textContent = "Copy unavailable";
            }
        setTimeout(() => button.textContent = original, 1600);
    });
});