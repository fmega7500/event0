'use client';

import { SessionProvider, sessionProvider } from "next-auth/react";

export default function AuthProvider(props) {

    return (
        <SessionProvider>
            {props.children}
        </SessionProvider>
    )

}