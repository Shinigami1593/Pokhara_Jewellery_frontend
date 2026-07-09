import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

export interface Branch {
  id: number
  name: string
  address: string
  map_link: string
  whatsapp_number: string
  email: string
  phone: string
  description: string
  is_active: boolean
}

export interface Category {
  id: number
  name: string
  slug: string
  description: string
}

export interface ProductImage {
  id: number
  image: string
  is_primary: boolean
  order: number
}

export interface Product {
  id: number
  name: string
  slug: string
  description: string
  weight: string | null
  metal_type: 'gold' | 'silver' | 'diamond' | 'other'
  category: Category
  category_name?: string
  branch: Branch
  is_featured: boolean
  is_available: boolean
  images: ProductImage[]
  primary_image: string | null
  created_at: string
}

export interface BlogPost {
  id: number
  title: string
  slug: string
  content?: string
  cover_image: string | null
  published_at: string
}

export interface ContactPayload {
  name: string
  email: string
  subject?: string
  message: string
  branch?: number | null
}

export interface PaginatedResponse<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

// Branches
export const fetchBranches = () =>
  api.get<PaginatedResponse<Branch>>('/branches/')

export const fetchBranch = (id: number) =>
  api.get<Branch>(`/branches/${id}/`)

// Categories
export const fetchCategories = () =>
  api.get<PaginatedResponse<Category>>('/categories/')

// Products
export const fetchProducts = (params?: {
  branch?: number
  category?: string
  featured?: boolean
}) => api.get<PaginatedResponse<Product>>('/products/', { params })

export const fetchProduct = (slug: string) =>
  api.get<Product>(`/products/${slug}/`)

// Blog
export const fetchBlogPosts = () =>
  api.get<PaginatedResponse<BlogPost>>('/blog/')

export const fetchBlogPost = (slug: string) =>
  api.get<BlogPost>(`/blog/${slug}/`)

// Contact
export const submitContact = (payload: ContactPayload) =>
  api.post('/contact/', payload)

// Live metal rates (free, no API key)
export const fetchMetalRates = () =>
  axios.get('https://metals.live/api/spot')

export default api