"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
export function RouteAnnouncer(){const pathname=usePathname();useEffect(()=>{document.documentElement.lang=localStorage.getItem('visit-locale')==='en'?'en':'fr'},[pathname]);return null;}
