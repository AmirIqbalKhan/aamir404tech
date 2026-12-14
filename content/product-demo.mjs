export default {
  file: "blog/saas-product-demo-video.html",
  projectId: "klyro",
  kind: "article",
  published: "2026-12-14",
  title: "How to Storyboard a SaaS Product Demo Video | Aamir Iqbal",
  description: "Plan a short SaaS product demo video with a timed Klyro storyboard, a screen recording and motion graphics comparison, and a practical review checklist.",
  heading: "How to storyboard a SaaS product demo video",
  shortTitle: "Product demo storyboard",
  eyebrow: "Motion graphics",
  subtitle: "Can you show a useful result in 20 seconds?",
  lead: "Give your viewer one task, one visible change and enough time to read the result. In my Klyro film, a studio asks for a portfolio, gets three draft pages and changes the color of one. Here’s how the 19.8 seconds fit together.",
  image: "motion/klyro-one-brief",
  imageAlt: "Klyro’s Vela Studio draft with a blue portfolio page and a request to change the color.",
  width: 864, height: 486,
  sourceUrl: "/work.html#klyro",
  sourceLabel: "Explore Klyro",
  facts: [["Film", "Klyro · One Brief"], ["Running time", "19.8 seconds"], ["Format", "Landscape with English captions"]],
  video: {
    src: "/portfolio/motion/klyro-one-brief.mp4", duration: "PT19.8S",
    name: "Klyro — One Brief",
    description: "A studio requests a WordPress portfolio, reviews a three-page draft and changes the portrait page to burgundy.",
    captions: "/portfolio/motion/klyro-one-brief.vtt",
  },
  sections: [
    {
      id: "pick-a-task", title: "Which task deserves the screen time?",
      html: `<p>A founder can spend half a demo explaining what lives in the sidebar. The person watching may have a much smaller question. If I ask this tool to create my studio site, can I still change the result? That question gives a SaaS product demo video a beginning and an ending.</p>
      <p>For <a href="/work.html#klyro">Klyro</a>, I can show the first answer with a brief and a row of page previews. The second answer needs a specific edit. A change from blue to burgundy is easy to see on a phone. It also keeps the subject of the portfolio in the same place, so the viewer can recognize the page after the change.</p>
      <p>Write a sentence that someone could say after watching. For this example I’d choose “I can ask for three draft pages and still edit one of them.” Now try removing a shot. If the sentence still holds and the order of events is clear, you have time to spend elsewhere. In a short film I usually want that time near the end, where somebody has to read a result.</p>
      <p>Choose a different question for a different audience. A WordPress administrator might want to see what permission a connection needs. A designer may care about editing the finished page in Elementor. Those questions deserve their own cuts. The viewer who is still deciding whether to try the product can start with the draft and the edit.</p>`,
    },
    {
      id: "format", title: "Screen recording or motion graphics?",
      html: `<p>Choose the format by deciding what a viewer needs to verify. A recording preserves the real sequence of clicks, labels and delays. Animation gives you more control over framing and reading time. For an early product conversation, a mix can be useful. I’d use motion to introduce the problem, then hold on a recognizable interface for the action that matters.</p>
      <table>
        <caption>How I’d choose the footage for three briefs</caption>
        <thead><tr><th scope="col">Viewer’s question</th><th scope="col">Format</th><th scope="col">What to keep visible</th></tr></thead>
        <tbody>
          <tr><th scope="row">Where do I click?</th><td>Screen recording</td><td>Navigation, cursor and the selected control</td></tr>
          <tr><th scope="row">What changes?</th><td>Motion graphics</td><td>The same object before and after the action</td></tr>
          <tr><th scope="row">Can I use the result?</th><td>Edited walkthrough</td><td>The actual output, its status and a second action</td></tr>
        </tbody>
      </table>
      <p>Each choice has a cost. A full desktop recording shrunk into a social feed can hide a critical label. A polished animation can make a multi-step process look instantaneous. A cut between the two can leave a viewer wondering how the result appeared. Keep a common element in view across that cut, such as the page name, selected portrait or order number.</p>
      <p>Make the editing choices clear when speed matters. This Klyro film is a condensed illustration of a workflow. For someone assessing generation time, I’d supply a separate continuous recording with the input, device and elapsed time visible. That gives the buyer a fair way to judge performance.</p>`,
    },
    {
      id: "timing", title: "A shot list for Klyro’s 19.8 seconds",
      html: `<p>Play the film once with the sound off. Then follow the timing below. I used the <a href="/portfolio/motion/klyro-one-brief.vtt">English caption track</a> to identify when each piece of information arrives. The times mark the story beats, so they include pauses between lines.</p>
      <ol>
        <li><strong>0–4.85 seconds.</strong> Establish the scale of the request. A brief can fit into a short sentence. A portfolio contains several pieces of work. The opening contrast gives the viewer a reason to watch the transition between them.</li>
        <li><strong>4.85–7.5 seconds.</strong> Show the studio’s request. Keep the instruction to save a draft legible. That one word tells a WordPress user what will happen to the site.</li>
        <li><strong>7.5–11.28 seconds.</strong> Introduce Vela Studio and show the three pages together. A shared visual identity makes them read as one site. Pause long enough to count the pages.</li>
        <li><strong>11.28–14.58 seconds.</strong> Choose the portrait page and ask for burgundy. Hold the original blue long enough for someone to remember it. Let the viewer finish reading the request before the color changes.</li>
        <li><strong>14.58–16.8 seconds.</strong> Show the new color and the saved draft. Keep the subject of the portrait in place. This is the part of the film that answers the question about editing.</li>
        <li><strong>16.8–19.8 seconds.</strong> Name Klyro and describe what it does. Give that line its own moment after the result has registered.</li>
      </ol>
      <p>A useful detail in this cut is the time between the request and the result. The color instruction gets about 3.3 seconds. The completed edit gets just over two seconds before the closing frame begins. If someone misses the change in a test viewing, I’d borrow time from the opening and try a longer hold on the finished page.</p>`,
    },
    {
      id: "draft", title: "Keep the product promise precise",
      html: `<p>“Draft saved” and “Site published” describe very different outcomes. A studio may want to show the draft to a client before anything goes public. For that viewer, the small status label carries as much weight as the large color change. The <a href="https://wordpress.org/documentation/article/page-post-settings-sidebar/">WordPress page and post settings guide</a> explains the distinction between a draft, a pending review and a published page.</p>
      <p>Watch the longer <a href="/portfolio/motion/klyro-brief-to-site.mp4">Brief to Site film</a> for a different edit of the same idea. That version gives the named pages, the WordPress draft and the Elementor editing step more space. The short version spends its time on a visible revision. Put the two beside each other and ask which one answers the question your visitor has at that point in the buying process.</p>
      <p>The same principle applies to restaurant software. A customer can submit an order before the kitchen accepts it. A ticket can be accepted while cash is still due. In the <a href="/blog/whatsapp-ordering-system-restaurants.html">BITE ordering walkthrough</a>, the total and payment state help explain the handoff. For a restaurant owner, the moment the ticket reaches staff may be the best shot in the whole film.</p>`,
    },
    {
      id: "phone", title: "How do you adapt the film for a phone?",
      html: `<p>Start by putting the landscape film on an actual phone at the size it will occupy on the page. Look for the smallest word that changes the meaning of the story. In this example I’d check “draft.” If you have to rotate the phone or zoom in to read it, the edit needs a closer view.</p>
      <p>For a portrait cut, lay out the brief above the selected page, then give the page most of the frame during the edit. A row of three previews can become a short stack with the active page at the front. Keep the color change in the same area of the screen. A viewer following the portrait should spend very little time hunting for it after each transition.</p>
      <p>Check the bottom of the frame with controls turned on and captions visible. A line that sits nicely against the edge in the editing tool may disappear under a playback bar. If the final status matters, give it a stable position with enough clearance. For a wider look at planning captions, transcripts and descriptions during production, see the <a href="https://www.w3.org/WAI/media/av/planning/">W3C media accessibility planning guide</a>.</p>
      <p>You can see how the composition changes across formats in the <a href="/#motion">motion graphics gallery</a>. Open Moeen Ahmad’s reel and switch to Landscape, or try the square and vertical cuts of BITE. Look at the amount of screen each interface gets and how much surrounding type fits comfortably.</p>`,
    },
    {
      id: "review", title: "How to review a rough cut without editing software",
      html: `<p>Before animating the sequence, make a slide for each of the six beats above. Use the starting frame, the request and the final page from the product. Put the proposed length in the speaker notes. Play the slides with timed transitions, and resist the urge to narrate while a colleague watches. The moment you feel you need to explain something is worth writing down.</p>
      <p>On the second pass, cover the headings. Can your reviewer identify which of the three pages received the edit? If they point to the wrong page, try moving the selected page to the center a beat earlier. If they identify the page but miss the change, leave the old color visible for longer. Change one thing between reviews so you know which decision helped. You can do this with six stills before spending time on easing curves, sound effects or a final render.</p>`,
    },
    {
      id: "brief", title: "A brief you can hand to an editor",
      html: `<p>I’d send the editor one paragraph before sharing a folder of assets. For this film it would read, “Show a small studio asking for a draft portfolio. Reveal three pages together. Pick the portrait page and change its blue background to burgundy. End on the saved draft. The viewer should know they can revise the result.”</p>
      <p>Attach the real start screen, the exact request, the finished state and the words the product uses for success. Supply a clean demo account or a recording with sample content. Mark any time jumps and name the person who can verify the interface. If the product is still in development, label the concept clearly in the brief and on the page where it will appear.</p>
      <p>For the review, give a colleague one silent viewing and ask three questions. What did the studio ask for? What changed after the pages appeared? Is the site live? Write down the answers before explaining anything. If they remember the color and miss the draft, make the status easier to read. If they remember the pages and miss the request, simplify the opening.</p>
      <p>Finally, review the film in its destination. A poster, a play button and the surrounding headline all shape what someone expects to see. I cover the loading and playback checks in <a href="/blog/video-portfolio-performance.html">how I built this video portfolio</a>. A storyboard earns its keep when someone can make a decision after watching the finished cut.</p>`,
    },
  ],
  related: [
    { path: "/showreel.html", label: "Watch my motion graphics showreel" },
    { path: "/blog/video-portfolio-performance.html", label: "How to load a gallery of 32 videos" },
  ],
};
