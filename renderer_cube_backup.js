const canvas=document.getElementById("game");
const gl=canvas.getContext("webgl");
if(!gl)throw new Error("WebGL no disponible");
function shader(type,source){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s;}
const vs=shader(gl.VERTEX_SHADER,"attribute vec3 position;uniform mat4 projection;uniform mat4 model;void main(){gl_Position=projection*model*vec4(position,1.0);}");
const fs=shader(gl.FRAGMENT_SHADER,"precision mediump float;uniform vec4 color;void main(){gl_FragColor=color;}");
const program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);gl.useProgram(program);
const vertices=new Float32Array([-1,-1,-1,1,-1,-1,1,1,-1,-1,1,-1,-1,-1,1,1,-1,1,1,1,1,-1,1,1,-1,-1,-1,-1,1,-1,-1,1,1,-1,-1,1,1,-1,-1,1,-1,1,1,1,1,1,-1,-1,-1,-1,-1,1,-1,1,1,-1,1,-1,-1,-1,-1,1,-1,-1,1,1,1,1,1,-1,-1,1,-1,-1,1,1,1,1,1,1,-1,1]);
const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STATIC_DRAW);
const pos=gl.getAttribLocation(program,"position");gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,3,gl.FLOAT,false,0,0);
const projection=gl.getUniformLocation(program,"projection"),model=gl.getUniformLocation(program,"model"),color=gl.getUniformLocation(program,"color");
function draw(){canvas.width=innerWidth*devicePixelRatio;canvas.height=innerHeight*devicePixelRatio;gl.viewport(0,0,canvas.width,canvas.height);gl.enable(gl.DEPTH_TEST);gl.clearColor(.015,.01,.025,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(program);gl.uniformMatrix4fv(projection,false,new Float32Array([1.2,0,0,0,0,1.2,0,0,0,0,-1.02,-1,0,0,-.2,0]));gl.uniformMatrix4fv(model,false,new Float32Array([.6,0,0,0,0,.6,0,0,0,0,.6,0,0,0,-3,1]));gl.uniform4f(color,.35,.22,.18,1);gl.drawArrays(gl.TRIANGLES,0,36);requestAnimationFrame(draw);}
draw();
