"use client";

import { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CustomModel } from "@/hooks/useCustomModels";

interface AddModelModalProps {
  open: boolean;
  onClose: () => void;
  onAddModel: (model: Omit<CustomModel, "id" | "createdAt">) => void;
  editingModel?: CustomModel;
}

export function AddModelModal({ open, onClose, onAddModel, editingModel }: AddModelModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    apiUrl: "",
    apiKey: "",
    model: "",
    maxTokens: 1000000,
  });

  const [isLoading, setIsLoading] = useState(false);

  // 当编辑模式时，填充现有数据
  useEffect(() => {
    if (editingModel) {
      setFormData({
        name: editingModel.name,
        apiUrl: editingModel.apiUrl,
        apiKey: editingModel.apiKey,
        model: editingModel.model,
        maxTokens: editingModel.maxTokens,
      });
    } else {
      // 重置表单为空
      setFormData({
        name: "",
        apiUrl: "",
        apiKey: "",
        model: "",
        maxTokens: 1000000,
      });
    }
  }, [editingModel, open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.apiUrl || !formData.apiKey || !formData.model) {
      toast.error("请填写所有必填字段");
      return;
    }

    setIsLoading(true);

    try {
      // 测试API连接
      const testResponse = await fetch("/api/test-custom-model", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          apiUrl: formData.apiUrl,
          apiKey: formData.apiKey,
          model: formData.model,
        }),
      });

      if (!testResponse.ok) {
        throw new Error("API连接测试失败");
      }

      const customModelData = {
        name: formData.name,
        apiUrl: formData.apiUrl,
        apiKey: formData.apiKey,
        model: formData.model,
        maxTokens: formData.maxTokens,
      };

      onAddModel(customModelData);
      toast.success(editingModel ? "自定义模型更新成功！" : "自定义模型添加成功！");

      onClose();
    } catch (error) {
      toast.error("添加模型失败，请检查配置信息");
      console.error("Error adding custom model:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] bg-neutral-900 border-neutral-800">
        <DialogHeader>
          <DialogTitle className="text-neutral-200 flex items-center gap-2">
            <Plus className="size-5" />
            {editingModel ? "编辑自定义模型" : "添加自定义模型"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-neutral-300 mb-1">
              模型名称 *
            </label>
            <Input
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              placeholder="例如: GPT-4 Turbo"
              className="bg-neutral-800 border-neutral-700 text-neutral-200"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-300 mb-1">
              API 地址 *
            </label>
            <Input
              type="url"
              value={formData.apiUrl}
              onChange={(e) => handleInputChange("apiUrl", e.target.value)}
              placeholder="https://api.openai.com/v1"
              className="bg-neutral-800 border-neutral-700 text-neutral-200"
            />
            <p className="text-xs text-neutral-400 mt-1">
              支持OpenAI格式兼容的API接口
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-300 mb-1">
              API Key *
            </label>
            <Input
              type="password"
              value={formData.apiKey}
              onChange={(e) => handleInputChange("apiKey", e.target.value)}
              placeholder="sk-..."
              className="bg-neutral-800 border-neutral-700 text-neutral-200"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-300 mb-1">
              模型标识 *
            </label>
            <Input
              type="text"
              value={formData.model}
              onChange={(e) => handleInputChange("model", e.target.value)}
              placeholder="gpt-4-turbo-preview"
              className="bg-neutral-800 border-neutral-700 text-neutral-200"
            />
            <p className="text-xs text-neutral-400 mt-1">
              API提供商的具体模型名称
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-300 mb-1">
              最大Token数
            </label>
            <Input
              type="number"
              value={formData.maxTokens}
              onChange={(e) => handleInputChange("maxTokens", parseInt(e.target.value) || 1000000)}
              min="1"
              max="2000000"
              className="bg-neutral-800 border-neutral-700 text-neutral-200"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isLoading}
              className="border-neutral-700 text-neutral-300 hover:bg-neutral-800"
            >
              取消
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {isLoading ? "测试连接中..." : editingModel ? "更新模型" : "添加模型"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
