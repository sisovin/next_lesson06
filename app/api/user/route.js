import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]/route";
import fs from "fs/promises";
import path from "path";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return new Response(JSON.stringify({ error: "Not authenticated" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }

    const dataPath = path.join(process.cwd(), "data", "data.json");
    const jsonData = await fs.readFile(dataPath, "utf8");
    const { users } = JSON.parse(jsonData);

    // Remove sensitive information
    const safeUsers = users.map(({ password, ...user }) => user);

    return Response.json(safeUsers);
  } catch (error) {
    console.error("Error fetching users:", error);
    return Response.json({ error: "Failed to fetch users" }, { status: 500 });
  }
}
