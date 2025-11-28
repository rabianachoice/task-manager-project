
import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
    const tasks = await prisma.task.findMany();
    return NextResponse.json(tasks);
}

export async function POST(req: NextRequest) {
    const body = await req.json();
    const task = await prisma.task.create({
        data: { title: body.title,
            description: body.description,
            status: body.status,
            startDate: body.startDate ? new Date(body.startDate) : null,
            dueDate: body.dueDate ? new Date(body.dueDate) : null,
            priority: body.priority,},
    });
    console.log("Created Task:", task);

    return NextResponse.json(task);
}

