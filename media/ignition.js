// Shared HyperFrames and responsive canvas renderer. One pass per sampled frame.
function ignition(canvas, time) {
 const c=canvas.getContext('2d'), w=canvas.width,h=canvas.height
 const p=Math.min(1,time/1.65), fade=(1-p)**1.6
 c.clearRect(0,0,w,h)
 if(!fade)return
 c.save()
 c.fillStyle='rgba(7,12,21,'+.88*fade+')'
 c.fillRect(0,0,w,h)
 c.translate(w/2,h*.465)
 c.globalCompositeOperation='screen'
 const r=Math.hypot(w,h)*.5
 for(let i=0;i<164;i++){
   const theta=2*Math.PI*i/164+.048*p, a=(i*67%173)/173
   const z=(a+p*p*.93+p*.3)%1
   const start=r*(.12+z*z),end=start+r*(.025+z*.18)
   c.beginPath()
   c.moveTo(Math.cos(theta)*start,Math.sin(theta)*start)
   c.lineTo(Math.cos(theta)*end,Math.sin(theta)*end)
   c.lineWidth=(1+z*3)*w/1440
   c.strokeStyle=i%8?'rgba(231,242,255,'+fade*(.05+.17*a)+')':'rgba(220,38,38,'+fade*.8+')'
   c.stroke()
 }
 c.translate((p*1.65-.65)*w,0)
 c.scale(1,.14)
 const light=c.createRadialGradient(0,0,0,0,0,r*.72)
 light.addColorStop(0,'rgba(255,241,218,'+Math.sin(Math.PI*p)*.82+')')
 light.addColorStop(.18,'rgba(255,68,45,'+Math.sin(Math.PI*p)*.43+')')
 light.addColorStop(1,'rgba(220,38,38,0)')
 c.fillStyle=light;c.fillRect(-r,-r,2*r,2*r);c.restore()
}
if(typeof window!=='undefined')window.playIgnition=ignition
