(function(){
"use strict";
var byId=function(id){return document.getElementById(id)};
var ids=["school","contact-person","municipality","place","count","models","history","description","other","quote"];
var fields=ids.map(byId),copy=byId("copy-draft"),summary=byId("result-summary"),feedback=byId("draft-feedback");
var value=function(id){return byId(id).value.trim()};
function ready(){
 var count=Number(value("count"));
 return Boolean(value("school")&&value("municipality")&&Number.isFinite(count)&&count>0&&Math.floor(count)===count&&value("models")&&value("description"));
}
function update(){
 var lines=["Hello Datum Prototyping,","","We would like to know whether you can help us with our 3D printers.","","Institution: "+(value("school")||"[Institution]"),"Contact person: "+(value("contact-person")||"Not specified"),"Municipality: "+(value("municipality")||"[Municipality]"),"Address: "+(value("place")||"Not specified"),"","Number of printers: "+(value("count")||"[Number]"),"Brands and models: "+(value("models")||"[Brands and models]"),"","Printer condition and history:",value("history")||"Not specified","","What would we like help with?",value("description")||"[Describe the task]","","Additional information:",value("other")||"Not specified",""];
 if(byId("quote").checked)lines.push("We would like a written proposal as a PDF for internal approval.","");
 lines.push("Kind regards",value("contact-person")||value("school")||"[Name]");
 summary.textContent=lines.join("\n");
 copy.disabled=!ready();
 feedback.textContent=ready()?"": "Complete the required fields (*) to copy the template.";
}
function fallback(text){
 var el=document.createElement("textarea");
 el.value=text;el.setAttribute("readonly","");el.style.cssText="position:fixed;left:0;top:0;opacity:0";
 document.body.appendChild(el);el.select();var ok=false;
 try{ok=document.execCommand("copy")}catch(e){}
 el.remove();return ok;
}
function finish(ok){
 if(ok){feedback.textContent="The email template has been copied. Paste it into your email program.";return}
 try{var r=document.createRange(),s=window.getSelection();r.selectNodeContents(summary);s.removeAllRanges();s.addRange(r)}catch(e){}
 feedback.textContent="Automatic copying is unavailable. The email template has been selected so you can copy it manually.";
}
fields.forEach(function(el){el.addEventListener("input",update);el.addEventListener("change",update)});
copy.addEventListener("click",function(){
 if(!ready())return;
 var text=summary.textContent;
 if(navigator.clipboard&&navigator.clipboard.writeText){
  try{
   navigator.clipboard.writeText(text).then(function(){finish(true)},function(){finish(fallback(text))});
  }catch(e){finish(fallback(text));}
 }else finish(fallback(text));
});
update();byId("request-fields").hidden=false;
})();
