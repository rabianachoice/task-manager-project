// app/api/tasks/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
export async function PUT(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }  // ← params is now a Promise
) {
    try {
        const { id } = await params;  // ← Await params to get the id
        console.log("PUT called for id:", id);
        const body = await req.json();
        console.log("body", body);
        const updated = await prisma.task.update({
            where: { id: Number(id) },
            data: {
                title: body.title,
                description: body.description,
                status: body.status,
                startDate: body.startDate ? new Date(body.startDate) : null,
                dueDate: body.dueDate ? new Date(body.dueDate) : null,
                priority: body.priority,
            },
        });
        return NextResponse.json(updated);
    } catch (err) {
        const error = err instanceof Error ? err : new Error("Unknown error");
        console.error("PUT ERROR:", error.message);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function DELETE(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }  // ← params is now a Promise
) {
    try {
        const { id } = await params;  // ← Await params to get the id
        const numId = Number(id);  // Convert to number for Prisma
        if (isNaN(numId)) {
            return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
        }
        const deleted = await prisma.task.delete({
            where: { id: numId },
        });
        return NextResponse.json({ message: "Task deleted", deleted });
    } catch (err) {
        const error = err instanceof Error ? err : new Error("Unknown error");
        console.error("DELETE ERROR:", error.message);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
