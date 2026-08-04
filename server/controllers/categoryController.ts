import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { storeCategories } from '../config/store';

export const getCategories = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const categories = storeCategories.getAll();
    res.json(categories);
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

export const createCategory = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, description, image } = req.body;
    if (!name) {
      res.status(400).json({ message: 'Category name is required' });
      return;
    }
    const category = storeCategories.create({ name, description, image });
    res.status(201).json(category);
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

export const updateCategory = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const updated = storeCategories.update(req.params.id, req.body);
    if (!updated) {
      res.status(404).json({ message: 'Category not found' });
      return;
    }
    res.json(updated);
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

export const deleteCategory = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    storeCategories.delete(req.params.id);
    res.json({ message: 'Category deleted' });
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};
