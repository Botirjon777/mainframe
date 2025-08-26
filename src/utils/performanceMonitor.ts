interface PerformanceMetrics {
    loadTime: number
    renderTime: number
    memoryUsage: number
    componentType: "optimized" | "legacy"
    cableType: string
  }
  
  class PerformanceMonitor {
    private metrics: PerformanceMetrics[] = []
    private startTimes: Map<string, number> = new Map()
  
    startMeasurement(id: string) {
      this.startTimes.set(id, performance.now())
    }
  
    endMeasurement(id: string, cableType: string, componentType: "optimized" | "legacy") {
      const startTime = this.startTimes.get(id)
      if (!startTime) return
  
      const endTime = performance.now()
      const loadTime = endTime - startTime
  
      const metrics: PerformanceMetrics = {
        loadTime,
        renderTime: loadTime,
        memoryUsage: this.getMemoryUsage(),
        componentType,
        cableType,
      }
  
      this.metrics.push(metrics)
      this.startTimes.delete(id)
  
      console.log(`[v0] Performance measurement for ${cableType}:`, metrics)
      return metrics
    }
  
    private getMemoryUsage(): number {
      if ("memory" in performance) {
        const memInfo = (performance as any).memory
        return memInfo.usedJSHeapSize / 1024 / 1024 // Convert to MB
      }
      return 0
    }
  
    getAverageLoadTime(componentType?: "optimized" | "legacy"): number {
      const filteredMetrics = componentType ? this.metrics.filter((m) => m.componentType === componentType) : this.metrics
  
      if (filteredMetrics.length === 0) return 0
  
      const totalTime = filteredMetrics.reduce((sum, m) => sum + m.loadTime, 0)
      return totalTime / filteredMetrics.length
    }
  
    getPerformanceComparison() {
      const optimizedAvg = this.getAverageLoadTime("optimized")
      const legacyAvg = this.getAverageLoadTime("legacy")
  
      return {
        optimizedAverage: optimizedAvg,
        legacyAverage: legacyAvg,
        improvement: legacyAvg > 0 ? ((legacyAvg - optimizedAvg) / legacyAvg) * 100 : 0,
        totalMeasurements: this.metrics.length,
      }
    }
  
    exportMetrics() {
      return {
        metrics: this.metrics,
        comparison: this.getPerformanceComparison(),
        timestamp: new Date().toISOString(),
      }
    }
  }
  
  export const performanceMonitor = new PerformanceMonitor()
  