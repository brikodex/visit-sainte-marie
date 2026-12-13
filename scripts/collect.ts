/**
 * Polite source discovery helper. It inventories same-site pages and image URLs
 * without downloading images, bypassing access controls, or making claims about
 * reuse rights. Run with `npm run collect`; examine robots/terms before use.
 */
import { writeFile } from 'node:fs/promises';

async function main() {
const origin = 'https://saintemarie-tourisme.com';
const seed = `${origin}/`;
const maxPages = Number(process.env.COLLECT_MAX_PAGES || 180);
const startedAt = new Date().toISOString();
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
const canonical = (value: string) => { const u=new URL(value,origin);u.hash='';u.search='';return u.href.endsWith('/')?u.href:`${u.href}/`; };
const queue=[seed]; const seen=new Set<string>(); const failures:{url:string;error:string}[]=[]; const records:{url:string;status:number;title:string;images:string[];links:string[]}[]=[];
while(queue.length && seen.size<maxPages){
 const url=canonical(queue.shift()!); if(seen.has(url))continue;seen.add(url);
 try{
  const response=await fetch(url,{headers:{'user-agent':'VisitSainteMarie-Research/1.0 (OTSM catalogue audit; contact: otsm515@gmail.com)'}});
  if(!response.ok)throw new Error(`HTTP ${response.status}`);
  const html=await response.text();const title=html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.replace(/\s+/g,' ').trim()||'';
 const links=[...html.matchAll(/<a\b[^>]*href=["']([^"'#]+)["'][^>]*>/gi)].map(m=>canonical(m[1])).filter(link=>new URL(link).hostname===new URL(origin).hostname);
  const images=[...html.matchAll(/<(?:img|source)\b[^>]*(?:src|srcset)=["']([^"']+)["']/gi)].map(m=>new URL(m[1].split(',')[0].trim().split(' ')[0],url).href);
  records.push({url,status:response.status,title,images:[...new Set(images)],links:[...new Set(links)]});
  for(const link of links){const path=new URL(link).pathname;const suffix=path.split('/').filter(Boolean).at(-1)||'';const likelyListing=!!suffix&&suffix.length<70&&!/\.(?:jpg|jpeg|png|webp|svg|pdf|mp4)$/i.test(suffix);if(likelyListing&&!seen.has(link)&&!queue.includes(link)&&queue.length+seen.size<maxPages)queue.push(link);}
  console.log(`${seen.size}/${maxPages} ${response.status} ${url}`);
 }catch(error){failures.push({url,error:String(error)});}
 await delay(900);
}
const imageMap=new Map<string,string[]>();for(const page of records)for(const image of page.images)imageMap.set(image,[...new Set([...(imageMap.get(image)||[]),page.url])]);
await writeFile('migration/source-pages.json',JSON.stringify(records.map(({url,status,title,links})=>({url,status,title,linksFound:links.length})),null,2));
await writeFile('migration/source-images.json',JSON.stringify([...imageMap].map(([url,pages])=>({url,pages,rightsStatus:'unknown'})),null,2));
const report={source:origin,collectedAt:startedAt,status:queue.length||failures.length?'partial':'discovery_complete',counts:{pagesAttempted:seen.size,pagesFetched:records.length,failedPages:failures.length,uniqueImageUrls:imageMap.size,downloadedImages:0,detailPagesExtracted:0},failures,notice:'Image URLs are inventoried only. Copyright and reuse permission require separate review. This discovery crawl does not extract or publish listing records.'};
await writeFile('migration/migration-report.json',JSON.stringify(report,null,2));
console.log(`Saved inventory: ${records.length} pages, ${imageMap.size} image URLs, ${failures.length} failures.`);

}

void main().catch(error => { console.error(error); process.exitCode = 1; });
