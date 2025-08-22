import { auth } from "@/auth";
import prisma from "@/lib/db";

export async function DELETE(
  request: Request,
  { params }: { params: { messageid: string } }
) {
  const messageid = params.messageid;
  const session = await auth();
  const user = session?.user;

  if (!session || !user) {
    return Response.json(
      { success: false, message: "Not authenticated" },
      { status: 401 }
    );
  }

  try {
    const delMessage = await prisma.message.delete({
      where: {
        id: messageid,
      },
    });

    if (!delMessage) {
      return Response.json(
        { success: true, message: "Message deleted" },
        { status: 200 }
      );
    }
    return Response.json(
      { message: "Message deleted", success: true },
      { status: 200 }
    );
  } catch (err) {
    console.error("Error deleting message:", err);
    return Response.json(
      { message: "Error deleting message", success: false },
      { status: 500 }
    );
  }
}
