export function sum(a: number, b: number): number {
    return a + b;
  }
  
  export function formatName(first: string, last: string): string {
    const cleanFirst = first.trim();
    const cleanLast = last.trim();
  
    return `${cleanFirst.charAt(0).toUpperCase()}${cleanFirst.slice(1)} ${cleanLast.charAt(0).toUpperCase()}${cleanLast.slice(1)}`;
  }
  