function makeDebug() {
  function debug() {}
  debug.enabled = false;
  return debug;
}
export default makeDebug;
