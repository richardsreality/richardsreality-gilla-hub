const goals = {short:500000,long:50000};
function format(n){return Math.round(n).toLocaleString("en-US")}
function update(type,value){
  const n=Math.max(0,Number(value)||0);
  localStorage.setItem("rr-"+type,n);
  const pct=Math.min(100,n/goals[type]*100);
  document.getElementById(type+"-number").innerHTML=`${format(n)} <small>/ ${format(goals[type])}</small>`;
  document.getElementById(type+"-fill").style.width=pct+"%";
  document.getElementById(type+"-percent").textContent=(pct>=10?pct.toFixed(0):pct.toFixed(1))+"% complete";
  document.getElementById(type+"-input").value=n||"";
}
["short","long"].forEach(type=>{
  update(type,localStorage.getItem("rr-"+type)||0);
  document.querySelector(`[data-type="${type}"]`).addEventListener("click",()=>{
    update(type,document.getElementById(type+"-input").value);
  });
});
