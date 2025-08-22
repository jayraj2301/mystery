import prisma from "@/lib/db";
import { usernameValidation } from "@/zodSchemas/signUpSchema";
import { z } from "zod";

const UsernameQuerySchema = z.object({
  username: usernameValidation,
});

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const queryParams = { username: searchParams.get("username") };

    const res = UsernameQuerySchema.safeParse(queryParams)
    if (!res.success) {
      const usernameErrors = res.error.format().username?._errors || [];
      return Response.json(
        {
            success: false,
            message: usernameErrors?.length > 0 ? usernameErrors.join(', ') : "Invalid query parameters",
        },
        { status: 400 }
      )
    }

    const { username } = res.data;

    const existingVeifiedUser = await prisma.user.findFirst({
        where: {
            username,
            isVerified: true,
        }
    })

    if (existingVeifiedUser) {
        return Response.json(
            {
                success: false,
                message: "Username is already taken",
            },
            { status: 400 }
        )
    }

    return Response.json(
        {
            success: true,
            message: "Username is unique",
        },
        { status: 200 }
    )

  } catch (err) {
    console.error("Error checking username: ", err);
    
    return Response.json(
        {
            success: false,
            message: "Internal server error for checking username uniqueness",
        },
        { status: 500 }
    )
  }
}
