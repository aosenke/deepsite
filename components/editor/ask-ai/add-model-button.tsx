"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AddModelModal } from "./add-model-modal";
import { useCustomModels } from "@/hooks/useCustomModels";

interface AddModelButtonProps {
  onModelChange: (model: string) => void;
}

export function AddModelButton({ onModelChange }: AddModelButtonProps) {
  const [showAddModel, setShowAddModel] = useState(false);
  const { addCustomModel } = useCustomModels();

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        onClick={() => setShowAddModel(true)}
        className="border-neutral-700 text-neutral-400 hover:text-neutral-300 hover:border-neutral-600"
      >
        <Plus className="size-4" />
        模型
      </Button>

      <AddModelModal
        open={showAddModel}
        onClose={() => setShowAddModel(false)}
        onAddModel={(customModelData) => {
          const newModel = addCustomModel(customModelData);
          onModelChange(newModel.id);
        }}
      />
    </>
  );
}
