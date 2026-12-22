const C=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0z`;
const rays=(cx,cy,a,b,D)=>D.map(d=>{const c=Math.cos(d*Math.PI/180),s=Math.sin(d*Math.PI/180);return `M${(cx+a*c).toFixed(2)} ${(cy+a*s).toFixed(2)}L${(cx+b*c).toFixed(2)} ${(cy+b*s).toFixed(2)}`}).join('');
const w=y=>`M3 ${y}c1.5-1.9 3-1.9 4.5 0s3 1.9 4.5 0 3-1.9 4.5 0 3 1.9 4.5 0`;
const E45=[0,45,90,135,180,225,270,315];
module.exports={
Instrument:{say:'Read like the front of a machine: a charge level, a signal, a push through a gate, a brightness dial, a current, a scale.',d:{
 vitality:'M9.5 5h5a2.5 2.5 0 0 1 2.5 2.5V18.5a2.5 2.5 0 0 1-2.5 2.5h-5A2.5 2.5 0 0 1 7 18.5V7.5A2.5 2.5 0 0 1 9.5 5zM10.2 2.4h3.6M10.2 17.4h3.6M10.2 13.8h3.6',
 awareness:C(12,18.4,2.1)+'M7 13.4a7.1 7.1 0 0 1 10 0M3.6 9.4a11.9 11.9 0 0 1 16.8 0',
 will:'M12 21V3.4M7.2 8.2L12 3.4l4.8 4.8M2.8 14.6h5.4M15.8 14.6h5.4',
 radiance:C(12,12,3.9)+rays(12,12,7.1,9.7,E45),
 flow:'M2.4 13.6c1.6-5.4 4-5.4 5.6 0s4 5.4 5.6 0c.9-3 2-4.8 3.6-4.8h4M18.2 5.6l3.2 3.2-3.2 3.2',
 balance:'M12 3.4v17.2M8.2 20.6h7.6M4.8 6.2h14.4M4.8 6.2L2 13.4h5.6zM19.2 6.2l-2.8 7.2H22zM2 13.4a2.8 2.8 0 0 0 5.6 0M16.4 13.4a2.8 2.8 0 0 0 5.6 0'}},
Nature:{say:'Things you already know from outside: a flame, an eye, a summit, a sunrise, water, two weights level on one point.',d:{
 vitality:'M12 21.4c-4 0-6.8-2.7-6.8-6.4 0-4.5 4.5-6.5 5-12.2 3 1.7 4.7 4.2 4.8 6.9.8-.5 1.4-1.3 1.6-2.4 1.5 2 2.2 4.7 2.2 7.7 0 3.7-2.8 6.4-6.8 6.4z',
 awareness:'M2.4 12c2.6-4.4 5.8-6.6 9.6-6.6s7 2.2 9.6 6.6c-2.6 4.4-5.8 6.6-9.6 6.6S5 16.4 2.4 12z'+C(12,12,2.9),
 will:'M2.4 20.4L10 9l4.3 6.4 2-2.8 5.3 7.8zM10 9V2.6l4.6 1.9L10 6.4',
 radiance:'M6.4 16.4a5.6 5.6 0 0 1 11.2 0M2.4 16.4h19.2M6.6 20.2h10.8'+rays(12,16.4,8.6,11.8,[-90,-48,-132]),
 flow:w(6.6)+w(12)+w(17.4),
 balance:C(5.4,9.2,2.7)+C(18.6,9.2,2.7)+'M2.4 13.6h19.2M12 13.6l3.9 6.8H8.1z'}},
Glyph:{say:'Plain signs with no object in them: a pulse, attention closing on a point, a drive upward, a star, a rising current, two halves of one ring.',d:{
 vitality:'M2.4 12.4h4.2l2.8-7.6 4.6 14.6 2.8-7h4.8',
 awareness:C(12,12,2.9)+'M7.4 4.4a10.6 10.6 0 0 0 0 15.2M16.6 4.4a10.6 10.6 0 0 1 0 15.2',
 will:'M4.6 12.2L12 4.8l7.4 7.4M4.6 19.2L12 11.8l7.4 7.4',
 radiance:'M12 2.4c.7 6 3.6 8.9 9.6 9.6-6 .7-8.9 3.6-9.6 9.6-.7-6-3.6-8.9-9.6-9.6 6-.7 8.9-3.6 9.6-9.6z'+rays(12,12,8.6,10.8,[45,135,225,315]),
 flow:'M8 21.4c-3.6-3.1-3.6-6.3 0-9.4s3.6-6.3 0-9.4M16 21.4c-3.6-3.1-3.6-6.3 0-9.4s3.6-6.3 0-9.4',
 balance:C(12,12,9.2)+'M12 2.8a4.6 4.6 0 0 1 0 9.2 4.6 4.6 0 0 0 0 9.2'+C(12,7.4,1.1)+C(12,16.6,1.1)}}};
