import GithubProvider from "next-auth/providers/github";
import CredentialsProvider from "next-auth/providers/credentials";
import DBconnect from "@/lib/db";
import User from "@/lib/models/user";
import { passwordCheck } from "@/components/utils";
import { signIn } from "next-auth/react";

export const options = {

    providers: [
        GithubProvider({
            clientId: process.env.GITHUB_ID,
            clientSecret: process.env.GITHUB_SECRET,
        }),
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: {
                    label: "Email",
                    type: 'email',
                    placeholder: "Enter your Email"
                },
                password: {
                    label: "Password",
                    type: 'password',
                    placeholder: "Enter your Password"
                },
            },
            async authorize(credentials) {
                await DBconnect();

                const user = await User.findOne({ email: credentials.email });

                if (!user) {
                    return null;
                }

                const validPass = await passwordCheck(credentials.password, user.password);
                if (!validPass) {
                    return null
                }

                return user;
            }

        })
    ],
    pages:{
        signIn:'/register'
    },
    theme: {
        colorScheme: "dark",
        brandColor: '#000',
        logo: 'data:image/png;base64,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',
        buttonText: '#fff',


    }

}