import {defineConfig} from "@playwright/test";
export default defineConfig({
  testDir:"tests",testMatch:"*.spec.ts",outputDir:".checks/results",workers:1,
  use:{baseURL:process.env.RADAR_URL || "http://127.0.0.1:3030",channel:"chrome",reducedMotion:"reduce"},
  projects:[
    {name:"projector",use:{viewport:{width:1366,height:768}}},
    {name:"phone",use:{viewport:{width:390,height:844},isMobile:true,hasTouch:true}}
  ]
});
