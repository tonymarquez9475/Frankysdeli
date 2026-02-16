
const orderName=document.getElementById('orderName');
const nextStep=document.getElementById('nextStep');
const bins=document.getElementById('bins');
const stack=document.getElementById('stack');
const start=document.getElementById('start');
const result=document.getElementById('result');
const serve=document.getElementById('serve');

const menu={
name:"Famous Italian",
steps:["bread","ham","capicola","salami","provolone","wrap"]
};

let index=0;
let active=false;

function renderBins(){
const items=["bread","ham","capicola","salami","provolone","wrap"];
bins.innerHTML="";
items.forEach(i=>{
const div=document.createElement("div");
div.className="bin";
div.textContent=i;
div.onclick=()=>tap(i);
bins.appendChild(div);
});
}

function tap(item){
if(!active)return;
const need=menu.steps[index];
if(item===need){
const line=document.createElement("div");
line.textContent=item;
stack.appendChild(line);
index++;
nextStep.textContent=menu.steps[index]||"READY TO SERVE";
}else{
result.textContent="Wrong ingredient";
}
}

start.onclick=()=>{
active=true;
index=0;
stack.innerHTML="";
orderName.textContent=menu.name;
nextStep.textContent=menu.steps[0];
result.textContent="";
};

serve.onclick=()=>{
if(index===menu.steps.length){
result.textContent="Order complete!";
active=false;
}else{
result.textContent="Not finished";
}
};

renderBins();
