import { sendVerificationEmail } from '@/helpers/sendVerificationEmail';
import prisma from '@/lib/db';
import bcrypt from 'bcryptjs';

export async function POST(request : Request) {
    try {
        const {username, email, password} = await request.json();

        const isVerifiedUserExist = await prisma.user.findFirst({
            where: {
                username,
                isVerified: true
            }
        })

        if (isVerifiedUserExist) {
            return Response.json(
                {success: false, message: 'Username already taken'},
                {status: 400}
            )
        }

        const userExistWithEmail = await prisma.user.findFirst({
            where: {
                email
            }
        })

        const verifyCode = (Math.floor(100000 + Math.random() * 900000)).toString();

        if (userExistWithEmail) {
            if (userExistWithEmail.isVerified) {
                return Response.json(
                    {success: false, message: 'User already exist with this email'},
                    {status: 400}
                )
            } else {
                const hashedPwd = await bcrypt.hash(password, 10);
                userExistWithEmail.verifyCode = verifyCode;
                userExistWithEmail.password = hashedPwd;
                userExistWithEmail.verifyCodeExpires = new Date(Date.now() + 3600000);

                await prisma.user.update({
                    where: {
                        id: userExistWithEmail.id
                    },
                    data: userExistWithEmail
                })

            }
        } else {
            const hashedPwd = await bcrypt.hash(password, 10);
                const expiryDate = new Date();
                expiryDate.setHours(expiryDate.getHours() + 1);

                await prisma.user.create({
                    data: {
                        username,
                        email,
                        password: hashedPwd,
                        verifyCode,
                        verifyCodeExpires: expiryDate,
                        isVerified: false,
                        isAcceptingMessages: true
                    }
                })
        }
        
        const emailResponse = await sendVerificationEmail(email, username, verifyCode);

        if (!emailResponse.success) {
            return Response.json(
                {
                    success: false,
                    message: emailResponse.message
                },
                {status: 500}
            )
        }
        
        return Response.json(
            {
                success: true,
                message: 'User registered successfully. Please verify your account.'
            },
            {status: 201}
        )
    } catch (err) {
        console.error("Error registering user: ", err);
        return Response.json(
            {
                success: false,
                message: 'Error registering user.'
            },
            {status: 500}
        )
    }
}