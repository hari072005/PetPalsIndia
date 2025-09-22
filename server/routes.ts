import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import rateLimit from "express-rate-limit";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { storage } from "./storage";
import { 
  insertUserSchema, 
  insertPetRequestSchema,
  type SafeUser, 
  type UserRole,
  type PetRequest,
  type InsertPetRequest,
  type IndianCity,
  type PetType
} from "@shared/schema";

// JWT secret - enforce environment variable in production
const JWT_SECRET = (() => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('JWT_SECRET environment variable is required in production');
    }
    console.warn('Warning: Using fallback JWT secret in development. Set JWT_SECRET environment variable.');
    return 'dev-fallback-secret-change-in-production-' + Math.random().toString(36);
  }
  return secret;
})();

// Rate limiting middleware
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 requests per windowMs
  message: { error: "Too many authentication attempts, please try again later." },
  standardHeaders: true,
  legacyHeaders: false,
});

const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
});

const verifyLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20, // limit each IP to 20 token verifications per windowMs
  message: { error: "Too many token verification attempts, please try again later." },
  standardHeaders: true,
  legacyHeaders: false,
});

// Enhanced request interface with user info
interface AuthenticatedRequest extends Request {
  user?: SafeUser;
}

// JWT verification middleware
const authenticateToken = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({ error: "Access token required" });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET, {
      issuer: 'thepetnest',
      audience: 'thepetnest-users'
    }) as { userId: string; role: UserRole };
    const user = await storage.getSafeUser(decoded.userId);
    
    if (!user) {
      return res.status(401).json({ error: "Invalid token - user not found" });
    }
    
    req.user = user;
    next();
  } catch (error) {
    return res.status(403).json({ error: "Invalid or expired token" });
  }
};

// Role-based authorization middleware
const requireRole = (allowedRoles: UserRole[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }
    next();
  };
};


const registerSchema = insertUserSchema.extend({
  email: z.string().email("Invalid email format").transform(email => email.toLowerCase().trim()),
  password: z.string().min(8, "Password must be at least 8 characters"),
  role: z.enum(["OWNER", "SITTER"], { required_error: "Role is required" })
});

const loginSchema = z.object({
  email: z.string().email("Invalid email format").transform(email => email.toLowerCase().trim()),
  password: z.string().min(1, "Password is required")
});

// Pet request validation schemas - exclude ownerId from request body
const createPetRequestBodySchema = z.object({
  petType: z.enum(["Dog", "Cat", "Bird", "Rabbit", "Fish", "Other"], { required_error: "Pet type is required" }),
  location: z.enum(["Delhi", "Mumbai", "Bangalore", "Chennai", "Hyderabad", "Kolkata", "Pune", "Jaipur", "Ahmedabad", "Lucknow", "Surat", "Kanpur", "Nagpur", "Indore", "Thane", "Bhopal", "Visakhapatnam", "Pimpri-Chinchwad", "Patna", "Vadodara"], { required_error: "Location is required" }),
  startDate: z.string().datetime("Invalid start date format").transform(str => new Date(str)),
  endDate: z.string().datetime("Invalid end date format").transform(str => new Date(str)),
  notes: z.string().optional()
}).refine(data => data.endDate > data.startDate, {
  message: "End date must be after start date",
  path: ["endDate"]
});

const updatePetRequestSchema = z.object({
  petType: z.enum(["Dog", "Cat", "Bird", "Rabbit", "Fish", "Other"]).optional(),
  location: z.enum(["Delhi", "Mumbai", "Bangalore", "Chennai", "Hyderabad", "Kolkata", "Pune", "Jaipur", "Ahmedabad", "Lucknow", "Surat", "Kanpur", "Nagpur", "Indore", "Thane", "Bhopal", "Visakhapatnam", "Pimpri-Chinchwad", "Patna", "Vadodara"]).optional(),
  startDate: z.string().datetime("Invalid start date format").transform(str => new Date(str)).optional(),
  endDate: z.string().datetime("Invalid end date format").transform(str => new Date(str)).optional(),
  notes: z.string().optional()
}).refine(data => {
  if (data.startDate && data.endDate) {
    return data.endDate > data.startDate;
  }
  return true;
}, {
  message: "End date must be after start date",
  path: ["endDate"]
});

const searchPetRequestsSchema = z.object({
  location: z.enum(["Delhi", "Mumbai", "Bangalore", "Chennai", "Hyderabad", "Kolkata", "Pune", "Jaipur", "Ahmedabad", "Lucknow", "Surat", "Kanpur", "Nagpur", "Indore", "Thane", "Bhopal", "Visakhapatnam", "Pimpri-Chinchwad", "Patna", "Vadodara"]).optional(),
  petType: z.enum(["Dog", "Cat", "Bird", "Rabbit", "Fish", "Other"]).optional(),
  startDate: z.string().datetime().transform(str => new Date(str)).optional(),
  endDate: z.string().datetime().transform(str => new Date(str)).optional()
});

// Extend Request type for authenticated routes
interface AuthenticatedRequest extends Request {
  user?: SafeUser;
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Apply general rate limiting to all API routes
  app.use('/api', generalLimiter);

  // Authentication routes
  app.post('/api/auth/register', authLimiter, async (req: Request, res: Response) => {
    try {
      const validatedData = registerSchema.parse(req.body);
      
      // Check if user already exists (prevent email enumeration)
      const existingUser = await storage.getUserByEmail(validatedData.email);
      if (existingUser) {
        return res.status(400).json({ error: "Registration failed. Please check your information and try again." });
      }
      
      // Create new user (password will be hashed in storage)
      const newUser = await storage.createUser(validatedData);
      
      // Generate JWT token
      const token = jwt.sign(
        { 
          userId: newUser.id, 
          role: newUser.role,
          iss: 'thepetnest',
          aud: 'thepetnest-users'
        },
        JWT_SECRET,
        { expiresIn: '7d' }
      );
      
      res.status(201).json({
        message: "User registered successfully",
        user: newUser,
        token
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          error: "Validation failed", 
          details: error.errors 
        });
      }
      console.error('Registration error:', error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post('/api/auth/login', authLimiter, async (req: Request, res: Response) => {
    try {
      const { email, password } = loginSchema.parse(req.body);
      
      // Verify user credentials
      const user = await storage.verifyPassword(email, password);
      if (!user) {
        return res.status(401).json({ error: "Invalid email or password" });
      }
      
      // Generate JWT token
      const token = jwt.sign(
        { 
          userId: user.id, 
          role: user.role,
          iss: 'thepetnest',
          aud: 'thepetnest-users'
        },
        JWT_SECRET,
        { expiresIn: '7d' }
      );
      
      // Return safe user data (without password)
      const safeUser = await storage.getSafeUser(user.id);
      
      res.json({
        message: "Login successful",
        user: safeUser,
        token
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          error: "Validation failed", 
          details: error.errors 
        });
      }
      console.error('Login error:', error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Protected route to get current user info
  app.get('/api/auth/me', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
    res.json({ user: req.user });
  });

  // Token verification endpoint
  app.post('/api/auth/verify', verifyLimiter, async (req: Request, res: Response) => {
    try {
      const { token } = req.body;
      if (!token) {
        return res.status(400).json({ error: "Token is required" });
      }
      
      const decoded = jwt.verify(token, JWT_SECRET, {
        issuer: 'thepetnest',
        audience: 'thepetnest-users'
      }) as { userId: string; role: UserRole };
      const user = await storage.getSafeUser(decoded.userId);
      
      if (!user) {
        return res.status(401).json({ error: "Invalid token - user not found" });
      }
      
      res.json({ valid: true, user });
    } catch (error) {
      res.status(401).json({ valid: false, error: "Invalid or expired token" });
    }
  });

  // === PET REQUEST ROUTES ===
  
  // Get all pet requests (public)
  app.get('/api/pet-requests', async (req: Request, res: Response) => {
    try {
      const requests = await storage.getAllPetRequests();
      res.json({ requests });
    } catch (error) {
      console.error('Error fetching pet requests:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // Get user's own pet requests (protected, OWNER only)
  app.get('/api/pet-requests/my', authenticateToken, requireRole(['OWNER']), async (req: AuthenticatedRequest, res: Response) => {
    try {
      const user = req.user!;
      const requests = await storage.getPetRequestsByOwner(user.id);
      res.json({ requests });
    } catch (error) {
      console.error('Error fetching user pet requests:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // Search pet requests with filters (public)
  app.get('/api/pet-requests/search', async (req: Request, res: Response) => {
    try {
      const validatedQuery = searchPetRequestsSchema.parse(req.query);
      const requests = await storage.searchPetRequests(validatedQuery);
      res.json({ requests });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          error: 'Invalid search parameters', 
          details: error.errors 
        });
      }
      console.error('Error searching pet requests:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // Get specific pet request (public)
  app.get('/api/pet-requests/:id', async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const request = await storage.getPetRequest(id);
      
      if (!request) {
        return res.status(404).json({ error: 'Pet request not found' });
      }
      
      res.json({ request });
    } catch (error) {
      console.error('Error fetching pet request:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // Create new pet request (protected, OWNER only)
  app.post('/api/pet-requests', authenticateToken, requireRole(['OWNER']), async (req: AuthenticatedRequest, res: Response) => {
    try {
      const user = req.user!;
      const validatedData = createPetRequestBodySchema.parse(req.body);
      
      const newRequest = await storage.createPetRequest({
        ...validatedData,
        ownerId: user.id
      });
      
      res.status(201).json({ 
        message: 'Pet request created successfully',
        request: newRequest 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          error: 'Invalid request data', 
          details: error.errors 
        });
      }
      console.error('Error creating pet request:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // Update pet request (protected, own requests only)
  app.put('/api/pet-requests/:id', authenticateToken, requireRole(['OWNER']), async (req: AuthenticatedRequest, res: Response) => {
    try {
      const { id } = req.params;
      const user = req.user!;
      
      // Check if request exists and belongs to user
      const existingRequest = await storage.getPetRequest(id);
      if (!existingRequest) {
        return res.status(404).json({ error: 'Pet request not found' });
      }
      
      if (existingRequest.ownerId !== user.id) {
        return res.status(403).json({ error: 'Access denied. You can only update your own requests.' });
      }
      
      const validatedData = updatePetRequestSchema.parse(req.body);
      const updatedRequest = await storage.updatePetRequest(id, validatedData);
      
      if (!updatedRequest) {
        return res.status(404).json({ error: 'Pet request not found' });
      }
      
      res.json({ 
        message: 'Pet request updated successfully',
        request: updatedRequest 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          error: 'Invalid request data', 
          details: error.errors 
        });
      }
      console.error('Error updating pet request:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // Delete pet request (protected, own requests only)
  app.delete('/api/pet-requests/:id', authenticateToken, requireRole(['OWNER']), async (req: AuthenticatedRequest, res: Response) => {
    try {
      const { id } = req.params;
      const user = req.user!;
      
      // Check if request exists and belongs to user
      const existingRequest = await storage.getPetRequest(id);
      if (!existingRequest) {
        return res.status(404).json({ error: 'Pet request not found' });
      }
      
      if (existingRequest.ownerId !== user.id) {
        return res.status(403).json({ error: 'Access denied. You can only delete your own requests.' });
      }
      
      const deleted = await storage.deletePetRequest(id);
      
      if (!deleted) {
        return res.status(404).json({ error: 'Pet request not found' });
      }
      
      res.json({ message: 'Pet request deleted successfully' });
    } catch (error) {
      console.error('Error deleting pet request:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // Export middleware for use in other routes
  app.locals.authenticateToken = authenticateToken;
  app.locals.requireRole = requireRole;

  const httpServer = createServer(app);
  return httpServer;
}
