const card=document.getElementById('card')
const copyBtn=document.getElementById('copyEmail')
const downloadBtn=document.getElementById('download')
let bounds=card.getBoundingClientRect()
function handleMove(e){const x=(e.clientX||e.touches?.[0]?.clientX)-bounds.left;const y=(e.clientY||e.touches?.[0]?.clientY)-bounds.top;const cx=bounds.width/2;const cy=bounds.height/2;const dx=(x-cx)/cx;const dy=(y-cy)/cy;const tiltX=dy*10;const tiltY=dx*-10;card.style.transform=`rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateZ(0)`}
function reset(){card.style.transform='rotateX(0deg) rotateY(0deg)'}
window.addEventListener('resize',()=>{bounds=card.getBoundingClientRect()})
card.addEventListener('mousemove',handleMove)
card.addEventListener('touchmove',handleMove,{passive:true})
card.addEventListener('mouseleave',reset)
card.addEventListener('touchend',reset)
copyBtn.addEventListener('click',async ()=>{try{await navigator.clipboard.writeText('santhoshsandy3001@gmail.com');copyBtn.textContent='Copied'}catch(e){const ta=document.createElement('textarea');ta.value='santhoshsandy3001@gmail.com';document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();copyBtn.textContent='Copied'}})
downloadBtn.addEventListener('click',()=>{const resume=`Name: Santhosh Kumar S\nDepartment: B.Sc AI & ML\nCollege: KPR College of Arts, Science and Research.\nEmail: santhoshsandy3001@gmail.com\n\nProjects:\n- Web App Pentest Toolkit\n- Network Vulnerability Mapper\n- Secure ML Pipeline\n\nAchievements:\n- First Place — FixIT@KPRCAS\n- CTF completions\n- Campus report on secure model deployment`;const blob=new Blob([resume],{type:'text/plain'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='Santhosh_S_Resume.txt';document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url)})