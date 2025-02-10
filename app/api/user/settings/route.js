import { getServerSession } from "next-auth/next";
import { authOptions } from "../../auth/[...nextauth]/route";
import fs from "fs/promises";
import path from "path";

export async function PUT(request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return new Response(JSON.stringify({ error: "Not authenticated" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }

    const data = await request.json();
    const dataPath = path.join(process.cwd(), "data", "data.json");
    const jsonData = await fs.readFile(dataPath, "utf8");
    const fileData = JSON.parse(jsonData);

    const userIndex = fileData.users.findIndex(
      (user) => user.email === session.user.email
    );

    if (userIndex === -1) {
      return new Response(JSON.stringify({ error: "User not found" }), {
        status: 404,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Update user settings
    fileData.users[userIndex] = {
      ...fileData.users[userIndex],
      username: data.username,
      settings: {
        notifications: data.notifications,
        theme: data.theme,
      },
    };

    await fs.writeFile(dataPath, JSON.stringify(fileData, null, 2));

    return new Response(
      JSON.stringify({ message: "Settings updated successfully" }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Settings update error:", error);
    return new Response(
      JSON.stringify({ error: "Failed to update settings" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
