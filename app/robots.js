import { siteUrl } from '../lib/site.mjs';
export default function robots(){const production=process.env.VERCEL_ENV?process.env.VERCEL_ENV==='production':process.env.NODE_ENV==='production';return {rules:production?{userAgent:'*',allow:'/',disallow:['/api/']}:{userAgent:'*',disallow:'/'},sitemap:`${siteUrl()}/sitemap.xml`}}
