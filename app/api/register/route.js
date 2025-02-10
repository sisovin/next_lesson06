import { promises as fs } from "fs";
import path from "path";
import bcrypt from "bcryptjs";

export async function POST(request) {
  try {
    const userData = await request.json();
    const dataFilePath = path.join(process.cwd(), "data/data.json");

    // Read existing data
    const jsonData = await fs.readFile(dataFilePath, "utf8");
    const data = JSON.parse(jsonData);

    // Check if user already exists
    if (data.users.some((user) => user.email === userData.email)) {
      return new Response(JSON.stringify({ error: "User already exists" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(userData.password, 10);

    // Determine role - first user is Admin, rest are Users
    const role = data.users.length === 0 ? "Admin" : "User";

    // Create new user object
    const newUser = {
      id: Date.now().toString(),
      username: userData.username,
      email: userData.email,
      password: hashedPassword,
      role: role,
    };

    // Add new user
    data.users.push(newUser);

    // Write back to file
    await fs.writeFile(dataFilePath, JSON.stringify(data, null, 2));

    return new Response(
      JSON.stringify({ message: "User registered successfully", role }),
      {
        status: 201,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Registration error:", error);
    return new Response(JSON.stringify({ error: "Registration failed" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
