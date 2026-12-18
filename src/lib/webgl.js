/* True when the browser can create the WebGL 2 context three.js needs. */
export function webglAvailable() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return false;
    // Browsers cap live contexts, so hand this probe back straight away.
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}
