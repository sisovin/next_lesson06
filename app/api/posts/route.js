import fs from "fs/promises";
import path from "path";

export async function GET() {
  try {
    const dataPath = path.join(process.cwd(), "data", "data.json");
    const jsonData = await fs.readFile(dataPath, "utf8");
    const data = JSON.parse(jsonData);

    if (!data.posts || !Array.isArray(data.posts)) {
      console.error("Invalid posts data structure");
      return Response.json({ posts: [] }, { status: 404 });
    }

    // Return the data with a posts property
    return Response.json({ posts: data.posts });
  } catch (error) {
    console.error("Error reading posts:", error);
    return Response.json({ posts: [] }, { status: 500 });
  }
}
