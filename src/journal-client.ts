export type Lang='ko'|'en'|'ja';
export type Entry={id:string; slug:string; lang:Lang; title:string; categories:string[]; tags:string[]; excerpt:string; reading_minutes:number; published_at:string; revision:number};
export const ui={
 ko:{loading:'글을 불러오는 중…',retry:'다시 불러오기',error:'지금은 글을 불러올 수 없어요.',gone:'공개된 글을 찾을 수 없어요.',empty:'아직 공개된 글이 없어요.',noMatch:'검색 조건에 맞는 글이 없어요.',tag:'태그',language:'글 언어',preferred:'현재 언어 우선',allLang:'모든 언어',mins:(n:number)=>'약 '+n+'분',count:(n:number)=>n+'개의 글',fallback:'한국어 원문',copy:'복사',copied:'복사됨',close:'닫기',open:'이미지 확대',related:'관련 글'},
 en:{loading:'Loading posts…',retry:'Try again',error:'Posts are temporarily unavailable.',gone:'No published post was found.',empty:'No published posts yet.',noMatch:'No posts match your search.',tag:'Tag',language:'Article language',preferred:'Prefer current language',allLang:'All languages',mins:(n:number)=>'~'+n+' min',count:(n:number)=>n+' posts',fallback:'Korean original',copy:'Copy',copied:'Copied',close:'Close',open:'Enlarge image',related:'Related posts'},
 ja:{loading:'記事を読み込み中…',retry:'再読み込み',error:'現在、記事を読み込めません。',gone:'公開されている記事が見つかりません。',empty:'公開記事はまだありません。',noMatch:'検索条件に一致する記事がありません。',tag:'タグ',language:'記事の言語',preferred:'表示言語を優先',allLang:'すべての言語',mins:(n:number)=>'約'+n+'分',count:(n:number)=>n+'件の記事',fallback:'韓国語の原文',copy:'コピー',copied:'コピー済み',close:'閉じる',open:'画像を拡大',related:'関連記事'}
};
export const langLabel:Record<Lang,string>={ko:'한국어',en:'English',ja:'日本語'};
export const readUrl=(slug:string,lang:Lang)=> (lang==='ko'?'':'/'+lang)+'/read/?'+new URLSearchParams({slug});
export const formatDate=(v:string)=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(v));
export function preferredEntries(data:Entry[],lang:Lang){
 const bySlug=new Map<string,Entry>();
 for(const p of data){const prev=bySlug.get(p.slug);if(!prev||p.lang===lang||(prev.lang!==lang&&p.lang==='ko'))bySlug.set(p.slug,p)}
 return [...bySlug.values()].sort((a,b)=>b.published_at.localeCompare(a.published_at));
}
export function el<K extends keyof HTMLElementTagNameMap>(tag:K,cls='',txt?:string){const node=document.createElement(tag);if(cls)node.className=cls;if(txt!==undefined)node.textContent=txt;return node}
export class ContentError extends Error{constructor(public status:number){super('Content request failed')}}
export async function loadContent<T>(origin:string,path:string):Promise<T> {
 const r=await fetch(origin+path,{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(10000)});
 if(!r.ok)throw new ContentError(r.status);
 return await r.json();
}
