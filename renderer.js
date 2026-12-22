const canvas=document.getElementById("game");
const gl=canvas.getContext("webgl");
if(!gl)throw new Error("WebGL no disponible");
function shader(type,source){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s;}
const vs=shader(gl.VERTEX_SHADER,"attribute vec3 position;uniform mat4 projection;uniform mat4 model;void main(){gl_Position=projection*model*vec4(position,1.0);}");
const fs=shader(gl.FRAGMENT_SHADER,"precision mediump float;uniform vec4 color;void main(){gl_FragColor=color;}");
const program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);gl.useProgram(program);
const points=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];const faces=[[0,1,2,3],[4,7,6,5],[0,4,5,1],[3,2,6,7],[0,3,7,4],[1,5,6,2]];const vertices=new Float32Array(faces.flatMap(f=>[f[0],f[1],f[2],f[0],f[2],f[3]].flatMap(i=>points[i])));
console.log("VERTICES:",vertices.length,"VÉRTICES:",vertices.length/3);const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STATIC_DRAW);
const pos=gl.getAttribLocation(program,"position");gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,3,gl.FLOAT,false,0,0);
const projection=gl.getUniformLocation(program,"projection"),model=gl.getUniformLocation(program,"model"),color=gl.getUniformLocation(program,"color");
let angle=0; function draw(){angle+=0.01;canvas.width=innerWidth*devicePixelRatio;canvas.height=innerHeight*devicePixelRatio;gl.viewport(0,0,canvas.width,canvas.height);gl.enable(gl.DEPTH_TEST);gl.clearColor(.015,.01,.025,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(program);const f=1.7, near=.1, far=100, aspect=canvas.width/canvas.height;gl.uniformMatrix4fv(projection,false,new Float32Array([f/aspect,0,0,0,0,f,0,0,0,0,(far+near)/(near-far),-1,0,0,(2*far*near)/(near-far),0]));const c=Math.cos(angle),q=Math.sin(angle);const boxes=[[0,-.8,0,1.6,.8,1,.28,.2,.2],[0,.9,-.2,.55,1.7,.55,.35,.24,.22],[-1.5,.1,0,.42,1.3,.42,.3,.21,.2],[1.5,.1,0,.42,1.3,.42,.3,.21,.2],[0,2.8,-.2,.35,.5,.35,.12,.08,.16],[-1.5,1.7,0,.28,.4,.28,.12,.08,.16],[1.5,1.7,0,.28,.4,.28,.12,.08,.16]];for(const b of boxes){gl.uniformMatrix4fv(model,false,new Float32Array([c*b[3],0,-q*b[3],0,0,b[4],0,0,q*b[5],0,c*b[5],0,c*b[0]+q*b[2],b[1],-q*b[0]+c*b[2]-7,1]));gl.uniform4f(color,b[6],b[7],b[8],1);gl.drawArrays(gl.TRIANGLES,0,36);}requestAnimationFrame(draw);}
draw();
