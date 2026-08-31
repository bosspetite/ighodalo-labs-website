import { siteUrl } from '../lib/site.mjs';
export default function sitemap(){return ['','how-it-works','apply','about','contact','privacy','terms'].map(path=>({url:`${siteUrl()}/${path}`,lastModified:new Date()}))}
