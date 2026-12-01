export function formatTime(isoDate: string): string {
  return new Date(isoDate).toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}
