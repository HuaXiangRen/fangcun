(() => {
  if (window.__fangcunTauriBridgeInstalled) return;
  window.__fangcunTauriBridgeInstalled = true;

  const tauri = window.__TAURI__;
  const invoke = tauri && tauri.core && tauri.core.invoke;
  if (typeof invoke !== "function") return;

  function openExternal(url) {
    invoke("open_external", { url }).catch((error) => {
      console.error("打开外部链接失败", error);
    });
  }

  window.addEventListener(
    "click",
    (event) => {
      const target = event.target;
      const anchor = target instanceof Element ? target.closest("a[href]") : null;
      if (!anchor) return;
      let url;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }
      const isWeb = url.protocol === "http:" || url.protocol === "https:";
      const isMail = url.protocol === "mailto:";
      if (!isWeb && !isMail) return;
      if (isWeb && url.origin === window.location.origin && anchor.target !== "_blank") {
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      openExternal(url.href);
    },
    true,
  );

  const blobUrls = new Map();
  const originalCreateObjectURL = URL.createObjectURL.bind(URL);
  const originalRevokeObjectURL = URL.revokeObjectURL.bind(URL);
  URL.createObjectURL = function (value) {
    const url = originalCreateObjectURL(value);
    if (value instanceof Blob) blobUrls.set(url, value);
    return url;
  };
  URL.revokeObjectURL = function (url) {
    window.setTimeout(() => blobUrls.delete(url), 60000);
    return originalRevokeObjectURL(url);
  };

  function readBlobBase64(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = String(reader.result || "");
        const comma = result.indexOf(",");
        resolve(comma >= 0 ? result.slice(comma + 1) : "");
      };
      reader.onerror = () => reject(reader.error || new Error("读取文件内容失败"));
      reader.readAsDataURL(blob);
    });
  }

  function sendBlob(blob, filename) {
    readBlobBase64(blob)
      .then((base64Data) =>
        invoke("save_blob", {
          filename: filename || "download",
          mime: blob.type || "application/octet-stream",
          base64Data,
        }),
      )
      .catch((error) => {
        console.error("保存下载文件失败", error);
        alert("保存文件失败：" + (error && error.message ? error.message : String(error)));
      });
  }

  const originalClick = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () {
    const download = this.getAttribute("download");
    const href = this.href;
    if (
      download !== null &&
      typeof href === "string" &&
      (href.indexOf("blob:") === 0 || href.indexOf("data:") === 0)
    ) {
      const filename = download || "download";
      const knownBlob = blobUrls.get(href);
      if (knownBlob) {
        blobUrls.delete(href);
        sendBlob(knownBlob, filename);
        return;
      }
      fetch(href)
        .then((response) => response.blob())
        .then((blob) => sendBlob(blob, filename))
        .catch((error) => {
          console.error("保存下载文件失败", error);
          alert("保存文件失败：" + (error && error.message ? error.message : String(error)));
        });
      return;
    }
    return originalClick.apply(this, arguments);
  };
})();
