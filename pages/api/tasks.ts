import type { NextApiRequest, NextApiResponse } from "next";

// This will be our in-memory tasks store
let tasks: string[] = ["Learn Tailwind", "Build ToDo app"];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "GET") {
    res.status(200).json(tasks);
  } else if (req.method === "POST") {
    const { task } = req.body;
    if (!task) return res.status(400).json({ error: "No task provided" });
    tasks.push(task);
    res.status(201).json({ message: "Task added" });
  } else if (req.method === "DELETE") {
    const { index } = req.body;
    if (index === undefined || index < 0 || index >= tasks.length)
      return res.status(400).json({ error: "Invalid index" });
    tasks.splice(index, 1);
    res.status(200).json({ message: "Task removed" });
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
