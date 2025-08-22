import { auth } from "@/auth";
import prisma from "@/lib/db";

export async function GET(request: Request) {
  const session = await auth();
  const user = session?.user;

  if (!user && !session) {
    return Response.json(
      { success: false, message: "Not authenticated" },
      { status: 401 }
    );
  }

  const userId = user?.id;

  try {
    const user = await prisma.user.findUnique({
      where: {
        id: userId,
      },
      include: {
        messages: { 
            select: { content: true },
            orderBy: {createdAt: 'desc'}
        },
      },
    });

    if (!user) {
      return Response.json({ success: false, message: "User not found" }, { status: 404 });
    }

    return Response.json({ success: true, messages: user.messages }, { status: 200 });

  } catch (err) {
    console.error('An unexpected error occurred:', err);
    return Response.json(
      { message: 'Internal server error', success: false },
      { status: 500 }
    );
  }
}
