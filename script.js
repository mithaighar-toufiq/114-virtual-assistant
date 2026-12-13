
"use strict";
// Rule-based assistant: keyword/pattern matching only. No AI/ML, no network.
var KEY="tousi114",state=load();
var JOKES=["Why do programmers prefer dark mode? Because light attracts bugs.",
 "I told my computer I needed a break. Now it will not stop sending me KitKat ads.",
 "Why did the developer go broke? He used up all his cache.",
 "There are only 10 types of people: those who understand binary and those who do not.",
 "Why do Java developers wear glasses? Because they do not C sharp."];
var QUOTES=["Small steps every day beat big steps once a year.","Done is better than perfect.","Discipline is choosing what you want most over what you want now.","First solve the problem, then write the code."];
function load(){try{var s=JSON.parse(localStorage.getItem(KEY));if(s&&s.todos)return s}catch(e){}return{todos:[],notes:[],name:""}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function $(id){return document.getElementById(id)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function addMsg(text,who){
 var d=document.createElement("div");d.className="msg "+who;d.textContent=text;
 $("chat").appendChild(d);$("chat").scrollTop=$("chat").scrollHeight;
}
function speak(text){
 if(!$("speakOut").checked)return;
 if(!("speechSynthesis" in window)||typeof SpeechSynthesisUtterance==="undefined")return;
 try{window.speechSynthesis.cancel();window.speechSynthesis.speak(new SpeechSynthesisUtterance(text))}catch(e){}
}
function reply(text){addMsg(text,"bot");speak(text)}
function safeCalc(expr){
 if(!/^[\d\s+\-*/().%]+$/.test(expr))return null;
 try{var v=Function('"use strict";return('+expr+")")();
  return(typeof v==="number"&&isFinite(v))?Math.round(v*1e10)/1e10:null}catch(e){return null}
}
function handle(raw){
 var q=raw.trim(),low=q.toLowerCase();
 if(!q){$("err").textContent="Type a command first — try: help";return}
 $("err").textContent="";addMsg(q,"me");
 var m;
 if(/^(hi|hello|hey|namaste|salam)\b/.test(low))return reply("Hello"+(state.name?", "+state.name:"")+"! I am a rule-based assistant (not AI). Type 'help' to see what I can do.");
 if(low==="help"||low.indexOf("what can you do")>-1)return reply("I understand these commands:\n• time / date / day\n• calc 12*8+5  (or just type: 12*8)\n• add todo buy milk · list todos · done todo 1 · clear todos\n• note my idea… · list notes · clear notes\n• my name is Toufiq\n• joke · quote · coin flip · roll dice\n• convert 100 usd to inr (fixed demo rate ₹83) · 5 km to miles");
 if(/\btime\b/.test(low))return reply("The time is "+new Date().toLocaleTimeString()+".");
 if(/\bdate\b|\bday\b|\btoday\b/.test(low))return reply("Today is "+new Date().toLocaleDateString(undefined,{weekday:"long",day:"numeric",month:"long",year:"numeric"})+".");
 if((m=low.match(/my name is\s+(.+)/))){state.name=m[1].trim().replace(/\b\w/g,function(c){return c.toUpperCase()});save();return reply("Nice to meet you, "+state.name+". I will remember that on this device.")}
 if(/your name|who are you/.test(low))return reply("I am a local rule-based virtual assistant — pattern matching only, no AI model and no internet.");
 if((m=low.match(/^add todo\s+(.+)/))||(m=low.match(/^todo\s+(.+)/))){state.todos.push(m[1].trim());save();return reply("Added to your todo list: "+m[1].trim()+" ("+state.todos.length+" total)")}
 if(/list todos|show todos|my todos/.test(low))return reply(state.todos.length?"Your todos:\n"+state.todos.map(function(t,i){return(i+1)+". "+t}).join("\n"):"Your todo list is empty. Try: add todo buy milk");
 if((m=low.match(/done todo\s+(\d+)/))){var i=parseInt(m[1],10)-1;
  if(i<0||i>=state.todos.length)return reply("There is no todo number "+m[1]+". You have "+state.todos.length+" todo(s).");
  var done=state.todos.splice(i,1)[0];save();return reply("Done and removed: "+done)}
 if(/clear todos/.test(low)){state.todos=[];save();return reply("Todo list cleared.")}
 if((m=q.match(/^note\s+(.+)/i))){state.notes.push(m[1].trim());save();return reply("Note saved ("+state.notes.length+" total).")}
 if(/list notes|show notes|my notes/.test(low))return reply(state.notes.length?"Your notes:\n"+state.notes.map(function(t,i){return(i+1)+". "+t}).join("\n"):"No notes yet. Try: note call the bank tomorrow");
 if(/clear notes/.test(low)){state.notes=[];save();return reply("All notes cleared.")}
 if(/joke/.test(low))return reply(JOKES[Math.floor(Math.random()*JOKES.length)]);
 if(/quote|motivat/.test(low))return reply(QUOTES[Math.floor(Math.random()*QUOTES.length)]);
 if(/coin/.test(low))return reply("Coin flip: "+(Math.random()<0.5?"Heads":"Tails")+".");
 if(/dice|roll/.test(low))return reply("Dice roll: "+(1+Math.floor(Math.random()*6))+".");
 if((m=low.match(/convert\s+([\d.]+)\s*usd\s+to\s+inr/)))return reply("$"+m[1]+" ≈ ₹"+(parseFloat(m[1])*83).toLocaleString()+" at a fixed demo rate of ₹83/$ (not a live rate).");
 if((m=low.match(/([\d.]+)\s*km\s+to\s+miles/)))return reply(m[1]+" km = "+(parseFloat(m[1])*0.621371).toFixed(2)+" miles.");
 if((m=low.match(/([\d.]+)\s*(kg|lb)\s+to\s+(kg|lb)/))){var v=parseFloat(m[1]);
  return reply(m[2]==="kg"?v+" kg = "+(v*2.20462).toFixed(2)+" lb":v+" lb = "+(v/2.20462).toFixed(2)+" kg")}
 if((m=low.match(/^(?:calc|calculate|what is)\s+(.+?)\??$/))){var r=safeCalc(m[1]);
  return reply(r===null?"I could not calculate that. Use numbers and + - * / ( ) only, e.g. calc (12+8)*3":m[1]+" = "+r)}
 if(/^[\d\s+\-*/().%]+$/.test(low)&&/\d/.test(low)&&/[+\-*/]/.test(low)){var r2=safeCalc(low);
  return reply(r2===null?"I could not calculate that.":low+" = "+r2)}
 if(/thank/.test(low))return reply("You are welcome"+(state.name?", "+state.name:"")+"!");
 if(/bye|goodbye/.test(low))return reply("Goodbye! Your todos and notes stay saved on this device.");
 return reply("I did not understand that — I am rule-based, so I only know fixed commands. Type 'help' to see them.");
}
$("sendBtn").addEventListener("click",function(){handle($("input").value);$("input").value=""});
$("input").addEventListener("keydown",function(e){if(e&&e.key==="Enter"){$("sendBtn").click()}});
$("clearBtn").addEventListener("click",function(){state={todos:[],notes:[],name:""};save();$("chat").innerHTML="";reply("Chat, todos and notes cleared. Type 'help' to start again.")});
$("micBtn").addEventListener("click",function(){
 var Rec=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!Rec){$("err").textContent="Voice input is not supported in this browser. Type your command instead.";return}
 try{var rec=new Rec();rec.lang="en-IN";rec.interimResults=false;
  rec.onresult=function(e){var t=e.results[0][0].transcript;$("input").value=t;handle(t);$("input").value=""};
  rec.onerror=function(){$("err").textContent="Voice input failed — check microphone permission, or type instead."};
  rec.start();$("err").textContent="Listening… speak now.";
 }catch(e){$("err").textContent="Voice input could not start in this browser."}
});
var CHIPS=["help","time","date","calc 12*8","add todo buy milk","list todos","joke","coin flip"];
$("chips").innerHTML=CHIPS.map(function(c){return '<span class="chip">'+esc(c)+"</span>"}).join("");
var chipEls=$("chips").querySelectorAll?$("chips").querySelectorAll(".chip"):[];
for(var i=0;i<chipEls.length;i++)(function(el){el.addEventListener("click",function(){handle(el.textContent)})})(chipEls[i]);
reply("Hello"+(state.name?", "+state.name:"")+"! I am your rule-based virtual assistant (not AI — fixed commands, fully offline). Type 'help' to see what I can do.");
