const STORAGE_KEY = "wortschliff_v001_settings";
const TASKS = [
  "Schreibe deinem Chef, dass du morgen 15 Minuten später kommst.",
  "Frag einen Kollegen nach dem genauen Maß für den Raum.",
  "Sag einen Termin höflich ab und schlage einen neuen Tag vor.",
  "Beschreibe in 2 Sätzen, wie das Wetter heute ist."
];
const defaults = {mode:"free",level:"B1",lang:"Deutsch",tone:"Locker",style:"natural",explain:"Muttersprache",length:"short",apiKey:""};
const $ = id => document.getElementById(id);
let settings = loadSettings();
function loadSettings(){try{return {...defaults,...JSON.parse(localStorage.getItem(STORAGE_KEY)||"{}")}}catch{return {...defaults}}}
function saveSettings(){localStorage.setItem(STORAGE_KEY,JSON.stringify(settings));syncUI()}
function syncUI(){
  $("quickMode").value=settings.mode;$("quickLevel").value=settings.level;
  $("setLang").value=settings.lang;$("setTone").value=settings.tone;$("setStyle").value=settings.style;
  $("setExplain").value=settings.explain;$("setLength").value=settings.length;$("setApiKey").value=settings.apiKey;
  $("headerMeta").textContent=`${settings.lang.slice(0,2).toUpperCase()} · ${settings.level} · ${settings.tone}`;
  const isTask=settings.mode==="task";$("taskBox").classList.toggle("hidden",!isTask);
  if(isTask&&!$("taskBox").textContent)pickTask();
}
function pickTask(){$("taskBox").textContent="Aufgabe: "+TASKS[Math.floor(Math.random()*TASKS.length)]}
function buildPrompt(){
  const text=$("userText").value.trim();
  const task=settings.mode==="task"?$("taskBox").textContent+"\n":"";
  return [`Du bist ein Sprach-Coach für ${settings.lang} (Niveau ${settings.level}).`,
    `Tonfall: ${settings.tone}. Stil: ${settings.style}. Länge: ${settings.length}.`,
    `Erklärungen in: ${settings.explain}.`,task+`Text des Nutzers: "${text}"`,
    `Antworte mit: 1) Korrigiert 2) Natürlicher 3) Warum (kurz).`].join("\n");
}
$("navStart").onclick=()=>{$("tab-start").classList.remove("hidden");$("tab-settings").classList.add("hidden");$("navStart").classList.add("active");$("navSettings").classList.remove("active")};
$("navSettings").onclick=()=>{$("tab-settings").classList.remove("hidden");$("tab-start").classList.add("hidden");$("navSettings").classList.add("active");$("navStart").classList.remove("active")};
$("quickMode").onchange=e=>{settings.mode=e.target.value;saveSettings()};
$("quickLevel").onchange=e=>{settings.level=e.target.value;saveSettings()};
$("btnNewTask").onclick=()=>{settings.mode="task";pickTask();saveSettings()};
$("btnSaveSettings").onclick=()=>{
  settings={...settings,lang:$("setLang").value,tone:$("setTone").value,style:$("setStyle").value,
    explain:$("setExplain").value,length:$("setLength").value,apiKey:$("setApiKey").value.trim()};
  saveSettings();$("settingsMsg").textContent="Gespeichert.";
};
$("btnResetSettings").onclick=()=>{settings={...defaults};saveSettings();$("settingsMsg").textContent="Zurückgesetzt."};
$("btnCheck").onclick=async()=>{
  if(!$("userText").value.trim()){$("statusMsg").textContent="Bitte zuerst einen Text eingeben.";return}
  const prompt=buildPrompt();$("promptOutput").value=prompt;$("resultCard").classList.remove("hidden");
  try{await navigator.clipboard.writeText(prompt);$("statusMsg").textContent="Prompt kopiert – jetzt in KI einfügen."}
  catch{$("statusMsg").textContent="Prompt erstellt (bitte manuell kopieren)."}
};
$("btnPasteDemo").onclick=()=>{
  $("feedbackText").innerHTML="<strong>Korrigiert:</strong> Ich komme morgen 15 Minuten später.<br>"+
  "<strong>Natürlicher:</strong> Kurze Info: Ich schaffe es morgen 15 Min. später.<br>"+
  "<strong>Warum:</strong> Zeitangaben stehen im Deutschen meist vor der Orts- oder Art-Angabe.";
};
function speechLang(){return settings.lang==="Englisch"?"en-US":settings.lang==="Italienisch"?"it-IT":"de-DE"}
$("btnSpeak").onclick=()=>{
  if(!("speechSynthesis" in window))return;
  const u=new SpeechSynthesisUtterance($("userText").value||"Hallo");u.lang=speechLang();
  speechSynthesis.cancel();speechSynthesis.speak(u);
};
$("btnMic").onclick=()=>{
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){$("statusMsg").textContent="Diktat wird in diesem Browser nicht unterstützt.";return}
  const rec=new SR();rec.lang=speechLang();
  rec.onresult=ev=>{$("userText").value=ev.results[0][0].transcript;$("statusMsg").textContent="Text übernommen."};
  rec.start();
};
let installPrompt=null;
addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;$("installBtn").hidden=false});
$("installBtn").onclick=async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$("installBtn").hidden=true};
if("serviceWorker" in navigator&&location.protocol.startsWith("http"))
  addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(console.error));
syncUI();
