export default {
  file: "blog/video-portfolio-performance.html",
  kind: "article",
  published: "2026-12-14",
  title: "How to Speed Up a Video Portfolio Website | Aamir Iqbal",
  description: "See how a portfolio of 32 MP4 files loads with zero initial video requests. Follow the poster, playback, mobile sizing and browser checks I used on this site.",
  heading: "How to speed up a video portfolio website",
  shortTitle: "Video portfolio performance",
  eyebrow: "Web performance",
  subtitle: "32 video files. Zero MP4 requests on the first visit.",
  lead: "I use a poster and a direct link for each film, then create one player when a visitor picks a video. The collection on this site adds up to about 190 MB. Here’s how to check what a visitor actually downloads.",
  image: "motion/agents-control-room",
  imageAlt: "Agents Control Room interface cards arranged around the words See every agent.",
  width: 864, height: 486,
  sourceUrl: "/#motion",
  sourceLabel: "Try the gallery",
  facts: [["Collection", "24 films and 8 alternate cuts"], ["Media", "32 MP4 files and 24 WebP posters"], ["Test", "Chrome with a fresh browser context"]],
  sections: [
    {
      id: "sizes", title: "How much video does the homepage download?",
      html: `<p>Open the <a href="/#motion">motion graphics gallery</a> on this site. Six films appear first. Expand the collection and you can browse portrait reels, product launches and longer edits. A few films offer alternate cuts inside the player. On a first visit you can do all that browsing before asking the browser for a single frame of MP4 video.</p>
      <p>I checked the files in the <a href="https://github.com/AmirIqbalKhan/aamir404tech/tree/9cbfbe436d265b9c940b25f3371f508e8e06164d/public/portfolio">December 14 portfolio release</a> and recorded requests in Chrome. The numbers below use decimal units. They answer two different planning questions. How much media do I have to host? How much of it does a person need to compare the films?</p>
      <table>
        <caption>File sizes in the first gallery release</caption>
        <thead><tr><th scope="col">Files</th><th scope="col">Count</th><th scope="col">Combined size</th></tr></thead>
        <tbody>
          <tr><th scope="row">Video files</th><td>32</td><td>190.33 MB</td></tr>
          <tr><th scope="row">All poster images</th><td>24</td><td>981.6 KB</td></tr>
          <tr><th scope="row">First six posters</th><td>6</td><td>250.5 KB</td></tr>
        </tbody>
      </table>
      <p>The last row is part of the second row. The first six images together weigh about a quarter of the full set of posters. A browser may request some images before they enter the viewport, so you should measure the actual transfer separately. Fonts, page markup, JavaScript and the interactive globe also use bandwidth.</p>
      <p>In a fresh Chrome visit at mobile and desktop widths, I observed zero requests ending in .mp4 before playback. That is the result I can verify. Treating all 190 MB as a saving would assume that an earlier version eagerly fetched every video. I have no such measurement. The practical result is simpler. Someone who only wants to read a case study can get there without fetching the films.</p>`,
    },
    {
      id: "poster", title: "Start with a useful still and a real link",
      html: `<p>A visitor comparing projects needs a title, a clue about the work and an idea of the time commitment. I use a frame from the actual film, with its length tucked into the lower corner. The image and the title share a single link. The link has a real MP4 destination, so it still works when a script fails or the visitor opens it in another tab.</p>
      <p>Choose a frame that distinguishes this film from its neighbors. The Apple Pay concept shows a spread of colorful cards. HomeFLY shows a meal and oversized type. Klyro shows a design changing on screen. Three opening frames with small logos on black would make that row much harder to scan.</p>
      <p>Set the width and height on the poster so the browser can reserve space while the image loads. Give portrait films a portrait frame. Use native lazy loading for images lower down the page, and let the main image at the top of a page load promptly. On a gallery with many similar cards, stable image dimensions also help a visitor keep their place while scrolling.</p>
      <p>If the adjacent title already describes the link, an empty image alternative can keep a screen reader from repeating it. If the still tells part of the story, put that information into a description or caption. The <a href="/blog/saas-product-demo-video.html">Klyro storyboard breakdown</a> is an example where the color and state of the interface matter to the explanation.</p>`,
    },
    {
      id: "player", title: "When should the browser get a video URL?",
      html: `<p>On the gallery page, the URL lives on an ordinary anchor until the visitor chooses a film. The click handler creates a video element, enables native controls, sets inline playback and assigns the selected source. I let the browser handle seeking, volume and fullscreen. When there’s a caption file, it travels with that cut.</p>
      <p>A person who follows a shared link straight to a player may need to press play. That’s why I leave controls visible even when the page tries to start playback. If the browser cannot play a file, the visitor gets a direct link. The implementation is short enough to read in the <a href="https://github.com/AmirIqbalKhan/aamir404tech/blob/9cbfbe436d265b9c940b25f3371f508e8e06164d/atlas/films.js">gallery player source</a>.</p>
      <p>On a page dedicated to one film, I take a different approach. The <a href="/showreel.html">showreel page</a> puts the player in the initial HTML with a poster, native controls and <code>preload="none"</code>. The visitor arrived to watch that specific film. They should be able to find and operate it even with JavaScript disabled.</p>
      <p>Preload is a hint to the browser. Check the network panel on the devices you support, especially if you also set autoplay. The <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/video">MDN video element reference</a> covers how those attributes interact. The <a href="https://web.dev/articles/lazy-loading-video">web.dev guide to lazy loading video</a> explains the difference between a user-initiated player and an autoplaying clip.</p>`,
    },
    {
      id: "delivery", title: "Check the first seconds and the middle of the file",
      html: `<p>Once somebody presses play, the priority changes. Now the first frame should arrive quickly. The primary Klyro film in this collection is about 2 MB. My personal showreel is about 9.5 MB. Those differences matter on a slower connection, particularly when someone is comparing several clips in a row.</p>
      <p>For an MP4, I check where the file keeps the information the player needs to find its tracks. The web exports here have the <code>moov</code> box before the media data. FFmpeg’s <code>+faststart</code> option can move that information to the front of a conventional MP4. This rearranges the file so a player can read the index early. Compression quality and frame size are separate decisions. See the <a href="https://ffmpeg.org/ffmpeg-formats.html#mov_002c-mp4_002c-ismv">FFmpeg MP4 documentation</a>.</p>
      <p>Then I check the hosted version. Ask for a small range of bytes and inspect the response. I requested bytes 0 through 31 from each of the 32 deployed files. The server returned partial content and a matching range for all 32. That check tells me the host can serve a slice of each file. To test the experience, I still drag the playhead near the end while the clip is loading and watch how the player recovers.</p>
      <p>A useful debugging clue is a server that always sends the entire file after a request for a small part. Check the response status, the content range and the actual bytes transferred. <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Range_requests">MDN’s range request guide</a> includes an example response you can compare with your own.</p>`,
    },
    {
      id: "small-screens", title: "Leave room for the controls on a phone",
      html: `<p>One of the easiest mistakes to miss showed up in the <a href="/projects/bite-whatsapp-ordering.html">BITE project</a>. The player offers the original, a square export and two vertical edits. The four links fit in a single row on a wide screen. On a narrower phone they wrap. In an early layout, that extra row pushed the links for the next and previous films below the visible area.</p>
      <p>The fix was to let the title, version links and navigation take the space they need. The video uses the remaining height and keeps its original proportions. I checked the portrait player at 320 and 390 pixels wide, then turned the viewport sideways. It’s worth trying a film with the longest title and the most versions before approving the layout.</p>
      <p>Closing a video deserves its own test. Scroll well down the gallery, choose a portrait film, switch to a landscape cut and use the browser’s Back button. The player should stop, release the selected source and return keyboard focus to the card you picked. If the page jumps back to the gallery heading, the visitor has to search for that card all over again.</p>`,
    },
    {
      id: "test", title: "Turn the download rule into a browser test",
      html: `<p>The check I care about runs before anyone chooses a film. In Playwright I attach a request listener before visiting the homepage. The listener puts each MP4 path in a set. I open the gallery, expand the hidden rows and expect the set to be empty. At this point a single request counts as a failure, even if it only fetched a few bytes of metadata.</p>
      <p>Next I choose Moeen Ahmad’s portrait reel and switch to the landscape version. I expect exactly those two paths. Checking the video’s intrinsic width and height tells me the new file decoded. Checking that the playback time advances tells me the player actually started. Checking the URL alone would miss a stalled player.</p>
      <p>You can inspect the <a href="https://github.com/AmirIqbalKhan/aamir404tech/blob/9cbfbe436d265b9c940b25f3371f508e8e06164d/tests/portfolio.spec.js">browser test in the portfolio repository</a>. Adapt the listener to your delivery setup. If you use a streaming service, the first request might be a manifest followed by smaller segments with different file extensions. Filter by the media host or the known stream paths. Before trusting the result, start a film on purpose and check that the test actually sees a request.</p>`,
    },
    {
      id: "verify", title: "A five-minute test for the next release",
      html: `<ol>
        <li>Open the site in a fresh browser context. Record requests before touching the gallery. Check for MP4 requests and other media formats your site uses.</li>
        <li>Expand the gallery and scroll to the last row. Confirm that every poster loads, including those that began inside a collapsed section.</li>
        <li>Choose a single film. Look at the distinct media URLs requested. Several requests for ranges of the same file can be normal.</li>
        <li>Switch cuts halfway through. Listen for overlapping audio and check that the player follows the new aspect ratio. Turn on captions where available.</li>
        <li>Close the player with Escape, reopen it and use Back. Check focus, scroll position and whether playback has stopped. Try a direct link with JavaScript turned off.</li>
      </ol>
      <p>Keep a record of file sizes alongside those checks. If a new release adds another 30 MB of films and the initial page still requests zero MP4 files, the next place I’d look is the poster grid. One oversized still repeated across many new cards can become the most expensive part of browsing. The network log gives you a specific file to investigate.</p>`,
    },
  ],
  related: [
    { path: "/showreel.html", label: "Play the portfolio showreel" },
    { path: "/blog/saas-product-demo-video.html", label: "Storyboard a product demo for small screens" },
  ],
};
