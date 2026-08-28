self.onmessage = function(event) {
    const data = event.data;
    data.sort((a,b) => a.value - b.value);
    self.postMessage(data);
}