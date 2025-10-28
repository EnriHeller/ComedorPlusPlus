export function shortName(name: string, len: number) {
    return name.length > len ? name.slice(0, len + 1) + '...' : name;
}