// Erster Start: 1. Muttersprache, 2. Lernsprache
if ("serviceWorker" in navigator && location.protocol !== "file:") navigator.serviceWorker.register("sw.js");
if (!localStorage.getItem("setup_done")) {
  const step2 = () => { localStorage.setItem("setup_done", "1"); document.getElementById("openTargetPicker").click(); };
  if (sessionStorage.getItem("step2")) step2();
  else {
    const o = document.createElement("div");
    o.style.cssText = "position:fixed;inset:0;z-index:999;background:#f6f7fb;padding:48px 20px;overflow:auto";
    o.innerHTML = "<h2>1/2 · Muttersprache<br>Gjuha amtare</h2>";
    [["de","Deutsch"],["gheg","Shqip – Gegisht"],["std","Shqip – Standard"]].forEach(([code, name]) => {
      const b = document.createElement("button");
      b.className = "item"; b.textContent = name;
      b.onclick = () => { localStorage.setItem("ui_lang", code); sessionStorage.setItem("step2", "1"); location.reload(); };
      o.appendChild(b);
    });
    document.body.appendChild(o);
  }
}
