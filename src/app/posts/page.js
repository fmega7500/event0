'use client';
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";


export default function Posts() {
    const { data: session, status } = useSession({
        required: true,
        onUnauthenticated(){
            redirect('/api/auth/signin?callbackUrl=%2Fposts');
        }
    });
   
    return (
        <>
            { status !== 'authenticated' ?
            <p> Not auth</p>   
            :
            <p>Posts!!!</p>   
        
        }
        </>
    )
}