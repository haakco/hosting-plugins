import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";
export const D=import.meta.dirname;
mkdirSync(D+"/out",{recursive:true});
export async function attach(){ const b=await chromium.connectOverCDP(`http://localhost:${process.env.CDP_PORT ?? 9444}`); return {b,c:b.contexts()[0]}; }
