import { defineStore } from 'pinia'
import { ref } from 'vue'
import { fetchBranches, fetchBranch, type Branch } from '../api/index'

export const useBranchStore = defineStore('branches', () => {
  const branches = ref<Branch[]>([])
  const currentBranch = ref<Branch | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function loadBranches() {
    if (branches.value.length) return
    loading.value = true
    error.value = null
    try {
      const res = await fetchBranches()
      branches.value = res.data.results
    } catch (e) {
      error.value = 'Failed to load branches.'
    } finally {
      loading.value = false
    }
  }

  async function loadBranch(id: number) {
    loading.value = true
    error.value = null
    try {
      const res = await fetchBranch(id)
      currentBranch.value = res.data
    } catch (e) {
      error.value = 'Failed to load branch.'
    } finally {
      loading.value = false
    }
  }

  return { branches, currentBranch, loading, error, loadBranches, loadBranch }
})