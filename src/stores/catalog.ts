import { defineStore } from 'pinia'
import { ref } from 'vue'
import {
  fetchProducts,
  fetchProduct,
  fetchCategories,
  type Product,
  type Category,
} from '../api/index'

export const useCatalogStore = defineStore('catalog', () => {
  const products = ref<Product[]>([])
  const currentProduct = ref<Product | null>(null)
  const categories = ref<Category[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  // Active filters
  const activeBranch = ref<number | null>(null)
  const activeCategory = ref<string | null>(null)

  async function loadCategories() {
    if (categories.value.length) return
    try {
      const res = await fetchCategories()
      categories.value = res.data.results
    } catch (e) {
      error.value = 'Failed to load categories.'
    }
  }

  async function loadProducts(params?: {
    branch?: number
    category?: string
    featured?: boolean
  }) {
    loading.value = true
    error.value = null
    try {
      const res = await fetchProducts(params)
      products.value = res.data.results
      if (params?.branch) activeBranch.value = params.branch
      if (params?.category) activeCategory.value = params.category
    } catch (e) {
      error.value = 'Failed to load products.'
    } finally {
      loading.value = false
    }
  }

  async function loadProduct(slug: string) {
    loading.value = true
    error.value = null
    currentProduct.value = null
    try {
      const res = await fetchProduct(slug)
      currentProduct.value = res.data
    } catch (e) {
      error.value = 'Product not found.'
    } finally {
      loading.value = false
    }
  }

  function clearFilters() {
    activeBranch.value = null
    activeCategory.value = null
  }

  return {
    products,
    currentProduct,
    categories,
    loading,
    error,
    activeBranch,
    activeCategory,
    loadCategories,
    loadProducts,
    loadProduct,
    clearFilters,
  }
})