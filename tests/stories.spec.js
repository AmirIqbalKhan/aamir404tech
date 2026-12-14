import {test,expect} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const pages = [
  ["/projects/mp-logistics.html", "M&P Logistics"],
  ["/projects/bite-whatsapp-ordering.html", "BITE"],
  ["/projects/homefly-delivery.html", "HomeFLY"],
  ["/notes/woocommerce-ai-product-search.html", "Keeping AI recommendations inside the catalog"],
];
for (const width of [320,390,1440]) {
  test(`project stories and article work at ${width}px`, async ({page}) => {
    await page.setViewportSize({width,height:900});
    await page.emulateMedia({reducedMotion:"reduce"});
    const errors=[];
    page.on("pageerror",error=>errors.push(error.message));
    page.on("console",message=>{if(message.type()==="error")errors.push(message.text());});
    for (const [path,heading] of pages) {
      await page.goto(path);
      await expect(page.locator("h1")).toHaveText(heading);
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width);
      await expect.poll(()=>page.locator(".story-visual img").evaluate(img=>img.complete && img.naturalWidth>0)).toBe(true);
      await page.locator(".story-toc a").last().click();
      await expect(page.locator(".story-body section").last()).toBeInViewport();
      await expect(page.getByRole("link",{name:"Start a conversation"})).toHaveAttribute("href",/^mailto:aamiriqbalkhan001@gmail\.com\?subject=/);
      await page.getByRole("link",{name:"See all projects"}).click();
      await expect(page.locator("article.project")).toHaveCount(12);
    }
    expect(errors).toEqual([]);
  });
}
test("featured projects reach their stories and the article works without JavaScript", async ({browser}) => {
  const context = await browser.newContext({javaScriptEnabled:false});
  const page=await context.newPage();
  await page.goto("/");
  await page.getByRole("link",{name:"M&P Logistics",exact:true}).click();
  await expect(page).toHaveURL(/projects\/mp-logistics\.html$/);
  await page.getByRole("link",{name:"Aamir Iqbal home"}).click();
  await page.locator('.featured-note[href="/notes/woocommerce-ai-product-search.html"]').click();
  await expect(page).toHaveURL(/notes\/woocommerce-ai-product-search\.html$/);
  await expect(page.locator(".story-body")).toContainText("allowed-ID map");
  await page.locator('.nav a[href="/blog.html"]').click();
  await expect(page.locator(".post-preview")).toHaveCount(4);
  await page.locator('.post-preview[href="/blog/saas-product-demo-video.html"]').click();
  await expect(page.locator("video[controls]")).toHaveAttribute("src", "/portfolio/motion/klyro-one-brief.mp4");
  await page.getByRole("link",{name:"Aamir Iqbal home"}).click();
  await page.getByRole("link",{name:"Play showreel, 31 seconds"}).click();
  await expect(page).toHaveURL(/showreel\.html$/);
  await expect(page.locator("video[controls]")).toHaveAttribute("src", "/portfolio/showreel.mp4");
  await context.close();
});
for (const [path] of pages) {
  test(`automated WCAG AA for ${path}`,async({page})=>{
    await page.emulateMedia({reducedMotion:"reduce"});
    await page.goto(path);
    const result=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21aa"]).analyze();
    expect(result.violations.map(v=>[v.id,v.nodes.map(n=>n.target)])).toEqual([]);
  });
}
