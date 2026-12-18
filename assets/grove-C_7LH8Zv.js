import{t as e}from"./three-webgl-B0_X6Jqe.js";import{Ct as t,E as n,En as r,F as i,Ft as a,Gn as o,H as s,It as c,Jn as l,Ln as u,Mt as d,N as f,Nt as p,Pt as m,Q as h,Qn as g,Rn as _,S as v,V as y,Yn as b,Zn as x,_t as S,at as C,dr as w,f as T,gt as E,hr as D,it as O,kn as k,l as A,m as j,mt as M,qn as ee,ur as N,vt as P,xt as te,y as F,z as I}from"./three-core-BvAUwHjb.js";import{a as L,o as R}from"./index-CoYWSELV.js";var z=Math.PI/3,B=(e,t,n)=>new w(e*Math.sin(n),t,e*Math.cos(n));function V(e,t=24){return new h(e.map(([e,t])=>new N(e,t)),t)}function H(){let e=[],n=0x99612e,r=0xf4be63;function i(t,n){let r=new j(n),i=new Float32Array(t.getAttribute(`position`).count*3);for(let e=0;e<i.length;e+=3)r.toArray(i,e);t.setAttribute(`color`,new f(i,3)),t.deleteAttribute(`uv`),e.push(t)}function a(e,t,n){i(new g(new T(e),6,t,5),n)}function s(e,t,n){i(new o(1,6,4).scale(t,n,t).translate(e.x,e.y,e.z),r)}function c(e,t,n){i(new x(e,n,5,24).rotateX(Math.PI/2).translate(0,t,0),r)}i(V([[0,.22],[.35,.22],[.38,.246],[.463,.287],[.47,.31],[.39,.318],[.326,.374],[.26,.46],[.185,.51],[.092,.54],[0,.54]]),6443575),c(.45,.295,.02),c(.39,.253,.013),c(.36,.337,.014),i(V([[0,.51],[.14,.535],[.09,.565],[.07,.603],[.123,.617],[.11,.65],[.06,.659],[.04,.701],[0,.71]],16),n),c(.11,.63,.012),i(V([[0,-.75],[.058,-.695],[.04,-.657],[.089,-.641],[.057,-.59],[.099,-.566],[.191,-.521],[.236,-.462],[.258,-.434],[.339,-.407],[.32,-.374],[.275,-.363],[.26,-.326],[.1,-.326],[.066,-.296],[.04,-.294],[.021,-.274],[0,-.274]]),n),c(.323,-.394,.017),c(.27,-.345,.014),c(.246,-.453,.011),c(.067,-.64,.012);for(let e=0;e<12;e++){let t=e*z/2;if(a([B(.365,.339,t),B(.33,.4,t),B(.242,.485,t),B(.097,.545,t)],.012,e%2?r:n),a([B(.251,-.452,t),B(.202,-.523,t),B(.079,-.569,t)],.011,r),e%2!=0){s(B(.429,.33,t),.026,.058),a([B(.262,-.344,t),B(.286,-.216,t),B(.339,.117,t),B(.371,.239,t)],.023,n),s(B(.288,-.264,t),.033,.046),s(B(.36,.15,t),.035,.058);for(let e of[-1,1]){let i=t+e*z/2;a([B(.342,.071,t),B(.319,.153,t+e*.15),B(.315,.197,t+e*.38),B(.323,.22,i)],.015,n),a([B(.356,.189,t),B(.321,.12,t+e*.17),B(.319,.156,t+e*.29),B(.34,.226,t+e*.21)],.011,r),a([B(.264,-.33,t),B(.252,-.288,t+e*.26),B(.242,-.224,i)],.012,r)}s(B(.24,-.226,t+z/2),.018,.04)}}for(let e=0;e<12;e++){let t=new x(.069,.013,6,14).scale(1,1.43,1);t.rotateY((e%2?.5:-.5)*Math.PI/2).translate(0,.762+e*.148,0),i(t,e%2?n:0xbd8b4c)}let l=L(e);for(let t of e)t.dispose();let u=new S(l,new t({vertexColors:!0,metalness:.42,roughness:.34}));return u.userData.lantern=!0,u}function U(){let e=new F(.355,.255,.566,48,10,!0,-z/2),t=e.getAttribute(`position`),n=[];for(let e=0;e<t.count;e++){let r=(e%49%8/8-.5)*z,i=Math.cos(z/2)/Math.cos(r),a=t.getY(e);t.setXYZ(e,i*t.getX(e),a-.052,i*t.getZ(e));let o=Math.min(1,(r*1.7)**2+((a+.055)*3)**2);n.push(1-.4*o,.65-.45*o,.27-.235*o,.27+.63*o)}e.setAttribute(`color`,new f(n,4));let r=new S(e,new P({vertexColors:!0,transparent:!0,depthWrite:!1}));return r.userData.lantern=!0,r}function W(){let e=new Uint8Array(36864);for(let t=0;t<9216;t++){let n=(t%96+.5)/96-.5,r=(Math.floor(t/96)+.5)/96-.5,i=Math.hypot(n,r)*2;e.set([255,255,255,Math.round(255*Math.max(0,1-i)**3)],4*t)}let t=new v(e,96,96);t.magFilter=t.minFilter=O,t.needsUpdate=!0;let n=new ee(new l({map:t,color:0xff9a2e,blending:2,depthWrite:!1,fog:!1}));return n.position.y=-.1,n.scale.setScalar(2.55),n.renderOrder=2,n.raycast=()=>{},n}function ne(){let e=new I,t=new I,n=new I;t.position.y=2.5,n.position.y=-2.5,e.add(t),t.add(n);let r=U(),i=W(),o=new a(0xffad43,2.2,3.8);o.position.y=-.09;let s=new S(V([[0,0],[.041,.015],[.072,.092],[.054,.171],[.029,.205],[0,.322]],10),new P({color:0xfff9c0,fog:!1}));s.position.y=-.284,s.userData.lantern=!0,n.add(H(),r,s,i,o);function c(e,n,a){t.rotation.z=a;let c=Math.sin(e*4.7)*.07+Math.sin(e*11.2)*.04;s.visible=i.visible=n,s.scale.y=1+c,s.rotation.z=.12*Math.sin(e*3.6)+c,i.material.opacity=.89+c,r.material.color.setHex(n?0xffd573:3563107),o.intensity=n?2.2*(1+c):0}return c(0,!0,0),{root:e,update:c}}function re(e,t){let n=new I,r={value:-10},i={value:new w},a={value:1},o={value:1},s=[],l=[];function u(e,n,r,i,a,o,c,u=!1){for(let d=0;d<e;d++)s.push(n+(t()-.5)*a,r+t()*o,i+(t()-.5)*c),l.push(t()*6.28,.53+t()*.49,+!!u)}u(16,-4.5,.5,2.15,2.74,1.42,1.49,!0),u(30,-4.9,.64,2.3,3.88,3.6,2.6),u(44,6.4,.39,.25,4.7,3.88,2.6),u(35,0,.37,2.7,10.5,1.46,4),u(155,0,.6,-5,24,6,13);let d=new A;d.setAttribute(`position`,new f(s,3)),d.setAttribute(`cycle`,new f(l,3));let p=new c(d,new _({uniforms:{clock:e,gust:r,origin:i,warmth:a,ratio:o},transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      uniform float clock, gust, warmth, ratio;
      uniform vec3 origin;
      attribute vec3 cycle;
      varying float strength;
      varying vec3 hue;
      void main() {
        float phase = clock * cycle.y + cycle.x;
        float flutter = sin(phase*2.3+position.x);
        float orbit = phase + .74 * flutter;
        vec3 arc = vec3(cos(orbit)*.55, .34*sin(phase*1.29) + .086*flutter, sin(orbit)*.47);
        vec3 roost = vec3(-5.24, 2.29, 1.9)+vec3(.85*cos(phase),.76*sin(orbit*1.41),.66*sin(phase));
        vec3 p = mix(position + arc, roost + arc*.56, cycle.z*warmth);
        p.y = max(.09,p.y);
        float age = max(0., clock - gust);
        float push = (1.-smoothstep(.35,3.,age)) * (1.-exp(-6.*age));
        vec3 delta = p-origin;
        float startle = push * exp(-.49*length(delta));
        p += normalize(delta+.001)*startle*2.7;
        p.y += startle;
        float beat = .5+.5*sin(phase*3.16+cycle.x);
        float flicker = .8+.2*sin(phase*9.9);
        strength = (.035+pow(beat,2.2)*flicker) * min(1.,cycle.y+.24) + .25*startle;
        hue = mix(vec3(1.,.62,.033), vec3(.63,.98,.087), .5+.5*cos(cycle.x*5.));
        vec4 eye = modelViewMatrix*vec4(p,1.);
        gl_Position = projectionMatrix*eye;
        gl_PointSize = clamp((148.+242.*strength)*ratio/max(3.,-eye.z), 5., 65.*ratio);
      }`,fragmentShader:`
      varying vec3 hue;
      varying float strength;
      void main() {
        float r = length(gl_PointCoord-.5);
        float core = 1.-smoothstep(.017,.066,r);
        float halo = .61*exp(-12.*r) + .095*(1.-smoothstep(.12,.5,r));
        vec3 tint = mix(hue, vec3(1.,1.,.77),core);
        gl_FragColor = vec4(tint, (1.6*core+halo)*strength);
        #include <colorspace_fragment>
      }`}));p.renderOrder=4,p.name=`Fireflies`,n.add(p);let h=new _({uniforms:{clock:e},side:2,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      varying vec2 st;
      void main() {
        st=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform float clock;
      varying vec2 st;
      void main() {
        float x = (st.x-.5)*(1.+st.y*.85)+.013*sin(clock*.34);
        float ray = exp(-53.*x*x)+.69*exp(-360.*pow(abs(x-.19),2.))+.5*exp(-995.*pow(abs(x+.22),2.));
        float fade = smoothstep(.0,.39,st.y)*(1.-smoothstep(.66,1.,st.y));
        gl_FragColor=vec4(1.,.91,.57,.116*fade*ray);
        #include <colorspace_fragment>
      }`}),g=new m(1,1);for(let[e,t,r,i,a]of[[-4,4,-1.1,4,10],[4.6,4.7,-4,5.2,12],[1,5,-9,8,14],[7.9,4,-1.2,3.8,8]]){let o=new S(g,h);o.position.set(e,t,r),o.rotation.z=-.53,o.scale.set(i,a,1),o.renderOrder=3,n.add(o)}return{root:n,update(t,n,r){let i=Math.min(1,(e.value-n)/2.4),s=i*i*(3-2*i);a.value=t?s:1-s,o.value=r},stir(t){i.value.copy(t),r.value=e.value}}}var ie=new w(7.38,3.58,-2.28),ae=new w(7.05,0,-1.24);function oe(e,t,n){let r=new I,i=new D(512,320),a=new d,o=new E,s=Array.from({length:6},()=>new w(0,0,-20)),l=0,u={clock:t,grain:{value:e},reflection:{value:i.texture},lightView:{value:o},splash:{value:s},fall:{value:ae}},p=new S(new m(90,70,100,90).rotateX(-Math.PI/2),new _({uniforms:u,vertexShader:`
        varying vec3 p;
        uniform float clock;
        void main(){
          p = (modelMatrix * vec4(position,1.)).xyz;
          p.y += .014 * sin(3. * p.x + p.z * 3.5 - 2.9 * clock)
               + .009 * cos(p.z * 5. - p.x * .6 - 4. * clock);
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
        }`,fragmentShader:`
        varying vec3 p;
        uniform mat4 lightView;
        uniform vec3 splash[6], fall;
        uniform sampler2D reflection, grain;
        uniform float clock;
        void main(){
          vec2 flow = vec2(p.x, p.z - clock * .84);
          flow.x += sin(.9 * flow.y + p.x * 1.45) * .13;
          vec3 a = texture2D(grain, flow * vec2(.077,.115)).rgb;
          vec3 b = texture2D(grain, vec2(p.x * .104 + .023 * clock, (p.z - clock * .46)*.32) + .045*a.rg).rgb;
          vec2 normal = (a.rg + b.gr - 1.) * vec2(.065,.13);
          float rings = 0.;
          for(int i=0;i<6;i++){
            float age = clock - splash[i].z;
            if (age >= 0. && age < 2.2) {
              vec2 delta = p.xz - splash[i].xy - vec2(0., age * .23);
              float r = length(delta);
              float phase = r - age * 1.34;
              float amp = (1.-smoothstep(.0, 2.2, age)) * exp(-abs(phase) * 5.);
              normal += delta / max(r,.001) * amp * .16 * cos(phase * 22.);
              rings += amp * smoothstep(.45,1., sin(phase * 22.));
            }
          }
          float d = length((p.xz-fall.xz) * vec2(.62,1.14));
          float wash = 1. - smoothstep(.12, 1.3, d + .72 * (a.r-.5));
          normal += wash * (b.gb - .5) * .23;
          vec4 mirrored = lightView * vec4(p,1.);
          vec2 uv = mirrored.xy / mirrored.w * .5 + .5;
          vec3 reflected = texture2D(reflection, clamp(uv + normal,vec2(.001),vec2(.999))).rgb;
          float facing = normalize(cameraPosition-p).y;
          float veil = smoothstep(.0,.7,facing);
          vec3 base = mix(vec3(.018,.215,.212), vec3(.004,.058,.067), veil);
          vec3 water = mix(base,reflected,.68 - .39 * veil);
          water += vec3(.006,.065,.074) * (a.g + b.g);
          float light = smoothstep(.69,.83,.5*(a.g+b.r));
          float current = smoothstep(.70,.80,b.g + .15*(a.r-.5));
          float foam = wash * (.42 + .6 * smoothstep(.33,.58,b.b));
          foam += .32 * smoothstep(.80,1.,cos(d*15. + a.r*4. - clock*5.)) * (1.-smoothstep(0.,2.4,d));
          water += vec3(.68,1.,.91) * (foam + .15*current + .65*rings + .29*light);
          water += vec3(1.,.94,.63) * smoothstep(.77,.84,.55*a.r+.45*b.g);
          water = mix(water, vec3(.32,.55,.47), smoothstep(16.,37.,distance(cameraPosition,p)));
          gl_FragColor=vec4(water,1.);
          #include <colorspace_fragment>
        }`}));p.position.z=-14,r.add(p);let h=new m(1,1,64,36),g=h.getAttribute(`position`);for(let e=0;e<g.count;e++){let t=g.getX(e)*2,n=.5-g.getY(e),r=Math.max(0,(n-.14)/.86),i=n<.14?(n-.14)*6:r*1.13;g.setXYZ(e,t*(1.14-r*.12)-r*.33,-.02-r*r*3.8,i+t*.19+.043*Math.sin(18*t)+.03*Math.sin(7*t))}let v=new S(h,new _({uniforms:u,side:2,transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 st;
      uniform float clock;
      void main(){
        st=vec2(uv.x, 1.-uv.y);
        vec3 v=position;
        v.z += .045*sin(uv.x*35.+clock*1.7+4.*st.y)*st.y;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
      }`,fragmentShader:`
      uniform sampler2D grain;
      varying vec2 st;
      uniform float clock;
      void main(){
        float t = st.y - clock*.86;
        float x = st.x + .006 * sin(st.y*11. + clock*2.) * st.y;
        vec3 a = texture2D(grain, vec2(x*.48, t*.065)).rgb;
        vec3 b = texture2D(grain, vec2(x*.92, t*.14 - clock*.01)).rgb;
        float broken = smoothstep(.18,.78,a.r*.62+b.g*.38);
        float streak = smoothstep(.43,.68, .55*a.g + .45*b.g);
        float mist = smoothstep(.72,1., st.y + (b.g-.5)*.35);
        float edge = smoothstep(.0,.10,min(x,1.-x) + (a.r-.5)*.11);
        float lip = 1.-smoothstep(.0,.15,abs(st.y-.15));
        vec3 deep = mix(vec3(.005,.105,.134),vec3(.065,.48,.49),broken);
        vec3 col = mix(deep,vec3(.79,1.,.95),clamp(.77*streak+.72*mist+.29*lip+.13*broken,0.,1.));
        gl_FragColor=vec4(col,edge*clamp(.68+.63*broken+.36*streak+mist+.3*lip,0.,1.));
        #include <colorspace_fragment>
      }`}));v.position.copy(ie),v.renderOrder=2,r.add(v);let y=new A,b=new Float32Array(780);for(let e=0;e<b.length;e++)b[e]=n();y.setAttribute(`position`,new f(b,3));let x=new c(y,new _({uniforms:{clock:t,tint:{value:new j(0xc0fffa)}},transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      uniform float clock;
      varying float fade;
      void main(){
        float t = fract(position.z + clock * (1.2 + position.x));
        vec3 p=vec3((position.x-.5)*(1.98+.77*t),.035+t*(1.-t)*(1.35+1.6*position.y),.04+t*position.y*1.42);
        vec4 eye=modelViewMatrix*vec4(p,1.);
        fade = (1.-t)*.8;
        gl_PointSize=(position.y>.83?230.:35.)/max(1.,-eye.z);
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:`
      uniform vec3 tint;
      varying float fade;
      void main(){
        float f=1.-smoothstep(.05,.5,length(gl_PointCoord-.5));
        gl_FragColor=vec4(tint,f*fade*.66);
        #include <colorspace_fragment>
      }`}));x.position.copy(ae),x.frustumCulled=!1,x.renderOrder=3,r.add(x);let C=new w;return{water:r,surface:p,falls:v,ripple(e){s[l].set(e.x,e.z,t.value),l=(l+1)%s.length},reflect(e,t,n){n.getWorldDirection(C).add(n.position),a.position.copy(n.position),a.position.y*=-1,C.y*=-1,a.lookAt(C),a.projectionMatrix.copy(n.projectionMatrix),a.updateMatrixWorld(),o.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),p.visible=!1,e.setRenderTarget(i),e.render(t,a),e.setRenderTarget(null),p.visible=!0},dispose(){i.dispose()}}}var G=2*Math.PI,K=new w(0,1,0),q=(e,t,n)=>new w(e,t,n),J=e=>new j(e);function se(){let e=81897;return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0,e/4294967296)}function ce(e){let t=new Uint8Array(262144);for(let n=0;n<3;n++){let r=new Float32Array(65536);for(let t=8;t<=256;t*=2){let i=Float32Array.from({length:t*t},()=>e()-.5),a=(8/t)**(n===0?.85:n===1?.5:.16),o=e=>e*e*(3-2*e);for(let e=0;e<256;e++){let n=e*t/256,s=Math.floor(n),c=o(n-s);for(let n=0;n<256;n++){let l=n*t/256,u=Math.floor(l),d=o(l-u),f=(u+1)%t,p=(s+1)%t*t,m=i[s*t+u]*(1-d)+i[s*t+f]*d,h=i[p+u]*(1-d)+i[p+f]*d;r[e*256+n]=r[e*256+n]+(m*(1-c)+h*c)*a}}}r.forEach((e,r)=>{t[r*4+n]=Math.max(0,Math.min(255,128+e*[149,122,92][n]))})}let n=new v(t,256,256);return n.wrapS=n.wrapT=k,n.minFilter=C,n.magFilter=O,n.generateMipmaps=!0,n.needsUpdate=!0,n}var Y=class{xyz=[];rgb=[];uv=[];indices=[];vertex(e,t,n=0,r=0){let i=this.xyz.length/3;return this.xyz.push(e.x,e.y,e.z),this.rgb.push(t.r,t.g,t.b),this.uv.push(n,r),i}mesh(e,t,n){let r=new A;r.setAttribute(`position`,new f(this.xyz,3)),r.setAttribute(`color`,new f(this.rgb,3)),r.setAttribute(`uv`,new f(this.uv,2)),r.setIndex(this.indices),r.computeVertexNormals();let i=new te({vertexColors:!0,side:2});return i.customProgramCacheKey=()=>`grove-`+e,i.onBeforeCompile=r=>{r.uniforms.grain={value:t},r.uniforms.clock=n,r.vertexShader=`varying vec3 treeP; varying vec2 detail; uniform float clock;
`+r.vertexShader.replace(`#include <begin_vertex>`,`
          #include <begin_vertex>
          treeP = position;
          detail = uv;
          ${e===`leaf`?`
            float gust = sin(1.16*clock+position.z*1.84+position.x*.75) + .46*cos(position.y*1.88+clock*2.2);
            transformed.xz += vec2(.044,.023)*gust*uv.y;
            transformed.y += .018*uv.y*sin(3.*clock+position.x*3.);`:``}
        `);let i={stone:`
          vec3 fleck = texture2D(grain,treeP.xz*.21+treeP.y*vec2(.076,.23)).rgb;
          float moss = smoothstep(.48,.67, detail.y*.72 + fleck.r*.48 - .25 + fleck.b*.16);
          moss *= smoothstep(.02,.33,treeP.y);
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.029,.102,.026),vec3(.23,.34,.046),fleck.g),moss);
          diffuseColor.rgb *= (.52+.77*fleck.b+.25*fleck.r) * (.46+.54*smoothstep(0.,.32,treeP.y));
        `,wood:`
          vec3 curl=texture2D(grain,vec2(detail.x*.215, detail.y*.16)).rgb;
          vec3 ridge=texture2D(grain,vec2(detail.x*.88+.102*curl.r,detail.y*.158)).rgb;
          float crease=smoothstep(.26,.42,ridge.r);
          float line = sin(57.*detail.x + 12.*curl.r + ridge.g*2.);
          diffuseColor.rgb *= (.14+.48*ridge.b+.45*curl.g+.53*crease) * (.66+.55*smoothstep(-.98,.18,line));
          diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.07,.153,.036)*(.2+ridge.b),.78*smoothstep(.59,.8,curl.g+.13*ridge.b));
        `,leaf:`
          float vein=smoothstep(.96,.99,detail.x);
          diffuseColor.rgb *= .60+.44*detail.x+.24*detail.y+.21*vein;
        `,petal:``}[e];r.fragmentShader=`varying vec3 treeP; varying vec2 detail; uniform sampler2D grain;
`+r.fragmentShader.replace(`#include <color_fragment>`,`
          #include <color_fragment>
          ${i}
          vec2 shaft = treeP.xz*.048 + treeP.y*vec2(-.037,.012);
          float dappling = smoothstep(.26,.77,texture2D(grain,shaft).r);
          diffuseColor.rgb *= mix(vec3(.45,.69,.77),vec3(1.32,1.21,.90),dappling);
        `).replace(`#include <opaque_fragment>`,`
          ${e===`leaf`?`outgoingLight += diffuseColor.rgb * vec3(.38,.42,.21);`:``}
          ${e===`petal`?`outgoingLight += diffuseColor.rgb * .68;`:``}
          #include <opaque_fragment>
        `)},new S(r,i)}};function le(e,t,n){let r=new I,i=new Y,a=new Y,o=new Y,c=new Y,l=e=>J(e[Math.floor(n()*e.length)]),u=[3367744,4685366,6525755,9547321,3039539,5408822],d=[930859,1327916,2119228,2843186,2641197],f=new s(1,1),p=new R(1,1,1,1,.065);function m(e,t,n=0,r=!1){let i=r?p:f,o=i.getAttribute(`position`),s=i.getAttribute(`normal`),c=l(r?[7894373,9667426,8944735,9735283]:[4082242,4675922,5068102,5792598]),u=new w;for(let i=0;i<o.count;i++){if(u.fromBufferAttribute(o,i),!r){let t=Math.sin(u.x*7+e.z)*Math.cos(u.z*5+e.x);u.multiplyScalar(1+.12*t),u.y=Math.min(u.y,.77+.11*u.z+.07*t)}u.multiply(t).applyAxisAngle(K,n).add(e);let l=s.getY(i),d=a.vertex(u,c.clone().multiplyScalar(.74+.33*l),0,l);i%3==2&&a.indices.push(d-2,d-1,d)}}function h(e,t,n=8,r=3,a=!1){let o=new T(e.map(([e,t,n])=>q(e,t,n))),s=(e.length-1)*r,c=q(.2,0,1),l=0,u=o.getPoint(0);for(let d=0;d<=s;d++){let f=d/s,p=o.getPoint(f),m=o.getTangent(f),h=new w().crossVectors(c,m).normalize();c.crossVectors(m,h).normalize();let g=Math.min(e.length-2,Math.floor(d/r)),_=e[g][3]+(e[g+1][3]-e[g][3])*(d/r-g);l+=u.distanceTo(p),u.copy(p);for(let r=0;r<=n;r++){let o=r*G/n,s=Math.sin(5*o+2*f)+.56*Math.sin(8*o+6*f),u=h.clone().multiplyScalar(Math.cos(o)).addScaledVector(c,Math.sin(o)),m=p.clone().addScaledVector(u,_*(1+.089*s)),g=J(t).multiplyScalar(.78+.23*s);u.y>.37&&g.lerp(J(5402922),Math.min(1,u.y));let v=a?Math.atan2(m.x+6.72,m.z-1.17)*.86:e[0][3]*o,y=i.vertex(m,g,v,a?m.y:l);if(d&&r){let e=y-n-1;i.indices.push(e-1,e,y,e-1,y,y-1)}}}}function g(e,t,n,r,i=.13,a=o){let s=q(t.z,.23*t.length(),-t.x).normalize().multiplyScalar(n),c=e.clone().addScaledVector(t,.47);c.y+=t.length()*i;let l=a.vertex(e,r.clone().multiplyScalar(.6),0,0);a.vertex(c.clone().sub(s),r,0,.5),a.vertex(c.clone().addScaledVector(K,n*.46),r,1,.55),a.vertex(c.add(s),r,0,.5),a.vertex(e.clone().add(t),r.clone().multiplyScalar(1.17),.65,1),a.indices.push(l,l+1,l+2,l+1,l+4,l+2,l+2,l+4,l+3,l+3,l,l+2)}function _(e,t,r=u,i=32){for(let a=0;a<i;a++){let i=n()*G,a=(.5+.5*n())*t;g(e,q(Math.sin(i),n()*1.45-.44,Math.cos(i)).normalize().multiplyScalar(a),a*(.1+.135*n()),l(r),.19)}}function v(e,t){for(let r=0;r<9;r++){let i=r*G/9+n()*.37,a=q(Math.cos(i),0,Math.sin(i)),o=q(-a.z,0,a.x),s=t*(.46+n()*.6),c=l(u),d=.27+n()*.68,f=t=>e.clone().addScaledVector(a,s*t).addScaledVector(K,s*(d*t+1.76*t*(1-t)));for(let e=0;e<10;e++){let t=e/10,n=f(t);if(g(n,f(t+.125).sub(n),.009*s,c,0),e<2)continue;let r=s*Math.sin(Math.PI*t)*.13;for(let e of[-1,1]){let i=o.clone().multiplyScalar(r*e).addScaledVector(a,s*.138);i.y=s*.23*(.74-t),g(n,i,s*(.04-.021*t),c,.11)}}}}function y(e,t){let n=l([0xfff4cf,0xffdac9,0xfff9e8,0xb4cbff]),r=e.clone().add(q(.11*t,.72*t,.04*t));g(e,r.clone().sub(e),t*.033,J(7574345),0);for(let e=0;e<6;e++){let i=e*G/6;g(r,q(Math.cos(i),.32+Math.sin(i)*.45,Math.sin(i)).multiplyScalar(t*.32),t*.097,n,-.1,c)}g(r,q(.01,.1,.03).multiplyScalar(t),t*.084,J(0xffbb39),.28,c)}function b(e,t,r,i,a=.18){let o=n=>q(e+.1*Math.sin(6*n+e),t-i*n,r+.08*Math.cos(n*7)),s=[];for(let e=0;e<=6;e++){let t=o(e/6);s.push([t.x,t.y,t.z,.025*(1.25-e/8)])}h(s,4810031,4,1);for(let e=0;e<i*12;e++){let t=e/(i*12),r=a*(1.18-.48*t)*(.7+.54*n());g(o(t),q(e%2?r:-r,-r*.92,r*(n()-.3)),r*.48,l(u),.09)}}for(let e of[-1,1])for(let t=0;t<52;t++){let r=6.5-.69*t,i=e*(5.94+(e>0&&r>-5?Math.max(0,3.95-.54*Math.abs(r)):0)+Math.sin(r*.76+e)*.9+Math.cos(r*.36)*.57-Math.max(0,r)*.44+n()*.76),a=.26+n()*.86;if(m(q(i,-.14,r),q(1.46,a,1.26),n()*3),m(q(i+e*3.4,-.28,r),q(3.9,a*(r>0?.94:2.2),2.11),n()*.35),!(e>0&&r<2.3&&r>-4.6)){for(let t=0;t<3;t++){let o=q(i-(.26+n()*.57)*e,a*.65-.2,r+n()*.68);if(_(o,.51+n()*.47,t===0?u:d,24),t===0&&r>-7&&v(o,.59+n()*.65),t!==1&&r>-7)for(let e=0;e<5;e++)y(o.clone().add(q(n()*.5,.19+n()*.22,n()*.5)),.21+n()*.2)}if(r>-12){let t=.18+.5*n();m(q(i-1.4*e,-.1,r+n()),q(t*1.5,t*.73,t),n())}}}function x(e,t,r,i,a,o=!1){let s=(n()-.5)*a*.28,c=l([4601898,5456690,5521974,3880496]).getHex();h([[e,t,r,i*1.54],[e-i*.18,t+a*.16,r-.22,i],[e+s*.55,t+a*.59,r+.44,i*.76],[e+s,t+a,r-.15,i*.28]],c,o?16:7,o?5:2);for(let l=0;l<4;l++){let f=G*l/4+i*7,p=e+s*.67+Math.sin(f)*i*4.5,m=r+Math.cos(f)*i*4.5,g=t+a*(.56+n()*.34);h([[e+s*.43,g-a*.26,r,i*.62],[p*.5+e*.5,g-.42,m*.5+r*.5,i*.34],[p,g,m,.018]],c,6,2),_(q(p,g,m),i*2.15+.41,l%2?u:d,o?64:24)}}for(let e=0;e<100;e++){let e=-5-n()*37,t=(n()-.5)*65;Math.abs(t)<6.2&&e>-22||x(t,-1,e,.32+n()*.89,10+n()*11)}for(let e of[-1,1]){for(let t=0;t<10;t++)x(e*(9.9+n()*7.2),-.46,5-t*1.82,.61+n()*.93,12+n()*7,!0);for(let t=0;t<95;t++){let r=-6-n()*25,i=q(e*(4+n()*12),1.4+n()*5.1,r),a=.84+n()*2.25;h([[i.x+e*2.3,-.2,r,.26],[i.x+e*1.5,i.y*.67,r-.3,.18],[i.x,i.y,r,.044]],4209702,4,1),_(i,a*.74,t%3?d:u,19)}}h([[-6.62,-.44,1.6,1.59],[-6.65,1.7,1.2,1.19],[-6.99,3.47,.98,1.02],[-6.28,5.82,1.05,.73],[-7.12,8.7,.8,.58],[-5.5,12,1,.22]],6308906,48,8,!0);for(let e=0;e<10;e++){let t=G*e/10,n=-6.55+Math.cos(t)*2.5,r=1.5+Math.sin(t)*2.4,i=Math.cos(t),a=Math.sin(t);h([[-6.84+i*.32,2.51+.34*Math.sin(e*4),1.12+a*.32,.065],[-6.77+i*.77,1.49+.24*Math.cos(e*3),1.24+a*.76,.28],[-6.69+i*1.45,.74+.12*Math.sin(e),1.41+a*1.43,.39],[n,.2,r,.21],[n+i*.67,-.41,r+.38,.06]],6308906,14,5,!0)}h([[-6.93,3.51,1,.29],[-6.68,4.11,1.28,.69],[-5.95,4.65,1.66,.51],[-4.72,4.87,1.87,.38],[-2.65,5.36,1.16,.24],[-.85,6.18,1.52,.11],[1.77,6.14,1.31,.02]],6438948,16,5),h([[-6.85,4.08,1.07,.19],[-5.78,4.93,1.45,.29],[-4.1,5.28,1.64,.12],[-3.01,6.78,1.26,.014]],5258019);for(let e=0;e<19;e++){let t=-6.61+n()*5.9,r=4.95+.31*(t+5),i=1.5+n()*.62;_(q(t,r+.45,i),.67+n()*.62,e%3?d:u,46),Math.abs(t+5.24)>.66&&b(t,r,i,.56+n()*1.72)}for(let e=0;e<10;e++){let t=q(-6.81+n()*1.14,.23+n()*.72,2.8+n()*.59);_(t,.85,d),e%2==0&&v(t,1.24)}for(let e=0;e<38;e++){let t=(n()-.5)*22,r=-n()*7;_(q(t,7+n()*2.44,r),1.25+n()*2.3,e%2?u:d,49)}let{x:S,y:C,z:E}=ie;function D(e,t,n,r,i,a){m(q(S+e,C+t,E+n+e*.19),q(r,i,a),-.19,!0)}for(let e of[-1,1]){for(let t=0;t<10;t++){let r=q(S+e*(2.37+n()*1.07),t*.28,E-.45+n()*.86);m(r,q(1.08,.86,1.23),n()*3),(t%2||t===0)&&_(r.clone().add(q(-e*.68,.25,.91)),.64,u,45)}for(let t=0;t<9;t++)D(e*1.6,-3.42+.67*t,-.45,1.02,.68,1.48);for(let t of[.1,1.95])D(e*1.6,t,-.4,1.27,.26,1.69);for(let t=0;t<6;t++){let t=e*(1.48+n()*.95);b(S+t,C+2.25-n()*2.3,E+.72+t*.19,.79+n()*2.04)}}for(let e=0;e<6;e++)D(0,-3.4+.62*e,-.75,2.6,.65,1.06);D(0,-.17,-.49,2.66,.27,1.2);let O=new I,k=new Y;for(let e=0;e<15;e++){let t=Math.PI*(e+.5)/15,r=l([9995357,8818798,8091489]),i=p.getAttribute(`position`);for(let n=0;n<i.count;n++){let a=q(i.getX(n)*.359,i.getY(n)*(e===7?1.04:.79),i.getZ(n)*1.09);a.x*=1+a.y*.49,a.y+=1.68,a.applyAxisAngle(q(0,0,1),t-Math.PI/2);let o=k.vertex(a,r,0,Math.sin(t));n%3==2&&k.indices.push(o-2,o-1,o)}let a=1.92*Math.cos(t),o=2.04+1.92*Math.sin(t);_(q(S+a,C+o,E+a*.19-.21),.47+n()*.31,u,24),e%2==0&&b(S+a,C+o,E+a*.19+.16,.66+n()*.98,.127)}O.add(k.mesh(`stone`,e,t)),O.position.set(S,C+2.01,E-.41),O.rotation.y=-.19,r.add(O);for(let e=0;e<42;e++){let t=(e%2?-1:1)*(1.67+n()*2.1),r=E+1.46+n()*1.86,i=.21+n()*.56;m(q(S+t,-.14,r),q(i*1.32,i,i),n()*G),e%3==0&&v(q(S+t,i*.62-.17,r),.38+n()*.66)}for(let e=0;e<13;e++){let t=q((e%2?-1:1)*(2.99+n()*2),.11,4.73+n()*.98);_(t,.67+n()*.92,d,34),v(t,1.05)}for(let e=0;e<27;e++){let e=(n()-.5)*31,t=-24-n()*12;m(q(e,-.17,t),q(4.4,2.4+n()*3.2,4.26),n()),x(e,.52,t,.32+n()*.77,13+n()*7)}for(let e of[-1,1])for(let t=0;t<46;t++){let r=S+e*(1.46+n()*1.34),i=q(r,n()*3.16,E+(r-S)*.19+.75);if(_(i,.25+n()*.55,t%2?u:d,26),t%3==0&&v(i,.63),t%4==0)for(let e=0;e<7;e++)y(i.clone().add(q(n()*.32,.1+n()*.21,.31+n()*.28)),.22)}for(let e=0;e<12;e++){let t=e*.48,n=q(-5.12+Math.cos(t)*.86,.04,2.63+Math.sin(t)*.81);m(n,q(.83,.59,.72),t),v(n.clone().add(q(.22,.32,.1)),.74)}for(let e=0;e<78;e++){let t=e*G/78,r=Math.sin(t),i=Math.cos(t),a=Math.max(0,-i),o=18+n()*5+a*19;m(q(r*o,.11,i*o+4),q(4.9,(4+n()*4)*(1-.66*a),5.3),t);let s=o+2+n()*4,c=n()*3-1.5;if(h([[r*s,0,i*s+4,1.35],[r*s+c,11,i*s+4,.81],[r*s+2*c,23,i*s+4,.37]],3751473,6,2),i<.02)continue;let l=10+n()*.94,u=q(l*r,-.24,l*i+4);m(u,q(2.8,2.2,2.9),t),x(r*(l+1.3),.18,i*(l+1.3)+4,.62+n()*.79,12+n()*6),_(u.clone().add(q(-r*1.36,1.53,-i*1.36)),1.58),_(u.clone().add(q(-r*2.17,1.09,-i*2.17)),1.14)}for(let e of[-1,1])for(let t=0;t<18;t++){let r=4.48+n()*3.57,i=q(e*(4.12+n()*4),.06,r);m(i,q(1.02,.47,1.03),n()),_(i.clone().add(q(0,.32,0)),.88,t%3?d:u),t%2&&v(i.clone().add(q(0,.34,0)),.89)}for(let[e,t]of[[-2.85,3.7],[-3.3,.3],[2.33,4.56],[4.3,2.04],[5.64,1.94],[2.6,-7.9],[-2.4,-8.82]])for(let r=0;r<7;r++){let i=r*2.4,a=r===0?.27:.11+n()*.16,s=q(e+Math.sin(i)*Math.sqrt(r)*.43,.032+n()*.017,t+Math.cos(i)*Math.sqrt(r)*.39),u=l([7576626,5603120,4026668,9020984]),d=o.vertex(s,u);for(let e=0;e<=20;e++){let t=i+e*.295,n=q(Math.cos(t)*a,.032+Math.cos(t*7)*.011,Math.sin(t)*a);o.vertex(n.add(s),u,1,.13),e&&o.indices.push(d,d+e+1,d+e)}if(r===0)for(let e=0;e<23;e++){let t=e*2.4,n=e/22;g(s,q(Math.cos(t)*(.265-.15*n),.055+.18*n,Math.sin(t)*(.265-.15*n)),.074,J(e>16?0xffd55a:e>9?0xffdfde:0xfffaf4),-.13,c)}}let A=new Y,j=p.getAttribute(`position`);for(let e=-15;e<=15;e++){let t=e*Math.PI/31,r=l([8681568,8552032,7628630,9472375]);for(let e=0;e<j.count;e++){let n=q(j.getX(e)*.514,j.getY(e)*.88,j.getZ(e)*1.94);n.x*=1+n.y*.19,n.y+=5.11,n.applyAxisAngle(q(0,0,1),t),n.y=n.y*.54-.23,n.z-=11;let i=A.vertex(n,r,0,Math.cos(t));e%3==2&&A.indices.push(i-2,i-1,i)}let i=5.1*Math.sin(t),a=2.88*Math.cos(t)-.12;m(q(i,a,-11),q(.65,.31,2.25),0,!0),e%4==0&&(m(q(i,a+.43,-10.15),q(.39,1.04,.38),0,!0),m(q(i,a+1,-10.15),q(.56,.16,.57),0,!0)),_(q(i,a,-10.06),.31+n()*.3,e%3?u:d,27),e%3==0&&b(i,a,-9.84,.54+n()*1.24,.16)}return r.add(A.mesh(`stone`,e,t)),r.add(i.mesh(`wood`,e,t),a.mesh(`stone`,e,t),o.mesh(`leaf`,e,t),c.mesh(`petal`,e,t)),f.dispose(),p.dispose(),r}function ue(t){let a=document.createElement(`canvas`);a.id=`grove`,a.setAttribute(`aria-label`,`Лес. Перетащите для осмотра, коснитесь ручья или фонаря.`);let o=a.getContext(`webgl2`,{alpha:!1,antialias:!0,powerPreference:`low-power`});if(!o)return;let s=new e({canvas:a,context:o,antialias:!0}),l=new d(51,1,.1,85),f=new u;f.background=new j(0xc8e2b6),f.fog=new i(7977126,.039);let m=new n(0xffefbc,2.37);m.position.set(5,8,1);let h=new y(0xfff7df,5863033,1.35),g={value:0},_=se(),v=ce(_),x=oe(v,g,_),C=le(v,g,_),T=re(g,_),E=ne();E.root.position.set(-5.24,2.29,1.9),f.add(m,h,x.water,C,T.root,E.root);let D=matchMedia(`(prefers-reduced-motion: reduce)`),O=document.querySelector(`#explore`),k=document.querySelector(`main`),A=document.querySelector(`#forest-controls`),P=new r,te=new p(new w(0,1,0),0),F=new N,I=new w,L=new w,R=new w,z=!0,B=-12,V=!1,H=0,U=0,W=1,ie=0,ae=-1,G=0,K=!0,q=!1,J,Y=!1,ue=new N,de=new N,fe=new AbortController,{signal:X}=fe;function pe(){G||document.hidden||q||(G=requestAnimationFrame(ge))}function Z(){K=!0,pe()}function me(){let e=innerWidth,t=innerHeight;l.aspect=e/t,s.setPixelRatio(Math.min(devicePixelRatio,1.5,Math.sqrt(185e4/(e*t)))),s.setSize(e,t,!1),Z()}function he(e){let t=l.aspect,n=M.smoothstep(1.43-t,.08,.71);l.fov=Math.min(70,51+Math.max(0,1.72-t)*24)-n*(V?26:39),l.zoom=W,l.updateProjectionMatrix();let r=10.5-2.83*n,i=D.matches||J!==void 0?0:.26;R.set(Math.sin(H)*r*.35+F.x*i,3.65-.24*n+U*1.2+F.y*i*.44,r*(.85+.15*Math.cos(H))),L.set(7.27*n-H*9.4,2.45-n*(V?.45:1.16)-U*3,-2.28*n),e||D.matches?(l.position.copy(R),I.copy(L)):(l.position.lerp(R,.19),I.lerp(L,.19)),l.lookAt(I),l.updateMatrixWorld()}function ge(e){if(G=0,document.hidden||q)return;let t=V||J!==void 0?25:40,n=e-ie;if(!K&&n<t-1){pe();return}D.matches||(g.value+=Math.min(n/1e3,.08)),ie=e,he(K);let r=g.value-B;T.update(z,D.matches?-10:B,s.getPixelRatio());let i=D.matches?0:.026*Math.sin(g.value*1.54)+.17*Math.exp(-r*1.32)*Math.sin(r*4.9);E.update(g.value,z,i),(K||g.value-ae>(J===void 0?.24:.08))&&(x.reflect(s,f,l),ae=g.value),s.render(f,l),K&&=(a.dataset.ready=`true`,a.dataset.light=z?`on`:`off`,A.querySelector(`#light`).setAttribute(`aria-pressed`,String(z)),document.body.classList.add(`grove-ready`),O.hidden=!1,!1),D.matches||pe()}function Q(e){V=e,k.inert=e,document.body.classList.toggle(`exploring`,e),A.hidden=!e,O.setAttribute(`aria-expanded`,String(e)),O.textContent=e?`← К доске`:`Зачарованный лес ↗`,H=U=0,W=1,F.set(0,0),Z()}function _e(){z=!z,B=g.value,T.stir(E.root.position),t(`lantern`,-.65),Z()}function ve(e){F.set(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight),K&&he(!0),P.setFromCamera(F,l)}function ye(){if(P.intersectObject(E.root,!0).length)return _e();let e=P.ray.intersectPlane(te,new w),n=P.intersectObject(C,!0)[0],r=P.intersectObject(x.falls)[0];r&&(!n||n.distance>r.distance)?(T.stir(r.point),D.matches||x.ripple(new w(r.point.x,0,-1.04)),t(`water`,F.x)):e&&(!n||n.distance>=l.position.distanceTo(e))?(T.stir(e),D.matches||x.ripple(e),t(`water`,F.x)):(n&&T.stir(n.point),t(_()<.36?`bird`:`leaves`,F.x)),Z()}function $(e,t){H=M.clamp(e,-1.05,1.05+1.06*M.smoothstep(1.43-l.aspect,.08,.71)),U=M.clamp(t,-.53,.58),D.matches&&Z()}a.addEventListener(`pointerdown`,e=>{e.isPrimary&&e.button===0&&(J=e.pointerId,a.setPointerCapture(J),ve(e),ue.set(e.clientX,e.clientY),de.set(H,U),Y=!1)},{signal:X}),a.addEventListener(`pointermove`,e=>{if(e.isPrimary){if(ve(e),J===e.pointerId){let t=e.clientX-ue.x,n=e.clientY-ue.y;Y||=Math.hypot(t,n)>5,Y&&$(de.x+t*.0024,de.y+n*.0026),a.style.cursor=`grabbing`}else a.style.cursor=P.intersectObject(E.root,!0).length?`pointer`:`grab`}},{signal:X}),a.addEventListener(`pointerup`,e=>{J===e.pointerId&&(J=void 0,a.style.cursor=`grab`,Y||(ve(e),ye()))},{signal:X}),a.addEventListener(`lostpointercapture`,()=>{J=void 0},{signal:X}),a.addEventListener(`wheel`,e=>{V&&!e.ctrlKey&&(e.preventDefault(),W=M.clamp(W-e.deltaY*.001,.78,1.74),Z())},{signal:X,passive:!1}),O.addEventListener(`click`,()=>Q(!V),{signal:X}),A.querySelector(`#light`).addEventListener(`click`,()=>{Math.abs(E.root.position.clone().project(l).x)>.85&&(H=.88+1.21*M.smoothstep(1.43-l.aspect,.08,.71),U=0,W=1),_e()},{signal:X}),A.querySelector(`#reset-view`).addEventListener(`click`,()=>Q(!0),{signal:X}),document.addEventListener(`keydown`,e=>{if(V&&!document.querySelector(`dialog[open]`)){switch(e.key){case`ArrowLeft`:$(H+.14,U);break;case`ArrowRight`:$(H-.14,U);break;case`ArrowUp`:$(H,U-.12);break;case`ArrowDown`:$(H,U+.12);break;case`Home`:Q(!0);break;case`Escape`:Q(!1);break;default:return}e.stopImmediatePropagation(),e.preventDefault()}},{capture:!0,signal:X}),a.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),q=!0,V&&Q(!1),document.body.classList.remove(`grove-ready`),O.hidden=!0},{signal:X}),a.addEventListener(`webglcontextrestored`,()=>{q=!1,me()},{signal:X}),window.addEventListener(`resize`,me,{signal:X}),D.addEventListener(`change`,Z,{signal:X}),document.addEventListener(`visibilitychange`,()=>{document.hidden?(cancelAnimationFrame(G),G=0):Z()},{signal:X}),window.addEventListener(`pagehide`,e=>{e.persisted||(cancelAnimationFrame(G),fe.abort(),x.dispose(),f.traverse(e=>{if(e instanceof S||e instanceof c||e instanceof ee){e.geometry.dispose();for(let t of[e.material].flat())t.map instanceof b&&t.map.dispose(),t.dispose()}}),v.dispose(),s.dispose())},{signal:X}),document.body.prepend(a),me()}export{ue as mountGrove};