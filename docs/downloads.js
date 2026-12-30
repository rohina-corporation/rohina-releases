const os = navigator.userAgent;
const choice = /Android/i.test(os) ? 3 : /Windows NT.*(?:Win64|WOW64|x64)/i.test(os) ? 0 :
  /Macintosh/.test(os) && navigator.maxTouchPoints < 2 ? 1 : /Linux x86_64/.test(os) ? 2 : -1;
const primary = document.querySelector('#primary');
const card = choice < 0 ? null : document.querySelector('#os' + choice);
function suggest(){
  if (!card) return;
  const multiple = card.querySelectorAll('a').length > 1;
  primary.href = multiple ? '#' + card.id : card.querySelector('a').href;
  primary.querySelector('span').textContent = (multiple ? 'Choisir ma version ' : 'Télécharger pour ') + card.querySelector('h3').textContent;
  card.parentNode.prepend(card);
}
suggest();

// Keep the last verified static links if GitHub is unavailable or a release is incomplete.
const repo = 'rohina-corporation/rohina-releases';
async function refresh(){
  const res = await fetch('https://api.github.com/repos/' + repo + '/releases');
  if (!res.ok) return;
  const releases = (await res.json()).filter(r => !r.draft && !r.prerelease);
  for (const mobile of [false,true]){
    const cards = mobile ? [document.querySelector('#os3')] : [...document.querySelectorAll('article:not(#os3)')];
    const old = cards[0].querySelector('small').textContent.slice(1);
    const prefix = mobile ? 'android-v' : 'v';
    const links = cards.flatMap(c=>[...c.querySelectorAll('a')]);
    const order = new Intl.Collator('en',{numeric:true});
    for (const rel of releases.filter(r=>r.tag_name.startsWith(prefix)).sort((a,b)=>order.compare(b.tag_name,a.tag_name))){
      const version = rel.tag_name.slice(prefix.length);
      if (!/^\d+\.\d+\.\d+$/.test(version) || order.compare(version,old)<=0) continue;
      const names = links.map(a=>a.href.split('/').pop().replace(old,version));
      if (!names.every(name=>rel.assets.some(asset=>asset.name===name && asset.state==='uploaded' && asset.size>0))) continue;
      links.forEach((a,i)=>a.href='https://github.com/'+repo+'/releases/download/'+rel.tag_name+'/'+names[i]);
      cards.forEach(c=>c.querySelector('small').textContent='v'+version);
      suggest();
      break;
    }
  }
}
refresh().catch(()=>{});
