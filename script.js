(() => {
  const root=document.documentElement, theme=document.querySelector(".theme");
  let saved=null;
  try { saved=localStorage.getItem("mindrun-theme"); } catch {}
  root.dataset.theme=saved==="dark"?"dark":"light";
  theme.setAttribute("aria-label",root.dataset.theme==="dark"?"Switch to light theme":"Switch to dark theme");
  theme.addEventListener("click",()=>{
    const next=root.dataset.theme==="dark"?"light":"dark";
    root.dataset.theme=next;
    try { localStorage.setItem("mindrun-theme",next); } catch {}
    theme.setAttribute("aria-label",next==="dark"?"Switch to light theme":"Switch to dark theme");
  });
  const buttons=[...document.querySelectorAll(".shot")], dialog=document.querySelector("#lightbox"), zoom=document.querySelector("#zoom-img"), cap=document.querySelector("#zoom-cap");let current=0;
  function show(i){current=(i+buttons.length)%buttons.length;const im=buttons[current].querySelector("img");zoom.src=im.src;zoom.alt=im.alt;cap.textContent=buttons[current].closest("figure").querySelector("figcaption").innerText;}
  buttons.forEach((b,i)=>b.addEventListener("click",()=>{show(i);dialog.showModal();}));
  document.querySelector(".close").addEventListener("click",()=>dialog.close());document.querySelector(".prev").addEventListener("click",()=>show(current-1));document.querySelector(".next").addEventListener("click",()=>show(current+1));
  dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});dialog.addEventListener("keydown",e=>{if(e.key==="ArrowRight")show(current+1);if(e.key==="ArrowLeft")show(current-1);});
  async function copy(text,element){try{await navigator.clipboard.writeText(text);return true;}catch{const area=document.createElement("textarea");area.value=text;area.style.position="fixed";area.style.opacity="0";document.body.append(area);area.select();const ok=document.execCommand("copy");area.remove();return ok;}}
  const hashButton=document.querySelector("#copy-hash");hashButton.addEventListener("click",async()=>{hashButton.textContent=await copy(document.querySelector("#sha").textContent.trim(),hashButton)?"Copied":"Select checksum";setTimeout(()=>hashButton.textContent="Copy",1800);});
  let promptText="";const promptNode=document.querySelector("#prompt-content");
  fetch("ai-plan-prompt.md").then(r=>{if(!r.ok)throw Error();return r.text();}).then(t=>{promptText=t;promptNode.textContent=t;}).catch(()=>promptNode.textContent="Open ai-plan-prompt.md to read the complete prompt.");
  document.querySelector("#copy-prompt").addEventListener("click",async()=>{const status=document.querySelector("#copy-status");if(!promptText){status.textContent="Prompt is still loading";return;}status.textContent=await copy(promptText)?"Copied":"Select and copy";setTimeout(()=>status.textContent="",2200);});
})();