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
 var lines=["Hej Datum Prototyping,","","Vi vil gerne høre, om du kan hjælpe os med vores 3D-printere.","","Institution: "+(value("school")||"[Institution]"),"Kontaktperson: "+(value("contact-person")||"Ikke angivet"),"Kommune: "+(value("municipality")||"[Kommune]"),"Adresse: "+(value("place")||"Ikke angivet"),"","Antal printere: "+(value("count")||"[Antal]"),"Mærker og modeller: "+(value("models")||"[Mærker og modeller]"),"","Printernes tilstand og historik:",value("history")||"Ikke angivet","","Hvad ønsker vi hjælp til?",value("description")||"[Beskriv opgaven]","","Øvrige oplysninger:",value("other")||"Ikke angivet",""];
 if(byId("quote").checked)lines.push("Vi ønsker gerne et skriftligt oplæg som PDF til intern godkendelse.","");
 lines.push("Med venlig hilsen",value("contact-person")||value("school")||"[Navn]");
 summary.textContent=lines.join("\n");
 copy.disabled=!ready();
 feedback.textContent=ready()?"": "Udfyld de obligatoriske felter (*) for at kunne kopiere skabelonen.";
}
function fallback(text){
 var el=document.createElement("textarea");
 el.value=text;el.setAttribute("readonly","");el.style.cssText="position:fixed;left:0;top:0;opacity:0";
 document.body.appendChild(el);el.select();var ok=false;
 try{ok=document.execCommand("copy")}catch(e){}
 el.remove();return ok;
}
function finish(ok){
 if(ok){feedback.textContent="Mailskabelonen er kopieret. Indsæt den i jeres mailprogram.";return}
 try{var r=document.createRange(),s=window.getSelection();r.selectNodeContents(summary);s.removeAllRanges();s.addRange(r)}catch(e){}
 feedback.textContent="Automatisk kopiering er ikke tilgængelig. Mailskabelonen er markeret, så I kan kopiere den manuelt.";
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
