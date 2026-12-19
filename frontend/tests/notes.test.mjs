import {test} from "node:test";
import assert from "node:assert/strict";
import {blank,markdown,matches} from "../lib/notes.ts";
import {apps,sections} from "../lib/workspace.ts";
test("Notes opens inside Omnify from all dashboard entry points",()=>{
 assert.equal(sections.find(s=>s.name==="Notes").href,"/onboarding/notes");
 assert.equal(apps.find(a=>a.name==="Notes").quick,"/onboarding/notes?new=1");
});
test("Search includes checklist text and labels",()=>{
 const n={...blank(),items:[{text:"Practice recursion",done:true}],labels:["Revision"]};
 assert.ok(matches(n," RECURSION "));
 assert.ok(matches(n,"revision"));
 assert.equal(matches(n,"unrelated"),false);
});
test("Markdown export preserves checklists and Unicode text",()=>{
 const n={...blank(),title:"Study 📚",kind:"checklist",items:[{text:"Java",done:true},{text:"SQL",done:false}]};
 assert.ok(markdown(n).includes("- [x] Java\n- [ ] SQL"));
 assert.ok(markdown(n).includes("Study 📚"));
});
