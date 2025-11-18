import type { Request, Response } from "express";
import Project from "../models/Project.js";

// get all projects
export const getAllProjects = async (req: Request, res: Response): Promise<void> => {
  console.log("get all projects")
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json({ success: true, data: projects });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error instanceof Error ? error.message : 'Unknown error' 
    });
  }
};

// add new project
export const addProject = async (req: Request, res: Response): Promise<void> => {
  console.log("BODY:", req.body);
console.log("FILE:", req.file);
  console.log("reached")
  try {
    const { name, description } = req.body;
    console.log("reached 1")
    
    // Cloudinary URL is automatically available in req.file.path
    const image = req.file ? req.file.path : '';
    
    if (!name || !description || !image) {
      res.status(400).json({ 
        success: false, 
        message: 'All fields are required' 
      });
      return;
    }
    console.log("reached 2")

    const project = await Project.create({ name, description, image });
    res.status(201).json({ success: true, data: project });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error instanceof Error ? error.message : 'Unknown error' 
    });
  }
};
