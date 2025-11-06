import { db } from "./db";
import { users, employees, documents, todos } from "@shared/schema";
import type { User, InsertUser, Employee, InsertEmployee, Document, InsertDocument, Todo, InsertTodo } from "@shared/schema";
import { eq, desc, and, or, like, sql } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getEmployees(): Promise<Employee[]>;
  getEmployee(id: string): Promise<Employee | undefined>;
  createEmployee(employee: InsertEmployee): Promise<Employee>;
  updateEmployee(id: string, employee: Partial<InsertEmployee>): Promise<Employee | undefined>;
  deleteEmployee(id: string): Promise<boolean>;
  searchEmployees(query: string): Promise<Employee[]>;
  getEmployeesWithExpiringDocuments(daysThreshold: number): Promise<Employee[]>;
  
  getDocuments(): Promise<Document[]>;
  getDocument(id: string): Promise<Document | undefined>;
  getDocumentsByEmployee(employeeId: string): Promise<Document[]>;
  createDocument(document: InsertDocument): Promise<Document>;
  deleteDocument(id: string): Promise<boolean>;
  
  getTodos(): Promise<Todo[]>;
  getTodo(id: string): Promise<Todo | undefined>;
  createTodo(todo: InsertTodo): Promise<Todo>;
  updateTodo(id: string, todo: Partial<InsertTodo>): Promise<Todo | undefined>;
  deleteTodo(id: string): Promise<boolean>;
  toggleTodoComplete(id: string): Promise<Todo | undefined>;
}

export class DbStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getEmployees(): Promise<Employee[]> {
    return db.select().from(employees).orderBy(desc(employees.createdAt));
  }

  async getEmployee(id: string): Promise<Employee | undefined> {
    const [employee] = await db.select().from(employees).where(eq(employees.id, id));
    return employee;
  }

  async createEmployee(employee: InsertEmployee): Promise<Employee> {
    const [newEmployee] = await db.insert(employees).values(employee).returning();
    return newEmployee;
  }

  async updateEmployee(id: string, employee: Partial<InsertEmployee>): Promise<Employee | undefined> {
    const [updated] = await db
      .update(employees)
      .set({ ...employee, updatedAt: new Date() })
      .where(eq(employees.id, id))
      .returning();
    return updated;
  }

  async deleteEmployee(id: string): Promise<boolean> {
    const result = await db.delete(employees).where(eq(employees.id, id));
    return result.rowCount ? result.rowCount > 0 : false;
  }

  async searchEmployees(query: string): Promise<Employee[]> {
    const searchPattern = `%${query}%`;
    return db.select().from(employees).where(
      or(
        like(employees.name, searchPattern),
        like(employees.email, searchPattern),
        like(employees.department, searchPattern),
        like(employees.position, searchPattern)
      )
    );
  }

  async getEmployeesWithExpiringDocuments(daysThreshold: number): Promise<Employee[]> {
    const thresholdDate = new Date();
    thresholdDate.setDate(thresholdDate.getDate() + daysThreshold);

    return db.select().from(employees).where(
      or(
        and(
          sql`${employees.passportExpiry} IS NOT NULL`,
          sql`${employees.passportExpiry} <= ${thresholdDate}`
        ),
        and(
          sql`${employees.emiratesIdExpiry} IS NOT NULL`,
          sql`${employees.emiratesIdExpiry} <= ${thresholdDate}`
        ),
        and(
          sql`${employees.visaExpiry} IS NOT NULL`,
          sql`${employees.visaExpiry} <= ${thresholdDate}`
        ),
        and(
          sql`${employees.laborCardExpiry} IS NOT NULL`,
          sql`${employees.laborCardExpiry} <= ${thresholdDate}`
        )
      )
    );
  }

  async getDocuments(): Promise<Document[]> {
    return db.select().from(documents).orderBy(desc(documents.createdAt));
  }

  async getDocument(id: string): Promise<Document | undefined> {
    const [document] = await db.select().from(documents).where(eq(documents.id, id));
    return document;
  }

  async getDocumentsByEmployee(employeeId: string): Promise<Document[]> {
    return db.select().from(documents).where(eq(documents.employeeId, employeeId)).orderBy(desc(documents.createdAt));
  }

  async createDocument(document: InsertDocument): Promise<Document> {
    const [newDocument] = await db.insert(documents).values(document).returning();
    return newDocument;
  }

  async deleteDocument(id: string): Promise<boolean> {
    const result = await db.delete(documents).where(eq(documents.id, id));
    return result.rowCount ? result.rowCount > 0 : false;
  }

  async getTodos(): Promise<Todo[]> {
    return db.select().from(todos).orderBy(desc(todos.createdAt));
  }

  async getTodo(id: string): Promise<Todo | undefined> {
    const [todo] = await db.select().from(todos).where(eq(todos.id, id));
    return todo;
  }

  async createTodo(todo: InsertTodo): Promise<Todo> {
    const [newTodo] = await db.insert(todos).values(todo).returning();
    return newTodo;
  }

  async updateTodo(id: string, todo: Partial<InsertTodo>): Promise<Todo | undefined> {
    const [updated] = await db
      .update(todos)
      .set({ ...todo, updatedAt: new Date() })
      .where(eq(todos.id, id))
      .returning();
    return updated;
  }

  async deleteTodo(id: string): Promise<boolean> {
    const result = await db.delete(todos).where(eq(todos.id, id));
    return result.rowCount ? result.rowCount > 0 : false;
  }

  async toggleTodoComplete(id: string): Promise<Todo | undefined> {
    const todo = await this.getTodo(id);
    if (!todo) return undefined;
    
    const [updated] = await db
      .update(todos)
      .set({ completed: !todo.completed, updatedAt: new Date() })
      .where(eq(todos.id, id))
      .returning();
    return updated;
  }
}

export const storage = new DbStorage();
