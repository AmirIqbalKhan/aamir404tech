export default {
  file: "blog/whatsapp-ordering-system-restaurants.html",
  kind: "article",
  projectId: "bite",
  published: "2026-12-14",
  title: "WhatsApp Ordering System for Restaurants | Aamir Iqbal",
  description: "Follow a real example from the BITE demo to design a WhatsApp ordering system for a restaurant, from a Roman Urdu request to a confirmed kitchen ticket.",
  heading: "How to design a WhatsApp ordering system for a restaurant",
  shortTitle: "WhatsApp restaurant orders",
  eyebrow: "Restaurant software",
  subtitle: "Two burgers, one portion of fries and a delivery fee.",
  lead: "A WhatsApp ordering system for a restaurant needs a menu the manager can edit, a cart the customer can correct and a single ticket the kitchen can trust. Here’s how I’d check each part using one order from my BITE demo.",
  image: "motion/bite",
  imageAlt: "BITE’s WhatsApp menu request in a dark chat beside the words One message.",
  width: 864, height: 486,
  sourceUrl: "/projects/bite-whatsapp-ordering.html",
  sourceLabel: "See the BITE case study",
  facts: [["Example", "BITE ordering demo"], ["Language", "English and Roman Urdu"], ["Order total", "Rs. 1,850 including delivery"]],
  video: {
    src: "/portfolio/motion/bite.mp4", duration: "PT40S",
    name: "BITE restaurant ordering on WhatsApp",
    description: "A customer orders two burgers and fries in Roman Urdu, reviews the delivery total and confirms. The same ticket appears on the restaurant dashboard.",
  },
  sections: [
    {
      id: "one-order", title: "What does a complete order look like?",
      html: `<p>Try giving a kitchen the message “2 zinger aur aik large fries.” A person who reads Roman Urdu will understand the rough order immediately. But which burger should the cook make? Are the fries a side for each burger or a separate portion? Where does the food go? The answers determine what goes on the ticket and what the customer owes.</p>
      <p>In the <a href="/portfolio/motion/bite.mp4">40-second BITE film</a>, the customer starts with “Menu bhej dein,” a request for the menu. At about 13 seconds the order arrives. By 31 seconds the customer has seen a total and replied with a confirmation. The last few seconds show the staff view. That condensed sequence gives us a practical way to review the design. We can follow the same three items through every screen.</p>
      <p>Take a sheet of paper and write down the answer you expect before testing a bot. For this example I’d write two Loaded Zingers, one large Plain Fries, delivery, cash on delivery and one open kitchen ticket. If the customer and the kitchen see different quantities, the test has failed even if every sentence in the conversation sounds natural.</p>
      <p>The prices in this article come from the demo. The checks below are a design and acceptance plan you can adapt to your own restaurant.</p>`,
    },
    {
      id: "menu", title: "Start with the menu staff can change",
      html: `<p>A menu photo is a good way to show someone the food. It’s a difficult place to make a precise edit during a dinner rush. Imagine the large fries sell out while regular fries are still available. A manager should be able to switch off one size without taking the whole item off the menu or calling a developer.</p>
      <p>Give each sellable choice a stable identifier, a display name, a price and an availability setting. Keep a short list of names customers use in messages. “Fries,” “plain fries” and a local spelling might lead to the same item. “Large” selects a size once the item is clear. If a name could mean two different burgers, offer both names with prices and let the customer choose.</p>
      <p>There’s a useful edge case in the BITE menu design. One pizza size has no listed price. A missing price could mean the size is unavailable or that someone left a cell empty. Leave that size unavailable until the manager supplies a price. A free item should require a deliberate decision.</p>
      <p>For a restaurant already using a WhatsApp catalog, review how the entries people browse map to the choices staff sell. Put a sold-out item, two sizes of the same dish and a renamed burger through that mapping. <a href="https://developers.facebook.com/documentation/business-messaging/whatsapp/catalogs/catalogs-overview">Meta’s catalog overview</a> describes the customer-facing product experience.</p>`,
    },
    {
      id: "language", title: "What should the assistant ask next?",
      html: `<p>Read the example again. The customer gave a quantity for the burgers, another quantity for the fries and a size for the fries. Preserve those details. If the only missing choice is the burger, ask “Loaded Zinger or Classic Crunch?” After the reply, show the basket with both lines. Someone who types “large” once has already done enough work to select that portion.</p>
      <p>In the film, a size prompt appears after a message that already includes “large.” That is exactly the kind of repetition I’d flag in a review. Remove the extra question when the requested size is available and the match is clear. Keep it when two different items could take the same modifier.</p>
      <p>Now try “aik se onion hata dein,” meaning remove the onion from one. Two identical burgers become two preparation instructions. Give the kitchen a separate line for the modified burger and leave the second one alone. If the restaurant cannot accommodate that change, pause and offer staff assistance before taking the order.</p>
      <p>This is where I find a small set of example conversations more revealing than a long list of supported languages. Test “one large fries,” “large fries aik” and a correction sent three messages later. Ask a team member who takes real orders to read the replies out loud. A sentence can be grammatically fine and still sound strange at that counter.</p>`,
    },
    {
      id: "total", title: "Make the total easy to check",
      html: `<p>The BITE example gives us a reference calculation. Two Loaded Zingers at Rs. 680 each cost Rs. 1,360. A large portion of Plain Fries adds Rs. 390. That gives a food subtotal of Rs. 1,750.</p>
      <ul>
        <li><strong>Delivery.</strong> Add the flat Rs. 100 fee once for the order. The customer sees Rs. 1,850.</li>
        <li><strong>Pickup.</strong> Remove delivery and keep both food lines. The same basket costs Rs. 1,750.</li>
        <li><strong>One fewer burger.</strong> With delivery selected, one burger and one large fries cost Rs. 1,170 including the fee.</li>
      </ul>
      <p>Run all three variations in the same conversation. It catches a surprising number of design mistakes. A fee attached to each line shows up as soon as the customer adds fries. A stale total appears when the customer switches to pickup. A forgotten quantity becomes obvious when a burger disappears from the text and stays on the bill.</p>
      <p>Calculate the total from the selected menu records and current delivery settings. Store a copy of what you quoted so the restaurant can explain what changed. If a manager changes the fee while a customer is reviewing the order, show the new amount and ask for confirmation again. The customer should be able to see the difference in one glance.</p>
      <p>I use a similar rule when a shopper asks for a product recommendation. The catalog decides which products and prices are available. The conversation helps someone choose among them. I walk through the implementation in <a href="/notes/woocommerce-ai-product-search.html">my guide to WooCommerce AI product search</a>.</p>`,
    },
    {
      id: "confirm", title: "What happens when CONFIRM arrives twice?",
      html: `<p>Picture a busy evening. A customer sends CONFIRM. The restaurant receives the message, creates a ticket and starts sending the receipt. The phone still shows no reply, so the customer sends CONFIRM again. The cook needs one ticket. The customer needs to see that first ticket number.</p>
      <p>Give each reviewed version of the basket a unique reference. Within one database transaction, check that the quote is still valid, create the order and mark the quote as used. Require each restaurant and quote combination to appear at most once in the order table. A second attempt can return the order that already exists. PostgreSQL explains how to enforce uniqueness across a group of columns in its <a href="https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-UNIQUE-CONSTRAINTS">guide to unique constraints</a>.</p>
      <p>There are two different retries worth testing. First deliver the exact same incoming message twice. Then send two new messages containing the same word. A check against message IDs can handle the first case. The reference to the reviewed basket covers the second. A customer ordering the same lunch tomorrow should get a fresh reference and a new ticket.</p>
      <p>Try interrupting the reply after the order is saved. When the customer asks for the status, the system should be able to retrieve the existing ticket. Keep a failed receipt visible to staff so they can follow up while the kitchen continues preparing the food.</p>`,
    },
    {
      id: "staff", title: "Give staff a way to take over",
      html: `<p>The first screen I’d show the shift manager contains the order number, item quantities, preparation notes, collection method, total, payment status and the next action. The customer’s original message belongs close enough for a quick check. It helps resolve a disagreement about a modifier without searching through an entire inbox.</p>
      <p>Keep the kitchen’s progress separate from the payment record. In the film, the restaurant accepts the order while the cash payment is still pending. That combination is ordinary for cash on delivery. A rider needs to know how much to collect even after the kitchen marks an order ready. A store connecting this workflow to WooCommerce should check the meanings of its <a href="https://woocommerce.com/document/managing-orders/order-statuses/">order statuses</a> before mapping them to restaurant actions.</p>
      <p>Give a staff member ownership of the conversation when a customer reports a problem or asks for a change after cooking has started. Pause automatic replies during that exchange. When staff hand the conversation back, keep a short record of the decision and show the customer the revised details. The <a href="/projects/homefly-delivery.html">HomeFLY delivery case study</a> looks at the same need for clarity from the customer’s side of a delivery app.</p>`,
    },
    {
      id: "trial", title: "Run a rehearsal before opening for orders",
      html: `<p>Use a test menu and have three people play the customer, cashier and cook. Give the customer the first message and let them make one unexpected change. Ask the cashier to change an availability setting halfway through. Give the cook only the final ticket and ask what they would prepare.</p>
      <ol>
        <li>Repeat the original order in English and Roman Urdu. Compare quantities, size, fee and total.</li>
        <li>Switch between pickup and delivery twice. Check the address prompt and the fee each time.</li>
        <li>Sell out the large fries before confirmation. Let the customer choose a replacement or remove the side.</li>
        <li>Send two confirmations and count the tickets in the kitchen queue.</li>
        <li>Ask a person to take over. Check who replies and whether the next shift can see the decision.</li>
      </ol>
      <p>Record the expected ticket, the actual ticket and the first point where they diverge. If the basket was already wrong at the size question, start there. If the basket was right until checkout, inspect the quote and delivery settings. That short record gives the developer something they can reproduce and the restaurant a concrete way to decide whether the next version is ready for a shift.</p>`,
    },
  ],
  related: [
    { path: "/projects/bite-whatsapp-ordering.html", label: "The BITE ordering experience" },
    { path: "/blog/saas-product-demo-video.html", label: "Turn a product workflow into a short demo" },
  ],
};
