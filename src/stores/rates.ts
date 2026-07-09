
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { fetchMetalRates } from '../api/index'

export const useRatesStore = defineStore('rates', () => {
  const goldRateUSD = ref<number | null>(null)
  const silverRateUSD = ref<number | null>(null)
  const usdToNpr = ref<number>(135)
  const usdToAed = ref<number>(3.67)
  const loading = ref(false)
  const error = ref<string | null>(null)
  const lastUpdated = ref<string | null>(null)

  // NPR rates
  const goldPerGramNPR = computed(() => {
    if (!goldRateUSD.value) return null
    return ((goldRateUSD.value / 31.1035) * usdToNpr.value).toFixed(2)
  })

  const silverPerGramNPR = computed(() => {
    if (!silverRateUSD.value) return null
    return ((silverRateUSD.value / 31.1035) * usdToNpr.value).toFixed(2)
  })

  const goldPerTolaNPR = computed(() => {
    if (!goldRateUSD.value) return null
    return ((goldRateUSD.value / 31.1035) * usdToNpr.value * 11.6638).toFixed(2)
  })

  // AED rates
  const goldPerGramAED = computed(() => {
    if (!goldRateUSD.value) return null
    return ((goldRateUSD.value / 31.1035) * usdToAed.value).toFixed(2)
  })

  const silverPerGramAED = computed(() => {
    if (!silverRateUSD.value) return null
    return ((silverRateUSD.value / 31.1035) * usdToAed.value).toFixed(2)
  })

  async function loadRates() {
    loading.value = true
    error.value = null
    try {
      const res = await fetchMetalRates()
      const data = res.data

      // metals.live returns array of objects like [{gold: 2345.67}, {silver: 29.12}]
      const goldObj = data.find((item: any) => 'gold' in item)
      const silverObj = data.find((item: any) => 'silver' in item)

      if (goldObj) goldRateUSD.value = goldObj.gold
      if (silverObj) silverRateUSD.value = silverObj.silver

      lastUpdated.value = new Date().toLocaleDateString('en-NP', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    } catch (e) {
      error.value = 'Could not fetch live rates.'
    } finally {
      loading.value = false
    }
  }

  return {
    goldRateUSD,
    silverRateUSD,
    usdToNpr,
    usdToAed,
    loading,
    error,
    lastUpdated,
    goldPerGramNPR,
    silverPerGramNPR,
    goldPerTolaNPR,
    goldPerGramAED,
    silverPerGramAED,
    loadRates,
  }
})