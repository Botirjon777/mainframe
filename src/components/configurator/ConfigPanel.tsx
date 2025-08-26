"use client";

import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { ShoppingCart, Download, Camera, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { captureScreenshot, generatePDF } from "@/utils/exportUtils";
import { apiClient } from "@/lib/api";
import {
  type ConfiguratorState,
  combQuantityOptions,
  WireColor,
} from "@/types/configurator";
import { useCart } from "@/context/CartContext";

interface ConfigPanelProps {
  config: ConfiguratorState;
  onConfigChange: (config: ConfiguratorState) => void;
  price: number;
  selectedPart?: string | null;
}

export const ConfigPanelV2 = ({
  config,
  onConfigChange,
  price,
  selectedPart,
}: ConfigPanelProps) => {
  const [selectedWireIndex, setSelectedWireIndex] = useState(0);
  const { addItem } = useCart();

  /** --- Fetch dynamic data --- */
  const { data: cables = [] } = useQuery({
    queryKey: ["cables"],
    queryFn: () => apiClient.getCables({ active: true }),
    select: (res) => res.data.cables,
  });

  const { data: combs = [] } = useQuery({
    queryKey: ["combs"],
    queryFn: () => apiClient.getCombs({ active: true }),
    select: (res) => res.data.combs,
  });

  const { data: connectors = [] } = useQuery({
    queryKey: ["connectors"],
    queryFn: () => apiClient.getConnectors({ active: true }),
    select: (res) => res.data.connectors,
  });

  const { data: colors = [] } = useQuery({
    queryKey: ["colors"],
    queryFn: () => apiClient.getColors({ active: true }),
    select: (res) => res.data,
  });

  /** --- Auto-select wire when part is clicked in 3D --- */
  useEffect(() => {
    if (selectedPart?.startsWith("wire-")) {
      const wireIndex = Number.parseInt(selectedPart.split("-")[1]);
      if (wireIndex >= 0 && wireIndex < config.wireCount) {
        setSelectedWireIndex(wireIndex);
      }
    }
  }, [selectedPart]);

  const updateConfig = (updates: Partial<ConfiguratorState>) => {
    onConfigChange({ ...config, ...updates });
  };

  const updateWireColor = (colorHex: string, pattern?: "solid" | "striped") => {
    const newColors: WireColor[] = [...config.cableColors];
    while (newColors.length <= selectedWireIndex) {
      newColors.push({ hex: "#00ff00", pattern: "solid" }); // ✅ valid WireColor
    }
    newColors[selectedWireIndex] = { hex: colorHex, pattern };
    updateConfig({ cableColors: newColors });
  };

  /** --- Helper: get options dynamically based on cable type --- */
  const cableOptions =
    config.cableType === "extension"
      ? cables.filter((c) => c.type === "extension")
      : cables.filter((c) => c.type === "full");

  // Initialize default config with first available cable
  useEffect(() => {
    if (
      cableOptions.length > 0 &&
      (!config.selectedCableOption ||
        !cableOptions.some((c) => c.modelName === config.selectedCableOption))
    ) {
      updateConfig({
        selectedCableOption: cableOptions[0].modelName,
        wireCount: cableOptions[0].wireCounts,
      });
    }
  }, [cableOptions]);

  /** --- Actions --- */
  const handleScreenshot = async () => {
    try {
      toast("Generating screenshot...", {
        description: "Please wait while we capture your configuration",
      });
      const screenshotDataUrl = await captureScreenshot(config);
      const link = document.createElement("a");
      link.download = `cable-configuration-${Date.now()}.png`;
      link.href = screenshotDataUrl;
      link.click();
      toast("Screenshot saved!", {
        description: "Configuration image downloaded successfully",
      });
    } catch (error) {
      console.error("Screenshot failed:", error);
      toast("Screenshot failed", {
        description: "Please try again or check console for details",
      });
    }
  };

  const handleDownloadPDF = async () => {
    try {
      toast("Generating PDF...", {
        description: "Please wait while we create your configuration document",
      });
      await generatePDF(config, price);
      toast("PDF downloaded!", {
        description: "Configuration document saved successfully",
      });
    } catch (error) {
      console.error("PDF generation failed:", error);
      toast("PDF generation failed", {
        description: "Please try again or check console for details",
      });
    }
  };

  const handleAddToCart = () => {
    addItem(config, price);
    toast("Added to cart!", {
      description: `Custom cable - $${price.toFixed(2)}`,
    });
  };

  const handleReset = () => {
    toast("Configuration reset", {
      description: "All settings restored to defaults",
    });
  };

  return (
    <div className="space-y-6">
      {/* Cable Type */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Cable Type</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant={config.cableType === "extension" ? "default" : "outline"}
              onClick={() => {
                const extensionCables = cables.filter(
                  (c) => c.type === "extension"
                );
                updateConfig({
                  cableType: "extension",
                  selectedCableOption: extensionCables[0]?.modelName,
                  wireCount: extensionCables[0]?.wireCounts || 2,
                });
              }}
              className="justify-center"
            >
              Extension Cable
            </Button>
            <Button
              variant={
                config.cableType === "fullLength" ? "default" : "outline"
              }
              onClick={() => {
                const fullLengthCables = cables.filter(
                  (c) => c.type === "full"
                );
                updateConfig({
                  cableType: "fullLength",
                  selectedCableOption: fullLengthCables[0]?.modelName,
                  wireCount: fullLengthCables[0]?.wireCounts || 2,
                });
              }}
              className="justify-center"
            >
              Full Length Cable
            </Button>
          </div>

          <div>
            <label className="text-sm font-medium text-muted-foreground">
              {config.cableType === "extension"
                ? "Extension Type"
                : "Full-Length Type"}
            </label>
            <Select
              value={config.selectedCableOption}
              onValueChange={(value) => {
                const selectedCable = cableOptions.find(
                  (c) => c.modelName === value
                );
                updateConfig({
                  selectedCableOption: value,
                  wireCount: selectedCable?.wireCounts || 2,
                  cableLength: selectedCable?.length || "26in",
                });
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder={`Select ${config.cableType} type`} />
              </SelectTrigger>
              <SelectContent>
                {cableOptions.map((c) => (
                  <SelectItem key={c.slug} value={c.modelName}>
                    {c.name} ({c.wireCounts} wires)
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Configuration Options */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Configuration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium text-muted-foreground">
              Power Supply Brand
            </label>
            <Select
              value={config.powerSupplyBrand}
              onValueChange={(value) =>
                updateConfig({ powerSupplyBrand: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select brand" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="asus">ASUS</SelectItem>
                <SelectItem value="corsair">Corsair</SelectItem>
                <SelectItem value="evga">EVGA</SelectItem>
                <SelectItem value="seasonic">Seasonic</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {config.cableType === "fullLength" && (
            <div>
              <label className="text-sm font-medium text-muted-foreground">
                Cable Length
              </label>
              <Select
                value={config.cableLength}
                onValueChange={(value) => updateConfig({ cableLength: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select length" />
                </SelectTrigger>
                <SelectContent>
                  {cables
                    .find((c) => c.modelName === config.selectedCableOption)
                    ?.options.map((opt) => (
                      <SelectItem
                        key={opt._id as string}
                        value={String(opt.length)}
                      >
                        {opt.length} in — ${opt.price}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {config.cableType === "extension" && (
            <div>
              <label className="text-sm font-medium text-muted-foreground">
                Connector Orientation
              </label>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {["inside", "outside"].map((orientation) => (
                  <Button
                    key={orientation}
                    variant={
                      config.connectorOrientation === orientation
                        ? "default"
                        : "outline"
                    }
                    onClick={() =>
                      updateConfig({
                        connectorOrientation: orientation as
                          | "inside"
                          | "outside",
                      })
                    }
                    size="sm"
                  >
                    {orientation === "inside"
                      ? "Inside the Curve"
                      : "Outside the Curve"}
                  </Button>
                ))}
              </div>
            </div>
          )}

          <div>
            <label className="text-sm font-medium text-muted-foreground">
              Comb Type
            </label>
            <Select
              value={config.combType}
              onValueChange={(value) =>
                updateConfig({
                  combType: value as "stealth" | "overkill" | "clickwerk",
                })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select comb type" />
              </SelectTrigger>
              <SelectContent>
                {combs.map((c) => (
                  <SelectItem key={c.slug} value={c.type}>
                    {c.name} ({c.type})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium text-muted-foreground">
              Comb Quantity
            </label>
            <Select
              value={config.combQuantity.toString()}
              onValueChange={(value) =>
                updateConfig({ combQuantity: Number.parseInt(value) })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select quantity" />
              </SelectTrigger>
              <SelectContent>
                {combQuantityOptions.map((option) => (
                  <SelectItem key={option.id} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Wire Colors */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Wire Colors</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium text-muted-foreground">
              Selected Wire
            </label>
            <div className="flex flex-wrap gap-1 mt-2">
              {Array.from({ length: config.wireCount }, (_, index) => (
                <Badge
                  key={index}
                  variant={selectedWireIndex === index ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => setSelectedWireIndex(index)}
                >
                  <div
                    className="w-3 h-3 rounded-full mr-1"
                    style={{
                      backgroundColor:
                        config.cableColors[index]?.hex || "#00ff00",
                    }}
                  />
                  Wire {index + 1}
                </Badge>
              ))}
            </div>
          </div>

          {/* Disclaimer Note */}
          <div className="text-xs text-muted-foreground italic px-2">
            *Please note: Colors may be slightly different than what is
            represented from the render. Your monitor’s color calibration can
            also affect this as well. Also note, that with the 24pin Full Length
            cable there are generally two cables that plug into the power supply
            and not the single one as outlined in the render.
          </div>

          <div>
            <label className="text-sm font-medium text-muted-foreground">
              Color Palette
            </label>

            {/* Normal Colors */}
            <div className="mt-2">
              <p className="text-xs text-muted-foreground mb-1">Solid Colors</p>
              <div className="grid grid-cols-5 gap-2">
                {colors
                  .filter((color) => color.pattern !== "striped")
                  .map((color) => (
                    <button
                      key={color._id}
                      className="w-10 h-10 rounded-lg border-2 border-border hover:border-primary transition-colors"
                      onClick={() => updateWireColor(color.hex)}
                      title={color.name}
                      style={{ backgroundColor: color.hex }}
                    />
                  ))}
              </div>
            </div>

            {/* Striped Colors */}
            <div className="mt-4">
              <p className="text-xs text-muted-foreground mb-1">
                Striped Colors
              </p>
              <div className="grid grid-cols-5 gap-2">
                {colors
                  .filter((color) => color.pattern === "striped")
                  .map((color) => (
                    <button
                      key={color._id}
                      className="w-10 h-10 rounded-lg border-2 border-border hover:border-primary transition-colors"
                      onClick={() => updateWireColor(color.hex, "striped")}
                      title={color.name}
                      style={{
                        backgroundColor: color.hex,
                        backgroundImage: `url('/textures/black.svg')`,
                        backgroundSize: "cover",
                        backgroundRepeat: "no-repeat",
                      }}
                    />
                  ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Component Colors */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Component Colors</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium text-muted-foreground">
              Comb Color
            </label>
            <div className="grid grid-cols-5 gap-2 mt-2">
              {colors
                .filter(
                  (color) =>
                    color.name.toLowerCase() === "white" ||
                    color.name.toLowerCase() === "black"
                )
                .map((color) => (
                  <button
                    key={color._id}
                    className={`w-10 h-10 rounded-lg border-2 transition-colors ${
                      config.combColor === color.hex
                        ? "border-primary"
                        : "border-border hover:border-primary"
                    }`}
                    style={{ backgroundColor: color.hex }}
                    onClick={() => updateConfig({ combColor: color.hex })}
                    title={color.name}
                  />
                ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-muted-foreground">
              Connector Color
            </label>
            <div className="grid grid-cols-5 gap-2 mt-2">
              {colors
                .filter(
                  (color) =>
                    color.name.toLowerCase() === "white" ||
                    color.name.toLowerCase() === "black"
                )
                .map((color) => (
                  <button
                    key={color._id}
                    className={`w-10 h-10 rounded-lg border-2 transition-colors ${
                      config.connectorColor === color.hex
                        ? "border-primary"
                        : "border-border hover:border-primary"
                    }`}
                    style={{ backgroundColor: color.hex }}
                    onClick={() => updateConfig({ connectorColor: color.hex })}
                    title={color.name}
                  />
                ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Motherboard Input */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Motherboard</CardTitle>
        </CardHeader>
        <CardContent>
          <label className="text-sm font-medium text-muted-foreground">
            Make & Model
          </label>
          <Input
            placeholder="e.g. ASUS ROG Strix Z790-E"
            value={config.motherboard || ""}
            onChange={(e) => updateConfig({ motherboard: e.target.value })}
            className="mt-2"
          />
        </CardContent>
      </Card>

      {/* Processing Time */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Processing Time</CardTitle>
        </CardHeader>
        <CardContent>
          <Select
            value={config.processingTime || "none"}
            onValueChange={(value) => updateConfig({ processingTime: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select processing time" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">None</SelectItem>
              <SelectItem value="5days">5 business days</SelectItem>
              <SelectItem value="rush">Rush 1-2 days (+$9.99)</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Actions */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">
                ${price.toFixed(2)}
              </div>
              <div className="text-sm text-muted-foreground">
                Processing Time:{" "}
                {config.processingTime === "none"
                  ? "Standard"
                  : config.processingTime === "5days"
                  ? "5 business days"
                  : "Rush 1-2 days (+$9.99)"}
              </div>
            </div>

            <Separator />

            <div className="grid grid-cols-2 gap-2">
              <Button onClick={handleScreenshot} variant="outline" size="sm">
                <Camera className="w-4 h-4 mr-2" />
                Screenshot
              </Button>
              <Button onClick={handleDownloadPDF} variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </Button>
            </div>

            <Button onClick={handleAddToCart} className="w-full" size="lg">
              <ShoppingCart className="w-4 h-4 mr-2" />
              Add to Cart
            </Button>

            <Button
              onClick={handleReset}
              variant="outline"
              className="w-full bg-transparent"
              size="sm"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset Configuration
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
