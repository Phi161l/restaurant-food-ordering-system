import "dotenv/config";
import prisma from "../lib/prisma";

async function testDatabase() {
  console.log("Testing DB...");

  try {
    const user = await prisma.user.create({
      data: {
        email: "halima@example.com",
        name: "halima",
      },
    });

    console.log("Created:", user);

    const users = await prisma.user.findMany();
    console.log("All users:", users);

  } catch (error) {
    console.error(error);
  }
}

testDatabase();