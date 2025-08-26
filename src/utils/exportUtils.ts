import html2canvas from "html2canvas"
import jsPDF from "jspdf"
import type { ConfiguratorState } from "../types/configurator"

// ✅ Capture the 3D scene at a given camera position
export const captureScene3D = async (
  cameraPosition?: [number, number, number]
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const canvas3D = document.querySelector("canvas") as HTMLCanvasElement
    if (!canvas3D) {
      reject(new Error("3D canvas not found"))
      return
    }

    requestAnimationFrame(() => {
      try {
        const tempCanvas = document.createElement("canvas")
        const tempCtx = tempCanvas.getContext("2d")
        if (!tempCtx) {
          reject(new Error("Could not create temp canvas context"))
          return
        }

        const rect = canvas3D.getBoundingClientRect()
        tempCanvas.width = rect.width * window.devicePixelRatio
        tempCanvas.height = rect.height * window.devicePixelRatio

        tempCtx.fillStyle = "#ffffff"
        tempCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height)
        tempCtx.drawImage(canvas3D, 0, 0, tempCanvas.width, tempCanvas.height)

        resolve(tempCanvas.toDataURL("image/png"))
      } catch (error) {
        reject(error)
      }
    })
  })
}

// ✅ Text summary -> HTML
export const generateConfigurationSummary = (config: ConfiguratorState): string => {
  return `
    <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 450px;">
      <h2 style="color: #333; border-bottom: 2px solid #0066cc; padding-bottom: 10px;">
        Configuration Summary
      </h2>
      <p><strong>Type:</strong> ${config.cableType}</p>
      <p><strong>Variant:</strong> ${config.selectedCableOption.replace("Opt_", "").replace("_e", "")}</p>
      <p><strong>Length:</strong> ${config.cableLength}</p>
      <p><strong>Wire Count:</strong> ${config.wireCount} wires</p>
      <p><strong>Comb Type:</strong> ${config.combType}</p>
      <p><strong>Comb Quantity:</strong> ${config.combQuantity}</p>
      <p><strong>Connector Orientation:</strong> ${config.connectorOrientation}</p>
      <p><strong>Comb Color:</strong> ${config.combColor}</p>
      <p><strong>Connector Color:</strong> ${config.connectorColor}</p>
      <p><strong>Power Supply:</strong> ${config.powerSupplyBrand}</p>
      <p><strong>Motherboard:</strong> ${config.motherboard || "Not Mentioned"}</p>
      <p><strong>Processing Time:</strong> ${config.processingTime}</p>
      <p><strong>Generated:</strong> ${new Date().toLocaleDateString()}</p>
    </div>
  `
}

// ✅ Capture multiple views (angles)
export const captureMultipleAngles = async (): Promise<string[]> => {
  const angles: [number, number, number][] = [
    [1, 0.5, 1.5],   // Front
    [1.5, 0.8, 0],   // Side
    [-1, 0.5, 1.5],  // Back
    [0, 1.5, 1],     // Top
  ]

  const shots: string[] = []
  for (const angle of angles) {
    window.dispatchEvent(new CustomEvent("changeCameraPosition", {
      detail: { position: angle, immediate: false }
    }))
    await new Promise(res => setTimeout(res, 1000))
    shots.push(await captureScene3D(angle))
  }

  // Reset camera
  window.dispatchEvent(new CustomEvent("changeCameraPosition", {
    detail: { position: [2, 1, 3] }
  }))
  return shots
}

// ✅ Combine multiple views + summary into one screenshot
export const captureScreenshot = async (config: ConfiguratorState): Promise<string> => {
  const views = await captureMultipleAngles()
  const summaryHtml = generateConfigurationSummary(config)

  // Summary → canvas
  const tempDiv = document.createElement("div")
  tempDiv.innerHTML = summaryHtml
  tempDiv.style.position = "absolute"
  tempDiv.style.left = "-9999px"
  document.body.appendChild(tempDiv)

  const summaryCanvas = await html2canvas(tempDiv, { backgroundColor: "#fff", scale: 2 })
  document.body.removeChild(tempDiv)

  // Layout canvas
  const firstImg = new Image()
  await new Promise(res => { firstImg.onload = res; firstImg.src = views[0] })

  const viewW = firstImg.width * 0.5
  const viewH = firstImg.height * 0.5

  const gridW = viewW * 2
  const gridH = viewH * 2

  const canvas = document.createElement("canvas")
  const ctx = canvas.getContext("2d")!
  canvas.width = Math.max(gridW, summaryCanvas.width) + 40
  canvas.height = gridH + summaryCanvas.height + 60

  ctx.fillStyle = "#f8f9fa"
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  const labels = ["Front", "Side", "Back", "Top"]

  // 2x2 grid for 3D views
  for (let i = 0; i < views.length; i++) {
    const img = new Image()
    await new Promise(res => { img.onload = res; img.src = views[i] })

    const x = 20 + (i % 2) * viewW
    const y = 20 + Math.floor(i / 2) * viewH
    ctx.drawImage(img, x, y, viewW, viewH)

    ctx.fillStyle = "#333"
    ctx.font = "14px Arial"
    ctx.fillText(labels[i], x + 5, y + 20)
  }

  // Summary below
  ctx.drawImage(summaryCanvas, 20, gridH + 40)

  return canvas.toDataURL("image/png")
}

// ✅ PDF generator with multiple pages
export const generatePDF = async (
  config: ConfiguratorState,
  price: number
): Promise<void> => {
  const screenshot = await captureScreenshot(config)
  const pdf = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" })

  const pageW = pdf.internal.pageSize.getWidth()
  const pageH = pdf.internal.pageSize.getHeight()
  const margin = 15

  // Helpers
  const addHeader = (title: string) => {
    pdf.setFontSize(16).setFont("helvetica", "bold")
    pdf.text(title, margin, 15)
    pdf.setDrawColor(180)
    pdf.line(margin, 18, pageW - margin, 18)
  }
  const addFooter = (i: number, total: number) => {
    pdf.setFontSize(9).setFont("helvetica", "italic")
    pdf.text(`Page ${i} of ${total}`, pageW / 2, pageH - 10, { align: "center" })
  }

  // --- PAGE 1: Screenshot ---
  addHeader("Custom Cable Configuration")
  const imgW = pageW - margin * 2
  const imgH = (imgW * 9) / 16
  pdf.addImage(screenshot, "PNG", margin, 25, imgW, imgH)
  addFooter(1, 2)

  // --- PAGE 2: Pricing & Specs ---
  pdf.addPage()
  addHeader("Detailed Specifications")
  let y = 35
  pdf.setFontSize(14).setFont("helvetica", "bold").text("Pricing Information", margin, y)
  y += 10
  pdf.setFontSize(12).setFont("helvetica", "normal")
  pdf.text(`Total Price: $${price.toFixed(2)}`, margin, y)
  y += 8
  pdf.text(`Processing Time: ${config.processingTime || "5-7 business days"}`, margin, y)

  // Specs
  y += 15
  pdf.setFontSize(14).setFont("helvetica", "bold").text("Cable Specs", margin, y)
  y += 10
  const specs = [
    `Type: ${config.cableType}`,
    `Variant: ${config.selectedCableOption}`,
    `Length: ${config.cableLength}`,
    `Wires: ${config.wireCount}`,
    `Comb: ${config.combType} x${config.combQuantity}`,
    `Connector: ${config.connectorOrientation}`,
    `Colors: Comb(${config.combColor}), Connector(${config.connectorColor})`,
    `PSU: ${config.powerSupplyBrand}`,
    `Motherboard: ${config.motherboard || "-"}`,
  ]
  pdf.setFontSize(11).setFont("helvetica", "normal")
  specs.forEach((s) => {
    if (y > pageH - 20) {
      pdf.addPage()
      addHeader("Detailed Specs (cont.)")
      y = 35
    }
    pdf.text(s, margin, y)
    y += 7
  })

  // Fix page numbering
  const total = pdf.internal.pages.length - 1
  for (let i = 1; i <= total; i++) {
    pdf.setPage(i)
    addFooter(i, total)
  }

  pdf.save(`cable-config-${Date.now()}.pdf`)
}
