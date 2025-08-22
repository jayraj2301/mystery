import NextAuth, {NextAuthConfig} from 'next-auth';
import CredentialProviders from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import prisma from '@/lib/db';

const authOptions: NextAuthConfig = {
    providers: [
        CredentialProviders({
            id: 'credentials',
            name: 'Credentials',
            credentials: {
                email: {label: 'Email', type: 'email'},
                password: {label: 'Password', type: 'password'}
            },
            async authorize(credentials:any) : Promise<any>{
                try {
                    console.log("Credentials received:", credentials);
                    const user = await prisma.user.findFirst({
                        where:{
                                email: credentials.email
                        }
                    })

                    if (!user) {
                        throw new Error('No user found')
                    }
                    if (!user.isVerified) {
                        throw new Error('User not verified')                        
                    }
                    const isCorrectPwd = await bcrypt.compare(credentials.password, user.password)
                    if (!isCorrectPwd) {
                        throw new Error('Incorrect password')
                    }
                    return user

                } catch (err:any) {
                    throw new Error(err)
                }
            }
        })
            
    ],
    callbacks: {
        async jwt({token, user}) {
            if (user) {
                token.id = user.id;
                token.isVerified = user.isVerified;
                token.isAcceptingMessages = user.isAcceptingMessages;
                token.username = user.username;
            }
            return token
        },
        async session({session, token}) {
            if (token) {
                session.user.id = token.id as string
                session.user.isVerified = token.isVerified as boolean
                session.user.isAcceptingMessages = token.isAcceptingMessages as boolean
                session.user.username = token.username as string
            }
            return session
        }
    },
    session: {
        strategy: 'jwt'
    },
    secret: process.env.NEXTAUTH_SECRET,
    pages: {
        signIn: '/signin'
    }
}

export const { auth, handlers, signIn, signOut } = NextAuth(authOptions)