import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
const manifest=JSON.parse(fs.readFileSync('dist/route-manifest.json','utf8'));
test('all routes: raw identity, hydration, no runtime errors and responsive overflow',async({page})=>{
 test.setTimeout(120000);
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 for(const route of manifest.routes){const response=await page.goto(route.path);expect(response?.status()).toBe(200);await expect(page).toHaveTitle(route.title);await expect(page.locator('h1')).toHaveCount(1);for(const width of [320,375,390,768,1024,1280,1440]){await page.setViewportSize({width,height:900});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${route.path} at ${width}`).toBe(true);}}
 expect(errors).toEqual([]);
});
test('unknown and unpublished pages are real 404s',async({request})=>{for(const path of ['/random-page/','/qa-missing-page/','/services/not-real/','/work/not-real/','/company/team/','/company/reviews/']){const r=await request.get(path);expect(r.status()).toBe(404);expect(await r.text()).toContain('Page not found.');}});
test('skip link, mobile menu and solution fragment focus',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/');await page.keyboard.press('Tab');await expect(page.getByRole('link',{name:'Skip to main content'})).toBeFocused();await page.keyboard.press('Enter');await expect(page.locator('main')).toBeFocused();
 const menu=page.getByRole('button',{name:'Menu',exact:true});await menu.click();await expect(menu).toHaveAttribute('aria-expanded','true');await page.keyboard.press('Escape');await expect(menu).toBeFocused();await expect(menu).toHaveAttribute('aria-expanded','false');
 await page.goto('/services/'); await page.locator('a[href="/solutions/#improve-organic-visibility"]').first().click();await expect(page).toHaveURL(/\/solutions\/#improve-organic-visibility$/);await expect(page.locator('#improve-organic-visibility')).toBeFocused();await page.reload();await expect(page.locator('#improve-organic-visibility')).toBeVisible();
});
test('desktop hover, escape and contact form entry',async({page})=>{
 await page.goto('/solutions/');const services=page.getByRole('button',{name:'Services',exact:true});await services.hover();await expect(services).toHaveAttribute('aria-expanded','true');await page.keyboard.press('Escape');await expect(services).toBeFocused();await expect(services).toHaveAttribute('aria-expanded','false');
 const contact=page.getByRole('link',{name:'Contact us',exact:true}).first();await contact.focus();await expect(contact).toBeFocused();await page.keyboard.press('Enter');await expect(page).toHaveURL(/contact\/$/);await expect(page.locator('h1')).toBeFocused();await expect(page.getByRole('form')).toHaveCount(1);await expect(page.getByRole('button',{name:'Send enquiry'})).toBeVisible();
});
test('native FAQs respond to keyboard',async({page})=>{await page.goto('/services/web-development/');const summary=page.locator('summary').first();await summary.focus();await page.keyboard.press('Enter');await expect(page.locator('details').first()).toHaveAttribute('open','');});
test('automated accessibility on representative templates',async({page},info)=>{test.setTimeout(180000);const results=[];for(const path of ['/','/services/','/services/web-development/','/solutions/','/work/','/company/about/','/contact/','/insights/']){await page.goto(path);const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();results.push({path,violations:result.violations});}await info.attach('axe-results',{body:JSON.stringify(results,null,2),contentType:'application/json'});expect(results.flatMap(r=>r.violations.map(v=>({path:r.path,id:v.id,nodes:v.nodes.map(n=>n.target)})))).toEqual([]);});
test('approved article URL, filter, reload and history',async({page,request})=>{
 const article=manifest.routes.find((r:{pageType:string})=>r.pageType==='article');test.skip(!article,'No approved article in this build; run the controlled QA content build.');
 await page.goto('/insights/');await page.getByRole('button',{name:'Testing',exact:true}).click();await expect(page.getByRole('button',{name:'Testing',exact:true})).toHaveAttribute('aria-pressed','true');await expect(page.getByRole('status')).toContainText('1 articles shown.');await page.locator(`a[href="${article.path}"]`).click();await expect(page).toHaveURL(new RegExp(article.path));await expect(page.locator('h1')).toBeFocused();await page.reload();await expect(page).toHaveTitle(article.title);await page.goBack();await expect(page).toHaveURL(/\/insights\/$/);expect((await request.get('/insights/qa-draft/')).status()).toBe(404);
});
test('configured analytics collects once and consent suppresses tracking',async({page})=>{
 const events:{event:string;path:string}[]=[];await page.route('https://analytics.example.test/events',async route=>{events.push(route.request().postDataJSON());await route.fulfill({status:204});});
 await page.goto('/solutions/');const preference=page.getByRole('button',{name:'Analytics preferences'});test.skip(await preference.count()===0,'No approved collector configured; use QA analytics endpoint build.');await preference.click();await page.getByRole('button',{name:'Allow analytics',exact:true}).click();await expect.poll(()=>events.filter(e=>e.event==='page_view').length).toBe(1);
 await page.getByRole('link',{name:'Contact us',exact:true}).first().click();await expect.poll(()=>events.filter(e=>e.event==='page_view').length).toBe(2);expect(events.filter(e=>e.event==='contact_click')).toHaveLength(1);
 await preference.click();await page.getByRole('button',{name:'Reject analytics',exact:true}).click();await page.locator('a[href="/services/"]').first().click();await page.waitForTimeout(150);expect(events.filter(e=>e.event==='page_view')).toHaveLength(2);for(const event of events)expect(Object.keys(event).sort()).toEqual(['event','path','timestamp']);
});
test('renderer failure presents recovery UI rather than a blank page',async({page})=>{
 await page.route('**/company/careers/',async route=>{const response=await route.fetch();let html=await response.text();const original=html;html=html.replace('"key":"Careers"','"key":"Article:missing-test-record"').replace('"pageType":"company"','"pageType":"article"');expect(html).not.toBe(original);await route.fulfill({response,body:html});});
 await page.goto('/company/careers/');await expect(page.getByRole('heading',{name:'We couldn’t display this page.'})).toBeVisible();await expect(page.getByRole('button',{name:'Try again'})).toBeVisible();
});
test('homepage: structure, accordion, proposal forms and mobile sticky bar',async({page})=>{
 const posted:Record<string,unknown>[]=[];let fail=false;
 await page.route('**/api/contact',async route=>{posted.push(route.request().postDataJSON());await route.fulfill(fail?{status:503,contentType:'application/json',body:JSON.stringify({message:'Your enquiry could not be sent right now. Please try again later.'})}:{status:200,contentType:'application/json',body:'{"ok":true}'});});
 await page.goto('/');await expect(page.locator('h1')).toHaveText('Websites and apps that bring you leads.');await expect(page.locator('main h2')).toHaveCount(9);
 for(const name of ['Services','Industries','Work','Pricing','Insights','About'])await expect(page.getByRole('navigation',{name:'Main navigation'}).getByRole('link',{name,exact:true})).toBeVisible();
 await expect(page.getByRole('link',{name:'Web development services',exact:true})).toHaveAttribute('href','/services/web-development/');
 // Accordion: first panel open, buttons toggle aria-expanded and the linked region.
 const first=page.getByRole('button',{name:'How much does a website cost?'});const second=page.getByRole('button',{name:'How long does SEO take to work?'});
 await expect(first).toHaveAttribute('aria-expanded','true');await expect(second).toHaveAttribute('aria-expanded','false');await second.focus();await page.keyboard.press('Enter');await expect(second).toHaveAttribute('aria-expanded','true');await expect(page.locator(`#${await second.getAttribute('aria-controls')}`)).toBeVisible();
 // Hero form: validation, then a successful submit.
 const hero=page.locator('.hero form');await hero.getByRole('button',{name:'Get My Free Proposal'}).click();await expect(hero.getByRole('alert')).toContainText('Enter a website');expect(posted).toHaveLength(0);
 await hero.getByLabel('Your website or email').fill('example.com');await hero.getByRole('button',{name:'Get My Free Proposal'}).click();await expect(page.locator('.hero').getByRole('status')).toContainText('Thank you');expect(posted[0]).toMatchObject({formType:'proposal',variant:'hero',contact:'example.com',website:''});
 // Closing form: field errors, a server error, then success.
 const form=page.locator('#proposal form');await form.getByRole('button',{name:'Get My Free Proposal'}).click();await expect(form.getByLabel('Name')).toBeFocused();await expect(form.getByLabel('Name')).toHaveAttribute('aria-invalid','true');
 await form.getByLabel('Name').fill('Test Person');await form.getByLabel('Email').fill('person@example.com');await form.getByLabel('Service').selectOption('Graphic Design');
 fail=true;await form.getByRole('button',{name:'Get My Free Proposal'}).click();await expect(form.getByRole('alert')).toContainText('could not be sent');
 fail=false;await form.getByRole('button',{name:'Get My Free Proposal'}).click();await expect(page.locator('#proposal').getByRole('status')).toContainText('Thank you');expect(posted.at(-1)).toMatchObject({variant:'full',name:'Test Person',email:'person@example.com',service:'Graphic Design'});
 // Mobile menu closes after an in-page link is chosen.
 await page.setViewportSize({width:390,height:844});const menu=page.getByRole('button',{name:'Menu',exact:true});await menu.click();await page.locator('#home-mobile-navigation').getByRole('link',{name:'Industries'}).click();await expect(menu).toHaveAttribute('aria-expanded','false');await expect(page.locator('#industries')).toBeFocused();await page.setViewportSize({width:1280,height:720});
 // Sticky bar: mobile only.
 const bar=page.getByRole('region',{name:'Quick actions'});await expect(bar).toBeHidden();await page.setViewportSize({width:390,height:844});await expect(bar).toBeVisible();await expect(bar.getByRole('link',{name:'Free Proposal'})).toHaveAttribute('href','/#proposal');await expect(bar.getByText('WhatsApp')).toBeVisible();
});
test('homepage analytics: proposal click and form submit events',async({page})=>{
 const events:{event:string;path:string}[]=[];await page.route('https://analytics.example.test/events',async route=>{events.push(route.request().postDataJSON());await route.fulfill({status:204});});
 await page.route('**/api/contact',route=>route.fulfill({status:200,contentType:'application/json',body:'{"ok":true}'}));
 await page.goto('/');const preference=page.getByRole('button',{name:'Analytics preferences'});test.skip(await preference.count()===0,'No approved collector configured; use QA analytics endpoint build.');await preference.click();await page.getByRole('button',{name:'Allow analytics',exact:true}).click();
 await page.getByRole('navigation',{name:'Main navigation'}).getByRole('link',{name:'Get a Free Proposal'}).click();await expect.poll(()=>events.filter(e=>e.event==='proposal_click').length).toBe(1);await expect(page.locator('#proposal')).toBeFocused();
 const hero=page.locator('.hero form');await hero.getByLabel('Your website or email').fill('person@example.com');await hero.getByRole('button',{name:'Get My Free Proposal'}).click();await expect.poll(()=>events.filter(e=>e.event==='form_submit').length).toBe(1);
 for(const event of events){expect(Object.keys(event).sort()).toEqual(['event','path','timestamp']);expect(JSON.stringify(event)).not.toContain('person@example.com');}
});
