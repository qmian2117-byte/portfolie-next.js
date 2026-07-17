import { PrismaClient } from "../prisma/generated/client/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

interface MockContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "UNREAD" | "READ" | "ARCHIVED";
  ipAddress: string;
  createdAt: Date;
  updatedAt: Date;
}

interface MockRateLimit {
  ip: string;
  requests: number;
  resetAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const mockMessages: MockContactMessage[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    subject: "Website redesign project",
    message: "Hi Abdul, I saw your portfolio and loved your work. We are looking for a full stack web developer to redesign our business website. Are you available for freelance work?",
    status: "UNREAD",
    ipAddress: "127.0.0.1",
    createdAt: new Date(Date.now() - 3600000 * 2), // 2 hours ago
    updatedAt: new Date(Date.now() - 3600000 * 2),
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane@company.com",
    subject: "Job interview invitation",
    message: "Dear Abdul Qadeer,\n\nWe have reviewed your application for the Junior Software Engineer position at our firm. We would like to invite you for a virtual interview this week. Please let us know your availability.",
    status: "READ",
    ipAddress: "192.168.1.1",
    createdAt: new Date(Date.now() - 3600000 * 24), // 1 day ago
    updatedAt: new Date(Date.now() - 3600000 * 24),
  },
  {
    id: "3",
    name: "Spam Bot",
    email: "spambot@marketing.com",
    subject: "Buy backlinks today",
    message: "Boost search engine rankings with high quality SEO back links. Limited offer!",
    status: "ARCHIVED",
    ipAddress: "203.0.113.1",
    createdAt: new Date(Date.now() - 3600000 * 48), // 2 days ago
    updatedAt: new Date(Date.now() - 3600000 * 48),
  },
];

const mockRateLimits = new Map<string, MockRateLimit>();

const mockContactMessageModel = {
  findMany: async (args: any = {}) => {
    let list = [...mockMessages];
    
    if (args.where) {
      const { status, OR } = args.where;
      if (status) {
        list = list.filter(m => m.status === status);
      }
      if (OR) {
        list = list.filter(m => {
          return OR.some((cond: any) => {
            const field = Object.keys(cond)[0];
            const searchVal = cond[field]?.contains?.toLowerCase() || "";
            const val = (m as any)[field]?.toLowerCase() || "";
            return val.includes(searchVal);
          });
        });
      }
    }
    
    if (args.orderBy && args.orderBy.createdAt === "desc") {
      list.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    } else if (args.orderBy && args.orderBy.createdAt === "asc") {
      list.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
    }
    
    const skip = args.skip || 0;
    const take = args.take || list.length;
    return list.slice(skip, skip + take);
  },
  
  count: async (args: any = {}) => {
    const list = await mockContactMessageModel.findMany({ where: args.where });
    return list.length;
  },
  
  create: async (args: any) => {
    const { name, email, subject, message, status, ipAddress } = args.data;
    const newMessage: MockContactMessage = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      subject,
      message,
      status: status || "UNREAD",
      ipAddress: ipAddress || "127.0.0.1",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    mockMessages.push(newMessage);
    return newMessage;
  },
  
  update: async (args: any) => {
    const { where, data } = args;
    const index = mockMessages.findIndex(m => m.id === where.id);
    if (index === -1) throw new Error("Record not found");
    
    const updated = {
      ...mockMessages[index],
      ...data,
      updatedAt: new Date(),
    };
    mockMessages[index] = updated;
    return updated;
  },
  
  delete: async (args: any) => {
    const { where } = args;
    const index = mockMessages.findIndex(m => m.id === where.id);
    if (index === -1) throw new Error("Record not found");
    const deleted = mockMessages[index];
    mockMessages.splice(index, 1);
    return deleted;
  }
};

const mockRateLimitModel = {
  findUnique: async (args: any) => {
    const ip = args.where?.ip;
    return mockRateLimits.get(ip) || null;
  },
  
  create: async (args: any) => {
    const { ip, requests, resetAt } = args.data;
    const newLimit: MockRateLimit = {
      ip,
      requests: requests || 1,
      resetAt,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    mockRateLimits.set(ip, newLimit);
    return newLimit;
  },
  
  update: async (args: any) => {
    const ip = args.where?.ip;
    const current = mockRateLimits.get(ip);
    if (!current) throw new Error("Record not found");
    
    const updated = {
      ...current,
      ...args.data,
      updatedAt: new Date(),
    };
    mockRateLimits.set(ip, updated);
    return updated;
  }
};

let useMock = false;
let realClient: any = null;

const connectionString = process.env.DATABASE_URL;
if (
  !connectionString ||
  connectionString.includes("placeholder") ||
  connectionString.includes("your-supabase-project-id")
) {
  console.warn(
    "DATABASE_URL is not configured or uses a placeholder. Database client will run in warning-only dummy mode."
  );
  useMock = true;
} else {
  try {
    const cleanConnectionString = connectionString ? connectionString.split('?')[0] : connectionString;
    const pool = new Pool({
      connectionString: cleanConnectionString,
      ssl: connectionString ? (connectionString.includes("localhost") ? false : { rejectUnauthorized: false }) : false
    });
    const adapter = new PrismaPg(pool);
    realClient = new PrismaClient({ adapter });
  } catch (err) {
    console.error("Failed to initialize Prisma Client, switching to mock mode:", err);
    useMock = true;
  }
}

const createModelProxy = (modelName: string, mockModel: any) => {
  return new Proxy({} as any, {
    get(target, method: string) {
      return async (...args: any[]) => {
        if (useMock) {
          console.log(`[Mock DB] Executing db.${modelName}.${method}`);
          return (mockModel as any)[method](...args);
        }
        try {
          return await (realClient as any)[modelName][method](...args);
        } catch (err: any) {
          const errStr = String(err);
          const isConnectionError =
            errStr.includes("ECONNREFUSED") ||
            errStr.includes("P1001") ||
            errStr.includes("P1002") ||
            errStr.includes("P1003") ||
            errStr.includes("P1017") ||
            err.code === "ECONNREFUSED" ||
            err.code === "P1001";
            
          if (isConnectionError) {
            console.warn(
              `[DB Warning] Connection to database failed. Automatically falling back to in-memory Mock database for this session. (Error: ${errStr})`
            );
            useMock = true;
            console.log(`[Mock DB] Executing db.${modelName}.${method} (fallback)`);
            return (mockModel as any)[method](...args);
          }
          throw err;
        }
      };
    }
  });
};

const prismaClientSingleton = () => {
  const handler = {
    get(target: any, prop: string) {
      if (prop === "$disconnect") {
        return async () => {
          if (!useMock && realClient) {
            try {
              await realClient.$disconnect();
            } catch (e) {}
          }
        };
      }
      if (prop === "$connect") {
        return async () => {
          if (!useMock && realClient) {
            try {
              await realClient.$connect();
            } catch (e) {
              console.warn("Database connection failed on $connect. Switching to mock mode.");
              useMock = true;
            }
          }
        };
      }

      if (prop === "contactMessage") {
        return createModelProxy("contactMessage", mockContactMessageModel);
      }
      if (prop === "rateLimit") {
        return createModelProxy("rateLimit", mockRateLimitModel);
      }

      if (useMock) {
        return {};
      }
      return realClient ? (realClient as any)[prop] : {};
    }
  };

  return new Proxy({} as PrismaClient, handler);
};

declare global {
  var prisma: undefined | ReturnType<typeof prismaClientSingleton>;
}

export const db = globalThis.prisma ?? prismaClientSingleton();

if (process.env.NODE_ENV !== "production") {
  globalThis.prisma = db;
}
