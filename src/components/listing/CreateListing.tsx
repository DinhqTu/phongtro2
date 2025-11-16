"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, X } from "lucide-react"

export default function CreateListingForm() {
  const [selectedProperty, setSelectedProperty] = useState("")
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [price, setPrice] = useState("")
  const [area, setArea] = useState("")
  const [propertyType, setPropertyType] = useState("room")
  const [location, setLocation] = useState("")
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([])
  const [images, setImages] = useState<File[]>([])
  const [imagePreviews, setImagePreviews] = useState<string[]>([])

  // Mock landlord properties
  const landlordProperties = [
    { id: 1, name: "Phòng 201 - Trung Tâm" },
    { id: 2, name: "Căn Hộ 1BR - Gần Trường Đại Học" },
    { id: 3, name: "Nhà Nguyên Căn - Khu Vực Yên Tĩnh" },
  ]

  const amenitiesList = [
    { id: "ac", label: "Máy Lạnh", icon: "❄️" },
    { id: "private", label: "Không Chung Chủ", icon: "🔐" },
    { id: "flexible", label: "Giờ Giấc Tự Do", icon: "🕐" },
    { id: "security", label: "Bảo Vệ 24/24", icon: "👮" },
    { id: "kitchen", label: "Có Bếp", icon: "🍳" },
    { id: "elevator", label: "Thang Máy", icon: "🛗" },
    { id: "loft", label: "Có Gác", icon: "🏠" },
    { id: "wifi", label: "WiFi Miễn Phí", icon: "📶" },
    { id: "hotwater", label: "Nước Nóng", icon: "🚿" },
    { id: "washing", label: "Giặt Tự Động", icon: "🧺" },
    { id: "parking", label: "Để Xe", icon: "🅿️" },
    { id: "nearmarket", label: "Gần Chợ", icon: "🛒" },
  ]

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    setImages([...images, ...files])

    files.forEach((file) => {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreviews((prev) => [...prev, reader.result as string])
      }
      reader.readAsDataURL(file)
    })
  }

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index))
    setImagePreviews((prev) => prev.filter((_, i) => i !== index))
  }

  const toggleAmenity = (amenityId: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenityId) ? prev.filter((id) => id !== amenityId) : [...prev, amenityId],
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log({
      selectedProperty,
      title,
      description,
      price,
      area,
      propertyType,
      location,
      selectedAmenities,
      images,
    })
    // TODO: Add API call to submit listing
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Đăng Tin Cho Thuê</h1>
        <p className="text-muted-foreground mt-2">Điền thông tin chi tiết để đăng bài cho thuê của bạn</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Property Selection */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Chọn Phòng / Căn Hộ</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <label className="block text-sm font-medium text-foreground">
                Phòng / Căn Hộ của bạn <span className="text-red-500">*</span>
              </label>
              <select
                value={selectedProperty}
                onChange={(e) => setSelectedProperty(e.target.value)}
                required
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">-- Chọn phòng của bạn --</option>
                {landlordProperties.map((prop) => (
                  <option key={prop.id} value={prop.id}>
                    {prop.name}
                  </option>
                ))}
              </select>
              <p className="text-xs text-muted-foreground">
                Nếu không có phòng nào, vui lòng thêm thông tin phòng trước
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Basic Information */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Thông Tin Cơ Bản</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Tiêu đề bài đăng <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="VD: Phòng trọ 30m² gần Đại học, có máy lạnh..."
                required
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Giá cho thuê (đ/tháng) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="3500000"
                  required
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Diện tích (m²) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder="30"
                  required
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Loại hình <span className="text-red-500">*</span>
                </label>
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="room">Phòng trọ</option>
                  <option value="house">Nhà nguyên căn</option>
                  <option value="apartment">Căn hộ</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Vị trí <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Quận 5, TP. Hồ Chí Minh"
                  required
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Description */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Mô Tả Chi Tiết</CardTitle>
          </CardHeader>
          <CardContent>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Mô tả chi tiết về phòng/căn hộ, tiện nghi, khu vực xung quanh..."
              required
              rows={6}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            />
          </CardContent>
        </Card>

        {/* Amenities */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Tiện Nghi & Đặc Điểm</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {amenitiesList.map((amenity) => (
                <button
                  key={amenity.id}
                  type="button"
                  onClick={() => toggleAmenity(amenity.id)}
                  className={`p-3 rounded-lg border-2 transition-colors text-sm font-medium text-center ${
                    selectedAmenities.includes(amenity.id)
                      ? "border-primary bg-primary bg-opacity-10 text-primary"
                      : "border-border bg-background text-foreground hover:border-primary"
                  }`}
                >
                  <div className="text-xl mb-1">{amenity.icon}</div>
                  {amenity.label}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Image Upload */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Hình Ảnh</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer relative">
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
              <Plus className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-foreground font-medium">Tải ảnh lên</p>
              <p className="text-sm text-muted-foreground">Kéo và thả ảnh vào đây hoặc click để chọn</p>
            </div>

            {imagePreviews.length > 0 && (
              <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
                {imagePreviews.map((preview, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={preview || "/placeholder.svg"}
                      alt={`Preview ${index}`}
                      className="w-full h-24 object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Submit Button */}
        <div className="flex gap-3">
          <Button type="submit" className="flex-1" size="lg">
            Đăng Tin
          </Button>
          <Button type="button" variant="outline" size="lg">
            Hủy
          </Button>
        </div>
      </form>
    </div>
  )
}
