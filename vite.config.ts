import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { cpSync, mkdirSync } from "node:fs";
export default defineConfig({
  plugins:[react(),{
    name:"copy-tusi-paia-public-assets",
    closeBundle(){
      mkdirSync("dist/assets",{recursive:true});
      cpSync("assets","dist/assets",{recursive:true});
      for(const file of ["bible-kjv.json","bible-samoan.json","manifest.json","sw.js","landing.html","bible.html"]) cpSync(file,"dist/"+file);
    }
  }],
  base:"./",
  publicDir:false
});