import { LiquidCheckout } from "@/components/ui/liquid-glass-checkout"

export default function LiquidCheckoutDemo() {
  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 32,
        padding: "48px 16px",
        boxSizing: "border-box",
        overflowX: "hidden",
        background: "linear-gradient(180deg, #f5f5f4 0%, #fafaf9 55%, #ffffff 100%)",
      }}
    >
      <LiquidCheckout amount={1999} currency="INR" locale="en-IN" merchant="SK STYLES" tone="light" />
    </div>
  )
}
