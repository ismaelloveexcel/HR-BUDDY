import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertEmployeeSchema, insertDocumentSchema, insertTodoSchema } from "@shared/schema";
import { z } from "zod";
import OpenAI from "openai";

// Using Replit AI Integrations for OpenAI access - uses credits, no API key needed
if (!process.env.AI_INTEGRATIONS_OPENAI_BASE_URL || !process.env.AI_INTEGRATIONS_OPENAI_API_KEY) {
  throw new Error(
    "AI Integration environment variables not found. The Replit AI Integration may not be set up correctly."
  );
}

const openai = new OpenAI({
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Employee routes
  app.get("/api/employees", async (_req, res) => {
    try {
      const employees = await storage.getEmployees();
      res.json(employees);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch employees" });
    }
  });

  app.get("/api/employees/:id", async (req, res) => {
    try {
      const employee = await storage.getEmployee(req.params.id);
      if (!employee) {
        return res.status(404).json({ error: "Employee not found" });
      }
      res.json(employee);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch employee" });
    }
  });

  app.post("/api/employees", async (req, res) => {
    try {
      const validatedData = insertEmployeeSchema.parse(req.body);
      const employee = await storage.createEmployee(validatedData);
      res.status(201).json(employee);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to create employee" });
    }
  });

  app.patch("/api/employees/:id", async (req, res) => {
    try {
      const validatedData = insertEmployeeSchema.partial().parse(req.body);
      const employee = await storage.updateEmployee(req.params.id, validatedData);
      if (!employee) {
        return res.status(404).json({ error: "Employee not found" });
      }
      res.json(employee);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to update employee" });
    }
  });

  app.delete("/api/employees/:id", async (req, res) => {
    try {
      const success = await storage.deleteEmployee(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Employee not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete employee" });
    }
  });

  app.get("/api/employees/search/:query", async (req, res) => {
    try {
      const employees = await storage.searchEmployees(req.params.query);
      res.json(employees);
    } catch (error) {
      res.status(500).json({ error: "Failed to search employees" });
    }
  });

  app.get("/api/employees/expiring/:days", async (req, res) => {
    try {
      const days = parseInt(req.params.days);
      if (isNaN(days)) {
        return res.status(400).json({ error: "Invalid days parameter" });
      }
      const employees = await storage.getEmployeesWithExpiringDocuments(days);
      res.json(employees);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch expiring documents" });
    }
  });

  // Document routes
  app.get("/api/documents", async (_req, res) => {
    try {
      const documents = await storage.getDocuments();
      res.json(documents);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch documents" });
    }
  });

  app.get("/api/documents/:id", async (req, res) => {
    try {
      const document = await storage.getDocument(req.params.id);
      if (!document) {
        return res.status(404).json({ error: "Document not found" });
      }
      res.json(document);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch document" });
    }
  });

  app.get("/api/documents/employee/:employeeId", async (req, res) => {
    try {
      const documents = await storage.getDocumentsByEmployee(req.params.employeeId);
      res.json(documents);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch employee documents" });
    }
  });

  app.post("/api/documents", async (req, res) => {
    try {
      const validatedData = insertDocumentSchema.parse(req.body);
      const document = await storage.createDocument(validatedData);
      res.status(201).json(document);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to create document" });
    }
  });

  app.delete("/api/documents/:id", async (req, res) => {
    try {
      const success = await storage.deleteDocument(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Document not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete document" });
    }
  });

  // Todo routes
  app.get("/api/todos", async (_req, res) => {
    try {
      const todos = await storage.getTodos();
      res.json(todos);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch todos" });
    }
  });

  app.get("/api/todos/:id", async (req, res) => {
    try {
      const todo = await storage.getTodo(req.params.id);
      if (!todo) {
        return res.status(404).json({ error: "Todo not found" });
      }
      res.json(todo);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch todo" });
    }
  });

  app.post("/api/todos", async (req, res) => {
    try {
      const validatedData = insertTodoSchema.parse(req.body);
      const todo = await storage.createTodo(validatedData);
      res.status(201).json(todo);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to create todo" });
    }
  });

  app.patch("/api/todos/:id", async (req, res) => {
    try {
      const validatedData = insertTodoSchema.partial().parse(req.body);
      const todo = await storage.updateTodo(req.params.id, validatedData);
      if (!todo) {
        return res.status(404).json({ error: "Todo not found" });
      }
      res.json(todo);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to update todo" });
    }
  });

  app.post("/api/todos/:id/toggle", async (req, res) => {
    try {
      const todo = await storage.toggleTodoComplete(req.params.id);
      if (!todo) {
        return res.status(404).json({ error: "Todo not found" });
      }
      res.json(todo);
    } catch (error) {
      res.status(500).json({ error: "Failed to toggle todo" });
    }
  });

  app.delete("/api/todos/:id", async (req, res) => {
    try {
      const success = await storage.deleteTodo(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Todo not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete todo" });
    }
  });

  // AI Assistant routes
  app.post("/api/assistant/chat", async (req, res) => {
    try {
      const { message, conversationHistory = [] } = req.body;
      
      if (!message || typeof message !== "string") {
        return res.status(400).json({ error: "Message is required" });
      }

      const employees = await storage.getEmployees();
      const todos = await storage.getTodos();
      const documents = await storage.getDocuments();

      // Prepare employee data for the AI
      const employeeData = employees.map(emp => ({
        name: emp.name,
        position: emp.position,
        department: emp.department,
        email: emp.email,
        status: emp.status,
        passportExpiry: emp.passportExpiry ? new Date(emp.passportExpiry).toISOString() : null,
        emiratesIdExpiry: emp.emiratesIdExpiry ? new Date(emp.emiratesIdExpiry).toISOString() : null,
        visaExpiry: emp.visaExpiry ? new Date(emp.visaExpiry).toISOString() : null,
        laborCardExpiry: emp.laborCardExpiry ? new Date(emp.laborCardExpiry).toISOString() : null,
      }));

      const systemPrompt = `You are an AI HR assistant for a startup in Abu Dhabi, UAE. You help the HR manager with:
- Employee management and queries
- Document generation (bilingual English/Arabic)
- Task management and reminders
- Visa, passport, and Emirates ID tracking
- Labor law compliance

Current Employee Data:
${JSON.stringify(employeeData, null, 2)}

Current Tasks:
${todos.slice(0, 10).map(t => `- [${t.completed ? 'DONE' : 'PENDING'}] ${t.title}${t.description ? ': ' + t.description : ''}`).join('\n')}

System Stats:
- ${employees.length} total employees
- ${todos.filter(t => !t.completed).length} pending tasks
- ${documents.length} documents generated

Respond conversationally and helpfully. When users ask about specific employees or data, reference the employee data provided above. For document generation, offer to create bilingual documents. Be concise but thorough.`;

      const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [
        { role: "system", content: systemPrompt },
        ...conversationHistory.map((msg: any) => ({
          role: msg.role,
          content: msg.content,
        })),
        { role: "user", content: message },
      ];

      // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
      const completion = await openai.chat.completions.create({
        model: "gpt-5-mini",
        messages,
        max_completion_tokens: 1000,
      });

      const assistantMessage = completion.choices[0].message.content || "";

      res.json({
        message: assistantMessage,
        usage: completion.usage,
      });
    } catch (error) {
      console.error("AI Assistant error:", error);
      res.status(500).json({ error: "Failed to process message" });
    }
  });

  // Document generation route
  app.post("/api/documents/generate", async (req, res) => {
    try {
      const { employeeId, documentType, language } = req.body;

      if (!employeeId || !documentType || !language) {
        return res.status(400).json({ error: "Missing required fields" });
      }

      const employee = await storage.getEmployee(employeeId);
      if (!employee) {
        return res.status(404).json({ error: "Employee not found" });
      }

      const systemPrompt = `You are an AI assistant generating official HR documents for employees in Abu Dhabi, UAE.

Employee Details:
- Name: ${employee.name}
- Position: ${employee.position}
- Department: ${employee.department}
- Join Date: ${employee.joinDate ? new Date(employee.joinDate).toLocaleDateString() : "N/A"}
- Email: ${employee.email}

Document Type: ${documentType}
Language: ${language}

Generate a professional ${documentType} document in ${language}. 
${language === "ar" || language === "both" ? "For Arabic text, use proper formal Arabic suitable for official UAE documents." : ""}
${language === "both" ? "Create a bilingual document with English on the left and Arabic on the right." : ""}

Include:
- Proper letterhead format
- Date (use today's date: ${new Date().toLocaleDateString()})
- Formal business language
- Official UAE HR document structure
- Company details (Abu Dhabi Startup)
- Signature line

Return the document in markdown format with proper formatting.`;

      // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
      const completion = await openai.chat.completions.create({
        model: "gpt-5-mini",
        messages: [{ role: "system", content: systemPrompt }],
        max_completion_tokens: 2000,
      });

      const documentContent = completion.choices[0].message.content || "";

      const document = await storage.createDocument({
        name: `${documentType} - ${employee.name}`,
        type: documentType,
        language,
        employeeId,
        content: documentContent,
        filePath: null,
      });

      res.json(document);
    } catch (error) {
      console.error("Document generation error:", error);
      res.status(500).json({ error: "Failed to generate document" });
    }
  });

  app.post("/api/assistant/suggest-tasks", async (req, res) => {
    try {
      const employees = await storage.getEmployees();
      const expiringDocs = await storage.getEmployeesWithExpiringDocuments(60);

      const systemPrompt = `You are an AI HR assistant. Based on the employee data, suggest important tasks the HR manager should handle.

Employees with documents expiring in the next 60 days:
${expiringDocs.map(emp => {
  const expiring = [];
  const now = new Date();
  const threshold = new Date(now.getTime() + 60 * 24 * 60 * 60 * 1000);
  
  if (emp.passportExpiry && new Date(emp.passportExpiry) <= threshold) {
    expiring.push(`Passport expires ${new Date(emp.passportExpiry).toLocaleDateString()}`);
  }
  if (emp.emiratesIdExpiry && new Date(emp.emiratesIdExpiry) <= threshold) {
    expiring.push(`Emirates ID expires ${new Date(emp.emiratesIdExpiry).toLocaleDateString()}`);
  }
  if (emp.visaExpiry && new Date(emp.visaExpiry) <= threshold) {
    expiring.push(`Visa expires ${new Date(emp.visaExpiry).toLocaleDateString()}`);
  }
  if (emp.laborCardExpiry && new Date(emp.laborCardExpiry) <= threshold) {
    expiring.push(`Labor card expires ${new Date(emp.laborCardExpiry).toLocaleDateString()}`);
  }
  
  return `${emp.name}: ${expiring.join(", ")}`;
}).join("\n")}

Generate 3-5 actionable tasks with:
- Clear titles
- Brief descriptions
- Priority (high/medium/low)
- Suggested due dates

Return ONLY a JSON array with this structure:
[{"title": "...", "description": "...", "priority": "high|medium|low", "dueDate": "YYYY-MM-DD"}]`;

      // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
      const completion = await openai.chat.completions.create({
        model: "gpt-5-mini",
        messages: [{ role: "system", content: systemPrompt }],
        response_format: { type: "json_object" },
      });

      const response = JSON.parse(completion.choices[0].message.content || "{}");
      const tasks = response.tasks || [];

      res.json({ tasks });
    } catch (error) {
      console.error("Task suggestion error:", error);
      res.status(500).json({ error: "Failed to generate task suggestions" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
