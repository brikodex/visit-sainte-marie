import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Detail } from '../../../components/guide';
import { publicEntries, localized } from '../../../lib/catalog';
export const dynamicParams = false;
export function generateStaticParams(){return publicEntries.map(item=>({slug:item.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const item=publicEntries.find(x=>x.slug===slug);if(!item)return{};return{title:localized(item.name,'fr'),description:localized(item.description,'fr'),openGraph:{title:localized(item.name,'fr'),description:localized(item.description,'fr'),images:(item.media as {cover?:string}).cover?[{url:(item.media as {cover:string}).cover}]:[]},alternates:{canonical:`/fiche/${slug}`}};}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const item=publicEntries.find(x=>x.slug===slug);if(!item)return notFound();return <Detail item={item}/>;}
