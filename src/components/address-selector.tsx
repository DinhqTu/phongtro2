"use client";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useEffect, useState } from "react";
import { useWatch, type Control } from "react-hook-form";

interface Province {
  name: string;
  code: number;
  division_type: string;
  codename: string;
  phone_code: number;
  wards?: Ward[];
}

interface Ward {
  name: string;
  code: number;
  division_type: string;
  codename: string;
  province_code: number;
}

interface AddressSelectorProps {
  control: Control<any>;
}

export default function AddressSelector({ control }: AddressSelectorProps) {
  const city = useWatch({ control, name: "city" });
  const [provinces, setProvinces] = useState<Province[]>([]);
  const [wards, setWards] = useState<Ward[]>([]);

  useEffect(() => {
    fetch("https://provinces.open-api.vn/api/v2/p/")
      .then((res) => res.json())
      .then((data) => setProvinces(data as Province[]));
  }, []);

  useEffect(() => {
    if (city) {
      const selectedProvince = provinces.find((p) => p.name === city);
      if (selectedProvince?.code) {
        fetch(
          `https://provinces.open-api.vn/api/v2/p/${selectedProvince.code}?depth=2`
        )
          .then((res) => res.json())
          .then((data) => {
            // Assuming data is the province object with wards array
            setWards((data as Province).wards || []);
          })
          .catch((error) => {
            console.error("Error fetching wards:", error);
            setWards([]);
          });
      } else {
        setWards([]);
      }
    } else {
      setWards([]);
    }
  }, [city, provinces]);

  return (
    <div className="flex gap-4">
      {/* City (Province) Select */}
      <FormField
        control={control}
        name="city"
        render={({ field }) => (
          <FormItem className="flex-1">
            <FormLabel>
              Tỉnh/Thành phố <span className="text-red-500">*</span>
            </FormLabel>
            <Select onValueChange={field.onChange} value={field.value}>
              <FormControl>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Chọn tỉnh/thành phố" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {provinces.map((province) => (
                  <SelectItem key={province.code} value={province.name}>
                    {province.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />

      {/* Ward Select */}
      <FormField
        control={control}
        name="ward"
        render={({ field }) => (
          <FormItem className="flex-1">
            <FormLabel>
              Xã/Phường <span className="text-red-500">*</span>
            </FormLabel>
            <Select
              onValueChange={field.onChange}
              value={field.value}
              disabled={!wards.length || !city}
            >
              <FormControl>
                <SelectTrigger className="w-full">
                  <SelectValue
                    placeholder={
                      !city ? "Chọn tỉnh/thành phố trước" : "Chọn xã/phường"
                    }
                  />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {wards.map((ward) => (
                  <SelectItem key={ward.code} value={ward.name}>
                    {ward.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
