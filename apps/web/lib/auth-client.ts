import { createAuthClient } from "better-auth/react"
import { Auth } from "./auth"
import { inferAdditionalFields } from "better-auth/client/plugins"
export const authClient = createAuthClient({
    /** The base URL of the server (optional if you're using the same domain) */
   baseURL: process.env.NEXT_PUBLIC_APP_URL ,
    plugins: [inferAdditionalFields<Auth>()],
})