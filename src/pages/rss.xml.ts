import rss from '@astrojs/rss';
import {liveJournal} from '../journal-config';
import {listPosts,postUrl,description} from '../lib';
export async function GET(context:any){return rss({title:'fabric0de',description:'김정현의 개발 기록',site:context.site,items:(liveJournal?[]:await listPosts()).map(p=>({title:p.data.title,pubDate:p.data.date,description:description(p.body),link:postUrl(p.data.slug)}))});}
