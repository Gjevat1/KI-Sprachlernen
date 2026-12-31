self.onmessage=e=>{const t=String(e.data?.text||"");self.postMessage({words:t.trim()?t.trim().split(/\s+/).length:0,chars:t.length})};
