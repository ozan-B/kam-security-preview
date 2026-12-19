// Land rows sampled from Natural Earth 1:110m land, public domain.
(async () => {
  const host = document.querySelector('.earth');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const canvas = host.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const response = await fetch(canvas.dataset.land);
  if (!response.ok) return;
  const rows = await response.json();
  const rad = Math.PI / 180, tilt = 26 * rad;
  const st = Math.sin(tilt), ct = Math.cos(tilt);
  function vector(lon,lat) {
    const c = Math.cos(lat*rad);
    return [c*Math.sin(lon*rad), Math.sin(lat*rad), c*Math.cos(lon*rad)];
  }
  const dots = [];
  for (const [j,n,...edges] of rows) {
    for (let i=0;i<edges.length;i+=2)
      for (let k=edges[i];k<edges[i+1];k++)
        dots.push(...vector(360*k/n-180,j*.8));
  }
  const points = new Float32Array(dots);
  const nodes = [[37,37],[-.12,51.5],[13,52],[77,28],[104,1],[139,36],[151,-34],[18,-34],[3,6],[-46,-23],[-74,41],[-122,38],[-99,19],[-77,-12],[126,37]].map(p=>vector(...p));
  canvas.width=canvas.height=1400;
  ctx.setTransform(2,0,0,2,700,700);
  const sea=ctx.createRadialGradient(-42,-62,12,0,0,249);
  sea.addColorStop(0,'#194bc5'); sea.addColorStop(.76,'#0a286f');sea.addColorStop(1,'#205fbe');
  const land=ctx.createLinearGradient(-200,-210,200,210);
  land.addColorStop(0,'#b6f5ff'); land.addColorStop(.6,'#559fff');land.addColorStop(1,'#887dff');
  let angle=-30*rad, frame=0, last=0, visible=false;
  function draw() {
    const s=Math.sin(angle),c=Math.cos(angle);
    ctx.clearRect(-350,-350,700,700);
    ctx.strokeStyle='#84baff42';ctx.lineWidth=1;
    for (const r of [270,296,343]) {
      ctx.setLineDash(r===296?[2,9]:[]);
      ctx.beginPath();ctx.ellipse(0,0,r,r===343?207:r,-.55,0,Math.PI*2);ctx.stroke();
    }
    ctx.beginPath();ctx.arc(0,0,248,0,Math.PI*2);
    ctx.fillStyle=sea;ctx.fill();ctx.strokeStyle='#7ab9ff';ctx.stroke();
    ctx.fillStyle=land;
    for(let i=0;i<points.length;i+=3){
      const x=points[i],y=points[i+1],z=points[i+2],d=z*c-x*s;
      if (d*ct+y*st<0) continue;
      ctx.fillRect(247*(x*c+z*s)-1,247*(d*st-y*ct)-1,2,2);
    }
    const front=nodes.map(([x,y,z])=>{
      const d=z*c-x*s;
      return [247*(x*c+z*s),247*(d*st-y*ct),d*ct+y*st];
    }).filter(p=>p[2]>0);
    const hub=front[0];
    ctx.strokeStyle='#95e8ff';
    for(const p of front){
      ctx.globalAlpha=Math.min(.65,p[2]*3,hub[2]*3);
      ctx.beginPath();ctx.moveTo(hub[0],hub[1]);
      ctx.quadraticCurveTo((hub[0]+p[0])/2,(hub[1]+p[1])/2-85,p[0],p[1]);ctx.stroke();
    }
    for(const p of front){
      const [x,y,z]=p,r=p===hub?13+9*z:13;
      ctx.globalAlpha=Math.min(1,z*5);
      const glow=ctx.createRadialGradient(x,y,0,x,y,r);
      glow.addColorStop(0,'white');glow.addColorStop(.23,'#55eeff');glow.addColorStop(1,'#007eff00');
      ctx.fillStyle=glow;ctx.fillRect(x-r,y-r,2*r,2*r);
      ctx.fillStyle='white';ctx.beginPath();ctx.arc(x,y,r/5,0,Math.PI*2);ctx.fill();
    }
    ctx.globalAlpha=1;
    host.classList.add('spinning');
  }
  function tick(now){
    if(!last||now-last>=32){
      if(last) angle+=Math.min(now-last,100)*Math.PI/22000;
      last=now;draw();
    }
    frame=requestAnimationFrame(tick);
  }
  function sync(){
    cancelAnimationFrame(frame);last=0;
    if(motion.matches)host.classList.remove('spinning');
    else if(visible&&!document.hidden)frame=requestAnimationFrame(tick);
  }
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(host);
  document.addEventListener('visibilitychange',sync);
  motion.addEventListener('change',sync);
})().catch(()=>{});