# Aamir Iqbal’s project globe

The reference is Griflan Labs, inspected on 9 December 2026 in Chrome at 1120 × 760. The image below shows its desktop globe after the opening animation. On the mobile browser emulation used for this inspection, the reference displayed its WebGPU compatibility screen. [Griflan Labs](https://labs.griflan.com/)

![Griflan’s desktop project globe with curved thumbnail clusters under the ruled navigation](docs/griflan-globe-reference.jpg)

## Reference observations

- The page CSS uses a charcoal ground (#181616) and warm ivory (#fffddb). Fine rules divide a shallow navigation band into cells. The central wordmark pairs sans and italic serif lettering. Compact utility labels use monospace.
- Images follow the curvature of a globe and become narrow at the horizon. Dragging and wheel input change which groups face the viewer. Clicking a group opens a project composition. Scrolling in that view advances through work.
- About slides over the globe from the left. The contact view uses a larger form with a bright red action. Project art is the main source of color. The reference serves its project imagery through DatoCMS. Its live pages provide examples of the two secondary layouts. [About](https://labs.griflan.com/about) · [Project example](https://labs.griflan.com/projects/stax-ai) · [Contact](https://labs.griflan.com/contact)

## Portfolio implementation

The desktop header is 90px tall. It uses Aamir’s name, location, GitHub profile and contact action. The palette uses #181616 for the stage, #fffbdc for type, #45413e for rules and #ff5144 for the primary action. Hanken, Georgia and the system monospace stack carry the three type roles. These dimensions, font choices and action color are specific to this portfolio.

Each print pairs a locally sourced project image with a nameplate. The Terrace House rendering and Klyro campaign photograph come from Aamir’s project folders. The archive supplies all twelve project records, descriptions, screenshots and outbound links.

Three.js renders the globe, curved prints and grid. The opening camera move brings the globe from a distant orbit into browsing distance. Drag and wheel input change rotation, and a ray test selects a print. The index provides direct access to every project. The enlarged project view supports previous and next links, arrow keys and wheel travel at the edge of the view. About and Contact use native modal dialogs. Contact opens a draft in the visitor’s email application.

Reduced-motion mode starts the globe at rest. On smaller screens the header becomes two rows, each drawer fills the screen, and the project view becomes a single column. A still of the actual globe and the HTML archive provide the fallback. The portrait, notes, existing case studies and archive retain their own addresses.
