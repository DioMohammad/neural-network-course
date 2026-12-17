// One short-lived worker per run. Terminating it also interrupts infinite loops.
const base = 'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/';
self.onmessage = async ({data}) => {
  const output = [];
  let ready = false;
  function collect(line) {
    if (output.length < 500) output.push(String(line).slice(0, 2048));
  }
  try {
    importScripts(base + 'pyodide.js');
    const py = await loadPyodide({indexURL:base, stdout:collect, stderr:collect});
    ready = true;
    const value = await py.runPythonAsync(data);
    if (value !== undefined) collect(value);
    if (output.length >= 500) output.push('Output truncated.');
    self.postMessage(output.join('\n') || 'Finished without output.');
  } catch (error) {
    self.postMessage(ready ? String(error) :
      'Unable to load Python. Reconnect or download the script to run with Python 3.');
  }
};
