import logoUrl from "@/assets/sinterceros-logo.png";

export function Logo({ className = "h-8 w-auto" }: { className?: string }) {
  return <img src={logoUrl} alt="Sinterceros" className={className} />;
}