import{G as ce,V as Xe,a as fe,C as O,D as Ae,R as ze,U as Be,b as Pe,L as Ze,c as ge,N as We,d as Fe,M as q,P as me,I as we,e as oe,S as te,f as ie,g as Qe,F as je,h as se,B as xe,i as ee,j as $e,k as Ke}from"./index-B8YOIfMb.js";const qe=["clear","foggy","clouds_below","snowfall"],Ne=630,_e=.1,Ie=1050,Je=(Ie-Ne)*_e,eo=.039,be=6,Te=42,oo=.068,to=.0072,ao=10,ro=110,Oe=80,no=.24,io=["foggy","clouds_below","snowfall"];function le(n,r,o){const t=q.clamp((o-n)/(r-n),0,1);return t*t*(3-2*t)}function he(n){let r=n>>>0;return()=>{r=r+1831565813>>>0;let o=Math.imul(r^r>>>15,1|r);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}function ve(n,r,o){let t=Math.imul(n,374761393)+Math.imul(r,668265263)+Math.imul(o,1442695041);return t=(t^t>>>13)>>>0,t=Math.imul(t,1274126177)>>>0,((t^t>>>16)>>>0)/4294967296}function so(n,r,o,t){const F=n*o,i=r*o,g=Math.floor(F),y=Math.floor(i),v=F-g,u=i-y,z=v*v*(3-2*v),P=u*u*(3-2*u),s=(g%o+o)%o,U=(s+1)%o,c=(y%o+o)%o,T=(c+1)%o,S=ve(s,c,t),M=ve(U,c,t),b=ve(s,T,t),R=ve(U,T,t),Y=S+(M-S)*z,J=b+(R-b)*z;return Y+(J-Y)*P}function pe(n,r,o,t,F){let i=0,g=.5,y=0,v=o;for(let u=0;u<t;u++)i+=so(n,r,v,F+u*97)*g,y+=g,g*=.5,v*=2;return i/y}function de(n,r=.24,o=.76){return q.clamp((n-r)/(o-r),0,1)}function lo(n=256){const r=new Uint8Array(n*n*4);for(let t=0;t<n;t++){const F=t/n,i=t*n*4;for(let g=0;g<n;g++){const y=g/n,v=de(pe(y,F,3,4,101),.25,.75),u=de(pe(y+.19,F+.43,6,4,307),.24,.76),z=de(pe(y+.61,F+.17,12,4,521),.23,.77),P=de(pe(y+.31,F+.57,2,2,919),.28,.72),s=i+g*4;r[s+0]=Math.round(v*255),r[s+1]=Math.round(u*255),r[s+2]=Math.round(z*255),r[s+3]=Math.round(P*255)}}const o=new Ae(r,n,n,ze,Be);return o.wrapS=Pe,o.wrapT=Pe,o.minFilter=Ze,o.magFilter=ge,o.generateMipmaps=!0,o.colorSpace=We,o.flipY=!1,o.needsUpdate=!0,o}function uo(n,r,o,t=128){const F=new Uint8Array(t*t*4);for(let g=0;g<t;g++){const v=(g/(t-1)-.5)*o,u=g*t*4;for(let z=0;z<t;z++){const s=(z/(t-1)-.5)*r,U=n(s,v),c=q.clamp(U/Oe,0,1),T=Math.round(c*65535),S=u+z*4;F[S+0]=T>>>8&255,F[S+1]=T&255,F[S+2]=0,F[S+3]=255}}const i=new Ae(F,t,t,ze,Be);return i.wrapS=Fe,i.wrapT=Fe,i.minFilter=ge,i.magFilter=ge,i.generateMipmaps=!1,i.colorSpace=We,i.flipY=!1,i.needsUpdate=!0,i}function co(n=72,r=38,o=1680){const t=r+1,F=1+r*n,i=new Float32Array(F*3);i[0]=0,i[1]=0,i[2]=0;let g=1;for(let P=1;P<t;P++){const s=P/r,U=o*(.24*s+.76*Math.pow(s,2.35));for(let c=0;c<n;c++){const T=c/n*Math.PI*2,S=Math.cos(T)*U,M=Math.sin(T)*U;i[g*3+0]=S,i[g*3+1]=0,i[g*3+2]=M,g++}}const y=n+(r-1)*n*2,v=F<=65535?new Uint16Array(y*3):new Uint32Array(y*3);let u=0;for(let P=0;P<n;P++){const s=(P+1)%n;v[u++]=0,v[u++]=1+s,v[u++]=1+P}for(let P=1;P<r;P++){const s=1+(P-1)*n,U=1+P*n;for(let c=0;c<n;c++){const T=(c+1)%n,S=s+c,M=s+T,b=U+c,R=U+T;v[u++]=S,v[u++]=M,v[u++]=R,v[u++]=S,v[u++]=R,v[u++]=b}}const z=new xe;return z.setAttribute("position",new ee(i,3)),z.setIndex(new ee(v,1)),z.computeBoundingSphere(),z}function fo(n){const r=n?[{yBase:48,arch:14,radius:370,alpha:.72,seed:0},{yBase:66,arch:18,radius:440,alpha:.56,seed:1}]:[{yBase:52,arch:15,radius:390,alpha:.75,seed:0}],o=20,t=20,F=(o+1)*(t+1),i=o*t*2,g=new Float32Array(r.length*F*3),y=new Float32Array(r.length*F*2),v=new Float32Array(r.length*F*2),u=new Uint16Array(r.length*i*3);let z=0,P=0;for(let U=0;U<r.length;U++){const c=r[U];for(let T=0;T<=t;T++){const S=T/t,M=S*2-1;for(let b=0;b<=o;b++){const R=b/o,Y=R*2-1,J=Math.min(1.5,Y*Y+M*M),ae=c.yBase+(1-Math.min(1,J*.78))*c.arch,X=z+T*(o+1)+b;g[X*3+0]=Y*c.radius,g[X*3+1]=ae,g[X*3+2]=M*c.radius,y[X*2+0]=R,y[X*2+1]=S,v[X*2+0]=c.alpha,v[X*2+1]=c.seed}}for(let T=0;T<t;T++)for(let S=0;S<o;S++){const M=z+T*(o+1)+S,b=M+1,R=M+(o+1),Y=R+1;u[P++]=M,u[P++]=R,u[P++]=b,u[P++]=b,u[P++]=R,u[P++]=Y}z+=F}const s=new xe;return s.setAttribute("position",new ee(g,3)),s.setAttribute("uv",new ee(y,2)),s.setAttribute("aStratum",new ee(v,2)),s.setIndex(new ee(u,1)),s.computeBoundingSphere(),s}const De=`
float samplePackedTerrainY(sampler2D hTex, vec2 worldXZ, vec4 bounds) {
  vec2 uv = clamp(vec2(worldXZ.x / bounds.x + 0.5, worldXZ.y / bounds.y + 0.5), vec2(0.0), vec2(1.0));
  vec2 rg = texture2D(hTex, uv).rg;
  return (rg.r + rg.g * 0.0039215686) * bounds.z;
}
`,Me=`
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
`;function po({scene:n,widthU:r,heightU:o,sampleTerrainY:t,mountPivot:F,isMobile:i=!1,quality:g="normal"}){const y=new ce;y.name="WeatherEffects",n.add(y);const v=lo(256),u=uo(t,r,o,128),z=new Xe(r,o,Oe,0),P=new fe(F.x,32,F.z);let s=g==="high"?"high":g==="low"?"low":"normal",U="clear",c="clear",T=Ie,S=Je,M=0;const b={foggy:0,clouds_below:0,snowfall:0};let R=0,Y=200;const J=new O("#d2e2f2"),ae=new O("#ffffff"),X=new O("#b6cbe0"),ye=new O("#d2e2f2"),Se=new O("#f4f8fc"),ue=new O("#fff4e0"),Z=new fe(.4,.5,.7).normalize(),Ce=new O;let Q=null,V=null,E=null;function Ue(){if(Q)return Q;const m=new ce;m.name="WeatherFoggy",y.add(m);const l=he(42071),p=i?42:88,G=new me(1,1),W=new we;W.index=G.index,W.setAttribute("position",G.getAttribute("position")),W.setAttribute("uv",G.getAttribute("uv"));const d=new Float32Array(p*3),I=new Float32Array(p*4),N=new Float32Array(p*2);let a=0,x=0;for(;a<p&&x<p*6;){x++;const f=(l()-.5)*r*.9,B=(l()-.5)*o*.88,h=t(f,B),A=2.6+l()*9.5,k=h+A,_=28+l()*34,j=12+l()*14;d[a*3+0]=f,d[a*3+1]=k,d[a*3+2]=B,I[a*4+0]=_,I[a*4+1]=j,I[a*4+2]=l()*Math.PI*2,I[a*4+3]=.08+l()*.14,N[a*2+0]=l(),N[a*2+1]=l(),a++}W.setAttribute("aInstPos",new oe(d,3)),W.setAttribute("aInstParams",new oe(I,4)),W.setAttribute("aInstSeed",new oe(N,2)),W.instanceCount=a;const w=new te({uniforms:{uTime:{value:0},uOpacity:{value:0},uCloudNoise:{value:v},uFogColor:{value:new O("#d2e2f2")},uSunGlow:{value:new O("#fff4e0")},uSunDir:{value:Z.clone()}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,depthTest:!0}),L=new ie(W,w);L.frustumCulled=!1,L.renderOrder=4,m.add(L);const D=fo(!i),e=new te({uniforms:{uTime:{value:0},uOpacity:{value:0},uCloudNoise:{value:v},uTerrainHeight:{value:u},uTerrainBounds:{value:z},uFogColor:{value:new O("#d2e2f2")},uSunGlow:{value:new O("#fff4e0")},uSunDir:{value:Z.clone()}},vertexShader:`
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
        ${De}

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
      `,transparent:!0,depthWrite:!1,depthTest:!0,side:Qe}),C=new ie(D,e);return C.frustumCulled=!1,C.renderOrder=5,m.add(C),Q={group:m,applyQuality(f){W.instanceCount=i?f==="low"?30:42:f==="low"?40:f==="high"?p:72,W.instanceCount=Math.min(W.instanceCount,a)},update(f,B){const h=f>.004;if(m.visible=h,!h)return;w.uniforms.uTime.value=M,w.uniforms.uOpacity.value=f,w.uniforms.uFogColor.value.copy(J),w.uniforms.uSunGlow.value.copy(ue),w.uniforms.uSunDir.value.copy(Z);const A=le(115,210,B)*f;C.visible=A>.005,C.visible&&(e.uniforms.uTime.value=M,e.uniforms.uOpacity.value=A,e.uniforms.uFogColor.value.copy(J),e.uniforms.uSunGlow.value.copy(ue),e.uniforms.uSunDir.value.copy(Z))},dispose(){G.dispose(),W.dispose(),w.dispose(),D.dispose(),e.dispose()}},Q.applyQuality(s),Q}function Ge(){if(V)return V;const m=new ce;m.name="WeatherCloudsBelow",y.add(m);const l=co(i?44:72,i?24:38,1680),p=new te({uniforms:{uDrift:{value:new se},uSunStepXZ:{value:new se(.5,.866)},uBaseY:{value:S-3},uOpacity:{value:0},uCloudNoise:{value:v},uTerrainHeight:{value:u},uTerrainBounds:{value:z},uLitColor:{value:new O("#ffffff")},uShadowColor:{value:new O("#8ea7c4")},uHorizonColor:{value:new O("#d2e2f2")},uSunDir:{value:Z.clone()},uSunGlow:{value:new O("#fff4e0")}},vertexShader:`
        uniform vec2 uDrift;
        uniform float uBaseY;
        uniform sampler2D uCloudNoise;
        varying vec3 vWorldPos;
        ${Me}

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
        ${De}
        ${Me}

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
      `,transparent:!0,depthWrite:!1,depthTest:!0,side:je}),G=new ie(l,p);G.frustumCulled=!1,G.renderOrder=1,m.add(G);const W=i?20:40,d=W,I=new me(1,1),N=new we;N.index=I.index,N.setAttribute("position",I.getAttribute("position")),N.setAttribute("uv",I.getAttribute("uv"));const a=new Float32Array(d*3),x=new Float32Array(d*4),w=new oe(a,3),L=new oe(x,4);N.setAttribute("aInstPos",w),N.setAttribute("aInstParams",L);let D=0;function e(h){const A=he(91827);D=0;const k=h-5.2,_=h+2.2;let j=0;for(;D<W&&j<W*45;){j++;const $=(A()-.5)*r*.96,re=(A()-.5)*o*.96,ne=t($,re);ne<k||ne>_||(a[D*3+0]=$,a[D*3+1]=h-1.4+A()*3.4,a[D*3+2]=re,x[D*4+0]=20+A()*28,x[D*4+1]=8+A()*10,x[D*4+2]=A()*Math.PI*2,x[D*4+3]=A(),D++)}w.needsUpdate=!0,L.needsUpdate=!0,N.instanceCount=D}e(S);const C=new te({uniforms:{uTime:{value:0},uOpacity:{value:0},uCloudNoise:{value:v},uLitColor:{value:new O("#ffffff")},uShadowColor:{value:new O("#adc3dc")}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,depthTest:!0}),f=new ie(N,C);f.frustumCulled=!1,f.renderOrder=4,m.add(f);function B(h){const A=i?h==="low"?14:20:h==="low"?24:D;N.instanceCount=Math.min(A,D)}return V={group:m,applyQuality:B,setCeiling(h){p.uniforms.uBaseY.value=h-3,e(h),B(s)},update(h,A){const k=1-le(.18,.78,A),_=h*k,j=_>.004;if(m.visible=j,!j)return;p.uniforms.uDrift.value.set(M*.0062,M*.0031);const $=Math.hypot(Z.x,Z.z);p.uniforms.uSunStepXZ.value.set($>1e-4?Z.x/$:.7071,$>1e-4?Z.z/$:.7071),p.uniforms.uOpacity.value=_,p.uniforms.uLitColor.value.copy(ae),p.uniforms.uShadowColor.value.copy(X),p.uniforms.uHorizonColor.value.copy(ye),p.uniforms.uSunGlow.value.copy(ue),p.uniforms.uSunDir.value.copy(Z),C.uniforms.uTime.value=M,C.uniforms.uOpacity.value=_,C.uniforms.uLitColor.value.copy(ae),C.uniforms.uShadowColor.value.copy(X)},dispose(){l.dispose(),p.dispose(),I.dispose(),N.dispose(),C.dispose()}},B(s),V}function Le(){if(E)return E;const m=new ce;m.name="WeatherSnowfall",y.add(m);const l=he(73319),p=i?[{box:[11,7,11],counts:{low:900,normal:1200,high:1200},worldSize:.24,minPx:2.2,maxPx:13,nearFade:[.55,1.6],fall:[.58,1.02],windMul:1,alpha:.92},{box:[30,17.5,30],counts:{low:3200,normal:4600,high:4600},worldSize:.26,minPx:1.8,maxPx:10,nearFade:[.9,2.25],fall:[.58,1.02],windMul:1,alpha:.86},{box:[70,27.5,70],counts:{low:3200,normal:4600,high:4600},worldSize:.29,minPx:1.5,maxPx:7,nearFade:[1.5,4],fall:[.58,1.02],windMul:1,alpha:.76}]:[{box:[11,7,11],counts:{low:1500,normal:2800,high:3600},worldSize:.21,minPx:2.2,maxPx:16,nearFade:[.55,1.6],fall:[.58,1.02],windMul:1,alpha:.92},{box:[30,17.5,30],counts:{low:5500,normal:12e3,high:16e3},worldSize:.24,minPx:1.8,maxPx:12.5,nearFade:[.9,2.25],fall:[.58,1.02],windMul:1,alpha:.86},{box:[70,27.5,70],counts:{low:6e3,normal:14e3,high:2e4},worldSize:.26,minPx:1.5,maxPx:8.5,nearFade:[1.5,4],fall:[.58,1.02],windMul:1,alpha:.76}],G=Math.min(window.devicePixelRatio||1,i?1.5:2),W=(window.innerHeight||800)*.5*G,d=p.map(e=>{const C=Math.max(e.counts.low,e.counts.normal,e.counts.high),f=new Float32Array(C*3),B=new Float32Array(C*4);for(let _=0;_<C;_++)f[_*3+0]=(l()-.5)*e.box[0],f[_*3+1]=(l()-.5)*e.box[1],f[_*3+2]=(l()-.5)*e.box[2],B[_*4+0]=e.fall[0]+l()*(e.fall[1]-e.fall[0]),B[_*4+1]=.72+l()*.68,B[_*4+2]=l()*Math.PI*2,B[_*4+3]=.7+l()*.3;const h=new xe;h.setAttribute("position",new ee(f,3)),h.setAttribute("aParams",new ee(B,4));const A=new te({uniforms:{uTime:{value:0},uOpacity:{value:0},uCameraPos:{value:new fe},uBoxSize:{value:new fe(e.box[0],e.box[1],e.box[2])},uWind:{value:new se(.72*e.windMul,.28*e.windMul)},uWorldSize:{value:e.worldSize},uViewportHalfH:{value:W},uSizeClamp:{value:new se(e.minPx,e.maxPx)},uNearFade:{value:new se(e.nearFade[0],e.nearFade[1])},uTierAlpha:{value:e.alpha},uPixelRatio:{value:G},uSnowColor:{value:new O("#ffffff")}},vertexShader:`
          attribute vec4 aParams;
          uniform float uTime;
          uniform vec3 uCameraPos;
          uniform vec3 uBoxSize;
          uniform vec2 uWind;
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
            p.x += uWind.x * uTime + flutterX + gustSway;
            p.y -= fallSpeed * uTime;
            p.z += uWind.y * uTime + flutterZ + gustSway * 0.38;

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
        `,transparent:!0,depthWrite:!1,depthTest:!0,blending:$e}),k=new Ke(h,A);return k.frustumCulled=!1,k.renderOrder=6,m.add(k),{def:e,geo:h,mat:A,pts:k}}),I=i?14:28,N=new me(1,1),a=new we;a.index=N.index,a.setAttribute("position",N.getAttribute("position")),a.setAttribute("uv",N.getAttribute("uv"));const x=new Float32Array(I*3),w=new Float32Array(I*4);for(let e=0;e<I;e++){const C=(l()-.5)*r*.78,f=(l()-.5)*o*.78,B=t(C,f);x[e*3+0]=C,x[e*3+1]=B+1.5+l()*5,x[e*3+2]=f,w[e*4+0]=24+l()*26,w[e*4+1]=7+l()*7,w[e*4+2]=l()*Math.PI*2,w[e*4+3]=.28+l()*.26}a.setAttribute("aInstPos",new oe(x,3)),a.setAttribute("aInstParams",new oe(w,4)),a.instanceCount=I;const L=new te({uniforms:{uTime:{value:0},uOpacity:{value:0},uCloudNoise:{value:v},uFogColor:{value:new O("#dce6f0")}},vertexShader:`
        attribute vec3 aInstPos;
        attribute vec4 aInstParams;
        uniform float uTime;
        varying vec2 vUv;
        varying float vDist;
        varying float vPhase;
        void main() {
          vUv = uv;
          vPhase = aInstParams.z;
          vec3 center = aInstPos;
          center.x += sin(uTime * aInstParams.w + aInstParams.z) * 18.0;
          center.z += cos(uTime * aInstParams.w * 0.65 + aInstParams.z) * 12.0;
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
      `,transparent:!0,depthWrite:!1,depthTest:!0}),D=new ie(a,L);return D.frustumCulled=!1,D.renderOrder=4,m.add(D),E={group:m,applyQuality(e){const C=e==="high"?"high":e==="low"?"low":"normal";for(const f of d)f.geo.setDrawRange(0,f.def.counts[C]);a.instanceCount=i?e==="low"?10:14:e==="low"?16:I},getActivePoints(){const e=s==="high"?"high":s==="low"?"low":"normal";let C=0;for(const f of d)C+=f.def.counts[e];return C},update(e,C,f){const B=e>.004;if(m.visible=B,!!B){for(const h of d)h.mat.uniforms.uTime.value=M,h.mat.uniforms.uOpacity.value=e,h.mat.uniforms.uCameraPos.value.copy(C.position),Number.isFinite(f)&&f>1&&(h.mat.uniforms.uViewportHalfH.value=f),h.mat.uniforms.uSnowColor.value.copy(Se);L.uniforms.uTime.value=M,L.uniforms.uOpacity.value=e,L.uniforms.uFogColor.value.copy(J)}},dispose(){for(const e of d)e.geo.dispose(),e.mat.dispose();N.dispose(),a.dispose(),L.dispose()}},E.applyQuality(s),E}function Re(m){const l=qe.includes(m)?m:"clear";U=l,l==="foggy"?Ue():l==="clouds_below"?Ge():l==="snowfall"&&Le()}function He(m){s=m==="high"?"high":m==="low"?"low":"normal",Q&&Q.applyQuality(s),V&&V.applyQuality(s),E&&E.applyQuality(s)}function Ee(m){Number.isFinite(m)&&(T=m,S=(T-Ne)*_e,V&&V.setCeiling(S))}function ke(m,{camera:l,tod:p,baseFogDensity:G=.00112,viewportHalfH:W,outAtmoMod:d}){const I=Math.min(Math.max(m,0),.1);M+=I;const N=1-Math.exp(-I/no);for(const H of io){const K=U===H?1:0;b[H]+=(K-b[H])*N,K===0&&b[H]<.003&&(b[H]=0),K===1&&b[H]>.997&&(b[H]=1)}const a=b.foggy,x=b.clouds_below,w=b.snowfall,L=Math.min(1,a+x+w);if(a>=x&&a>=w&&a>.003?c="foggy":x>=a&&x>=w&&x>.003?c="clouds_below":w>.003?c="snowfall":c="clear",p){Z.copy(p.sunDir).normalize(),ye.copy(p.horizonColor),J.copy(p.fogColor);const H=le(.25,1.8,p.sunIntensity),K=le(.15,1.5,p.sunIntensity);ue.copy(p.sunGlowColor).multiplyScalar(.25+.75*K),Ce.setRGB(.95,.97,1),ae.copy(p.snowColor).lerp(Ce,.42*H),X.copy(p.hemiSkyColor).lerp(p.fogColor,.48).multiplyScalar(.76+.14*H),Se.copy(p.snowColor)}const D=l.position.distanceTo(P);Y=D;const e=x>.003?le(S+3.5,S-4.5,l.position.y):0;R=e,Q&&Q.update(a,D),V&&V.update(x,e),E&&E.update(w,l,W);const C=eo,f=q.lerp(G,oo,e),B=to;let h=G,A=0,k=1,_=1,j=1,$=1,re=1,ne=1;if(L>1e-4&&(h+=(C-G)*a+(f-G)*x+(B-G)*w,A=q.clamp(.86*a+.92*e*x+.8*w,0,1),k=q.clamp(1-.66*a-.72*e*x-.65*w,.22,1),_=1+.18*a+.22*e*x+.18*w,j=1+.16*a+.18*e*x+.14*w,$=q.clamp(1-.76*a-.8*e*x-.75*w,.18,1),re=q.clamp(1-w,0,1),ne=q.clamp(1-x*(1-e),0,1)),d){d.active=L>.002,d.totalBlend=L,d.fogDensity=h,d.overcast=A,d.sunScale=k,d.hemiScale=_,d.fillScale=j,d.shadowScale=$,d.clearSnowScale=re,d.clearMistScale=ne,d.horizonPreset=c,d.horizonBlend=c==="foggy"?a:c==="clouds_below"?x:c==="snowfall"?w:0,d.horizonValleyBaseY=c==="clouds_below"?S-1.5:null;const H=.5*w,K=a+H;d.fogBlurStrength=q.clamp(K,0,1),K>.001?(d.fogBlurNear=(be*a+ao*H)/K,d.fogBlurFar=(Te*a+ro*H)/K):(d.fogBlurNear=be,d.fogBlurFar=Te)}}function Ve(){return{loaded:!0,mode:U,activeSubMode:c,quality:s,weights:{foggy:Number(b.foggy.toFixed(3)),clouds_below:Number(b.clouds_below.toFixed(3)),snowfall:Number(b.snowfall.toFixed(3))},submersion:Number(R.toFixed(3)),ceilingM:T,ceilingTopY:Number(S.toFixed(2)),camDist:Number(Y.toFixed(1)),snowPointsActive:E?E.getActivePoints():0}}function Ye(){Q&&Q.dispose(),V&&V.dispose(),E&&E.dispose(),v.dispose(),u.dispose(),y.parent&&y.parent.remove(y)}return{group:y,setWeather:Re,setQuality:He,setCeilingMeters:Ee,update:ke,getState:Ve,dispose:Ye}}export{Ie as CLOUDS_BELOW_CEILING_M,oo as CLOUDS_BELOW_FOG_DENSITY,Je as CLOUDS_BELOW_TOP_Y,Te as FOGGY_BLUR_FAR_U,be as FOGGY_BLUR_NEAR_U,eo as FOGGY_DENSITY,ro as SNOWFALL_BLUR_FAR_U,ao as SNOWFALL_BLUR_NEAR_U,to as SNOWFALL_FOG_DENSITY,_e as UNIT_PER_M,qe as WEATHER_MODES,Ne as Z_REF_M,po as createWeatherEffects};
