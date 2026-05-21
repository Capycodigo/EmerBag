import { useState, useEffect, useCallback } from 'react';
import { Backpack, Product, ViewMode } from '../types';
import { loadBackpacks, saveBackpacks } from '../utils/storage';
import { v4 as uuidv4 } from 'uuid';

interface AppState {
  backpacks: Backpack[];
  selectedBackpackId: string | null;
  viewMode: ViewMode;
  editingProductId: string | null;
}

export function useApp() {
  const [state, setState] = useState<AppState>({
    backpacks: [],
    selectedBackpackId: null,
    viewMode: 'list',
    editingProductId: null,
  });

  // Load on mount
  useEffect(() => {
    const loaded = loadBackpacks();
    setState((s) => ({ ...s, backpacks: loaded }));
  }, []);

  // Save on change
  useEffect(() => {
    saveBackpacks(state.backpacks);
  }, [state.backpacks]);

  const selectedBackpack = state.backpacks.find((b) => b.id === state.selectedBackpackId) || null;
  const editingProduct = selectedBackpack?.products.find((p) => p.id === state.editingProductId) || null;

  const addBackpack = useCallback((name: string, icon: string, color: string) => {
    const newBp: Backpack = {
      id: uuidv4(),
      name,
      icon,
      color,
      products: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setState((s) => ({
      ...s,
      backpacks: [...s.backpacks, newBp],
    }));
    return newBp.id;
  }, []);

  const updateBackpack = useCallback((id: string, updates: Partial<Omit<Backpack, 'id' | 'products'>>) => {
    setState((s) => ({
      ...s,
      backpacks: s.backpacks.map((b) =>
        b.id === id ? { ...b, ...updates, updatedAt: new Date().toISOString() } : b
      ),
    }));
  }, []);

  const deleteBackpack = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      backpacks: s.backpacks.filter((b) => b.id !== id),
      selectedBackpackId: s.selectedBackpackId === id ? null : s.selectedBackpackId,
      viewMode: s.selectedBackpackId === id ? 'list' : s.viewMode,
    }));
  }, []);

  const addProduct = useCallback((backpackId: string, product: Omit<Product, 'id' | 'addedAt'>) => {
    const newProduct: Product = {
      ...product,
      id: uuidv4(),
      addedAt: new Date().toISOString(),
    };
    setState((s) => ({
      ...s,
      backpacks: s.backpacks.map((b) =>
        b.id === backpackId
          ? { ...b, products: [...b.products, newProduct], updatedAt: new Date().toISOString() }
          : b
      ),
      viewMode: 'backpack',
    }));
  }, []);

  const updateProduct = useCallback((backpackId: string, productId: string, updates: Partial<Omit<Product, 'id'>>) => {
    setState((s) => ({
      ...s,
      backpacks: s.backpacks.map((b) =>
        b.id === backpackId
          ? {
              ...b,
              products: b.products.map((p) => (p.id === productId ? { ...p, ...updates } : p)),
              updatedAt: new Date().toISOString(),
            }
          : b
      ),
      viewMode: 'backpack',
      editingProductId: null,
    }));
  }, []);

  const deleteProduct = useCallback((backpackId: string, productId: string) => {
    setState((s) => ({
      ...s,
      backpacks: s.backpacks.map((b) =>
        b.id === backpackId
          ? { ...b, products: b.products.filter((p) => p.id !== productId), updatedAt: new Date().toISOString() }
          : b
      ),
    }));
  }, []);

  const setView = useCallback((viewMode: ViewMode, backpackId?: string, productId?: string) => {
    setState((s) => ({
      ...s,
      viewMode,
      selectedBackpackId: backpackId ?? s.selectedBackpackId,
      editingProductId: productId ?? null,
    }));
  }, []);

  const setBackpacks = useCallback((backpacks: Backpack[]) => {
    setState((s) => ({ ...s, backpacks }));
  }, []);

  return {
    backpacks: state.backpacks,
    selectedBackpack,
    editingProduct,
    viewMode: state.viewMode,
    addBackpack,
    updateBackpack,
    deleteBackpack,
    addProduct,
    updateProduct,
    deleteProduct,
    setView,
    setBackpacks,
  };
}
