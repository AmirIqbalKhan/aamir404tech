import ordering from "./whatsapp-ordering.mjs";
import storyboard from "./product-demo.mjs";
import performance from "./video-performance.mjs";

const repo = "https://github.com/AmirIqbalKhan/wc-ai-shopping-assistant/blob/a98f85fe1f6f56b454636077fb75474fb65f8d96";
const originalStories = [
  {
    file: "projects/mp-logistics.html", path: "/projects/mp-logistics.html", projectId: "mp", kind: "case",
    title: "M&P Logistics Website Redesign | Aamir Iqbal",
    description: "Aamir Iqbal’s contribution to the M&P Logistics website redesign: clearer navigation, stronger visual hierarchy and motion, with the public walkthrough.",
    heading: "M&P Logistics", eyebrow: "Website redesign", subtitle: "A clearer route through a logistics website.",
    lead: "I helped reshape M&P’s digital presence around cleaner layouts, clearer navigation and a visual language that reflects a logistics brand at scale.",
    image: "mp", imageAlt: "M&P Logistics redesign with a cargo container, service navigation and tracking entry point.", width: 624, height: 360,
    facts: [["Contribution", "Website redesign"], ["Focus", "Navigation, hierarchy, motion"], ["Format", "Public redesign walkthrough"]],
    sourceUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7533206917205094400/", sourceLabel: "Watch the redesign",
    sections: [
      { id: "brief", title: "Make the next step clear", html: `<p>The redesign moved a conventional website toward a more considered digital experience. The public walkthrough shows the new visual direction; my contribution formed part of the wider redesign.</p><p>A logistics homepage has to serve a visitor with a specific task and someone discovering the business for the first time. Tracking, services and contact routes need to remain easy to find alongside the brand story.</p>` },
      { id: "interface", title: "Let the hierarchy do the work", html: `<p>The redesigned screen gives the brand a strong introduction through oversized type and a cargo-container visual. The navigation sits in a separate, predictable band. This creates distinct places for orientation, the main message and the next action.</p><p>The useful design principle is separation: a visitor should be able to scan the page for a task without first decoding the hero artwork. Strong imagery earns attention; clear navigation gives that attention somewhere to go.</p>` },
      { id: "motion", title: "Motion with a supporting role", html: `<p>The walkthrough adds subtle animation to the refreshed layout. Motion can help a new screen feel connected, but the practical test is whether someone can still find their next action immediately.</p><p>For this kind of experience, I would review keyboard focus, reduced-motion behavior, text contrast and phone layouts alongside the visual sequence. Those are useful acceptance criteria for a redesign, rather than a substitute for observing actual customers.</p>` },
      { id: "result", title: "The visible result", html: `<p>The published result is a redesign demonstration showing the updated layout, navigation and motion. The linked post documents the work. A conversion or performance uplift has not been published with it.</p><p>For a future evaluation, I would measure completion of a tracking task, findability of service information and time to the contact route. These connect the visual work to the jobs people arrive to do.</p>` },
    ],
    related: [{path:"/" + storyboard.file,label:storyboard.heading},{path:"/projects/homefly-delivery.html",label:"HomeFLY and local delivery"}],
  },
  {
    file: "projects/bite-whatsapp-ordering.html", path: "/projects/bite-whatsapp-ordering.html", projectId: "bite", kind: "case",
    title: "BITE WhatsApp AI Ordering Project | Aamir Iqbal",
    description: "How Aamir Iqbal built a conversational ordering experience for BITE, covering menus, item customization, size confirmation and delivery requests in WhatsApp.",
    heading: "BITE", eyebrow: "AI · WhatsApp ordering", subtitle: "An order that starts with a conversation.",
    lead: "I built an AI-powered WhatsApp ordering experience for BITE, bringing the menu, order details and delivery requests into a chat people already know how to use.",
    image: "bite", imageAlt: "BITE title and phone frame from the public WhatsApp ordering demonstration.", width: 640, height: 360,
    facts: [["Contribution", "AI ordering experience"], ["Interface", "WhatsApp conversation"], ["Status", "Public demo and experiment"]],
    sourceUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7532939564412276736/", sourceLabel: "Watch BITE in action",
    sections: [
      { id:"brief",title:"Start where the customer already is",html:`<p>The idea is to make food ordering feel like a familiar exchange. Someone can ask about the menu, describe what they want and refine the details inside WhatsApp. The published demo covers natural messages, customization, size confirmation and delivery requests.</p><p>A conversation removes the need to learn a new interface, but it also removes the structure that form fields provide. The product challenge is to preserve the useful detail of an order while allowing flexible language.</p>` },
      { id:"flow",title:"From a request to an order",html:`<ol class="flow-steps"><li><strong>Discover</strong><span>Share the menu and help the customer choose.</span></li><li><strong>Clarify</strong><span>Resolve size and customization details.</span></li><li><strong>Deliver</strong><span>Handle the delivery request in the same chat.</span></li></ol><p>These are the capabilities described in the public demonstration. Keeping them together makes the conversation the main interface, rather than another step before a customer can order.</p>` },
      { id:"tradeoffs",title:"Friendly language needs precise state",html:`<p>Consider an illustrative request: “Two burgers, one without onions, and make one large.” A useful ordering system needs to know which customization belongs to which item. Fluency alone does not answer that.</p><p>My engineering approach to evaluating a flow like this is to check the structured order after every clarification. An ambiguous change should trigger a question. Before an order reaches a kitchen, the customer should have a clear chance to check the items and delivery details.</p><p>These are evaluation principles for a conversational ordering product; the public demo is the evidence for BITE’s shown capabilities.</p>` },
      { id:"result",title:"A working direction for restaurant automation",html:`<p>BITE explores how an AI agent can handle a familiar business workflow through messaging. The linked demo is the project’s public proof; no order-volume or sales-uplift figures are attached to it.</p><p>For a production pilot, useful measures would include corrected orders, conversations that need staff help and the share of initiated orders that reach confirmation. Those measures reveal whether the chat is helping the customer complete a task.</p>` },
    ],
    related:[{path:"/" + ordering.file,label:ordering.heading},{path:"/notes/woocommerce-ai-product-search.html",label:"How I constrain AI product recommendations"},{path:"/projects/homefly-delivery.html",label:"HomeFLY and mobile ordering"}],
  },
  {
    file: "projects/homefly-delivery.html", path: "/projects/homefly-delivery.html", projectId: "homefly", kind: "case",
    title: "HomeFLY Food Delivery App for Swat | Aamir Iqbal",
    description: "HomeFLY is an iPhone food delivery app for Swat. Aamir Iqbal shares the product flow and launch collaboration with Aimal Shah, with App Store evidence.",
    heading:"HomeFLY",eyebrow:"iOS · Food delivery",subtitle:"Local food, from discovery to delivery.",
    lead:"I worked with my partner and 404 Tech co-founder Aimal Shah to launch HomeFLY, a food delivery app built around restaurants and kitchens in Swat.",
    image:"homefly",imageAlt:"HomeFLY’s restaurant discovery screen with local kitchens, food categories and bottom navigation.",width:600,height:1304,
    facts:[["Contribution","Collaborative app launch"],["Collaborator","Aimal Shah · 404 Tech"],["Availability","Published on the App Store"]],
    sourceUrl:"https://apps.apple.com/dz/app/homefly-delivery/id6826359914",sourceLabel:"View HomeFLY on the App Store",
    sections:[
      {id:"brief",title:"A product grounded in a place",html:`<p>HomeFLY helps people discover nearby restaurants and kitchens in Swat, browse menus and order from an iPhone. Availability depends on supported delivery areas, merchant hours and location.</p><p>The launch was a collaboration with Aimal Shah. My <a href="https://www.linkedin.com/feed/update/urn:li:activity:7524422729555603456/">launch announcement</a> credits that partnership. This is a shared product story.</p>`},
      {id:"journey",title:"Keep the order understandable",html:`<p>The published app describes three connected stages: find food, make an order and follow its progress. Customers can browse categories, inspect products and prices, choose quantities, add special requests and review the total with a delivery address. Cash on delivery is supported.</p><p>Order progress and history continue the experience after checkout. Saved kitchens and addresses help with repeat visits. The app also includes profile, notification and support controls.</p>`},
      {id:"decisions",title:"Designing around everyday decisions",html:`<p>The screenshot puts restaurant discovery and food categories in the same view. That is useful for two different starting points: someone who knows the kitchen they want and someone deciding what to eat.</p><p>My reading of this flow is that clarity matters at the transition between browsing and committing. Product detail, a reviewable total and a selected address each answer a different source of uncertainty. A good delivery interface keeps those decisions visible without making the customer hold them in memory.</p><p>A useful follow-up review would walk the entire order on a small screen, including unavailable items, an unsupported address and a customer returning to an existing order.</p>`},
      {id:"release",title:"A release, with evidence you can open",html:`<p>HomeFLY is listed on the App Store. Its version history records an initial release and a later update addressing login and interface issues. These provide a concrete release trail beyond a portfolio mockup.</p><p>The store listing and launch post are the available evidence here. Downloads, retention and completed-order figures have not been published in this case study.</p>`},
    ],
    related:[{path:"/projects/bite-whatsapp-ordering.html",label:"BITE and conversational food ordering"},{path:"/" + ordering.file,label:ordering.heading},{path:"/work.html#taleemx",label:"TaleemX for schools"}],
  },
  {
    file:"notes/woocommerce-ai-product-search.html",path:"/notes/woocommerce-ai-product-search.html",projectId:"shopask",kind:"article",
    shortTitle: "WooCommerce product search",
    title:"Grounded WooCommerce AI Product Search | Aamir Iqbal",
    description:"A code walkthrough of ShopAsk AI’s WooCommerce product search: catalog indexing, hybrid retrieval, allowed product IDs, live product cards and trade-offs.",
    heading:"Keeping AI recommendations inside the catalog",eyebrow:"Engineering note · WordPress & AI",subtitle:"A code walkthrough of the WooCommerce shopping assistant.",
    lead:"A shopping assistant needs to recommend products that the store actually sells. In my WooCommerce plugin, retrieval narrows the choices, and application code validates the product cards after the model replies.",
    image:"shopask",imageAlt:"ShopAsk AI product website introducing its WooCommerce shopping assistant.",width:1160,height:725,
    facts:[["Project","ShopAsk AI / Virelo"],["Code reviewed","a98f85f · public repository"],["Focus","Catalog retrieval and response validation"]],
    sourceUrl:"https://github.com/AmirIqbalKhan/wc-ai-shopping-assistant",sourceLabel:"Explore the plugin source",
    sections:[
      {id:"boundaries",title:"Separate search from the answer",html:`<p>The repository currently calls the plugin Virelo; the portfolio lists the project as ShopAsk AI. This walkthrough follows the implementation at commit <a href="${repo.replace('/blob/', '/tree/')}">a98f85f</a>.</p><p>The central design choice is to give the model a candidate set. The language model can help explain those choices, while WooCommerce remains the source of product identifiers, prices, links and availability.</p><ol class="flow-steps"><li><strong>Retrieve</strong><span>Filter and rank indexed catalog products.</span></li><li><strong>Explain</strong><span>Give the model candidates and conversation context.</span></li><li><strong>Validate</strong><span>Check IDs and build live product cards.</span></li></ol>`},
      {id:"index",title:"Build an index that follows the catalog",html:`<p>The <a href="${repo}/includes/class-indexer.php">indexer</a> checks publication status, password protection and catalog visibility before including a product. The <a href="${repo}/includes/class-hooks.php">hook layer</a> responds to product, variation and stock updates, and queues background work. A stock update has a separate path from a full product reindex.</p><p>This separation keeps routine catalog edits from needing the same work every time. It also introduces a trade-off: background processing can lag behind the store. Monitoring that queue matters because retrieval can only work with the index it has.</p>`},
      {id:"retrieve",title:"Reduce the search space before ranking",html:`<p>In <a href="${repo}/includes/class-retrieval.php">the retrieval implementation</a>, SQL narrows candidates by stock status and available constraints such as budget, color and category. FULLTEXT matching is used where possible; a bounded metadata fallback supplements a small result set.</p><p>Candidate vectors are compared with the query using cosine similarity. A configurable threshold and result limit determine which candidates reach the agent. This bounds the work inside WordPress, but relevant products outside that candidate pool cannot be recovered by the answer model.</p><p>An illustrative request such as “a blue jacket under 80” has several parts. Price is a constraint; color is an attribute; the words also guide retrieval. This is why a conversational search feature needs more than one similarity score.</p>`},
      {id:"ground",title:"Validate the returned product IDs",html:`<p><a href="${repo}/includes/class-agent.php">The agent</a> receives a candidate payload and an allowed-ID map. After the response is parsed, recommendations outside that map are discarded. The remaining IDs are looked up again through WooCommerce, and the product cards use live names, prices, URLs and stock data.</p><p>Purchasability and supported product types determine whether a card can offer an add-to-cart action. The model is therefore not the source of the card’s price or destination.</p><p>This check has a precise limit: it constrains the product cards. The free-form reply and the explanation of why an item matches are still model-generated text. Valid IDs alone do not prove that every sentence is accurate.</p>`},
      {id:"fallbacks",title:"Make uncertainty and cost visible",html:`<p>When retrieval produces no candidates, the agent returns a no-match response and asks about broadening the search. Provider errors take a separate error path. A product should make those states distinguishable so a customer knows whether to change the request or retry later.</p><p>The <a href="${repo}/includes/class-rest.php">REST handler</a> checks a WordPress nonce for storefront queries, applies rate limits and bounds query length. A nonce is a request check, not proof that a shopper is a trusted administrator.</p><p>The <a href="${repo}/includes/class-local-embeddings.php">local embedding option</a> uses token and character-bigram hashing. It reduces dependence on an external embedding service, with a different matching behavior from a learned semantic embedding. Catalog and query vectors need compatible representations; changing the embedding setup calls for a reindex.</p>`},
      {id:"evaluate",title:"Test the boundaries before adding more conversation",html:`<p>The checks I would prioritize are a fabricated product ID in a model response, a product hidden after indexing, stock changing between retrieval and rendering, an impossible budget, and a provider timeout. Each exercises a different boundary in the flow.</p><p>For retrieval quality, I would use a small set of real store queries with expected products, then inspect misses before tuning thresholds. For product quality, I would review no-match searches and useful product clicks. These are evaluation suggestions, not benchmark results from a production store.</p><p>The lesson is practical: let the model explain a constrained set of choices, and let application code decide which store records can become interactive product cards.</p>`},
    ],
    related:[{path:"/work.html#shopask",label:"ShopAsk AI project and product demo"},{path:"/projects/bite-whatsapp-ordering.html",label:"BITE: conversational ordering in WhatsApp"}],
  },
];

export const stories = [
  ...originalStories.map(story => ({ published: "2026-12-02", ...story })),
  ...[ordering, storyboard, performance].map(story => ({ ...story, path: "/" + story.file })),
];

export const articles = stories.filter(story => story.kind === "article")
  .sort((a, b) => b.published.localeCompare(a.published));

export const blog = {
  file: "blog.html", path: "/blog.html", kind: "blog", published: "2026-12-14",
  title: "Web Development and Motion Graphics Blog | Aamir Iqbal",
  heading: "Web development and motion graphics",
  description: "Read Aamir Iqbal’s practical guides to WhatsApp restaurant ordering, WooCommerce AI search, SaaS demo videos and the performance of a video portfolio.",
};

export const showreel = {
  file: "showreel.html", path: "/showreel.html", kind: "reel", published: "2026-12-14",
  title: "Motion Graphics Showreel and Product Demos | Aamir Iqbal",
  heading: "Motion graphics showreel",
  description: "Watch Aamir Iqbal’s 31-second motion graphics showreel featuring Parti Desktop, interface animation and kinetic typography, then explore the individual films.",
  image: "motion/showreel", width: 864, height: 486,
  imageAlt: "Aamir Iqbal’s black and red showreel title frame with his portrait.",
  video: {
    src: "/portfolio/showreel.mp4", duration: "PT31.33S",
    name: "Aamir Iqbal’s motion graphics showreel",
    description: "A 31-second sequence of architectural software, animated interface controls and kinetic type set to instrumental music.",
  },
};

export const publications = [...stories, blog, showreel];
