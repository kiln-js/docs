// examples/kiln-docs/app/virtual.d.ts
declare module "virtual:kiln-routes" {
    import type { ClientRoute } from "@kiln-js/client";
    const routes: ClientRoute[];
    export default routes;
}