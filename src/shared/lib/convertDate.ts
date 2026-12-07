export const convartDate = (value: string | undefined) => {
    if (!value) return '?'

    try {
        const normalized = value.slice(0, 23) + 'Z'
        const date = new Date(normalized)

        const converted = new Intl.DateTimeFormat('ru-RU', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        }).format(date)

        return converted
    }
    catch {
        return '?'
    }
}