"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { getCategories } from "@/actions/categories";
import { createService, updateService } from "@/actions/services";
import ImageInput from "@/components/FormInputs/ImageInput";
import { Spinner } from "@/components/ui/spinner";

interface ServiceFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  service?: any;
  onSuccess: () => void;
}

export default function ServiceFormModal({
  open,
  onOpenChange,
  service,
  onSuccess,
}: ServiceFormModalProps) {
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState(service?.imageUrl || "");
  const [categories, setCategories] = useState<any[]>([]);
  
  const { register, handleSubmit, reset, setValue, watch } = useForm({
    defaultValues: {
      name: service?.name || "",
      slug: service?.slug || "",
      description: service?.description || "",
      price: service?.price || 0,
      duration: service?.duration || 30,
      categoryId: service?.categoryId || "none",
      isActive: service?.isActive ?? true,
    },
  });

  const nameValue = watch("name");

  // Auto-generate slug from name
  useEffect(() => {
    const slug = nameValue
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    setValue("slug", slug);
  }, [nameValue, setValue]);

  useEffect(() => {
    const fetchCategories = async () => {
      const res = await getCategories();
      if (res.data) setCategories(res.data);
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    if (service) setImageUrl(service.imageUrl || "");
  }, [service]);

  const onSubmit = async (formData: any) => {
    setLoading(true);
    try {
      const serviceData = {
        ...formData,
        price: parseFloat(formData.price),
        duration: parseInt(formData.duration),
        imageUrl: imageUrl || undefined,
        // FIX: Convert "none" to undefined so it's not sent to the database
        categoryId: formData.categoryId === "none" ? undefined : formData.categoryId,
      };

      const result = service
        ? await updateService({ ...serviceData, id: service.id })
        : await createService(serviceData);

      if (result.error) {
        toast.error(result.error);
      } else {
        toast.success(
          service
            ? "Service updated successfully"
            : "Service created successfully"
        );
        onOpenChange(false);
        reset();
        setImageUrl("");
        onSuccess();
      }
    } catch (error: any) {
      toast.error(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl max-h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="text-lg">
            {service ? "Edit Service" : "Create New Service"}
          </DialogTitle>
        </DialogHeader>

        {/* Scrollable Form Area */}
        <ScrollArea className="flex-1 pr-4 overflow-y-auto">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 pb-6">
            {/* Image Upload */}
            <div>
              <ImageInput
                title="Service Image"
                imageUrl={imageUrl || "/customer-service-interaction.png"}
                setImageUrl={setImageUrl}
                endpoint="serviceImage"
                isEdit={!!service}
              />
            </div>

            {/* Name */}
            <div className="space-y-1.5">
              <Label htmlFor="name" className="text-sm">
                Service Name
              </Label>
              <Input
                id="name"
                placeholder="e.g., Blood Test"
                {...register("name", { required: true })}
                className="h-9 text-sm"
              />
            </div>

            {/* Slug (readonly) */}
            <div className="space-y-1.5">
              <Label htmlFor="slug" className="text-sm">
                Slug (auto-generated)
              </Label>
              <Input
                id="slug"
                {...register("slug")}
                className="h-9 text-sm bg-gray-100 cursor-not-allowed"
                readOnly
              />
            </div>

            {/* Description */}
            <div className="space-y-1.5">
              <Label htmlFor="description" className="text-sm">
                Description
              </Label>
              <Textarea
                id="description"
                placeholder="Service description"
                {...register("description")}
                className="min-h-20 text-sm resize-none"
              />
            </div>

            {/* Price and Duration */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="price" className="text-sm">
                  Price ($)
                </Label>
                <Input
                  id="price"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  {...register("price", { required: true })}
                  className="h-9 text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="duration" className="text-sm">
                  Duration (min)
                </Label>
                <Input
                  id="duration"
                  type="number"
                  placeholder="30"
                  {...register("duration", { required: true })}
                  className="h-9 text-sm"
                />
              </div>
            </div>

            {/* Category */}
            <div className="space-y-1.5">
              <Label htmlFor="category" className="text-sm">
                Category
              </Label>
              <Select
                value={watch("categoryId")}
                onValueChange={(value) => setValue("categoryId", value)}
              >
                <SelectTrigger id="category" className="h-9 text-sm">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None</SelectItem>
                  {categories.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>
                      {cat.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Active Status */}
            <div className="flex items-center gap-2 p-2 bg-muted rounded">
              <Checkbox
                id="isActive"
                {...register("isActive")}
                className="w-4 h-4"
              />
              <Label
                htmlFor="isActive"
                className="text-sm cursor-pointer flex-1"
              >
                Active
              </Label>
            </div>
          </form>
        </ScrollArea>

        {/* Footer */}
        <div className="flex gap-2 pt-4 border-t">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="text-sm h-9"
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit(onSubmit)}
            disabled={loading}
            className="flex-1 text-sm h-9 bg-blue-600 hover:bg-blue-700"
          >
            {loading ? (
              <>
                <Spinner className="w-3 h-3 mr-2" />
                {service ? "Updating..." : "Creating..."}
              </>
            ) : service ? (
              "Update Service"
            ) : (
              "Create Service"
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}