import prisma from "@/lib/db";

export default async function Home() {
  await prisma.User.create({
  data: {
    email: "john@gmail.com",
    name: "John"
  }
})
  const users = await prisma.User.findMany();

  return <div>{users.length}</div>;
}