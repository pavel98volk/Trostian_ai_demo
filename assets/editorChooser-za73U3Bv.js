/* empty css               */function m({allowCancel:c=!1,signal:t=null}={}){return new Promise(d=>{if(t!=null&&t.aborted){d(null);return}const i=document.createElement("div");i.className="editor-chooser-header",i.innerHTML=`
      <span class="editor-chooser-brand">Trostian Diorama Editor</span>
      <a class="editor-chooser-back" href="./">Back to Diorama</a>
    `;const a=i.querySelector(".editor-chooser-back"),e=document.createElement("div");e.className="editor-chooser",e.setAttribute("role","dialog"),e.setAttribute("aria-label","Choose Editor Mode");const r=document.createElement("button");r.type="button",r.className="editor-choice editor-choice-houses",r.innerHTML=`
      <div class="editor-choice-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 10.5L12 3l9 7.5" />
          <path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" />
          <path d="M9.5 21v-6h5v6" />
        </svg>
      </div>
      <div class="editor-choice-title">Houses &amp; Lifts Editor</div>
      <p class="editor-choice-desc">
        Place and edit 3D huts and ski lift pylons on the mountain, then export <code>houses.json</code> and <code>lifts_sim.json</code>.
      </p>
      <span class="editor-choice-cta">Open Houses &amp; Lifts Editor</span>
    `;const n=document.createElement("button");n.type="button",n.className="editor-choice editor-choice-popups",n.innerHTML=`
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
    `,e.appendChild(r),e.appendChild(n),document.body.appendChild(e),document.body.appendChild(i);let l=!1;const p=()=>s(null,{immediate:!0}),u=o=>{c&&o.key==="Escape"&&(o.preventDefault(),o.stopImmediatePropagation(),s(null))},s=(o,{immediate:h=!1}={})=>{if(!l){if(l=!0,window.removeEventListener("keydown",u,!0),t&&t.removeEventListener("abort",p),i.remove(),h){e.remove(),d(o);return}e.classList.add("is-leaving"),window.setTimeout(()=>{e.remove(),d(o)},220)}};t&&t.addEventListener("abort",p,{once:!0}),c&&a&&a.addEventListener("click",o=>{o.preventDefault(),s(null)}),window.addEventListener("keydown",u,!0),r.addEventListener("click",()=>s("houses")),n.addEventListener("click",()=>s("popups"))})}export{m as showEditorChooser};
