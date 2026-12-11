const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("wityBox", {
  appName: "WITY BOX",
  version: "1.0.0"
});
