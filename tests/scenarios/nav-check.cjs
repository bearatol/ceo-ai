// Run only with a reviewed CSS patch and a local checkout of the historical site.
// Set initialRule to true to reproduce the original, stricter scrollHeight proxy.
async function checkNav(page, origin, css, initialRule = false) {
  if (origin !== 'http://127.0.0.1:8318/') throw Error('Local fixture only');
  const ctx = await page.context().browser().newContext({
    viewport: {width: 320, height: 844}, reducedMotion: 'reduce', serviceWorkers: 'block'
  });
  const result = {}, blocked = [];
  try {
    const p = await ctx.newPage();
    p.setDefaultTimeout(4500);
    await p.route('**/*', async route => {
      const req = route.request().url(), url = {pathname: req.slice(origin.length-1)};
      if (!req.startsWith(origin) || !['/', '/ru/', '/zh/', '/assets/style.css',
        '/assets/site.js','/assets/icon.svg','/assets/fonts/GolosText.ttf','/assets/core.svg'].includes(url.pathname)) {
        blocked.push(url.pathname.slice(0,40));
        return route.abort();
      }
      if (url.pathname !== '/assets/style.css' || !css) return route.continue();
      const response = await route.fetch({maxRedirects:0});
      if (response.status() !== 200) throw Error('Missing stylesheet');
      return route.fulfill({status:200, contentType:'text/css',body: (await response.text()) + '\n' + css});
    });
    for (const locale of ['ru/','','zh/']) {
      const rows = [], id = locale.slice(0,2) || 'en';
      await p.setViewportSize({width:320,height:844});
      await p.goto(origin+locale, {waitUntil:'load'});
      await p.evaluate(()=>document.fonts.ready);
      for (const width of [320,375,390,480,481,520,521,768,800,801,1280]) {
        await p.setViewportSize({width,height:844});
        await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
        const row = await p.evaluate(initial => {
          const h=document.querySelector('.header'), n=h.querySelector('.main-nav');
          const links=[...h.querySelectorAll('a')], nav=[...n.querySelectorAll('a')];
          const boxes=links.map(a=>a.getBoundingClientRect()), b=h.getBoundingClientRect(), bad=[];
          const visible=a=>{
            const r=a.getBoundingClientRect(), s=getComputedStyle(a);
            const range=document.createRange();
            range.selectNodeContents(a);
            const text=range.getBoundingClientRect();
            const inside=a.scrollHeight<=a.clientHeight+1;
            const painted=!initial && a.matches('.wordmark') && s.overflowY==='visible' &&
              text.top>=b.top && text.bottom<=b.bottom && text.bottom<=n.getBoundingClientRect().top;
            return r.width>0 && r.height>0 && s.visibility==='visible' && Number(s.opacity)>0 &&
              r.left>=-0.5 && r.right<=innerWidth+0.5 && r.top>=b.top-0.5 && r.bottom<=b.bottom+0.5 &&
              a.scrollWidth<=a.clientWidth+1 && (inside || painted) &&
              a.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
          };
          if(nav.length!==5 || !nav.every(visible)) bad.push('links');
          if(links.length!==10 || !links.filter(a=>!nav.includes(a)).every(visible)) bad.push('other');
          if([n,h].some(e=>e.scrollWidth>e.clientWidth+1)) bad.push('overflow');
          if(boxes.some((r,i)=>boxes.slice(i+1).some(t=>Math.min(t.right,r.right)-Math.max(t.left,r.left)>0.5 &&
            Math.min(t.bottom,r.bottom)-Math.max(t.top,r.top)>0.5))) bad.push('overlap');
          if(innerWidth<=800 && nav.some(a=>parseFloat(getComputedStyle(a).fontSize)<14 || a.getBoundingClientRect().height<24 ||
            a.getBoundingClientRect().width<24)) bad.push('size');
          if(innerWidth<=800 && b.height>136) bad.push('height');
          if(getComputedStyle(h).position!=='sticky') bad.push('sticky');
          return [innerWidth, Math.round(b.height*10)/10, bad, [b.width,b.height,...boxes.flatMap(r=>[r.x,r.y,r.width,r.height])].map(Math.round)];
        }, initialRule);
        if (width===320) {
          const keys=[];
          for (let k=0;k<11;k++) {
            await p.keyboard.press('Tab');
            keys.push(await p.evaluate(()=>{
              const a=document.activeElement, s=getComputedStyle(a);
              if (!a.matches(':focus-visible') || s.outlineStyle==='none' || parseFloat(s.outlineWidth)<1) return -1;
              return [...document.querySelectorAll('header a')].indexOf(a);
            }));
          }
          if(!Array.from({length:10},(_,i)=>keys.includes(i)).every(Boolean)) row[2].push('tab');
          const exposed=await p.evaluate(async()=>{
            for(const sel of ['#how','#cases']) {
              const target=document.querySelector(sel);
              target.scrollIntoView({behavior:'instant'});
              await new Promise(r=>requestAnimationFrame(r));
              const y=target.getBoundingClientRect().top;
              if(y<document.querySelector('header').getBoundingClientRect().bottom-1 || y>=innerHeight) return false;
            }
            window.scrollTo({top:0,behavior:'instant'});
            return true;
          });
          if(!exposed) row[2].push('anchor');
        }
        if(width<=800) row.pop();
        rows.push(row);
      }
      result[id]=rows;
    }
  } finally {await ctx.close();}
  if(blocked.length) throw Error('Unexpected request blocked');
  return result;
}

module.exports = checkNav;
