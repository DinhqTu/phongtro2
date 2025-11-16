// ============================================
// USAGE EXAMPLES
// ============================================

/*
// 1. LOGIN EXAMPLE
import { authService } from '@/services/api';
import { toast } from 'sonner';

async function login(email: string, password: string) {
  try {
    const response = await authService.login({ email, password });
    const { user, token } = response.data.data;
    
    // Store token and user
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    
    toast.success('Đăng nhập thành công!');
    return user;
  } catch (error: any) {
    toast.error(error.response?.data?.message || 'Đăng nhập thất bại');
    throw error;
  }
}

// 2. FETCH PROPERTIES WITH FILTERS
import { propertyService } from '@/services/api';

async function fetchProperties() {
  try {
    const response = await propertyService.getAll({
      city: 'Ho Chi Minh',
      minPrice: 2000000,
      maxPrice: 5000000,
      status: 'available',
      page: 1,
      limit: 12,
    });
    
    const { data, pagination } = response.data.data;
    console.log('Properties:', data);
    console.log('Total:', pagination.total);
    
    return { properties: data, pagination };
  } catch (error) {
    console.error('Error fetching properties:', error);
    throw error;
  }
}

// 3. CREATE PROPERTY
import { propertyService } from '@/services/api';
import { toast } from 'sonner';

async function createProperty(formData: CreatePropertyRequest) {
  try {
    const response = await propertyService.create(formData);
    const newProperty = response.data.data;
    
    toast.success('Tạo phòng thành công!');
    return newProperty;
  } catch (error: any) {
    const errorMsg = error.response?.data?.message || 'Tạo phòng thất bại';
    toast.error(errorMsg);
    throw error;
  }
}

// 4. UPLOAD IMAGES WITH PROGRESS
import { uploadService } from '@/services/api';
import { useState } from 'react';

function ImageUpload() {
  const [progress, setProgress] = useState(0);

  const handleUpload = async (files: File[]) => {
    try {
      const response = await uploadService.uploadImages(files, (progress) => {
        setProgress(progress.percentage);
      });
      
      const uploadedUrls = response.data.data.map(img => img.url);
      console.log('Uploaded images:', uploadedUrls);
      
      return uploadedUrls;
    } catch (error) {
      console.error('Upload failed:', error);
      throw error;
    }
  };

  return (
    <div>
      <input type="file" multiple onChange={(e) => {
        if (e.target.files) {
          handleUpload(Array.from(e.target.files));
        }
      }} />
      {progress > 0 && <div>Progress: {progress}%</div>}
    </div>
  );
}

// 5. CREATE CONTRACT
import { contractService } from '@/services/api';

async function createContract(data: CreateContractRequest) {
  try {
    const response = await contractService.create(data);
    const contract = response.data.data;
    
    toast.success('Tạo hợp đồng thành công!');
    return contract;
  } catch (error: any) {
    toast.error(error.response?.data?.message || 'Tạo hợp đồng thất bại');
    throw error;
  }
}

// 6. CREATE AND PAY INVOICE
import { invoiceService } from '@/services/api';

async function createAndPayInvoice() {
  try {
    // Create invoice
    const createResponse = await invoiceService.create({
      contractId: 'contract-123',
      month: 11,
      year: 2024,
      electricityUsage: 150,
      waterUsage: 12,
      otherFees: 0,
      dueDate: '2024-12-05',
    });
    
    const invoice = createResponse.data.data;
    
    // Mark as paid
    const payResponse = await invoiceService.markAsPaid(invoice.id, {
      invoiceId: invoice.id,
      amount: invoice.totalAmount,
      paymentMethod: 'transfer',
      transactionId: 'TXN123456',
    });
    
    toast.success('Thanh toán thành công!');
    return payResponse.data.data;
  } catch (error) {
    toast.error('Có lỗi xảy ra');
    throw error;
  }
}

// 7. FETCH STATISTICS
import { statisticsService } from '@/services/api';
import { useEffect, useState } from 'react';

function DashboardStats() {
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    async function loadStats() {
      try {
        const response = await statisticsService.getDashboard();
        setStats(response.data.data);
      } catch (error) {
        console.error('Error loading stats:', error);
      }
    }
    
    loadStats();
  }, []);

  if (!stats) return <div>Loading...</div>;

  return (
    <div>
      <h2>Properties: {stats.properties.total}</h2>
      <h2>Active Contracts: {stats.contracts.active}</h2>
      <h2>Revenue: {stats.invoices.totalRevenue.toLocaleString()}đ</h2>
    </div>
  );
}

// 8. SEND MESSAGE
import { messageService } from '@/services/api';

async function sendMessage(receiverId: string, content: string) {
  try {
    const response = await messageService.sendMessage({
      receiverId,
      content,
    });
    
    return response.data.data;
  } catch (error) {
    toast.error('Không thể gửi tin nhắn');
    throw error;
  }
}

// 9. ERROR HANDLING WITH TRY-CATCH
import { propertyService } from '@/services/api';
import { AxiosError } from 'axios';

async function deleteProperty(id: string) {
  try {
    await propertyService.delete(id);
    toast.success('Xóa phòng thành công!');
  } catch (error) {
    if (error instanceof AxiosError) {
      const message = error.response?.data?.message || 'Có lỗi xảy ra';
      const statusCode = error.response?.status;
      
      if (statusCode === 404) {
        toast.error('Không tìm thấy phòng');
      } else if (statusCode === 403) {
        toast.error('Bạn không có quyền xóa phòng này');
      } else {
        toast.error(message);
      }
    }
    throw error;
  }
}

// 10. USING WITH REACT QUERY
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { propertyService } from '@/services/api';

function useProperties(filters?: PropertyFilters) {
  return useQuery({
    queryKey: ['properties', filters],
    queryFn: () => propertyService.getAll(filters),
    select: (response) => response.data.data,
  });
}

function useCreateProperty() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: CreatePropertyRequest) => propertyService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['properties'] });
      toast.success('Tạo phòng thành công!');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Có lỗi xảy ra');
    },
  });
}

// Usage in component
function PropertiesPage() {
  const { data, isLoading, error } = useProperties({
    status: 'available',
    page: 1,
    limit: 12,
  });
  
  const createMutation = useCreateProperty();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading properties</div>;

  return (
    <div>
      <h1>Properties: {data?.pagination.total}</h1>
      {data?.data.map(property => (
        <PropertyCard key={property.id} property={property} />
      ))}
      
      <button onClick={() => createMutation.mutate(formData)}>
        Create Property
      </button>
    </div>
  );
}

// 11. DOWNLOAD FILE
import { invoiceService } from '@/services/api';

async function downloadInvoicePDF(invoiceId: string) {
  try {
    const response = await invoiceService.generatePDF(invoiceId);
    
    // Create blob URL and download
    const blob = new Blob([response.data], { type: 'application/pdf' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `invoice-${invoiceId}.pdf`;
    link.click();
    window.URL.revokeObjectURL(url);
    
    toast.success('Tải xuống thành công!');
  } catch (error) {
    toast.error('Không thể tải xuống file');
  }
}

// 12. PAGINATED REQUEST
import { useState, useEffect } from 'react';
import { propertyService } from '@/services/api';

function PaginatedProperties() {
  const [page, setPage] = useState(1);
  const [properties, setProperties] = useState([]);
  const [pagination, setPagination] = useState({ total: 0, totalPages: 0 });

  useEffect(() => {
    async function loadProperties() {
      const response = await propertyService.getAll({ page, limit: 12 });
      setProperties(response.data.data.data);
      setPagination(response.data.data.pagination);
    }
    
    loadProperties();
  }, [page]);

  return (
    <div>
      {properties.map(p => <PropertyCard key={p.id} property={p} />)}
      
      <Pagination
        current={page}
        total={pagination.totalPages}
        onChange={setPage}
      />
    </div>
  );
}
*/
