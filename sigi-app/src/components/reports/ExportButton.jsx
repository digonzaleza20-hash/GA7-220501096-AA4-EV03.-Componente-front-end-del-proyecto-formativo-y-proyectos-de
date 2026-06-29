// Botón de exportación con variante visual según el formato
// format: "PDF" (rojo) o "Excel" (verde)

import Button from "../shared/Button";

export default function ExportButton({ format, onExport }) {
  // PDF usa variante de alerta (rojo), Excel usa variante primaria (azul)
  const variant = format === "PDF" ? "danger" : "primary";

  const icon = format === "PDF" ? "📄" : "📊";

  return (
    <div style={{ width: "180px" }}>
      <Button
        label={`${icon} Exportar ${format}`}
        onClick={onExport}
        variant={variant}
      />
    </div>
  );
}