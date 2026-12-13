/* empty css               */function a(){return new Promise(c=>{const i=document.createElement("div");i.className="editor-chooser-header",i.innerHTML=`
      <span class="editor-chooser-brand">Trostian Diorama Editor</span>
      <a class="editor-chooser-back" href="./">Back to Diorama</a>
    `;const e=document.createElement("div");e.className="editor-chooser",e.setAttribute("role","dialog"),e.setAttribute("aria-label","Choose Editor Mode");const o=document.createElement("button");o.type="button",o.className="editor-choice editor-choice-houses",o.innerHTML=`
      <div class="editor-choice-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 10.5L12 3l9 7.5" />
          <path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" />
          <path d="M9.5 21v-6h5v6" />
        </svg>
      </div>
      <div class="editor-choice-title">Houses Editor</div>
      <p class="editor-choice-desc">
        Place new 3D huts on the mountain, rotate, scale, move, customize properties, and export <code>houses.json</code>.
      </p>
      <span class="editor-choice-cta">Open Houses Editor</span>
    `;const t=document.createElement("button");t.type="button",t.className="editor-choice editor-choice-popups",t.innerHTML=`
      <div class="editor-choice-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 12a8 8 0 0 1-8 8H5l-2 2 1-4.5A8 8 0 1 1 21 12z" />
          <line x1="8.5" y1="10" x2="15.5" y2="10" />
          <line x1="8.5" y1="14" x2="13.5" y2="14" />
        </svg>
      </div>
      <div class="editor-choice-title">Popups Editor</div>
      <p class="editor-choice-desc">
        Right-click houses, lifts, or terrain to edit rich HTML info popups with live preview and export <code>info_bubbles.json</code>.
      </p>
      <span class="editor-choice-cta">Open Popups Editor</span>
    `,e.appendChild(o),e.appendChild(t),document.body.appendChild(e),document.body.appendChild(i);let s=!1;const r=n=>{s||(s=!0,e.classList.add("is-leaving"),i.remove(),window.setTimeout(()=>{e.remove(),c(n)},220))};o.addEventListener("click",()=>r("houses")),t.addEventListener("click",()=>r("popups"))})}export{a as showEditorChooser};
