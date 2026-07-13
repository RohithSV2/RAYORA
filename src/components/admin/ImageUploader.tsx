import { useState } from "react";
import { Upload, Loader2, Image as ImageIcon } from "lucide-react";
import { supabase } from "../../lib/supabase";
import { v4 as uuid } from "uuid";

interface Props {
  value: string;
  onChange: (url: string) => void;
}

export default function ImageUploader({
  value,
  onChange,
}: Props) {
  const [uploading, setUploading] = useState(false);

  async function uploadImage(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];

    if (!file) return;

    try {
      setUploading(true);

      const extension = file.name.split(".").pop();

      const fileName = `${uuid()}.${extension}`;

      const filePath = `products/${fileName}`;

      const { error } = await supabase.storage
        .from("product-images")
        .upload(filePath, file);

      if (error) throw error;

      const { data } = supabase.storage
        .from("product-images")
        .getPublicUrl(filePath);

      onChange(data.publicUrl);
    } catch (err) {
      console.error(err);
      alert("Image upload failed.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-4">

      <label
        className="
        flex
        flex-col
        items-center
        justify-center
        border-2
        border-dashed
        border-gold/20
        rounded-lg
        p-8
        cursor-pointer
        hover:border-gold
        transition
        "
      >

        {uploading ? (
          <Loader2 className="w-8 h-8 animate-spin text-gold" />
        ) : (
          <Upload className="w-8 h-8 text-gold" />
        )}

        <p className="mt-3 text-sm text-[#F5E6C8]">
          {uploading ? "Uploading..." : "Click to upload image"}
        </p>

        <input
          type="file"
          accept="image/*"
          hidden
          onChange={uploadImage}
        />

      </label>

      {value && (
        <div className="border border-gold/10 rounded-lg overflow-hidden">

          <img
            src={value}
            alt="Preview"
            className="w-full h-64 object-cover"
          />

        </div>
      )}

      {!value && (
        <div
          className="
          h-64
          border
          border-gold/10
          rounded-lg
          flex
          items-center
          justify-center
          "
        >
          <ImageIcon className="w-12 h-12 text-gold/30" />
        </div>
      )}

    </div>
  );
}