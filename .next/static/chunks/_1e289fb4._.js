(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/components/route-prefetcher.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>RoutePrefetcher
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const CRITICAL_ROUTES = [
    '/',
    '/about',
    '/appointment',
    '/services/electrical',
    '/services/office-setup',
    '/services/home-renovation',
    '/services/furniture'
];
function RoutePrefetcher() {
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RoutePrefetcher.useEffect": ()=>{
            // Prefetch critical routes after initial page load
            const prefetchRoutes = {
                "RoutePrefetcher.useEffect.prefetchRoutes": ()=>{
                    CRITICAL_ROUTES.forEach({
                        "RoutePrefetcher.useEffect.prefetchRoutes": (route)=>{
                            router.prefetch(route);
                        }
                    }["RoutePrefetcher.useEffect.prefetchRoutes"]);
                }
            }["RoutePrefetcher.useEffect.prefetchRoutes"];
            // Delay prefetching to avoid blocking initial page load
            const timer = setTimeout(prefetchRoutes, 1000);
            return ({
                "RoutePrefetcher.useEffect": ()=>clearTimeout(timer)
            })["RoutePrefetcher.useEffect"];
        }
    }["RoutePrefetcher.useEffect"], [
        router
    ]);
    // Prefetch on hover for better UX
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RoutePrefetcher.useEffect": ()=>{
            const handleMouseEnter = {
                "RoutePrefetcher.useEffect.handleMouseEnter": (e)=>{
                    const target = e.target;
                    const link = target.closest('a[href^="/"]');
                    if (link && link.href) {
                        const url = new URL(link.href);
                        router.prefetch(url.pathname);
                    }
                }
            }["RoutePrefetcher.useEffect.handleMouseEnter"];
            // Add hover prefetching to all internal links
            document.addEventListener('mouseenter', handleMouseEnter, true);
            return ({
                "RoutePrefetcher.useEffect": ()=>{
                    document.removeEventListener('mouseenter', handleMouseEnter, true);
                }
            })["RoutePrefetcher.useEffect"];
        }
    }["RoutePrefetcher.useEffect"], [
        router
    ]);
    return null // This component doesn't render anything
    ;
}
_s(RoutePrefetcher, "TvQOAa6MuxS5wkANqefpxaThEc4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = RoutePrefetcher;
var _c;
__turbopack_context__.k.register(_c, "RoutePrefetcher");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/node_modules/next/navigation.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/navigation.js [app-client] (ecmascript)");
}),
]);

//# sourceMappingURL=_1e289fb4._.js.map