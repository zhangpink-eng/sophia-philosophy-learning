import{a as L}from"./data-philosophers-modern-DKBYy3F7.js";import{c as C}from"./AiSettingsModal-ajWuRNnA.js";function b(s,r){const a=`${s} ${r}`.toLowerCase(),e=L.find(t=>{const i=t.name.split("（")[0].trim().toLowerCase(),l=i.includes("·")?i.split("·").pop().trim():i,n=t.foreignName.toLowerCase().split(/\s+/).filter(g=>g.length>=4);return i.length>=2&&a.includes(i)||l.length>=2&&a.includes(l)||n.some(g=>a.includes(g))});return e?{id:e.id,eraId:e.eraId}:{}}function W(s){let r="",a=!1,e=!1;for(let t=0;t<s.length;t+=1){const i=s[t],l=i.charCodeAt(0);if(a){if(e){e=!1,i==='"'||i==="\\"||i==="/"||i==="b"||i==="f"||i==="n"||i==="r"||i==="t"?r+="\\"+i:i==="u"&&/^[0-9a-fA-F]{4}$/.test(s.slice(t+1,t+5))?(r+="\\u"+s.slice(t+1,t+5),t+=4):i===`
`?r+="\\n":i==="\r"?(s[t+1]===`
`&&(t+=1),r+="\\n"):i==="	"?r+="\\t":l<32||(r+="\\\\"+i);continue}if(i==="\\"){e=!0;continue}if(i==='"'){a=!1,r+=i;continue}if(i===`
`){r+="\\n";continue}if(i==="\r"){s[t+1]===`
`&&(t+=1),r+="\\n";continue}if(i==="	"){r+="\\t";continue}if(l<32)continue;r+=i}else if(i==='"')a=!0,r+=i;else if(i===","){let n=t+1;for(;n<s.length&&/\s/.test(s[n]);)n+=1;if(s[n]==="}"||s[n]==="]")continue;r+=i}else r+=i}return e&&(r+="\\\\"),r}function A(s){const r=s.trim().replace(/^```(?:json)?\s*/i,"").replace(/\s*```$/i,"").trim(),a=r.indexOf("{"),e=r.lastIndexOf("}");if(a===-1||e===-1||e<=a)throw new Error("模型未返回有效的 JSON 结构，请重试或换一个更具体的书名/主题。");const t=r.slice(a,e+1);try{return JSON.parse(t)}catch{const i=W(t);try{return JSON.parse(i)}catch{throw new Error("AI 返回的数据格式存在瑕疵（已尝试自动修复控制字符与标点仍失败），请重试一次或缩短输入内容。")}}}function S(s){return A(s)}function I(s,r){if(!Array.isArray(s)||s.length===0)throw new Error("返回结果缺少有效段落，请重试。");return s.slice(0,6).map((a,e)=>{const t=a&&typeof a=="object"?a:{},i=t.logicBreakdown&&typeof t.logicBreakdown=="object"?t.logicBreakdown:{},l=typeof t.chinese=="string"&&t.chinese.trim()?t.chinese.trim():"（待补全正文）",g=(Array.isArray(t.keyWords)?t.keyWords:[]).filter(c=>!!(c&&typeof c=="object")).slice(0,3).map(c=>({word:typeof c.word=="string"?c.word:"关键词",original:typeof c.original=="string"?c.original:"",nuance:typeof c.nuance=="string"?c.nuance:""})),p=t.microCheck&&typeof t.microCheck=="object"?t.microCheck:null,d=p&&Array.isArray(p.options)?p.options.filter(c=>!!(c&&typeof c=="object")).slice(0,3).map(c=>({label:typeof c.label=="string"?c.label:"选项",isCorrect:!!c.isCorrect,explanation:typeof c.explanation=="string"?c.explanation:""})):[];return{id:`${r}-p${e+1}`,marker:typeof t.marker=="string"&&t.marker.trim()?t.marker.trim():`§${e+1}`,heading:typeof t.heading=="string"&&t.heading.trim()?t.heading.trim():`第 ${e+1} 段精读`,chinese:l,original:typeof t.original=="string"&&t.original.trim()?t.original.trim():void 0,originalLang:typeof t.originalLang=="string"&&t.originalLang.trim()?t.originalLang.trim():void 0,keySentence:typeof t.keySentence=="string"&&t.keySentence.trim()?t.keySentence.trim():l.split(/[。！？]/)[0]||l.slice(0,40),logicBreakdown:{premise:typeof i.premise=="string"&&i.premise.trim()?i.premise.trim():"识别本段出发前提与背景设定。",inference:typeof i.inference=="string"&&i.inference.trim()?i.inference.trim():"观察作者如何从前提到结论推进论证。",conclusion:typeof i.conclusion=="string"&&i.conclusion.trim()?i.conclusion.trim():"提炼本段最核心的哲学断言。"},keyWords:g,hiddenTarget:typeof t.hiddenTarget=="string"&&t.hiddenTarget.trim()?t.hiddenTarget.trim():"结合该作者所处时代思潮，思考本段正在回应哪一种常见误解或对立学派。",microCheck:p&&typeof p.question=="string"&&d.length>=2?{question:p.question,options:d.some(c=>c.isCorrect)?d:d.map((c,o)=>({...c,isCorrect:o===0}))}:void 0}})}async function E(s,r,a){var m,f,h,y;const e=r.query.trim();if(!e)throw new Error("请输入想要精读的书名、章节或哲学主题。");if((m=r.pastedText)!=null&&m.trim()){const u=e.split(/\s*·\s*/).map(B=>B.trim()).filter(Boolean),T=u.length>=2?u[0]:e,w=u.length>=2?u.slice(1).join(" · "):void 0,k=j({workTitle:T,title:w?`${T.replace(/^《|》$/g,"")} · ${w}`:void 0,authorName:((f=r.authorHint)==null?void 0:f.trim())||"哲学家",rawText:r.pastedText.trim()});return k.period="自选扩展",N(s,k,a)}const t={role:"system",content:`你是一位严谨、擅长把艰深原典拆解得通透迷人的哲学导师。请根据用户提供的「书名 / 章节 / 主题」，生成一份可直接用于双栏文本细读工作台的结构化 JSON 对象。

版权与准确性原则：
1. 若为公版经典（如古希腊、中世纪、近代、19 世纪及更早著作，或中国古代典籍），请提供忠实流畅的中文精译片段及原语短句；
2. 若为受现代版权保护的 20 世纪后期/当代著作，请采用“不超过 1 句的经典核心短引 + 忠实严谨的结构化转述精析”，切勿大段照搬原书；
3. 严禁虚构章节号或假冒引文，若不确定精确卷页，请用“核心选段 I / II”标注。

字数与格式要求（保持精炼，避免冗长）：
- 每段 chinese：100–180 字；
- logicBreakdown 的 premise / inference / conclusion 各 25–55 字；
- keyWords：1–2 个词条，每条 nuance 30–55 字；
- hiddenTarget：30–55 字；microCheck 解析 20–45 字。
必须严格只输出合法 JSON（不要附加任何多余解释文字；JSON 字符串值内禁止出现未转义换行符，如需换行请使用 \\n），格式如下：
{
  "title": "吸引人的细读专题标题（10–20字）",
  "workTitle": "《书名》及章节名",
  "originalWorkTitle": "原语书名及年份",
  "authorName": "作者中文名",
  "period": "写作年代",
  "difficulty": "入门 或 进阶 或 硬核",
  "estimatedMinutes": 12,
  "originalLang": "原著语种（如 古希腊语/拉丁语/德语/法语/英语/古汉语）",
  "copyrightMode": "public-domain 或 guided-excerpt",
  "intro": "2 句简明导读，说明这段文本为何值得细读",
  "readingTips": "1–2 句阅读抓手提示",
  "passages": [
    {
      "marker": "章节编号或核心短引 I",
      "heading": "本段小标题",
      "chinese": "100–180 字的精译正文或忠实精析",
      "original": "对应原语核心句（1–2 句）",
      "originalLang": "原语种",
      "keySentence": "摘自 chinese 字段内的最关键一句论点句",
      "logicBreakdown": {
        "premise": "核心前提（25–55字）",
        "inference": "推论/论证机关（25–55字）",
        "conclusion": "核心结论（25–55字）"
      },
      "keyWords": [
        { "word": "中文关键词", "original": "原语拼写", "nuance": "译名容易丢失的哲学分量（30–55字）" }
      ],
      "hiddenTarget": "本段暗中反驳的对立观点或时代成见（30–55字）",
      "microCheck": {
        "question": "1 道检验是否读懂弦外之音的题",
        "options": [
          { "label": "正确选项", "isCorrect": true, "explanation": "简短解析（20–45字）" },
          { "label": "常见误读干扰项", "isCorrect": false, "explanation": "简短解析（20–45字）" }
        ]
      }
    }
  ]
}`},i=[`请为以下目标生成 ${r.passageCount} 个适合逐段精读的核心片段：`,`- 书名 / 章节 / 主题：${e}`];(h=r.authorHint)!=null&&h.trim()&&i.push(`- 作者提示：${r.authorHint.trim()}`);const l=await C(s,[t,{role:"user",content:i.join(`
`)}],{autoContinue:!1,jsonMode:!0}),n=S(l),g=`custom-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,p=typeof n.authorName=="string"&&n.authorName.trim()?n.authorName.trim():((y=r.authorHint)==null?void 0:y.trim())||"哲学家",d=typeof n.workTitle=="string"&&n.workTitle.trim()?n.workTitle.trim():e.startsWith("《")?e:`《${e}》`,c=b(p,`${e} ${d}`),o=n.difficulty==="入门"||n.difficulty==="硬核"?n.difficulty:"进阶";return{id:g,title:typeof n.title=="string"&&n.title.trim()?n.title.trim():`${d} · 主题细读`,workTitle:d,originalWorkTitle:typeof n.originalWorkTitle=="string"&&n.originalWorkTitle.trim()?n.originalWorkTitle.trim():d,philosopherId:c.id,authorName:p,eraId:c.eraId,period:typeof n.period=="string"&&n.period.trim()?n.period.trim():"自选扩展",difficulty:o,estimatedMinutes:typeof n.estimatedMinutes=="number"&&n.estimatedMinutes>0?Math.round(n.estimatedMinutes):r.passageCount*4,originalLang:typeof n.originalLang=="string"&&n.originalLang.trim()?n.originalLang.trim():"中文",copyrightMode:n.copyrightMode==="public-domain"?"public-domain":"guided-excerpt",intro:typeof n.intro=="string"&&n.intro.trim()?n.intro.trim():`围绕「${e}」自动生成的经典细读专题，可配合逐段批注与苏格拉底对话进一步深化理解。`,readingTips:typeof n.readingTips=="string"&&n.readingTips.trim()?n.readingTips.trim():"点击左侧任意段落即可联动右侧逻辑拆骨、原语考据与微检；也可就段落随时向作者发问。",passages:I(n.passages,g),isCustom:!0,createdAt:Date.now()}}function j(s){var d,c;const r=s.workTitle.trim()||"自选经典",a=r.startsWith("《")?r:`《${r}》`,e=s.authorName.trim()||"未知作者",t=`custom-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,i=b(e,`${a} ${s.title??""}`),l=s.rawText.split(/\n{2,}/).map(o=>o.trim()).filter(Boolean);let n=l;if(l.length===1&&l[0].length>260){const o=l[0].match(/[^。！？.!?]+[。！？.!?]?/g)??[l[0]];n=[];let m="";for(const f of o)m.length+f.length>220&&m?(n.push(m.trim()),m=f):m+=f;m.trim()&&n.push(m.trim())}const g=n.slice(0,12);if(g.length===0)throw new Error("请粘贴至少一段想要精读的原文或译文。");const p=g.map((o,m)=>{var h,y;const f=((h=o.split(/[。！？]/)[0])==null?void 0:h.trim())||o.slice(0,36);return{id:`${t}-p${m+1}`,marker:`自选 §${m+1}`,heading:`第 ${m+1} 段 · 待精解`,chinese:o,originalLang:((y=s.originalLang)==null?void 0:y.trim())||void 0,keySentence:f,logicBreakdown:{premise:"离线自建段落：可先在下方批注中写下作者这段话的出发假设。",inference:"提示：配置 AI API Key 后点击工作台顶部「AI 补全四维精解」即可自动拆骨。",conclusion:f},keyWords:[],hiddenTarget:"思考：这段文字正在回应什么常见偏见或哪一位哲学对手？"}});return{id:t,title:((d=s.title)==null?void 0:d.trim())||`${a} · 个人细读`,workTitle:a,originalWorkTitle:a,philosopherId:i.id,authorName:e,eraId:i.eraId,period:"离线自建",difficulty:"进阶",estimatedMinutes:Math.max(5,p.length*3),originalLang:((c=s.originalLang)==null?void 0:c.trim())||"中文",copyrightMode:"custom",intro:`由你手动导入的「${a}」精读文本，已自动切分为 ${p.length} 个段落。支持逐段批注、划句收藏及一键 AI 补全四维精解。`,readingTips:"先自己逐段标出前提与疑问并写下批注；若已配置 BYOK API Key，可点击右上角「AI 补全四维精解」获得深度拆解。",passages:p,isCustom:!0,createdAt:Date.now()}}function x(s,r,a){var p,d,c;const e=r??{},t=e.logicBreakdown&&typeof e.logicBreakdown=="object"?e.logicBreakdown:{},l=(Array.isArray(e.keyWords)?e.keyWords:[]).filter(o=>!!(o&&typeof o=="object")).slice(0,3).map(o=>({word:typeof o.word=="string"?o.word:"关键词",original:typeof o.original=="string"?o.original:"",nuance:typeof o.nuance=="string"?o.nuance:""})),n=e.microCheck&&typeof e.microCheck=="object"?e.microCheck:null,g=n&&Array.isArray(n.options)?n.options.filter(o=>!!(o&&typeof o=="object")).slice(0,3).map(o=>({label:typeof o.label=="string"?o.label:"选项",isCorrect:!!o.isCorrect,explanation:typeof o.explanation=="string"?o.explanation:""})):[];return{id:s.id,marker:typeof e.marker=="string"&&e.marker.trim()?e.marker.trim():s.marker||`§${a}`,heading:typeof e.heading=="string"&&e.heading.trim()?e.heading.trim():s.heading||`第 ${a} 段精读`,chinese:s.chinese,original:typeof e.original=="string"&&e.original.trim()?e.original.trim():s.original,originalLang:typeof e.originalLang=="string"&&e.originalLang.trim()?e.originalLang.trim():s.originalLang,keySentence:typeof e.keySentence=="string"&&e.keySentence.trim()?e.keySentence.trim():s.keySentence||s.chinese.split(/[。！？]/)[0]||s.chinese.slice(0,40),logicBreakdown:{premise:typeof t.premise=="string"&&t.premise.trim()?t.premise.trim():((p=s.logicBreakdown)==null?void 0:p.premise)||"识别本段出发前提与背景设定。",inference:typeof t.inference=="string"&&t.inference.trim()?t.inference.trim():((d=s.logicBreakdown)==null?void 0:d.inference)||"观察作者如何从前提到结论推进论证。",conclusion:typeof t.conclusion=="string"&&t.conclusion.trim()?t.conclusion.trim():((c=s.logicBreakdown)==null?void 0:c.conclusion)||"提炼本段最核心的哲学断言。"},keyWords:l.length>0?l:s.keyWords,hiddenTarget:typeof e.hiddenTarget=="string"&&e.hiddenTarget.trim()?e.hiddenTarget.trim():s.hiddenTarget||"结合该作者所处时代思潮，思考本段正在回应哪一种常见误解或对立学派。",microCheck:n&&typeof n.question=="string"&&g.length>=2?{question:n.question,options:g.some(o=>o.isCorrect)?g:g.map((o,m)=>({...o,isCorrect:m===0}))}:s.microCheck}}async function $(s,r,a,e,t){const i=e+1,l=e+a.length,n=a.map((h,y)=>`【第 ${e+y+1} 段】
${h.chinese.slice(0,2200)}`).join(`

`),g=t?`  "intro": "2 句精炼导读（60字内）",
  "readingTips": "1–2 句细读抓手（60字内）",
`:"",p={role:"system",content:`你是一位严谨的哲学细读导师。用户已提供自建原典文本中的第 ${i}–${l} 段（共 ${a.length} 段），请为每段补全精炼的四维精解 JSON。
重要规则：
1. 严禁输出 chinese 原文字段（系统已在本地保留原段正文），请只输出精解字段；
2. 每项必须带准确的 "index"（整数，对应用户标注的段号 ${i} 到 ${l}）；
3. 保持精炼以防冗长：logicBreakdown 的 premise / inference / conclusion 各 25–60 字；keyWords 输出 1–2 个词条，每条 nuance 30–60 字；hiddenTarget 30–60 字；microCheck 的每条 explanation 20–45 字；
4. 必须严格只输出合法 JSON 对象；所有双引号内禁止出现未转义换行符或未转义英文双引号（如需引用请用中文弯引号“”或单引号，换行请用 \\n）。

返回结构如下：
{
${g}  "passages": [
    {
      "index": ${i},
      "marker": "段落标号",
      "heading": "本段小标题",
      "original": "如能确认原语核心短句请填写，否则留空字符串",
      "originalLang": "原语种（可选）",
      "keySentence": "摘自本段的最关键一句论点句",
      "logicBreakdown": { "premise": "前提（25–60字）", "inference": "推论（25–60字）", "conclusion": "结论（25–60字）" },
      "keyWords": [ { "word": "中文词", "original": "原语或拼音", "nuance": "哲学分量解析（30–60字）" } ],
      "hiddenTarget": "本段隐形反驳对象（30–60字）",
      "microCheck": {
        "question": "检验是否读懂弦外之音的问题",
        "options": [
          { "label": "正确选项", "isCorrect": true, "explanation": "简短解析（20–45字）" },
          { "label": "干扰选项", "isCorrect": false, "explanation": "简短解析（20–45字）" }
        ]
      }
    }
  ]
}`},d=`著作：${r.workTitle}
作者：${r.authorName}
原语种：${r.originalLang}

请仅为以下第 ${i}–${l} 段补全四维精解（不要在输出中重复原段正文）：
${n}`,c=await C(s,[p,{role:"user",content:d}],{autoContinue:!1,jsonMode:!0}),o=S(c);if(!Array.isArray(o.passages)||o.passages.length===0)throw new Error(`第 ${i}–${l} 段返回结果缺少有效 passages 数组，请重试。`);const m=o.passages.filter(h=>!!(h&&typeof h=="object")),f=a.map((h,y)=>{const u=e+y+1,w=m.find(k=>typeof k.index=="number"&&Math.round(k.index)===u)??m[y];return x(h,w,u)});return{intro:t&&typeof o.intro=="string"&&o.intro.trim()?o.intro.trim():void 0,readingTips:t&&typeof o.readingTips=="string"&&o.readingTips.trim()?o.readingTips.trim():void 0,passages:f}}async function N(s,r,a){const e=r.passages.length;if(e===0)return r;const t=2,i=[...r.passages];let l=r.intro,n=r.readingTips;for(let g=0;g<e;g+=t){const p=Math.min(g+t,e),d=r.passages.slice(g,p),c=g===0;a==null||a({completed:g,total:e,batchStart:g+1,batchEnd:p});try{const o=await $(s,r,d,g,c);o.intro&&(l=o.intro),o.readingTips&&(n=o.readingTips),o.passages.forEach((m,f)=>{i[g+f]=m})}catch(o){const m=o instanceof Error?o.message:"";if(d.length>1&&m.includes("finish_reason: length"))for(let f=0;f<d.length;f+=1){const h=g+f;a==null||a({completed:h,total:e,batchStart:h+1,batchEnd:h+1});const y=await $(s,r,[d[f]],h,c&&f===0);y.intro&&(l=y.intro),y.readingTips&&(n=y.readingTips),i[h]=y.passages[0]}else throw o}}return a==null||a({completed:e,total:e,batchStart:e,batchEnd:e}),{...r,intro:l,readingTips:n,passages:i}}export{j as c,N as e,E as g,A as p};
