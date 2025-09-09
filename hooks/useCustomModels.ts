"use client";

import { useState, useEffect } from "react";
import { useLocalStorage } from "react-use";

export interface CustomModel {
  id: string;
  name: string;
  apiUrl: string;
  apiKey: string;
  model: string;
  maxTokens: number;
  createdAt: number;
}

export function useCustomModels() {
  const [customModels, setCustomModels] = useLocalStorage<CustomModel[]>("custom-models", []);

  const addCustomModel = (model: Omit<CustomModel, "id" | "createdAt">) => {
    const newModel: CustomModel = {
      ...model,
      id: `custom-${Date.now()}`,
      createdAt: Date.now(),
    };

    const updatedModels = [...(customModels || []), newModel];
    setCustomModels(updatedModels);
    return newModel;
  };

  const removeCustomModel = (id: string) => {
    const updatedModels = (customModels || []).filter(model => model.id !== id);
    setCustomModels(updatedModels);
  };

  const updateCustomModel = (id: string, updates: Omit<CustomModel, "id" | "createdAt">) => {
    const updatedModels = (customModels || []).map(model =>
      model.id === id ? { ...model, ...updates } : model
    );
    setCustomModels(updatedModels);
  };

  const getCustomModel = (id: string) => {
    return (customModels || []).find(model => model.id === id);
  };

  return {
    customModels: customModels || [],
    addCustomModel,
    removeCustomModel,
    updateCustomModel,
    getCustomModel,
  };
}
