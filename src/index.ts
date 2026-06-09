import {
    createWebsite
  } from "./agent/websiteAgent.ts";
  
  import {
    saveWebsite
  } from "./tools/fileTool.ts";
  
  async function main() {
  
    const website =
      await createWebsite(
        `
        Create a responsive
        portfolio website for
        a backend developer.
  
        Include:
        - Hero section
        - Skills section
        - Projects section
        - Contact form
        `
      );
  
    saveWebsite(
      website.html,
      website.css,
      website.js
    );
  
    console.log(
      "Website generated!"
    );
  }
  
  main();