import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { UploadButton } from "@/lib/uploadthing"
import Image from "next/image"
import { Trash2 } from "lucide-react"
import { useState } from "react"
import { Loader2 } from "lucide-react"
import toast from "react-hot-toast"
import React from "react"

type ImageInputProps = {
  title: string
  imageUrl: string
  setImageUrl: any
  endpoint: any
  isEdit?: boolean
}

export default function ImageInput({
  title,
  imageUrl,
  setImageUrl,
  endpoint,
  isEdit = false,
}: ImageInputProps) {
  const [removing, setRemoving] = useState(false)

  const handleRemove = () => {
    setRemoving(true)
    setTimeout(() => {
      setImageUrl("")
      toast.success(isEdit ? "Category updated successfully!" : "Category created successfully!")
      setRemoving(false)
    }, 300) // small delay to show loader
  }

  return (
    <Card className="overflow-hidden shadow-md border border-gray-200">
      <CardHeader className="bg-gray-50">
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-2">
          <div className="relative">
            {imageUrl ? (
              <>
                <Image
                  alt={title}
                  src={imageUrl}
                  width={300}
                  height={300}
                  className="h-40 w-full rounded-md object-cover border border-gray-300"
                />
                <button
                  type="button"
                  onClick={handleRemove}
                  className="absolute top-2 right-2 bg-red-600 text-white p-1 rounded-full hover:bg-red-700 transition flex items-center justify-center"
                  title="Remove image"
                  disabled={removing}
                >
                  {removing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 size={16} />}
                </button>
              </>
            ) : (
              <div className="w-full h-40 rounded-md border border-dashed border-gray-300 flex items-center justify-center text-gray-400">
                No image uploaded
              </div>
            )}
          </div>

          <UploadButton
            className="col-span-full w-full text-white py-2 rounded-md transition"
            endpoint={endpoint}
            onClientUploadComplete={(res) => {
              console.log("Files: ", res)
              if (res && res[0]?.url) setImageUrl(res[0].url)
            }}
            onUploadError={(error: Error) => {
              alert(`ERROR! ${error.message}`)
            }}
          />
        </div>
      </CardContent>
    </Card>
  )
}
