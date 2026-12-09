import type { RequestHandler } from "express";
import { getAuth } from "@clerk/express";

export const requireAdmin: RequestHandler = (req, res, next) => {
    
    const auth = getAuth(req);

    // role comes from the session token
    const role = ( auth.sessionClaims as { role?: string } | null )?.role;

    // logged in with Clerk but not an admin, then error out
    if ( role !== "admin" ) {
        res.status(403).json({ error: ["You must be an admin to access this resource."] });
        return;
    }

    next();

}