import{a as Z}from"./data-philosophers-modern-DKBYy3F7.js";import{c as x}from"./AiSettingsModal-V7AY4Rbk.js";const O=/^[\s[\]()（）〔〕【】*†‡§#0-9a-zA-Z注译校①-⑳❶-❿.,-]+$/,J=/\b(?:footnote-?ref|note-?ref|noteref|page-?break|page-?num|pagenum)\b/i;function ae(i){i.querySelectorAll("script, style, svg, noscript, iframe, template, math, rt, rp").forEach(e=>e.remove()),i.querySelectorAll("sup").forEach(e=>{const r=(e.textContent??"").trim();(r.length===0||r.length<=10&&O.test(r))&&e.remove()}),i.querySelectorAll("a, span, div").forEach(e=>{if(!e.parentNode||e.tagName.toLowerCase()!=="a"&&e.querySelector("p, li, blockquote, h1, h2, h3"))return;const r=(e.getAttribute("epub:type")??"").toLowerCase(),o=(e.getAttribute("role")??"").toLowerCase(),t=typeof e.className=="string"?e.className:e.getAttribute("class")??"";(r.includes("noteref")||r.includes("pagebreak")||o.includes("doc-noteref")||o.includes("doc-pagebreak")||J.test(t))&&(e.textContent??"").trim().length<=16&&e.remove()})}function se(i){return i.replace(/<!--[\s\S]*?-->/g,"").replace(/<(script|style|svg|noscript|head|iframe|template|math|rt|rp)\b[^>]*>[\s\S]*?<\/\1>/gi,"").replace(/<sup\b[^>]*>([\s\S]*?)<\/sup>/gi,(e,r)=>{const o=r.replace(/<[^>]+>/g,"").trim();return o.length===0||o.length<=10&&O.test(o)?"":e}).replace(/<a\b[^>]*(?:noteref|footnote|page-?break|page-?num)[^>]*>([\s\S]*?)<\/a>/gi,(e,r)=>r.replace(/<[^>]+>/g,"").trim().length<=16?"":e)}function G(i){return i.replace(/&nbsp;/gi," ").replace(/&ensp;/gi," ").replace(/&emsp;/gi," ").replace(/&thinsp;/gi," ").replace(/&ldquo;/gi,"“").replace(/&rdquo;/gi,"”").replace(/&lsquo;/gi,"‘").replace(/&rsquo;/gi,"’").replace(/&mdash;/gi,"—").replace(/&ndash;/gi,"–").replace(/&hellip;/gi,"…").replace(/&middot;/gi,"·").replace(/&quot;/gi,'"').replace(/&apos;|&#39;/gi,"'").replace(/&lt;/gi,"<").replace(/&gt;/gi,">").replace(/&amp;/gi,"&").replace(/&#x([0-9a-fA-F]+);/g,(e,r)=>{const o=parseInt(r,16);return Number.isFinite(o)&&o>0&&o<=1114111?String.fromCodePoint(o):""}).replace(/&#(\d+);/g,(e,r)=>{const o=parseInt(r,10);return Number.isFinite(o)&&o>0&&o<=1114111?String.fromCodePoint(o):""})}function v(i){if(!i)return"";let e=i.replace(/[\u200B-\u200D\uFEFF\u2060\u00AD\uFFFD]/g,"").replace(/\u00a0/g," ").replace(/<br\s*\/?>/gi,`
`).replace(/<\/?[a-zA-Z][a-zA-Z0-9:-]*(?:\s+[^<>]*)?\/?>/g,"");return e=G(e),e=e.replace(/!\[[^\]]*\]\([^)]*\)/g,"").replace(/\[\^[^\]]+\]/g,"").replace(/\[([^\]]+)\]\([^)]*\)/g,"$1").replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g,"$1").replace(/\{#[^}]+\}/g,"").replace(/(\*\*|__)(.*?)\1/g,"$2").replace(/~~(.*?)~~/g,"$1").replace(/`([^`]+)`/g,"$1").replace(/^\s*>\s?/gm,"").replace(/\[(?:注|译注|校注|原注|按|p\.?|pp\.?)?\s*\d{1,4}\]/gi,"").replace(/〔(?:注|译注|校注|页)?\s*\d{1,4}〕/g,"").replace(/【(?:注|译注|校注|原注|页)\s*\d{1,4}】/g,"").replace(/[（(](?:注|译注|校注|p\.?)\s*\d{1,4}[)）]/gi,"").replace(/[\u2460-\u2473\u2776-\u277F]/g,"").replace(/[†‡]/g,"").replace(/([。！？，、；：”’》）,.!?;:])\s*\*(?!\*)/g,"$1").replace(/([a-zA-Z]{2,})-\s+([a-z]{2,})/g,"$1$2").replace(/\u3000+/g," ").replace(/[ \t]+/g," ").replace(/ *\n */g,`
`).replace(/\n{3,}/g,`

`).trim(),e}const K=["我们","他们","她们","它们","一个","不是","可以","因为","所以","但是","如果","这个","那个","没有","已经","认为","通过","虽然","因此","然而","时候","问题","世界","存在","自己","应该","或者","并且","为了","由于"],P=/[之乎者也矣焉哉曰谓夫盖乃遂莫弗毋岂]/g,U=/何以|是以|所谓|然则|不可|未尝|吾尝|君子|无为|故曰|夫子/g;function Y(i){if(/[\u0370-\u03FF\u1F00-\u1FFF]/.test(i))return"古希腊语";if(/[äöüßÄÖÜ]/.test(i)&&/\b(?:der|die|das|und|ist|nicht|von|ein|eine|sich)\b/i.test(i))return"德语";if(/[éèêëàâùûôîçœæÉÈÊËÀÂ]/.test(i)&&/\b(?:le|la|les|des|est|que|qui|dans|pour|pas|une)\b/i.test(i))return"法语";if(/\b(?:est|non|et|sed|quod|cum|esse|ergo|atque|enim|autem|vel|nihil|rerum)\b/i.test(i)){const e=(i.match(/\b(?:est|non|et|sed|quod|cum|esse|ergo|atque|enim|autem|vel|nihil|rerum|animus|natura|ratio)\b/gi)??[]).length,r=(i.match(/\b(?:the|and|that|with|from|this|have|which|their|would|about|being)\b/gi)??[]).length;if(e>=3&&e>r)return"拉丁语"}return/[\u3040-\u30FF]/.test(i)?"日语":/[a-zA-Z]/.test(i)?"英语":"外文"}function Q(i){const e=i.trim().slice(0,3e3);if(!e)return{kind:"modern-zh",detectedLang:"中文",needsReadableTranslation:!1,badgeLabel:"现代中文 · 净洗保留原书正文"};const r=(e.match(/[\u4E00-\u9FFF]/g)??[]).length,o=(e.match(/[A-Za-z\u00C0-\u024F\u0370-\u03FF\u1F00-\u1FFF\u3040-\u30FF]/g)??[]).length,t=r+o;if(t>0&&o/t>=.45&&r<40){const h=Y(e);return{kind:"foreign",detectedLang:h,needsReadableTranslation:!0,badgeLabel:`检测到外文（${h}）· 自动现代中文精译 + 保留净洗原文`}}let n=0;for(const h of K)e.includes(h)&&(n+=1);const p=(e.match(/的|了|吗|呢|啊|吧/g)??[]).length,a=(e.match(P)??[]).length,c=(e.match(U)??[]).length,g=Math.max(1,r),u=(a+c*2)/g,l=n+p*.45;return r>=12&&(u>=.055&&l<g*.025||a>=4&&p===0&&n<=1)?{kind:"classical-zh",detectedLang:"古汉语",needsReadableTranslation:!0,badgeLabel:"检测到古文（文言）· 自动白话精译 + 保留净洗原文"}:{kind:"modern-zh",detectedLang:"中文",needsReadableTranslation:!1,badgeLabel:"现代中文 · 净洗保留原书正文（可切易读精译）"}}function V(i,e){const r=i.map(c=>c.trim()).filter(Boolean);if(r.length===0)return[];if(r.length===1){const c=r[0];if(c.length<=380)return[c];const g=Math.min(e,Math.max(2,Math.round(c.length/280))),u=c.match(/[^。！？.!?\n]+[。！？.!?\n]?/g)??[c];if(u.length<=1)return[c];const l=c.length,h=[];let m="";for(let f=0;f<u.length;f+=1){const y=u[f],s=u.length-f,d=g-h.length,L=l/g;m&&d>1&&(m.length+y.length>L*1.18||s<d)?(h.push(m.trim()),m=y):m+=y}return m.trim()&&h.push(m.trim()),h.length>0?h:[c]}if(r.length<=e)return r;const o=r.reduce((c,g)=>c+g.length,0),t=[];let n=[],p=0,a=0;for(let c=0;c<r.length;c+=1){const g=r[c],u=r.length-c,l=e-t.length;if(n.length>0&&l>1){const m=(o-a)/l,f=u<=l-1,y=p>=m*.82&&Math.abs(p-m)<=Math.abs(p+g.length-m);(f||y)&&(t.push(n.join(`
`)),n=[],p=0)}n.push(g),p+=g.length,a+=g.length}return n.length>0&&t.push(n.join(`
`)),t}function B(i,e){const r=`${i} ${e}`.toLowerCase(),o=Z.find(t=>{const n=t.name.split("（")[0].trim().toLowerCase(),p=n.includes("·")?n.split("·").pop().trim():n,a=t.foreignName.toLowerCase().split(/\s+/).filter(c=>c.length>=4);return n.length>=2&&r.includes(n)||p.length>=2&&r.includes(p)||a.some(c=>r.includes(c))});return o?{id:o.id,eraId:o.eraId}:{}}function X(i){let e="",r=!1,o=!1;for(let t=0;t<i.length;t+=1){const n=i[t],p=n.charCodeAt(0);if(r){if(o){o=!1,n==='"'||n==="\\"||n==="/"||n==="b"||n==="f"||n==="n"||n==="r"||n==="t"?e+="\\"+n:n==="u"&&/^[0-9a-fA-F]{4}$/.test(i.slice(t+1,t+5))?(e+="\\u"+i.slice(t+1,t+5),t+=4):n===`
`?e+="\\n":n==="\r"?(i[t+1]===`
`&&(t+=1),e+="\\n"):n==="	"?e+="\\t":p<32||(e+="\\\\"+n);continue}if(n==="\\"){o=!0;continue}if(n==='"'){r=!1,e+=n;continue}if(n===`
`){e+="\\n";continue}if(n==="\r"){i[t+1]===`
`&&(t+=1),e+="\\n";continue}if(n==="	"){e+="\\t";continue}if(p<32)continue;e+=n}else if(n==='"')r=!0,e+=n;else if(n===","){let a=t+1;for(;a<i.length&&/\s/.test(i[a]);)a+=1;if(i[a]==="}"||i[a]==="]")continue;e+=n}else e+=n}return o&&(e+="\\\\"),e}function ee(i){const e=i.trim().replace(/^```(?:json)?\s*/i,"").replace(/\s*```$/i,"").trim(),r=e.indexOf("{"),o=e.lastIndexOf("}");if(r===-1||o===-1||o<=r)throw new Error("模型未返回有效的 JSON 结构，请重试或换一个更具体的书名/主题。");const t=e.slice(r,o+1);try{return JSON.parse(t)}catch{const n=X(t);try{return JSON.parse(n)}catch{throw new Error("AI 返回的数据格式存在瑕疵（已尝试自动修复控制字符与标点仍失败），请重试一次或缩短输入内容。")}}}function H(i){return ee(i)}function te(i,e){if(!Array.isArray(i)||i.length===0)throw new Error("返回结果缺少有效段落，请重试。");return i.slice(0,6).map((r,o)=>{const t=r&&typeof r=="object"?r:{},n=t.logicBreakdown&&typeof t.logicBreakdown=="object"?t.logicBreakdown:{},p=typeof t.chinese=="string"&&t.chinese.trim()?t.chinese.trim():"（待补全正文）",c=(Array.isArray(t.keyWords)?t.keyWords:[]).filter(l=>!!(l&&typeof l=="object")).slice(0,3).map(l=>({word:typeof l.word=="string"?l.word:"关键词",original:typeof l.original=="string"?l.original:"",nuance:typeof l.nuance=="string"?l.nuance:""})),g=t.microCheck&&typeof t.microCheck=="object"?t.microCheck:null,u=g&&Array.isArray(g.options)?g.options.filter(l=>!!(l&&typeof l=="object")).slice(0,3).map(l=>({label:typeof l.label=="string"?l.label:"选项",isCorrect:!!l.isCorrect,explanation:typeof l.explanation=="string"?l.explanation:""})):[];return{id:`${e}-p${o+1}`,marker:typeof t.marker=="string"&&t.marker.trim()?t.marker.trim():`§${o+1}`,heading:typeof t.heading=="string"&&t.heading.trim()?t.heading.trim():`第 ${o+1} 段精读`,chinese:p,original:typeof t.original=="string"&&t.original.trim()?t.original.trim():void 0,originalLang:typeof t.originalLang=="string"&&t.originalLang.trim()?t.originalLang.trim():void 0,keySentence:typeof t.keySentence=="string"&&t.keySentence.trim()?t.keySentence.trim():p.split(/[。！？]/)[0]||p.slice(0,40),logicBreakdown:{premise:typeof n.premise=="string"&&n.premise.trim()?n.premise.trim():"识别本段出发前提与背景设定。",inference:typeof n.inference=="string"&&n.inference.trim()?n.inference.trim():"观察作者如何从前提到结论推进论证。",conclusion:typeof n.conclusion=="string"&&n.conclusion.trim()?n.conclusion.trim():"提炼本段最核心的哲学断言。"},keyWords:c,hiddenTarget:typeof t.hiddenTarget=="string"&&t.hiddenTarget.trim()?t.hiddenTarget.trim():"结合该作者所处时代思潮，思考本段正在回应哪一种常见误解或对立学派。",microCheck:g&&typeof g.question=="string"&&u.length>=2?{question:g.question,options:u.some(l=>l.isCorrect)?u:u.map((l,h)=>({...l,isCorrect:h===0}))}:void 0}})}async function ce(i,e,r){var m,f,y,s;const o=e.query.trim();if(!o)throw new Error("请输入想要精读的书名、章节或哲学主题。");if((m=e.pastedText)!=null&&m.trim()){const d=e.cleanMarkers!==!1,L=e.pastedText.split(/\n{2,}/).map(w=>d?v(w):w.trim()).filter(Boolean),S=e.mergeToTargetCount!==!1?V(L,e.passageCount):L.slice(0,12),b=S.join(`

`),k=Q(b),$=e.readableMode??"auto",T=$==="translate"?!0:$==="preserve"?!1:k.needsReadableTranslation,C=o.split(/\s*·\s*/).map(w=>w.trim()).filter(Boolean),A=C.length>=2?C[0]:o,W=C.length>=2?C.slice(1).join(" · "):void 0,I=A.startsWith("《")?A:`《${A}》`,N=((f=e.authorHint)==null?void 0:f.trim())||"哲学家",M=`custom-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,E=B(N,`${I} ${W??""}`),_=k.kind==="foreign"?k.detectedLang:k.kind==="classical-zh"?"古汉语":"原书选段",R=S.map((w,F)=>{var q;const D=((q=w.split(/[。！？.!?\n]/)[0])==null?void 0:q.trim())||w.slice(0,36);return{id:`${M}-p${F+1}`,marker:`选段 ${F+1}`,heading:`第 ${F+1} 段 · 精读`,chinese:T?"（待生成易读现代中文精译）":w,original:T?w:void 0,originalLang:T?_:void 0,keySentence:T?"":D,logicBreakdown:{premise:"",inference:"",conclusion:""},keyWords:[],hiddenTarget:""}}),z={id:M,title:W?`${A.replace(/^《|》$/g,"")} · ${W}`:`${I} · 主题细读`,workTitle:I,originalWorkTitle:I,philosopherId:E.id,authorName:N,eraId:E.eraId,period:"自选扩展",difficulty:"进阶",estimatedMinutes:Math.max(6,R.length*4),originalLang:k.kind==="modern-zh"?"中文":k.detectedLang,copyrightMode:"custom",intro:`围绕「${I}」选段生成的四维细读专题。`,readingTips:"对照原书选段与现代中文精译，拆解逻辑骨架与隐形对手。",passages:R,isCustom:!0,createdAt:Date.now()};return ne(i,z,r,{translateFromOriginal:T,includeFullMetadata:!0,queryHint:o})}const t={role:"system",content:`你是一位严谨、擅长把艰深原典拆解得通透迷人的哲学导师。请根据用户提供的「书名 / 章节 / 主题」，生成一份可直接用于双栏文本细读工作台的结构化 JSON 对象。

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
}`},n=[`请为以下目标生成 ${e.passageCount} 个适合逐段精读的核心片段：`,`- 书名 / 章节 / 主题：${o}`];(y=e.authorHint)!=null&&y.trim()&&n.push(`- 作者提示：${e.authorHint.trim()}`);const p=await x(i,[t,{role:"user",content:n.join(`
`)}],{autoContinue:!1,jsonMode:!0}),a=H(p),c=`custom-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,g=typeof a.authorName=="string"&&a.authorName.trim()?a.authorName.trim():((s=e.authorHint)==null?void 0:s.trim())||"哲学家",u=typeof a.workTitle=="string"&&a.workTitle.trim()?a.workTitle.trim():o.startsWith("《")?o:`《${o}》`,l=B(g,`${o} ${u}`),h=a.difficulty==="入门"||a.difficulty==="硬核"?a.difficulty:"进阶";return{id:c,title:typeof a.title=="string"&&a.title.trim()?a.title.trim():`${u} · 主题细读`,workTitle:u,originalWorkTitle:typeof a.originalWorkTitle=="string"&&a.originalWorkTitle.trim()?a.originalWorkTitle.trim():u,philosopherId:l.id,authorName:g,eraId:l.eraId,period:typeof a.period=="string"&&a.period.trim()?a.period.trim():"自选扩展",difficulty:h,estimatedMinutes:typeof a.estimatedMinutes=="number"&&a.estimatedMinutes>0?Math.round(a.estimatedMinutes):e.passageCount*4,originalLang:typeof a.originalLang=="string"&&a.originalLang.trim()?a.originalLang.trim():"中文",copyrightMode:a.copyrightMode==="public-domain"?"public-domain":"guided-excerpt",intro:typeof a.intro=="string"&&a.intro.trim()?a.intro.trim():`围绕「${o}」自动生成的经典细读专题，可配合逐段批注与苏格拉底对话进一步深化理解。`,readingTips:typeof a.readingTips=="string"&&a.readingTips.trim()?a.readingTips.trim():"点击左侧任意段落即可联动右侧逻辑拆骨、原语考据与微检；也可就段落随时向作者发问。",passages:te(a.passages,c),isCustom:!0,createdAt:Date.now()}}function le(i){var l,h;const e=i.workTitle.trim()||"自选经典",r=e.startsWith("《")?e:`《${e}》`,o=i.authorName.trim()||"未知作者",t=`custom-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,n=B(o,`${r} ${i.title??""}`),p=i.cleanMarkers!==!1,a=i.rawText.split(/\n{2,}/).map(m=>p?v(m):m.trim()).filter(Boolean);let c=a;if(a.length===1&&a[0].length>260){const m=a[0].match(/[^。！？.!?]+[。！？.!?]?/g)??[a[0]];c=[];let f="";for(const y of m)f.length+y.length>220&&f?(c.push(f.trim()),f=y):f+=y;f.trim()&&c.push(f.trim())}const g=c.slice(0,12);if(g.length===0)throw new Error("请粘贴至少一段想要精读的原文或译文。");const u=g.map((m,f)=>{var s,d;const y=((s=m.split(/[。！？]/)[0])==null?void 0:s.trim())||m.slice(0,36);return{id:`${t}-p${f+1}`,marker:`自选 §${f+1}`,heading:`第 ${f+1} 段 · 待精解`,chinese:m,originalLang:((d=i.originalLang)==null?void 0:d.trim())||void 0,keySentence:y,logicBreakdown:{premise:"离线自建段落：可先在下方批注中写下作者这段话的出发假设。",inference:"提示：配置 AI API Key 后点击工作台顶部「AI 补全四维精解」即可自动拆骨。",conclusion:y},keyWords:[],hiddenTarget:"思考：这段文字正在回应什么常见偏见或哪一位哲学对手？"}});return{id:t,title:((l=i.title)==null?void 0:l.trim())||`${r} · 个人细读`,workTitle:r,originalWorkTitle:r,philosopherId:n.id,authorName:o,eraId:n.eraId,period:"离线自建",difficulty:"进阶",estimatedMinutes:Math.max(5,u.length*3),originalLang:((h=i.originalLang)==null?void 0:h.trim())||"中文",copyrightMode:"custom",intro:`由你手动导入的「${r}」精读文本，已自动切分为 ${u.length} 个段落。支持逐段批注、划句收藏及一键 AI 补全四维精解。`,readingTips:"先自己逐段标出前提与疑问并写下批注；若已配置 BYOK API Key，可点击右上角「AI 补全四维精解」获得深度拆解。",passages:u,isCustom:!0,createdAt:Date.now()}}function ie(i,e,r,o){var h,m,f,y;const t=e??{},n=t.logicBreakdown&&typeof t.logicBreakdown=="object"?t.logicBreakdown:{},a=(Array.isArray(t.keyWords)?t.keyWords:[]).filter(s=>!!(s&&typeof s=="object")).slice(0,3).map(s=>({word:typeof s.word=="string"?s.word:"关键词",original:typeof s.original=="string"?s.original:"",nuance:typeof s.nuance=="string"?s.nuance:""})),c=t.microCheck&&typeof t.microCheck=="object"?t.microCheck:null,g=c&&Array.isArray(c.options)?c.options.filter(s=>!!(s&&typeof s=="object")).slice(0,3).map(s=>({label:typeof s.label=="string"?s.label:"选项",isCorrect:!!s.isCorrect,explanation:typeof s.explanation=="string"?s.explanation:""})):[],u=o&&typeof t.chinese=="string"&&t.chinese.trim()?t.chinese.trim():o&&i.original||i.chinese,l=((h=u.split(/[。！？]/)[0])==null?void 0:h.trim())||u.slice(0,40);return{id:i.id,marker:typeof t.marker=="string"&&t.marker.trim()?t.marker.trim():i.marker||`§${r}`,heading:typeof t.heading=="string"&&t.heading.trim()?t.heading.trim():i.heading||`第 ${r} 段精读`,chinese:u,original:o?i.original:typeof t.original=="string"&&t.original.trim()?t.original.trim():i.original,originalLang:o?i.originalLang||(typeof t.originalLang=="string"&&t.originalLang.trim()?t.originalLang.trim():void 0):typeof t.originalLang=="string"&&t.originalLang.trim()?t.originalLang.trim():i.originalLang,keySentence:typeof t.keySentence=="string"&&t.keySentence.trim()?t.keySentence.trim():i.keySentence||l,logicBreakdown:{premise:typeof n.premise=="string"&&n.premise.trim()?n.premise.trim():((m=i.logicBreakdown)==null?void 0:m.premise)||"识别本段出发前提与背景设定。",inference:typeof n.inference=="string"&&n.inference.trim()?n.inference.trim():((f=i.logicBreakdown)==null?void 0:f.inference)||"观察作者如何从前提到结论推进论证。",conclusion:typeof n.conclusion=="string"&&n.conclusion.trim()?n.conclusion.trim():((y=i.logicBreakdown)==null?void 0:y.conclusion)||"提炼本段最核心的哲学断言。"},keyWords:a.length>0?a:i.keyWords,hiddenTarget:typeof t.hiddenTarget=="string"&&t.hiddenTarget.trim()?t.hiddenTarget.trim():i.hiddenTarget||"结合该作者所处时代思潮，思考本段正在回应哪一种常见误解或对立学派。",microCheck:c&&typeof c.question=="string"&&g.length>=2?{question:c.question,options:g.some(s=>s.isCorrect)?g:g.map((s,d)=>({...s,isCorrect:d===0}))}:i.microCheck}}async function j(i,e,r,o,t,n){const p=!!n.translateFromOriginal,a=t&&!!n.includeFullMetadata,c=o+1,g=o+r.length,u=r.map((k,$)=>{const T=p&&k.original||k.chinese;return`【第 ${o+$+1} 段】
${T.slice(0,2600)}`}).join(`

`),l=a?`  "title": "吸引人的细读专题标题（10–20字）",
  "originalWorkTitle": "原语书名及年份（如无法确定则填中文书名）",
  "period": "写作年代",
  "difficulty": "入门 或 进阶 或 硬核",
  "originalLang": "真实原著语种（如 古希腊语/拉丁语/德语/法语/英语/古汉语）",
  "intro": "2 句精炼导读（60–90字）",
  "readingTips": "1–2 句细读抓手（40–70字）",
`:t?`  "intro": "2 句精炼导读（60字内）",
  "readingTips": "1–2 句细读抓手（60字内）",
`:"",h=p?'1. 系统已在本地完整保留每段的原书选段（original），严禁在输出中重复 original 原文字段；请为每段输出忠实、流畅、易读的现代中文精译 "chinese"（紧扣原段每一层论点，去除生涩语病与翻译腔，不漏意也不凭空编造）；':"1. 严禁输出 chinese 原文字段（系统已在本地保留净洗后的原段正文），请只输出精解字段与简短原语核心句对照（如能确认）；",m=p?`      "chinese": "忠实流畅易读的现代中文精译（对应本段全部要义）",
`:`      "original": "如能确认外文/古文原语核心短句请填写（1–2 句），否则留空字符串",
      "originalLang": "原语种（可选）",
`,f={role:"system",content:`你是一位严谨、擅长把艰深原典拆解得通透迷人的哲学细读导师。用户已提供自选原书中的第 ${c}–${g} 段（共 ${r.length} 段），请补全与「AI 自动获取精读片段」同等质感的四维精解 JSON。
重要规则：
${h}
2. 每项必须带准确的 "index"（整数，对应用户标注的段号 ${c} 到 ${g}）；
3. 保持精炼以防输出截断：logicBreakdown 的 premise / inference / conclusion 各 25–55 字；keyWords 输出 1–2 个词条，每条 nuance 30–55 字；hiddenTarget 30–55 字；microCheck 的每条 explanation 20–45 字；
4. keySentence 必须摘自${p?"你生成的 chinese 字段中":"本段原文中"}最核心的一句论点句；
5. 必须严格只输出合法 JSON 对象；所有双引号内禁止出现未转义换行符或未转义英文双引号（如需引用请用中文弯引号“”或单引号，换行请用 \\n）。

返回结构如下：
{
${l}  "passages": [
    {
      "index": ${c},
      "marker": "语义化章节标号或核心短引（如 选段 I / §1）",
      "heading": "本段小标题（6–14字）",
${m}      "keySentence": "最核心的一句论点句",
      "logicBreakdown": { "premise": "前提（25–55字）", "inference": "推论（25–55字）", "conclusion": "结论（25–55字）" },
      "keyWords": [ { "word": "中文词", "original": "原语或拼音", "nuance": "译名容易丢失的哲学分量（30–55字）" } ],
      "hiddenTarget": "本段暗中反驳的对立观点或时代成见（30–55字）",
      "microCheck": {
        "question": "检验是否读懂弦外之音的问题",
        "options": [
          { "label": "正确选项", "isCorrect": true, "explanation": "简短解析（20–45字）" },
          { "label": "常见误读干扰项", "isCorrect": false, "explanation": "简短解析（20–45字）" }
        ]
      }
    }
  ]
}`},y=`著作：${e.workTitle}
作者：${e.authorName}
当前识别语种：${e.originalLang}${n.queryHint?`
来源线索：${n.queryHint}`:""}

请基于以下第 ${c}–${g} 段原书选段生成精读内容：
${u}`,s=await x(i,[f,{role:"user",content:y}],{autoContinue:!1,jsonMode:!0}),d=H(s);if(!Array.isArray(d.passages)||d.passages.length===0)throw new Error(`第 ${c}–${g} 段返回结果缺少有效 passages 数组，请重试。`);const L=d.passages.filter(k=>!!(k&&typeof k=="object")),S=r.map((k,$)=>{const T=o+$+1,A=L.find(W=>typeof W.index=="number"&&Math.round(W.index)===T)??L[$];return ie(k,A,T,p)}),b={};return t&&(typeof d.intro=="string"&&d.intro.trim()&&(b.intro=d.intro.trim()),typeof d.readingTips=="string"&&d.readingTips.trim()&&(b.readingTips=d.readingTips.trim()),a&&(typeof d.title=="string"&&d.title.trim()&&(b.title=d.title.trim()),typeof d.originalWorkTitle=="string"&&d.originalWorkTitle.trim()&&(b.originalWorkTitle=d.originalWorkTitle.trim()),typeof d.period=="string"&&d.period.trim()&&(b.period=d.period.trim()),(d.difficulty==="入门"||d.difficulty==="进阶"||d.difficulty==="硬核")&&(b.difficulty=d.difficulty),typeof d.originalLang=="string"&&d.originalLang.trim()&&(b.originalLang=d.originalLang.trim()))),{meta:b,passages:S}}async function ne(i,e,r,o={}){const t=e.passages.length;if(t===0)return e;const n=2,p=[...e.passages];let a=e.title,c=e.originalWorkTitle,g=e.period,u=e.difficulty,l=e.originalLang,h=e.intro,m=e.readingTips;const f=s=>{s.title&&(a=s.title),s.originalWorkTitle&&(c=s.originalWorkTitle),s.period&&(g=s.period),s.difficulty&&(u=s.difficulty),s.originalLang&&(l=s.originalLang),s.intro&&(h=s.intro),s.readingTips&&(m=s.readingTips)};for(let s=0;s<t;s+=n){const d=Math.min(s+n,t),L=e.passages.slice(s,d),S=s===0;r==null||r({completed:s,total:t,batchStart:s+1,batchEnd:d});try{const b=await j(i,e,L,s,S,o);f(b.meta),b.passages.forEach((k,$)=>{p[s+$]=k})}catch(b){const k=b instanceof Error?b.message:"";if(L.length>1&&k.includes("finish_reason: length"))for(let $=0;$<L.length;$+=1){const T=s+$;r==null||r({completed:T,total:t,batchStart:T+1,batchEnd:T+1});const C=await j(i,e,[L[$]],T,S&&$===0,o);f(C.meta),p[T]=C.passages[0]}else throw b}}r==null||r({completed:t,total:t,batchStart:t,batchEnd:t});const y=B(e.authorName,`${e.workTitle} ${a}`);return{...e,title:a,originalWorkTitle:c,period:g,difficulty:u,originalLang:l,intro:h,readingTips:m,philosopherId:e.philosopherId??y.id,eraId:e.eraId??y.eraId,passages:p}}export{se as a,v as b,le as c,Q as d,ne as e,ce as g,ee as p,ae as s};
