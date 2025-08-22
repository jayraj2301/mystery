import prisma from "@/lib/db";


export async function POST(request:Request) {
    try {
        const {username, code} = await request.json();
        const decodedUsername = decodeURIComponent(username);
        const user = await prisma.user.findUnique({where: {username: decodedUsername}});

        if(!user) {
            return Response.json(
                {
                    success: false,
                    message: "User not found"
                },
                {status: 404}
            )
        }

        const isCodevalid = user.verifyCode === code;
        const isCodeNotExpired = user.verifyCodeExpires && new Date() < new Date(user.verifyCodeExpires);

        if (isCodevalid && isCodeNotExpired) {
            await prisma.user.update({
                where: {username: decodedUsername},
                data: {
                    isVerified: true
                }
            });

            return Response.json(
                {
                    success: true,
                    message: "User verified successfully"
                }
            )
        } else if (!isCodeNotExpired) {
            return Response.json(
                {
                  success: false,
                  message:
                    'Verification code has expired. Please sign up again to get a new code.',
                },
                { status: 400 }
              );
        } else {
            return Response.json(
                {
                  success: false,
                  message:
                    'Incorrect verification code.',
                },
                { status: 400 }
              );
        }
        
    } catch (err) {
        console.error('Error while verifying user', err);
        
        return Response.json(
            {
                success: false,
                message: "Something went wrong to verify user"
            },
            {status: 500}
        )
    }
}