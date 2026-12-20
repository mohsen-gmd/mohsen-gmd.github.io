// Each ring follows the tangent of a closed curve in 3D space.
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const tau = 2 * Math.PI;
const {sin, cos} = Math;
const forms = [
  t => [sin(t) + 2 * sin(2*t), cos(t) - 2 * cos(2*t), -sin(3*t)],
  t => [(2 + cos(3*t)) * cos(t), (2 + cos(3*t)) * sin(t), sin(3*t) * 1.55],
  t => [2.6 * sin(t), 1.55 * sin(2*t), cos(t) * 1.7],
];
let form = 0;
const normalize = v => v.map(x => x / Math.hypot(...v));
const cross = ([a,b,c],[x,y,z]) => [b*z-c*y, c*x-a*z, a*y-b*x];

function render() {
  const curve = forms[form];
  const rings = [];
  const count = [216, 174, 160][form];
  const radius = [.84, .9, .99][form];
  const tilt = [-.19, .4, -.64][form];
  const spin = [.38, -.45, -.59][form];
  for(let i = 0; i < count; i++) {
    const t = tau * i / count;
    const center = curve(t);
    const ahead = curve(t + .0001);
    const tangent = normalize(ahead.map((x,j) => x - center[j]));
    const normal = normalize(cross(tangent, [0,0,1]));
    const lateral = cross(tangent, normal);
    const points = [];
    for(let j=0; j<72; j++) {
      const angle = j * tau / 72;
      const [x,y,z] = center.map((x,k)=> x + radius * (cos(angle)*normal[k] + sin(angle)*lateral[k]));
      const v = y*cos(tilt) - z*sin(tilt);
      points.push([x*cos(spin) - v*sin(spin), x*sin(spin) + v*cos(spin), y*sin(tilt) + z*cos(tilt)]);
    }
    rings.push(points);
  }
  const all = rings.flat();
  const xs = all.map(p=>p[0]), ys = all.map(p=>p[1]);
  const left = Math.min(...xs), top = Math.min(...ys);
  const w = Math.max(...xs)-left, h = Math.max(...ys)-top;
  const scale = .976 * Math.min(canvas.width/w,canvas.height/h);
  const width = canvas.width, height = canvas.height;
  for (const point of all) {
    point[0] = width/2 + (point[0] - left - w/2)*scale;
    point[1] = height/2 + (point[1] - top - h/2)*scale;
    point[2] *= scale;
  }

  // Find the front surface of the tube at each pixel, including the
  // spaces between rings, so the lines wrap around every bend.
  const depth = new Float32Array(width * height).fill(-Infinity);
  function triangle([x,y,z],[bx,by,bz],[cx,cy,cz]) {
    const dx=bx-x, dy=by-y, ex=cx-x, ey=cy-y;
    const det = dx*ey - dy*ex;
    if (Math.abs(det)<.0001) return;
    const x0=Math.ceil(Math.min(x,bx,cx)), x1=Math.max(x,bx,cx);
    const y0=Math.ceil(Math.min(y,by,cy)), y1=Math.max(y,by,cy);
    for(let v=y0;v<=y1;v++) {
      for(let u=x0;u<=x1;u++) {
        const a=((u-x)*ey - (v-y)*ex)/det;
        const b=((v-y)*dx - (u-x)*dy)/det;
        if(a<0 || b<0 || a+b>1) continue;
        const k=v*width+u;
        depth[k]=Math.max(depth[k],z+a*(bz-z)+b*(cz-z));
      }
    }
  }
  rings.forEach((ring,i)=>{
    const next=rings[(i+1)%count];
    ring.forEach((point,j)=>{
      const k=(j+1)%ring.length;
      triangle(point,ring[k],next[j]);
      triangle(next[j],ring[k],next[k]);
    });
  });

  ctx.clearRect(0,0,width,height);
  ctx.strokeStyle = '#2446f7';
  ctx.lineWidth = 3.8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  for(const ring of rings) {
    let drawing=false;
    ring.forEach(([x,y,z],j)=>{
      const [bx,by,bz]=ring[(j+1)%ring.length];
      const n=Math.ceil(Math.hypot(bx-x,by-y)/2);
      for(let k=0;k<n;k++) {
        const a=k/n;
        const u=x+(bx-x)*a, v=y+(by-y)*a;
        if(z+(bz-z)*a+5 < depth[Math.round(v)*width+Math.round(u)]) {
          drawing=false;
          continue;
        }
        if(drawing) ctx.lineTo(u,v);
        else ctx.moveTo(u,v);
        drawing=true;
      }
    });
  }
  ctx.stroke();
}
render();
document.querySelector('#change').addEventListener('click', () => {
  form = (form+1)%forms.length;
  render();
  document.querySelector('#number').textContent = '0'+(form+1);
});
