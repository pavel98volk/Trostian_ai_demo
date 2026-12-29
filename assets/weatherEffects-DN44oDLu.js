import{G as ve,V as tt,a as de,C as I,D as Ue,R as Ge,U as Le,b as ze,L as ot,c as Pe,N as Re,d as Be,M as J,P as ye,I as Se,e as ae,S as ne,f as le,g as at,F as rt,h as re,B as Fe,i as oe,j as nt,k as it}from"./index-CnadvpwB.js";const st=["clear","foggy","clouds_below","snowfall"],He=630,Ee=.1,ke=1050,lt=(ke-He)*Ee,ut=.039,Ne=6,Oe=42,ct=.068,ft=.0072,vt=10,dt=110,Ve=80,pt=.24,mt=["foggy","clouds_below","snowfall"];function ue(n,r,t){const o=J.clamp((t-n)/(r-n),0,1);return o*o*(3-2*o)}function Ce(n){let r=n>>>0;return()=>{r=r+1831565813>>>0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function pe(n,r,t){let o=Math.imul(n,374761393)+Math.imul(r,668265263)+Math.imul(t,1442695041);return o=(o^o>>>13)>>>0,o=Math.imul(o,1274126177)>>>0,((o^o>>>16)>>>0)/4294967296}function wt(n,r,t,o){const F=n*t,s=r*t,h=Math.floor(F),g=Math.floor(s),d=F-h,c=s-g,B=d*d*(3-2*d),C=c*c*(3-2*c),l=(h%t+t)%t,U=(l+1)%t,f=(g%t+t)%t,T=(f+1)%t,y=pe(l,f,o),A=pe(U,f,o),b=pe(l,T,o),E=pe(U,T,o),j=y+(A-y)*B,ee=b+(E-b)*B;return j+(ee-j)*C}function me(n,r,t,o,F){let s=0,h=.5,g=0,d=t;for(let c=0;c<o;c++)s+=wt(n,r,d,F+c*97)*h,g+=h,h*=.5,d*=2;return s/g}function we(n,r=.24,t=.76){return J.clamp((n-r)/(t-r),0,1)}function ht(n=256){const r=new Uint8Array(n*n*4);for(let o=0;o<n;o++){const F=o/n,s=o*n*4;for(let h=0;h<n;h++){const g=h/n,d=we(me(g,F,3,4,101),.25,.75),c=we(me(g+.19,F+.43,6,4,307),.24,.76),B=we(me(g+.61,F+.17,12,4,521),.23,.77),C=we(me(g+.31,F+.57,2,2,919),.28,.72),l=s+h*4;r[l+0]=Math.round(d*255),r[l+1]=Math.round(c*255),r[l+2]=Math.round(B*255),r[l+3]=Math.round(C*255)}}const t=new Ue(r,n,n,Ge,Le);return t.wrapS=ze,t.wrapT=ze,t.minFilter=ot,t.magFilter=Pe,t.generateMipmaps=!0,t.colorSpace=Re,t.flipY=!1,t.needsUpdate=!0,t}function xt(n,r,t,o=128){const F=new Uint8Array(o*o*4);for(let h=0;h<o;h++){const d=(h/(o-1)-.5)*t,c=h*o*4;for(let B=0;B<o;B++){const l=(B/(o-1)-.5)*r,U=n(l,d),f=J.clamp(U/Ve,0,1),T=Math.round(f*65535),y=c+B*4;F[y+0]=T>>>8&255,F[y+1]=T&255,F[y+2]=0,F[y+3]=255}}const s=new Ue(F,o,o,Ge,Le);return s.wrapS=Be,s.wrapT=Be,s.minFilter=Pe,s.magFilter=Pe,s.generateMipmaps=!1,s.colorSpace=Re,s.flipY=!1,s.needsUpdate=!0,s}function gt(n=72,r=38,t=1680){const o=r+1,F=1+r*n,s=new Float32Array(F*3);s[0]=0,s[1]=0,s[2]=0;let h=1;for(let C=1;C<o;C++){const l=C/r,U=t*(.24*l+.76*Math.pow(l,2.35));for(let f=0;f<n;f++){const T=f/n*Math.PI*2,y=Math.cos(T)*U,A=Math.sin(T)*U;s[h*3+0]=y,s[h*3+1]=0,s[h*3+2]=A,h++}}const g=n+(r-1)*n*2,d=F<=65535?new Uint16Array(g*3):new Uint32Array(g*3);let c=0;for(let C=0;C<n;C++){const l=(C+1)%n;d[c++]=0,d[c++]=1+l,d[c++]=1+C}for(let C=1;C<r;C++){const l=1+(C-1)*n,U=1+C*n;for(let f=0;f<n;f++){const T=(f+1)%n,y=l+f,A=l+T,b=U+f,E=U+T;d[c++]=y,d[c++]=A,d[c++]=E,d[c++]=y,d[c++]=E,d[c++]=b}}const B=new Fe;return B.setAttribute("position",new oe(s,3)),B.setIndex(new oe(d,1)),B.computeBoundingSphere(),B}function yt(n){const r=n?[{yBase:48,arch:14,radius:370,alpha:.72,seed:0},{yBase:66,arch:18,radius:440,alpha:.56,seed:1}]:[{yBase:52,arch:15,radius:390,alpha:.75,seed:0}],t=20,o=20,F=(t+1)*(o+1),s=t*o*2,h=new Float32Array(r.length*F*3),g=new Float32Array(r.length*F*2),d=new Float32Array(r.length*F*2),c=new Uint16Array(r.length*s*3);let B=0,C=0;for(let U=0;U<r.length;U++){const f=r[U];for(let T=0;T<=o;T++){const y=T/o,A=y*2-1;for(let b=0;b<=t;b++){const E=b/t,j=E*2-1,ee=Math.min(1.5,j*j+A*A),te=f.yBase+(1-Math.min(1,ee*.78))*f.arch,Z=B+T*(t+1)+b;h[Z*3+0]=j*f.radius,h[Z*3+1]=te,h[Z*3+2]=A*f.radius,g[Z*2+0]=E,g[Z*2+1]=y,d[Z*2+0]=f.alpha,d[Z*2+1]=f.seed}}for(let T=0;T<o;T++)for(let y=0;y<t;y++){const A=B+T*(t+1)+y,b=A+1,E=A+(t+1),j=E+1;c[C++]=A,c[C++]=E,c[C++]=b,c[C++]=b,c[C++]=E,c[C++]=j}B+=F}const l=new Fe;return l.setAttribute("position",new oe(h,3)),l.setAttribute("uv",new oe(g,2)),l.setAttribute("aStratum",new oe(d,2)),l.setIndex(new oe(c,1)),l.computeBoundingSphere(),l}const _e=`
float samplePackedTerrainY(sampler2D hTex, vec2 worldXZ, vec4 bounds) {
  vec2 uv = clamp(vec2(worldXZ.x / bounds.x + 0.5, worldXZ.y / bounds.y + 0.5), vec2(0.0), vec2(1.0));
  vec2 rg = texture2D(hTex, uv).rg;
  return (rg.r + rg.g * 0.0039215686) * bounds.z;
}
`,Ie=`
vec2 rotWind(vec2 p) {
  // Align slight roll elongation gently across Mount Trostian's valley view
  return vec2(0.927 * p.x - 0.375 * p.y, 0.375 * p.x + 0.927 * p.y);
}
vec2 rotM58(vec2 p) {
  return vec2(0.5299 * p.x + 0.8480 * p.y, -0.8480 * p.x + 0.5299 * p.y);
}
vec2 rotP37(vec2 p) {
  return vec2(0.7986 * p.x - 0.6018 * p.y, 0.6018 * p.x + 0.7986 * p.y);
}
vec2 evalCloudBase(vec2 wxz, vec2 drift, sampler2D noiseTex) {
  vec2 wp = rotWind(wxz);
  vec2 aniso = vec2(wp.x * 0.46, wp.y * 1.0);
  vec2 wUv = aniso * 0.0018 + drift * 0.25;
  vec2 warp = (texture2D(noiseTex, wUv).ag - 0.5) * 0.30;

  float macroA = texture2D(noiseTex, aniso * 0.0022 + warp * 0.42 + drift * 0.45).r;
  float macroB = texture2D(noiseTex, rotP37(aniso * 0.0034) - warp * 0.32 + drift * 0.28 + vec2(0.27, 0.61)).r;
  float macro = macroA * 0.62 + macroB * 0.38;

  float puffA = texture2D(noiseTex, rotM58(wp * 0.0042) + warp * 0.50 + drift * 0.62).g;
  float puffB = texture2D(noiseTex, wp * vec2(0.0058, 0.0086) - warp * 0.35 + drift * 0.52 + vec2(0.19, 0.47)).g;
  float puffs = puffA * 0.58 + puffB * 0.42;

  float billowH = smoothstep(0.12, 0.90, macro * 0.54 + puffs * 0.46);
  return vec2(macro, billowH);
}
float evalCloudFastH(vec2 wxz, vec2 drift, vec2 warp, sampler2D noiseTex) {
  vec2 wp = rotWind(wxz);
  vec2 aniso = vec2(wp.x * 0.46, wp.y * 1.0);
  float macroA = texture2D(noiseTex, aniso * 0.0022 + warp * 0.42 + drift * 0.45).r;
  float puffA = texture2D(noiseTex, rotM58(wp * 0.0042) + warp * 0.50 + drift * 0.62).g;
  return smoothstep(0.12, 0.90, macroA * 0.54 + puffA * 0.46);
}
float evalCloudSlopeH(vec2 wxz, vec2 drift, vec2 warp, float detailWeight, sampler2D noiseTex) {
  float hFast = evalCloudFastH(wxz, drift, warp, noiseTex);
  float cotA = texture2D(noiseTex, rotP37(wxz * 0.015) - drift * 0.70 + warp * 0.22).b;
  return hFast + (cotA - 0.5) * 0.22 * detailWeight;
}
`;function Ct({scene:n,widthU:r,heightU:t,sampleTerrainY:o,mountPivot:F,isMobile:s=!1,quality:h="normal"}){const g=new ve;g.name="WeatherEffects",n.add(g);const d=ht(256),c=xt(o,r,t,128),B=new tt(r,t,Ve,0),C=new de(F.x,32,F.z);let l=h==="high"?"high":h==="low"?"low":"normal",U="clear",f="clear",T=ke,y=lt,A=0;const b={foggy:0,clouds_below:0,snowfall:0};let E=0,j=200,ee=!1;const te={x:.72,z:.28,fallScale:1};let Z=.72,ie=.28,he=1,be=0,Te=0,De=0;function Xe(i){if(!i||typeof i!="object"){ee=!1;return}Number.isFinite(i.x)&&(te.x=i.x),Number.isFinite(i.z)&&(te.z=i.z),te.fallScale=Number.isFinite(i.fallScale)?i.fallScale:1,ee=!0}const ce=new I("#d2e2f2"),xe=new I("#ffffff"),ge=new I("#b6cbe0"),Me=new I("#d2e2f2"),We=new I("#f4f8fc"),fe=new I("#fff4e0"),$=new de(.4,.5,.7).normalize(),Ae=new I;let K=null,Q=null,Y=null;function Ze(){if(K)return K;const i=new ve;i.name="WeatherFoggy",g.add(i);const u=Ce(42071),p=s?42:88,L=new ye(1,1),N=new Se;N.index=L.index,N.setAttribute("position",L.getAttribute("position")),N.setAttribute("uv",L.getAttribute("uv"));const m=new Float32Array(p*3),O=new Float32Array(p*4),_=new Float32Array(p*2);let a=0,x=0;for(;a<p&&x<p*6;){x++;const v=(u()-.5)*r*.9,W=(u()-.5)*t*.88,P=o(v,W),D=2.6+u()*9.5,R=P+D,z=28+u()*34,k=12+u()*14;m[a*3+0]=v,m[a*3+1]=R,m[a*3+2]=W,O[a*4+0]=z,O[a*4+1]=k,O[a*4+2]=u()*Math.PI*2,O[a*4+3]=.08+u()*.14,_[a*2+0]=u(),_[a*2+1]=u(),a++}N.setAttribute("aInstPos",new ae(m,3)),N.setAttribute("aInstParams",new ae(O,4)),N.setAttribute("aInstSeed",new ae(_,2)),N.instanceCount=a;const w=new ne({uniforms:{uTime:{value:0},uOpacity:{value:0},uCloudNoise:{value:d},uFogColor:{value:new I("#d2e2f2")},uSunGlow:{value:new I("#fff4e0")},uSunDir:{value:$.clone()}},vertexShader:`
        attribute vec3 aInstPos;
        attribute vec4 aInstParams;
        attribute vec2 aInstSeed;
        uniform float uTime;
        varying vec2 vUv;
        varying vec2 vSeed;
        varying float vDist;
        varying vec3 vRayDir;

        void main() {
          vUv = uv;
          vSeed = aInstSeed;
          vec3 center = aInstPos;
          center.x += sin(uTime * aInstParams.w + aInstParams.z) * 12.0;
          center.z += cos(uTime * aInstParams.w * 0.72 + aInstParams.z) * 9.0;

          vec3 camRight = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
          vec3 camUp = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
          vec3 worldPos = center
            + camRight * (position.x * aInstParams.x)
            + camUp * (position.y * aInstParams.y);

          vec3 toFrag = worldPos - cameraPosition;
          vDist = length(toFrag);
          vRayDir = toFrag / max(vDist, 0.001);
          gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform float uOpacity;
        uniform sampler2D uCloudNoise;
        uniform vec3 uFogColor;
        uniform vec3 uSunGlow;
        uniform vec3 uSunDir;
        varying vec2 vUv;
        varying vec2 vSeed;
        varying float vDist;
        varying vec3 vRayDir;

        void main() {
          vec2 p = vUv - 0.5;
          float rad = length(p * vec2(1.0, 1.25));
          float radialMask = smoothstep(0.50, 0.14, rad);
          if (radialMask < 0.01) discard;

          vec2 uvA = vUv * 1.15 + vSeed + vec2(uTime * 0.016, uTime * 0.006);
          vec2 uvB = vUv * 2.15 - vSeed * 0.7 + vec2(-uTime * 0.011, uTime * 0.013);
          float nA = texture2D(uCloudNoise, uvA).r;
          float nB = texture2D(uCloudNoise, uvB).b;
          float clump = smoothstep(0.28, 0.80, nA * 0.65 + nB * 0.35);

          float nearFade = smoothstep(5.0, 22.0, vDist);
          float farFade = smoothstep(560.0, 220.0, vDist);
          float alpha = radialMask * clump * nearFade * farFade * uOpacity * 0.36;
          if (alpha < 0.005) discard;

          float mie = pow(max(dot(vRayDir, uSunDir), 0.0), 4.0);
          vec3 col = mix(uFogColor * 0.96, uFogColor * 1.06 + uSunGlow * 0.08, mie * 0.55 + vUv.y * 0.25);
          gl_FragColor = vec4(col, alpha);
        }
      `,transparent:!0,depthWrite:!1,depthTest:!0}),G=new le(N,w);G.frustumCulled=!1,G.renderOrder=4,i.add(G);const M=yt(!s),e=new ne({uniforms:{uTime:{value:0},uOpacity:{value:0},uCloudNoise:{value:d},uTerrainHeight:{value:c},uTerrainBounds:{value:B},uFogColor:{value:new I("#d2e2f2")},uSunGlow:{value:new I("#fff4e0")},uSunDir:{value:$.clone()}},vertexShader:`
        attribute vec2 aStratum;
        varying vec3 vWorldPos;
        varying vec2 vUv;
        varying vec2 vStratum;
        void main() {
          vUv = uv;
          vStratum = aStratum;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform float uOpacity;
        uniform sampler2D uCloudNoise;
        uniform sampler2D uTerrainHeight;
        uniform vec4 uTerrainBounds;
        uniform vec3 uFogColor;
        uniform vec3 uSunGlow;
        uniform vec3 uSunDir;
        varying vec3 vWorldPos;
        varying vec2 vUv;
        varying vec2 vStratum;
        ${_e}

        void main() {
          float rad = length(vUv - 0.5) * 2.0;
          float edgeFade = smoothstep(0.98, 0.36, rad);
          if (edgeFade < 0.01) discard;

          float sShift = vStratum.y * 0.37;
          vec2 uvBase = vWorldPos.xz * 0.0022 + vec2(uTime * (0.014 + vStratum.y * 0.006) + sShift, uTime * 0.007);
          vec2 warp = (texture2D(uCloudNoise, uvBase * 0.65).aa - 0.5) * 0.28;
          float nMacro = texture2D(uCloudNoise, uvBase + warp).r;
          float nMed = texture2D(uCloudNoise, uvBase * 2.1 - warp * 0.6 + vec2(0.17, 0.43)).g;
          float cloudMask = smoothstep(0.32, 0.78, nMacro * 0.68 + nMed * 0.32);

          // Soft clearance against terrain so veil tongues wrap ridges without hard intersections
          float insideCore = step(abs(vWorldPos.x), uTerrainBounds.x * 0.5) * step(abs(vWorldPos.z), uTerrainBounds.y * 0.5);
          float terrClear = 1.0;
          if (insideCore > 0.5) {
            float ty = samplePackedTerrainY(uTerrainHeight, vWorldPos.xz, uTerrainBounds);
            terrClear = smoothstep(-2.0, 7.5, vWorldPos.y - ty);
          }

          vec3 toFrag = vWorldPos - cameraPosition;
          float dist = length(toFrag);
          float nearFade = smoothstep(10.0, 36.0, dist);
          float alpha = edgeFade * cloudMask * terrClear * nearFade * vStratum.x * uOpacity * 0.54;
          if (alpha < 0.005) discard;

          float mie = pow(max(dot(toFrag / max(dist, 0.001), uSunDir), 0.0), 4.0);
          vec3 col = mix(uFogColor * 0.94, uFogColor * 1.08 + uSunGlow * 0.09, nMacro * 0.5 + mie * 0.4);
          gl_FragColor = vec4(col, alpha);
        }
      `,transparent:!0,depthWrite:!1,depthTest:!0,side:at}),S=new le(M,e);return S.frustumCulled=!1,S.renderOrder=5,i.add(S),K={group:i,applyQuality(v){N.instanceCount=s?v==="low"?30:42:v==="low"?40:v==="high"?p:72,N.instanceCount=Math.min(N.instanceCount,a)},update(v,W){const P=v>.004;if(i.visible=P,!P)return;w.uniforms.uTime.value=A,w.uniforms.uOpacity.value=v,w.uniforms.uFogColor.value.copy(ce),w.uniforms.uSunGlow.value.copy(fe),w.uniforms.uSunDir.value.copy($);const D=ue(115,210,W)*v;S.visible=D>.005,S.visible&&(e.uniforms.uTime.value=A,e.uniforms.uOpacity.value=D,e.uniforms.uFogColor.value.copy(ce),e.uniforms.uSunGlow.value.copy(fe),e.uniforms.uSunDir.value.copy($))},dispose(){L.dispose(),N.dispose(),w.dispose(),M.dispose(),e.dispose()}},K.applyQuality(l),K}function Ye(){if(Q)return Q;const i=new ve;i.name="WeatherCloudsBelow",g.add(i);const u=gt(s?44:72,s?24:38,1680),p=new ne({uniforms:{uDrift:{value:new re},uSunStepXZ:{value:new re(.5,.866)},uBaseY:{value:y-3},uOpacity:{value:0},uCloudNoise:{value:d},uTerrainHeight:{value:c},uTerrainBounds:{value:B},uLitColor:{value:new I("#ffffff")},uShadowColor:{value:new I("#8ea7c4")},uHorizonColor:{value:new I("#d2e2f2")},uSunDir:{value:$.clone()},uSunGlow:{value:new I("#fff4e0")}},vertexShader:`
        uniform vec2 uDrift;
        uniform float uBaseY;
        uniform sampler2D uCloudNoise;
        varying vec3 vWorldPos;
        ${Ie}

        void main() {
          vec2 wxz = position.xz;
          vec2 cb = evalCloudBase(wxz, uDrift, uCloudNoise);

          // Soft rolling stratocumulus vapor banks
          float yLocal = uBaseY + (cb.x - 0.5) * 2.8 + (cb.y - 0.45) * 3.0;
          vec4 wp = modelMatrix * vec4(wxz.x, yLocal, wxz.y, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform vec2 uDrift;
        uniform vec2 uSunStepXZ;
        uniform float uOpacity;
        uniform sampler2D uCloudNoise;
        uniform sampler2D uTerrainHeight;
        uniform vec4 uTerrainBounds;
        uniform vec3 uLitColor;
        uniform vec3 uShadowColor;
        uniform vec3 uHorizonColor;
        uniform vec3 uSunDir;
        uniform vec3 uSunGlow;
        varying vec3 vWorldPos;
        ${_e}
        ${Ie}

        void main() {
          vec3 toFrag = vWorldPos - cameraPosition;
          float distCam = length(toFrag);
          vec3 viewDir = toFrag / max(distCam, 0.001);

          // Grazing-angle & distance anti-ripple filter: smoothly flatten micro-slope at shallow angles
          float grazingSoft = smoothstep(0.03, 0.32, abs(viewDir.y));
          float distSoft = smoothstep(1050.0, 180.0, distCam);
          float detailWeight = grazingSoft * distSoft;

          float distFromCenter = length(vWorldPos.xz);
          float insideCore = step(abs(vWorldPos.x), uTerrainBounds.x * 0.5) * step(abs(vWorldPos.z), uTerrainBounds.y * 0.5);

          // Evaluate center cloud field once and reuse warp/macroA/puffA for slope & shadow taps
          vec2 wp = rotWind(vWorldPos.xz);
          vec2 aniso = vec2(wp.x * 0.46, wp.y * 1.0);
          vec2 warp = (texture2D(uCloudNoise, aniso * 0.0018 + uDrift * 0.25).ag - 0.5) * 0.30;

          float macroA = texture2D(uCloudNoise, aniso * 0.0022 + warp * 0.42 + uDrift * 0.45).r;
          float macroB = texture2D(uCloudNoise, rotP37(aniso * 0.0034) - warp * 0.32 + uDrift * 0.28 + vec2(0.27, 0.61)).r;
          float macro = macroA * 0.62 + macroB * 0.38;

          float puffA = texture2D(uCloudNoise, rotM58(wp * 0.0042) + warp * 0.50 + uDrift * 0.62).g;
          float puffB = texture2D(uCloudNoise, wp * vec2(0.0058, 0.0086) - warp * 0.35 + uDrift * 0.52 + vec2(0.19, 0.47)).g;
          float puffs = puffA * 0.58 + puffB * 0.42;

          float h = smoothstep(0.12, 0.90, macro * 0.54 + puffs * 0.46);

          float cotA = 0.5;
          float cotton = 0.5;
          if (detailWeight > 0.01 || insideCore > 0.5) {
            cotA = texture2D(uCloudNoise, rotP37(vWorldPos.xz * 0.015) - uDrift * 0.70 + warp * 0.22).b;
            if (detailWeight > 0.01) {
              float cotB = texture2D(uCloudNoise, rotM58(vWorldPos.xz * 0.036) + uDrift * 0.85 - warp * 0.16).b;
              cotton = cotA * 0.62 + cotB * 0.38;
            } else {
              cotton = cotA;
            }
          }

          // Zero-pass wispy vapor shoreline fade where forests & slopes dip into clouds
          float shore = 1.0;
          if (insideCore > 0.5) {
            float ty = samplePackedTerrainY(uTerrainHeight, vWorldPos.xz, uTerrainBounds);
            float mistNoise = (cotton - 0.5) * 4.5 + (h - 0.5) * 2.2;
            shore = smoothstep(-1.8, 7.2, (vWorldPos.y - ty) + mistNoise);
            if (shore < 0.01) discard;
          }

          // Cottony multi-scale surface height + soft wrap normal (gated on far/grazing horizon)
          float hCotton = h + (cotton - 0.5) * 0.24 * detailWeight;
          vec3 n = vec3(0.0, 1.0, 0.0);
          float sunShadow = 1.0;
          if (detailWeight > 0.01) {
            float detailFade = smoothstep(0.01, 0.10, detailWeight);
            float hFast0 = smoothstep(0.12, 0.90, macroA * 0.54 + puffA * 0.46);
            float hSlope0 = hFast0 + (cotA - 0.5) * 0.22 * detailWeight;

            float eps = mix(10.0, 3.6, distSoft);
            float hx = evalCloudSlopeH(vWorldPos.xz + vec2(eps, 0.0), uDrift, warp, detailWeight, uCloudNoise);
            float hz = evalCloudSlopeH(vWorldPos.xz + vec2(0.0, eps), uDrift, warp, detailWeight, uCloudNoise);
            float bumpStr = detailFade * mix(0.45, 1.75, detailWeight);
            n = normalize(vec3((hSlope0 - hx) * bumpStr, 1.0, (hSlope0 - hz) * bumpStr));

            // Gentle translucent 2-tap sun self-shadowing reusing center warp
            float sh1 = evalCloudFastH(vWorldPos.xz + uSunStepXZ * 14.0, uDrift, warp, uCloudNoise);
            float sh2 = evalCloudFastH(vWorldPos.xz + uSunStepXZ * 36.0, uDrift, warp, uCloudNoise);
            float occ = max(0.0, (sh1 - hFast0) * 0.62 + (sh2 - hFast0) * 0.38);
            sunShadow = 1.0 - clamp(occ * 0.85 * detailFade * (0.45 + 0.55 * detailWeight), 0.0, 0.28);
          }

          // Half-Lambert / super-soft wrap shading + luminous cool blue-grey troughs
          float sunWrap = clamp(dot(n, uSunDir) * 0.36 + 0.64, 0.0, 1.0);
          float troughLift = mix(0.38, 1.0, smoothstep(0.08, 0.82, hCotton));
          float litT = clamp(troughLift * 0.62 + sunWrap * sunShadow * 0.44 - 0.04, 0.0, 1.0);

          // Subtle cottony wispy translucency brightening puffy shoulders
          float puffFluff = (cotton - 0.46) * 0.18 * detailWeight * smoothstep(0.25, 0.85, h);
          vec3 col = mix(uShadowColor, uLitColor, clamp(litT + puffFluff, 0.0, 1.0));

          // Soft warm/luminous forward scatter wash toward sun (echoes sunlit cloud glow)
          float sunFwd = max(dot(viewDir, uSunDir), 0.0);
          float glow = (pow(sunFwd, 3.0) * 0.26 + pow(sunFwd, 8.0) * 0.28) * (0.35 + 0.65 * h);
          col += uSunGlow * glow;

          // Distance aerial perspective lifts trough luminance & softens contrast gracefully past mid-ground
          float distHaze = smoothstep(140.0, 980.0, distCam);
          col = mix(col, mix(uShadowColor, uLitColor, 0.72), distHaze * 0.58);

          // Melt far outer cloud sea smoothly into sky horizon
          float horFade = smoothstep(620.0, 1580.0, distFromCenter);
          col = mix(col, uHorizonColor, horFade * 0.90);
          float outerEdge = smoothstep(1660.0, 1460.0, distFromCenter);

          float alpha = shore * outerEdge * uOpacity * 0.96;
          if (alpha < 0.005) discard;
          gl_FragColor = vec4(col, alpha);
        }
      `,transparent:!0,depthWrite:!1,depthTest:!0,side:rt}),L=new le(u,p);L.frustumCulled=!1,L.renderOrder=1,i.add(L);const N=s?20:40,m=N,O=new ye(1,1),_=new Se;_.index=O.index,_.setAttribute("position",O.getAttribute("position")),_.setAttribute("uv",O.getAttribute("uv"));const a=new Float32Array(m*3),x=new Float32Array(m*4),w=new ae(a,3),G=new ae(x,4);_.setAttribute("aInstPos",w),_.setAttribute("aInstParams",G);let M=0;function e(P){const D=Ce(91827);M=0;const R=P-5.2,z=P+2.2;let k=0;for(;M<N&&k<N*45;){k++;const V=(D()-.5)*r*.96,H=(D()-.5)*t*.96,se=o(V,H);se<R||se>z||(a[M*3+0]=V,a[M*3+1]=P-1.4+D()*3.4,a[M*3+2]=H,x[M*4+0]=20+D()*28,x[M*4+1]=8+D()*10,x[M*4+2]=D()*Math.PI*2,x[M*4+3]=D(),M++)}w.needsUpdate=!0,G.needsUpdate=!0,_.instanceCount=M}e(y);const S=new ne({uniforms:{uTime:{value:0},uOpacity:{value:0},uCloudNoise:{value:d},uLitColor:{value:new I("#ffffff")},uShadowColor:{value:new I("#adc3dc")}},vertexShader:`
        attribute vec3 aInstPos;
        attribute vec4 aInstParams;
        uniform float uTime;
        varying vec2 vUv;
        varying float vSeed;
        varying float vDist;

        void main() {
          vUv = uv;
          vSeed = aInstParams.w;
          vec3 center = aInstPos;
          center.x += sin(uTime * 0.07 + aInstParams.z) * 5.0;
          center.z += cos(uTime * 0.055 + aInstParams.z) * 4.0;
          vec3 camRight = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
          vec3 camUp = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
          vec3 worldPos = center
            + camRight * (position.x * aInstParams.x)
            + camUp * (position.y * aInstParams.y);
          vDist = length(worldPos - cameraPosition);
          gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform float uOpacity;
        uniform sampler2D uCloudNoise;
        uniform vec3 uLitColor;
        uniform vec3 uShadowColor;
        varying vec2 vUv;
        varying float vSeed;
        varying float vDist;

        void main() {
          vec2 p = vUv - 0.5;
          float radial = smoothstep(0.50, 0.14, length(p * vec2(1.0, 1.25)));
          if (radial < 0.01) discard;
          vec2 uvA = vUv * 1.1 + vec2(vSeed, vSeed * 0.5) + vec2(uTime * 0.012, 0.0);
          float n = texture2D(uCloudNoise, uvA).r * 0.65 + texture2D(uCloudNoise, uvA * 2.1).g * 0.35;
          float mask = smoothstep(0.28, 0.74, n) * radial;
          float nearFade = smoothstep(5.0, 20.0, vDist);
          float alpha = mask * nearFade * uOpacity * 0.52;
          if (alpha < 0.005) discard;
          vec3 col = mix(uShadowColor, uLitColor, clamp(vUv.y * 0.85 + n * 0.25, 0.0, 1.0));
          gl_FragColor = vec4(col, alpha);
        }
      `,transparent:!0,depthWrite:!1,depthTest:!0}),v=new le(_,S);v.frustumCulled=!1,v.renderOrder=4,i.add(v);function W(P){const D=s?P==="low"?14:20:P==="low"?24:M;_.instanceCount=Math.min(D,M)}return Q={group:i,applyQuality:W,setCeiling(P){p.uniforms.uBaseY.value=P-3,e(P),W(l)},update(P,D){const R=1-ue(.18,.78,D),z=P*R,k=z>.004;if(i.visible=k,!k)return;p.uniforms.uDrift.value.set(A*.0062,A*.0031);const V=Math.hypot($.x,$.z);p.uniforms.uSunStepXZ.value.set(V>1e-4?$.x/V:.7071,V>1e-4?$.z/V:.7071),p.uniforms.uOpacity.value=z,p.uniforms.uLitColor.value.copy(xe),p.uniforms.uShadowColor.value.copy(ge),p.uniforms.uHorizonColor.value.copy(Me),p.uniforms.uSunGlow.value.copy(fe),p.uniforms.uSunDir.value.copy($),S.uniforms.uTime.value=A,S.uniforms.uOpacity.value=z,S.uniforms.uLitColor.value.copy(xe),S.uniforms.uShadowColor.value.copy(ge)},dispose(){u.dispose(),p.dispose(),O.dispose(),_.dispose(),S.dispose()}},W(l),Q}function Qe(){if(Y)return Y;const i=new ve;i.name="WeatherSnowfall",g.add(i);const u=Ce(73319),p=s?[{box:[11,7,11],counts:{low:900,normal:1200,high:1200},worldSize:.24,minPx:2.2,maxPx:13,nearFade:[.55,1.6],fall:[.58,1.02],windMul:1,alpha:.92},{box:[30,17.5,30],counts:{low:3200,normal:4600,high:4600},worldSize:.26,minPx:1.8,maxPx:10,nearFade:[.9,2.25],fall:[.58,1.02],windMul:1,alpha:.86},{box:[70,27.5,70],counts:{low:3200,normal:4600,high:4600},worldSize:.29,minPx:1.5,maxPx:7,nearFade:[1.5,4],fall:[.58,1.02],windMul:1,alpha:.76}]:[{box:[11,7,11],counts:{low:1500,normal:2800,high:3600},worldSize:.21,minPx:2.2,maxPx:16,nearFade:[.55,1.6],fall:[.58,1.02],windMul:1,alpha:.92},{box:[30,17.5,30],counts:{low:5500,normal:12e3,high:16e3},worldSize:.24,minPx:1.8,maxPx:12.5,nearFade:[.9,2.25],fall:[.58,1.02],windMul:1,alpha:.86},{box:[70,27.5,70],counts:{low:6e3,normal:14e3,high:2e4},worldSize:.26,minPx:1.5,maxPx:8.5,nearFade:[1.5,4],fall:[.58,1.02],windMul:1,alpha:.76}],L=Math.min(window.devicePixelRatio||1,s?1.5:2),N=(window.innerHeight||800)*.5*L,m=p.map(e=>{const S=Math.max(e.counts.low,e.counts.normal,e.counts.high),v=new Float32Array(S*3),W=new Float32Array(S*4);for(let z=0;z<S;z++)v[z*3+0]=(u()-.5)*e.box[0],v[z*3+1]=(u()-.5)*e.box[1],v[z*3+2]=(u()-.5)*e.box[2],W[z*4+0]=e.fall[0]+u()*(e.fall[1]-e.fall[0]),W[z*4+1]=.72+u()*.68,W[z*4+2]=u()*Math.PI*2,W[z*4+3]=.7+u()*.3;const P=new Fe;P.setAttribute("position",new oe(v,3)),P.setAttribute("aParams",new oe(W,4));const D=new ne({uniforms:{uTime:{value:0},uOpacity:{value:0},uCameraPos:{value:new de},uBoxSize:{value:new de(e.box[0],e.box[1],e.box[2])},uWind:{value:new re(.72*e.windMul,.28*e.windMul)},uWindOffset:{value:new re(0,0)},uFallOffset:{value:0},uWorldSize:{value:e.worldSize},uViewportHalfH:{value:N},uSizeClamp:{value:new re(e.minPx,e.maxPx)},uNearFade:{value:new re(e.nearFade[0],e.nearFade[1])},uTierAlpha:{value:e.alpha},uPixelRatio:{value:L},uSnowColor:{value:new I("#ffffff")}},vertexShader:`
          attribute vec4 aParams;
          uniform float uTime;
          uniform vec3 uCameraPos;
          uniform vec3 uBoxSize;
          uniform vec2 uWind;
          uniform vec2 uWindOffset;
          uniform float uFallOffset;
          uniform float uWorldSize;
          uniform float uViewportHalfH;
          uniform vec2 uSizeClamp;
          uniform vec2 uNearFade;
          uniform float uPixelRatio;
          varying float vAlpha;
          varying vec2 vRot;

          void main() {
            float fallSpeed = aParams.x;
            float sizeScale = aParams.y;
            float phase = aParams.z;
            float alphaVar = aParams.w;

            // Gentle per-flake tumbling rotation computed once per vertex (0 frag trig)
            float rot = phase + uTime * (0.35 + 0.55 * alphaVar);
            vRot = vec2(cos(rot), sin(rot));

            // Steady 3D world-space wind drift in compact close-to-camera boxes
            // wrapped at full uCameraPos so flying forward/backward passes through flakes quickly
            float flutterX = sin(uTime * 0.65 + phase) * 0.20;
            float flutterZ = cos(uTime * 0.55 + phase * 1.2) * 0.16;
            float gustSway = sin(uTime * 0.35 + (position.x * 0.08 + position.z * 0.06)) * 0.45;

            vec3 p = position;
            p.x += uWindOffset.x + flutterX + gustSway;
            p.y -= fallSpeed * uFallOffset;
            p.z += uWindOffset.y + flutterZ + gustSway * 0.38;

            // Toroidal wrap around full camera position for strong 3D fly-through parallax
            vec3 halfBox = uBoxSize * 0.5;
            vec3 rel = mod(p - uCameraPos + halfBox, uBoxSize) - halfBox;
            vec3 worldPos = uCameraPos + rel;

            vec4 mvPos = viewMatrix * vec4(worldPos, 1.0);
            gl_Position = projectionMatrix * mvPos;

            float distCam = length(rel);
            vec3 normRel = abs(rel) / uBoxSize;
            float boxEdge = smoothstep(0.50, 0.36, max(normRel.x, max(normRel.y, normRel.z)));
            float nearFade = smoothstep(uNearFade.x, uNearFade.y, distCam);
            vAlpha = alphaVar * boxEdge * nearFade;

            // True world-space perspective scaling matching Three.js PointsMaterial
            float ptSize = (uWorldSize * sizeScale * uViewportHalfH) / max(-mvPos.z, 0.5);
            gl_PointSize = clamp(ptSize, uSizeClamp.x * uPixelRatio, uSizeClamp.y * uPixelRatio);
          }
        `,fragmentShader:`
          uniform vec3 uSnowColor;
          uniform float uOpacity;
          uniform float uTierAlpha;
          varying float vAlpha;
          varying vec2 vRot;

          void main() {
            // Procedural blurry rotated square inscribed safely inside gl_PointCoord (0.35 < 0.5/sqrt(2))
            vec2 p = gl_PointCoord - 0.5;
            vec2 q = vec2(vRot.x * p.x - vRot.y * p.y, vRot.y * p.x + vRot.x * p.y);
            float d = max(abs(q.x), abs(q.y));
            float shape = smoothstep(0.35, 0.12, d);
            float a = shape * vAlpha * uTierAlpha * uOpacity;
            if (a < 0.01) discard;
            gl_FragColor = vec4(uSnowColor, a);
          }
        `,transparent:!0,depthWrite:!1,depthTest:!0,blending:nt}),R=new it(P,D);return R.frustumCulled=!1,R.renderOrder=6,i.add(R),{def:e,geo:P,mat:D,pts:R}}),O=s?14:28,_=new ye(1,1),a=new Se;a.index=_.index,a.setAttribute("position",_.getAttribute("position")),a.setAttribute("uv",_.getAttribute("uv"));const x=new Float32Array(O*3),w=new Float32Array(O*4);for(let e=0;e<O;e++){const S=(u()-.5)*r*.78,v=(u()-.5)*t*.78,W=o(S,v);x[e*3+0]=S,x[e*3+1]=W+1.5+u()*5,x[e*3+2]=v,w[e*4+0]=24+u()*26,w[e*4+1]=7+u()*7,w[e*4+2]=u()*Math.PI*2,w[e*4+3]=.28+u()*.26}a.setAttribute("aInstPos",new ae(x,3)),a.setAttribute("aInstParams",new ae(w,4)),a.instanceCount=O;const G=new ne({uniforms:{uTime:{value:0},uOpacity:{value:0},uCloudNoise:{value:d},uFogColor:{value:new I("#dce6f0")},uWindDir:{value:new re(.93,.36)}},vertexShader:`
        attribute vec3 aInstPos;
        attribute vec4 aInstParams;
        uniform float uTime;
        uniform vec2 uWindDir;
        varying vec2 vUv;
        varying float vDist;
        varying float vPhase;
        void main() {
          vUv = uv;
          vPhase = aInstParams.z;
          vec3 center = aInstPos;
          float sway = sin(uTime * aInstParams.w + aInstParams.z) * 18.0;
          center.x += uWindDir.x * sway;
          center.z += uWindDir.y * sway;
          vec3 camRight = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
          vec3 camUp = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
          vec3 wp = center + camRight * (position.x * aInstParams.x) + camUp * (position.y * aInstParams.y);
          vDist = length(wp - cameraPosition);
          gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform float uOpacity;
        uniform sampler2D uCloudNoise;
        uniform vec3 uFogColor;
        varying vec2 vUv;
        varying float vDist;
        varying float vPhase;
        void main() {
          float rad = smoothstep(0.50, 0.14, length((vUv - 0.5) * vec2(1.0, 1.35)));
          if (rad < 0.01) discard;
          vec2 nUv = vUv * vec2(1.4, 1.0) + vec2(uTime * 0.10 + vPhase, uTime * 0.02);
          float n = texture2D(uCloudNoise, nUv).b;
          float nearFade = smoothstep(5.0, 20.0, vDist);
          float alpha = rad * smoothstep(0.30, 0.80, n) * nearFade * uOpacity * 0.22;
          if (alpha < 0.005) discard;
          gl_FragColor = vec4(uFogColor * 1.02, alpha);
        }
      `,transparent:!0,depthWrite:!1,depthTest:!0}),M=new le(a,G);return M.frustumCulled=!1,M.renderOrder=4,i.add(M),Y={group:i,applyQuality(e){const S=e==="high"?"high":e==="low"?"low":"normal";for(const v of m)v.geo.setDrawRange(0,v.def.counts[S]);a.instanceCount=s?e==="low"?10:14:e==="low"?16:O},getActivePoints(){const e=l==="high"?"high":l==="low"?"low":"normal";let S=0;for(const v of m)S+=v.def.counts[e];return S},update(e,S,v,W=.016){const P=e>.004;if(i.visible=P,!P)return;const D=ee?te.x:.72,R=ee?te.z:.28,z=ee?te.fallScale:1,k=Math.min(1,W*4.5);Z+=(D-Z)*k,ie+=(R-ie)*k,he+=(z-he)*k,be+=Z*W,Te+=ie*W,De+=he*W;const V=Math.hypot(Z,ie);V>.01?G.uniforms.uWindDir.value.set(Z/V,ie/V):G.uniforms.uWindDir.value.set(.93,.36);for(const H of m)H.mat.uniforms.uTime.value=A,H.mat.uniforms.uOpacity.value=e,H.mat.uniforms.uCameraPos.value.copy(S.position),H.mat.uniforms.uWindOffset.value.set(be*H.def.windMul,Te*H.def.windMul),H.mat.uniforms.uFallOffset.value=De,Number.isFinite(v)&&v>1&&(H.mat.uniforms.uViewportHalfH.value=v),H.mat.uniforms.uSnowColor.value.copy(We);G.uniforms.uTime.value=A,G.uniforms.uOpacity.value=e,G.uniforms.uFogColor.value.copy(ce)},dispose(){for(const e of m)e.geo.dispose(),e.mat.dispose();_.dispose(),a.dispose(),G.dispose()}},Y.applyQuality(l),Y}function je(i){const u=st.includes(i)?i:"clear";U=u,u==="foggy"?Ze():u==="clouds_below"?Ye():u==="snowfall"&&Qe()}function $e(i){l=i==="high"?"high":i==="low"?"low":"normal",K&&K.applyQuality(l),Q&&Q.applyQuality(l),Y&&Y.applyQuality(l)}function Ke(i){Number.isFinite(i)&&(T=i,y=(T-He)*Ee,Q&&Q.setCeiling(y))}function qe(i,{camera:u,tod:p,baseFogDensity:L=.00112,viewportHalfH:N,outAtmoMod:m}){const O=Math.min(Math.max(i,0),.1);A+=O;const _=1-Math.exp(-O/pt);for(const X of mt){const q=U===X?1:0;b[X]+=(q-b[X])*_,q===0&&b[X]<.003&&(b[X]=0),q===1&&b[X]>.997&&(b[X]=1)}const a=b.foggy,x=b.clouds_below,w=b.snowfall,G=Math.min(1,a+x+w);if(a>=x&&a>=w&&a>.003?f="foggy":x>=a&&x>=w&&x>.003?f="clouds_below":w>.003?f="snowfall":f="clear",p){$.copy(p.sunDir).normalize(),Me.copy(p.horizonColor),ce.copy(p.fogColor);const X=ue(.25,1.8,p.sunIntensity),q=ue(.15,1.5,p.sunIntensity);fe.copy(p.sunGlowColor).multiplyScalar(.25+.75*q),Ae.setRGB(.95,.97,1),xe.copy(p.snowColor).lerp(Ae,.42*X),ge.copy(p.hemiSkyColor).lerp(p.fogColor,.48).multiplyScalar(.76+.14*X),We.copy(p.snowColor)}const M=u.position.distanceTo(C);j=M;const e=x>.003?ue(y+3.5,y-4.5,u.position.y):0;E=e,K&&K.update(a,M),Q&&Q.update(x,e),Y&&Y.update(w,u,N,O);const S=ut,v=J.lerp(L,ct,e),W=ft;let P=L,D=0,R=1,z=1,k=1,V=1,H=1,se=1;if(G>1e-4&&(P+=(S-L)*a+(v-L)*x+(W-L)*w,D=J.clamp(.86*a+.92*e*x+.8*w,0,1),R=J.clamp(1-.66*a-.72*e*x-.65*w,.22,1),z=1+.18*a+.22*e*x+.18*w,k=1+.16*a+.18*e*x+.14*w,V=J.clamp(1-.76*a-.8*e*x-.75*w,.18,1),H=J.clamp(1-w,0,1),se=J.clamp(1-x*(1-e),0,1)),m){m.active=G>.002,m.totalBlend=G,m.fogDensity=P,m.overcast=D,m.sunScale=R,m.hemiScale=z,m.fillScale=k,m.shadowScale=V,m.clearSnowScale=H,m.clearMistScale=se,m.horizonPreset=f,m.horizonBlend=f==="foggy"?a:f==="clouds_below"?x:f==="snowfall"?w:0,m.horizonValleyBaseY=f==="clouds_below"?y-1.5:null;const X=.5*w,q=a+X;m.fogBlurStrength=J.clamp(q,0,1),q>.001?(m.fogBlurNear=(Ne*a+vt*X)/q,m.fogBlurFar=(Oe*a+dt*X)/q):(m.fogBlurNear=Ne,m.fogBlurFar=Oe)}}function Je(){return{loaded:!0,mode:U,activeSubMode:f,quality:l,weights:{foggy:Number(b.foggy.toFixed(3)),clouds_below:Number(b.clouds_below.toFixed(3)),snowfall:Number(b.snowfall.toFixed(3))},submersion:Number(E.toFixed(3)),ceilingM:T,ceilingTopY:Number(y.toFixed(2)),camDist:Number(j.toFixed(1)),snowPointsActive:Y?Y.getActivePoints():0}}function et(){K&&K.dispose(),Q&&Q.dispose(),Y&&Y.dispose(),d.dispose(),c.dispose(),g.parent&&g.parent.remove(g)}return{group:g,setWeather:je,setWindOverride:Xe,setQuality:$e,setCeilingMeters:Ke,update:qe,getState:Je,dispose:et}}export{ke as CLOUDS_BELOW_CEILING_M,ct as CLOUDS_BELOW_FOG_DENSITY,lt as CLOUDS_BELOW_TOP_Y,Oe as FOGGY_BLUR_FAR_U,Ne as FOGGY_BLUR_NEAR_U,ut as FOGGY_DENSITY,dt as SNOWFALL_BLUR_FAR_U,vt as SNOWFALL_BLUR_NEAR_U,ft as SNOWFALL_FOG_DENSITY,Ee as UNIT_PER_M,st as WEATHER_MODES,He as Z_REF_M,Ct as createWeatherEffects};
