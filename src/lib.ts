import {getCollection} from 'astro:content';
import {localePath,type Locale} from './i18n';
export const listPosts=async(lang:Locale='ko')=> { const all=await getCollection('posts'); return all.filter(p=>p.data.lang==='ko').map(p=>all.find(q=>q.data.lang===lang&&q.data.slug===p.data.slug)??p).sort((a,b)=>b.data.date.valueOf()-a.data.date.valueOf()); };
export const postUrl=(slug:string,lang:Locale='ko')=>localePath('/posts/'+encodeURIComponent(slug)+'/',lang);
export const formatDate=(date:Date)=> new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(date).replaceAll('-','.');
export const postYear=(date:Date)=>new Intl.DateTimeFormat('en',{timeZone:'Asia/Seoul',year:'numeric'}).format(date);
export function readingMinutes(body=''){
 const prose=body.replace(/^```[\s\S]*?^```.*$/gm,'').replace(/!\[[^\]]*\]\([^)]*\)/g,'').replace(/\[([^\]]+)\]\([^)]*\)/g,'$1').replace(/<[^>]*>/g,'');
 const eastAsian=prose.match(/[\p{Script=Hangul}\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/gu)?.length??0;
 const western=prose.replace(/[\p{Script=Hangul}\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/gu,' ').match(/[\p{L}\p{N}]+/gu)?.length??0;
 const codeLines=(body.match(/^```[\s\S]*?^```.*$/gm)??[]).reduce((n,block)=>n+Math.max(0,block.split('\n').length-2),0);
 return Math.max(1,Math.ceil(eastAsian/500+western/220+codeLines/35));
}
export const description=(body='')=>body.replace(/^```[\s\S]*?^```/gm,'').replace(/<[^>]*>/g,'').replace(/^\s*#+.*$/gm,'').replace(/`[^\n]*`/g,'').replace(/!\[[^\]]*\]\([^)]*\)/g,'').replace(/\[([^\]]+)\]\([^)]*\)/g,'$1').replace(/[*_>#]/g,'').replace(/\s+/g,' ').trim().slice(0,118);
export const contributions=[
  {name:'NestJS',title:'MQTT 와일드카드 토픽 필터 경계 수정',desc:'특수 토픽과 공유 구독의 매칭 동작을 수정하고 회귀 테스트를 추가했습니다.',date:'2026.10.22',status:'Merged · Released',url:'https://github.com/nestjs/nest/pull/18221',ref:'#18221'},
  {name:'Bull Board',title:'한국어 UI 및 로케일 지원',desc:'큐 대시보드에 한국어 메시지와 언어 및 날짜 형식 설정을 추가했습니다.',date:'2025.10.12',status:'Merged · Released',url:'https://github.com/felixmosh/bull-board/pull/1014',ref:'#1014'},
  {name:'Sentry MCP for Zed',title:'Sentry MCP 서버 실행 방식 개선',desc:'패키지 실행 파일을 사용하도록 수정하고 자체 호스팅 설정 호환성을 유지했습니다.',date:'2026.11.15',status:'Source released',url:'https://github.com/fabric0de/sentry-mcp-server-zed/pull/5',ref:'#5'},
];
export const projects=[
  {name:'Rowick',type:'Open source',desc:'React, Vue, Svelte에서 활용할 수 있는 타입 기반 데이터 그리드.',url:'https://github.com/Goatshave/rowick',tech:'TypeScript / UI'},
  {name:'Sentry MCP Server for Zed',type:'Developer tool',desc:'Zed 에디터에서 Sentry MCP 서버를 사용할 수 있도록 연결하는 확장.',url:'https://github.com/fabric0de/sentry-mcp-server-zed',tech:'Rust / MCP'},
  {name:'Cross-Editor Configuration Sync',type:'Developer tool',desc:'에디터 설정 동기화를 위한 오픈소스 프로젝트.',url:'https://github.com/fabric0de/Cross-Editor-Configuration-Sync',tech:'TypeScript'},
];
const ossEn=[
 ['Fix MQTT wildcard topic-filter boundaries','Corrected matching for special topics and shared subscriptions, adding regression tests.'],
 ['Korean UI and locale support','Added Korean messages and language and date-format support to the queue dashboard.'],
 ['Improve the Sentry MCP server startup','Switched to the package executable while preserving self-hosted configuration compatibility.']
];
const ossJa=[
 ['MQTT ワイルドカードの境界動作を修正','特殊トピックと共有サブスクリプションのマッチングを修正し、回帰テストを追加しました。'],
 ['韓国語 UI とロケールのサポート','キューダッシュボードに韓国語メッセージと言語・日付形式のサポートを追加しました。'],
 ['Sentry MCP サーバー起動方法を改善','パッケージの実行ファイルを使う方式に変更し、セルフホスト設定との互換性を維持しました。']
];
export const localizedContributions=(lang:Locale)=>contributions.map((c,i)=>({...c,title:lang==='ko'?c.title:(lang==='en'?ossEn:ossJa)[i][0],desc:lang==='ko'?c.desc:(lang==='en'?ossEn:ossJa)[i][1]}));
const projectEn=['A typed data grid for React, Vue, and Svelte.','Connects the Sentry MCP server to the Zed editor.','An open-source project for syncing editor configuration.'];
const projectJa=['React、Vue、Svelte で使える型付きデータグリッド。','Zed エディターを Sentry MCP サーバーに接続する拡張。','エディターの設定を同期するオープンソースプロジェクト。'];
export const localizedProjects=(lang:Locale)=>projects.map((p,i)=>({...p,desc:lang==='ko'?p.desc:(lang==='en'?projectEn:projectJa)[i]}));
